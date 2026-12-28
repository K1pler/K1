// Comprueba que K1 es coherente. Uso: node scripts/comprobar.js
const fs = require('fs'), path = require('path');
const raiz = path.join(__dirname, '..'), fallos = [];
const leer = (f) => fs.readFileSync(path.join(raiz, f), 'utf8');
const existe = (f) => fs.existsSync(path.join(raiz, f));
const todos = (d) => fs.readdirSync(path.join(raiz, d), { withFileTypes: true }).flatMap((e) => {
  const r = path.posix.join(d, e.name);
  return ['.git', 'licenses', 'node_modules'].includes(e.name) ? [] : e.isDirectory() ? todos(r) : [r];
});

for (const f of ['.claude-plugin/plugin.json', 'hooks/hooks.json']) {
  try { JSON.parse(leer(f)); } catch (e) { fallos.push(`${f}: JSON inválido (${e.message})`); }
}
const skills = fs.readdirSync(path.join(raiz, 'skills'));
const manual = leer('skills/man/SKILL.md');
for (const s of skills) {
  const f = `skills/${s}/SKILL.md`;
  if (!existe(f)) { fallos.push(`${s}: falta SKILL.md`); continue; }
  const cab = (leer(f).match(/^---\r?\n([\s\S]*?)\r?\n---/) || [])[1];
  if (!cab || !/^description:\s*\S/m.test(cab)) fallos.push(`${f}: sin descripción`);
  if (!manual.includes('`' + s + '`')) fallos.push(`man: no menciona ${s}`);
}
const lista = manual.split('## Por fase')[1]?.split('\n## ')[0] || '';
for (const [, m] of lista.matchAll(/`([a-z0-9-]+)`/g)) {
  if (!skills.includes(m) && !existe(`agents/${m}.md`)) fallos.push(`man: lista ${m}, que no existe`);
}
// El router y el manual tienen que dar la misma fase a cada herramienta.
const fases = (t) => new Map(t.split('\n').filter((l) => /^\| [^|]+\| `/.test(l)).flatMap((l) => {
  const [, fase, herramientas] = l.split('|');
  return [...herramientas.matchAll(/`([a-z0-9-]+)`/g)].map(([, h]) => [h, fase.trim()]);
}));
const enManual = fases(lista), enRouter = fases(leer('router.md'));
for (const h of new Set([...enManual.keys(), ...enRouter.keys()])) {
  if (enManual.get(h) !== enRouter.get(h)) fallos.push(`fase de ${h}: el manual dice ${enManual.get(h) || 'nada'} y router.md ${enRouter.get(h) || 'nada'}`);
}
for (const f of todos('.').filter((f) => /\.(md|json)$/.test(f))) {
  for (const [, n] of leer(f).matchAll(/(?<![\w-])k1:([a-z0-9-]+)/g)) {
    if (!skills.includes(n) && !existe(`agents/${n}.md`)) fallos.push(`${f}: k1:${n} no existe`);
  }
}
for (const [, f] of leer('hooks/hooks.json').matchAll(/\$\{CLAUDE_PLUGIN_ROOT\}\/([\w./-]+)/g)) {
  if (!existe(f)) fallos.push(`hooks: falta ${f}`);
}
for (const a of fs.readdirSync(path.join(raiz, 'agents'))) {
  if (!leer(`agents/${a}`).includes('docs/contexto.md')) fallos.push(`agents/${a}: no lee docs/contexto.md`);
}
const n = leer('reglas.md').length;
for (const f of ['reglas.md', 'router.md']) {
  const largo = leer(f).length;
  if (largo > 9500) fallos.push(`${f}: ${largo} caracteres (máximo 9500; el aviso de inicio se trunca a partir de 10000)`);
}
try { new Function(leer('hooks/freno.js')); } catch (e) { fallos.push(`freno.js: ${e.message}`); }
try { new Function(leer('skills/arquitectura/visor.html').split('<script>')[1].split('</script>')[0]); }
catch (e) { fallos.push(`visor.html: ${e.message}`); }

console.log(fallos.length ? fallos.join('\n') : `Correcto: ${skills.length} skills, reglas ${n} caracteres.`);
process.exit(fallos.length ? 1 : 0);
