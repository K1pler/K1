// Freno de bloques: en modo "explicado" no deja acumular más de MAX líneas sin commit.
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const MAX = 400;
const dir = process.env.CLAUDE_PROJECT_DIR || process.cwd();
const git = (...a) => execFileSync('git', ['-C', dir, '-c', 'core.quotepath=off', ...a], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], maxBuffer: 5e7 });

const modo = require('./modo')(dir);
if (process.argv[2] === 'reset') { fs.rmSync(modo, { force: true }); process.exit(0); }
let estado = '';
try { estado = fs.readFileSync(modo, 'utf8').trim(); } catch {}
if (estado !== 'explicado' && estado !== 'plan') process.exit(0);

const excluido = (p) => /(^|\/)(docs|node_modules|dist|build|coverage|vendor|\.claude|\.security-audit|\.playwright-cli)\//.test(p)
  || /(\.(md|lock|map|snap|svg)|\.min\.(js|css)|package-lock\.json|pnpm-lock\.yaml)$/.test(p);
const lineas = (t) => (t ? t.replace(/\n$/, '').split('\n').length : 0);
const leer = (f) => { try { const t = fs.readFileSync(f, 'utf8'); return t.includes('\0') ? '' : t; } catch { return ''; } };

function pendientes() {
  let total = 0, sueltos;
  try {
    for (const l of git('diff', 'HEAD', '--numstat', '--relative').split('\n')) {
      const [mas, , archivo] = l.split('\t');
      if (archivo && !excluido(archivo)) total += Number(mas) || 0;
    }
    sueltos = git('ls-files', '--others', '--exclude-standard');
  } catch { sueltos = git('ls-files', '--cached', '--others', '--exclude-standard'); } // sin ningún commit
  for (const f of sueltos.split('\n')) if (f && !excluido(f)) total += lineas(leer(path.join(dir, f)));
  return total;
}

let entrada = '';
process.stdin.on('data', (d) => (entrada += d)).on('end', () => {
  const i = JSON.parse(entrada || '{}').tool_input || {};
  const archivo = i.file_path || i.notebook_path;
  if (!archivo) return;
  const rel = path.relative(dir, path.resolve(dir, archivo)).split(path.sep).join('/');
  if (rel.startsWith('..') || path.isAbsolute(rel) || excluido(rel)) return;
  if (estado === 'plan') {
    console.error('Plan pendiente del sí del usuario: presenta el plan y termina el turno. Si ya lo ha aprobado o descartado, anota el modo: ' +
      `node "${path.join(__dirname, 'modo.js').split(path.sep).join('/')}" rapido "${dir.split(path.sep).join('/')}" (o explicado).`);
    process.exit(2);
  }
  let nuevas = 0;
  if (i.content !== undefined) nuevas = lineas(i.content) - lineas(leer(path.resolve(dir, archivo)));
  for (const e of i.edits || [i]) if (e.new_string !== undefined) nuevas += lineas(e.new_string) - lineas(e.old_string);
  const hay = pendientes();
  if (nuevas > 0 && hay + nuevas > MAX) {
    console.error(`Freno de bloques: ${hay} líneas sin commit y esta edición añade ${nuevas} (máximo ${MAX}). ` +
      'Cierra el bloque: pruébalo, da la guía de lectura y espera al usuario. No lo esquives escribiendo desde la terminal.');
    process.exit(2);
  }
});
