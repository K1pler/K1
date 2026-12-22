// Resumen para /k1:aldia: último cambio, punto actual y cosas desfasadas.
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const dir = process.env.CLAUDE_PROJECT_DIR || process.cwd();
const run = (cmd, args) => { try { return execFileSync(cmd, args, { cwd: dir, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim(); } catch (e) { return (e.stdout || '').trim() || null; } };
const git = (...a) => run('git', ['-c', 'core.quotepath=off', ...a]);
const leer = (f) => { try { return fs.readFileSync(path.join(dir, f), 'utf8').replace(/\r/g, ''); } catch { return null; } };
const avisos = [];
const atraso = (texto, nombre) => {
  const c = (texto.match(/commit ([0-9a-f]{7,40})/) || [])[1];
  const n = c && git('rev-list', '--count', `${c}..HEAD`, '--', '.', ':(exclude)docs');
  if (!c || n === null) avisos.push(`${nombre}: sin commit válido`);
  else if (n !== '0') avisos.push(`${nombre}: ${n} commits de código por detrás`);
};
const bloque = (titulo, t, max) => console.log(`\n## ${titulo}\n${t ? t.split('\n').slice(0, max).join('\n') : '(nada)'}`);

bloque('Últimos cambios', git('log', '-3', '--format=%ad %h %s', '--date=short'), 3);
bloque('Archivos del último commit', git('show', '--name-only', '--format=', 'HEAD'), 10);
bloque('Sin confirmar', git('status', '--porcelain'), 10);

const ctx = leer('docs/contexto.md');
if (!ctx) avisos.push('no existe docs/contexto.md');
else {
  atraso(ctx.split('\n').slice(0, 3).join(' '), 'contexto.md');
  bloque('Tarea actual', (ctx.match(/## Tarea actual\n([\s\S]*?)(?=\n## |$)/) || [])[1]?.trim(), 15);
  if (/^## Pendiente/m.test(ctx)) avisos.push('contexto.md aún tiene sección Pendiente: pásala a docs/pendientes.md');
  for (const [, l] of ctx.matchAll(/\]\((?!https?:)([^)#]+)\)/g)) {
    if (!fs.existsSync(path.join(dir, l)) && !fs.existsSync(path.join(dir, 'docs', l))) avisos.push(`enlace roto en contexto.md: ${l}`);
  }
}
const datos = leer('docs/diagrama/datos.js');
if (datos) {
  atraso(datos, 'diagrama');
  for (const [, grupo] of datos.matchAll(/archivos\s*:\s*\[([^\]]*)\]/g)) {
    for (const [, f] of grupo.matchAll(/["']([^"'*]+)["']/g)) if (!fs.existsSync(path.join(dir, f))) avisos.push(`diagrama: ya no existe ${f}`);
  }
}
if (leer('docs/diagrama/temporal.js') !== null) avisos.push('hay un diagrama temporal: cambio o creación sin cerrar');
const abiertos = (leer('docs/pendientes.md') || '').split('\n').filter((l) => l.startsWith('- [ ] '));
bloque(`Pendientes abiertos: ${abiertos.length}`, abiertos.map((l) => l.slice(6)).join('\n'), 10);
bloque('Paquete k1', run('node', [path.join(__dirname, 'comprobar.js')]), 8);
bloque('Desajustes', [...new Set(avisos)].join('\n'), 15);
