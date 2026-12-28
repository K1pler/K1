// Pruebas de los hooks y de la coherencia del paquete. Uso: node --test scripts/k1.test.js
const test = require('node:test'), assert = require('node:assert');
const fs = require('fs'), path = require('path'), os = require('os'), { spawnSync } = require('child_process');
const raiz = path.join(__dirname, '..'), modoDe = require('../hooks/modo');

const creadas = [];
const carpeta = () => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'k1-prueba-')); creadas.push(d); return d; };
// Borra solo lo creado aquí: las carpetas de prueba y sus archivos de modo.
test.after(() => creadas.forEach((d) => { fs.rmSync(modoDe(d), { force: true }); fs.rmSync(d, { recursive: true, force: true }); }));
const node = (args, dir, input = '') => spawnSync('node', args, {
  input, encoding: 'utf8', cwd: dir, env: { ...process.env, CLAUDE_PROJECT_DIR: dir },
});
const entrada = (prompt, dir) => node([path.join(raiz, 'scripts', 'entrada.js')], dir,
  JSON.stringify({ hook_event_name: 'UserPromptSubmit', prompt, cwd: dir }));
const leerModo = (dir) => { try { return fs.readFileSync(modoDe(dir), 'utf8').trim(); } catch { return null; } };

test('un prompt normal recuerda fase y herramientas, sin bloquear ediciones', () => {
  for (const prompt of ['arregla el botón de guardar', 'vale, ahora añade el login']) {
    const dir = carpeta(), r = entrada(prompt, dir);
    assert.match(r.stdout, /Fase:/, prompt);
    // El recordatorio llega junto al mensaje: tiene que llevar la regla del plan, no solo la fase.
    assert.ok(r.stdout.includes(`modo.js" plan "${dir.split(path.sep).join('/')}"`), r.stdout);
    assert.match(r.stdout, /plan ya aprobado/, prompt);
    assert.match(r.stdout, /escritorio/, prompt);
    assert.match(r.stdout, /no es trivial/, prompt);
    assert.ok(r.stdout.length < 900, `el recordatorio ocupa ${r.stdout.length}`);
    assert.equal(leerModo(dir), null, prompt);
  }
});

test('confirmaciones, comandos y avisos del sistema no reciben recordatorio', () => {
  for (const prompt of ['sí', 'sí rápido', 'sí con explicación', 'siguiente', 'vale', 'gracias', '/clear', '<task-notification>x</task-notification>']) {
    assert.equal(entrada(prompt, carpeta()).stdout, '', prompt);
  }
});

test('"k1:" bloquea las ediciones y añade el enrutado', () => {
  const dir = carpeta(), r = entrada('k1: cambia el color', dir);
  assert.equal(leerModo(dir), 'plan');
  assert.match(r.stdout, /Herramientas/);
  assert.doesNotMatch(r.stdout, /\{ROOT\}/);
});

test('correcciones y dudas mantienen el bloqueo del plan', () => {
  for (const prompt of ['sí, pero cambia el paso 2', 'no, cambia el paso 2', 'No, mejor usa Postgres',
    'sí, cambia el paso 2 y no borres nada', 'ok, ¿qué riesgos tiene?', 'dale una vuelta al paso 2',
    'vale, y qué pasa con los datos?']) {
    const dir = carpeta();
    fs.writeFileSync(modoDe(dir), 'plan\n');
    entrada(prompt, dir);
    assert.equal(leerModo(dir), 'plan', prompt);
  }
});

test('el sí a un plan levanta el bloqueo y manda cargar sus skills', () => {
  for (const prompt of ['sí', 'sí rápido', 'sí, con explicación', 'aprobado', 'ejecútalo', 'vale, adelante']) {
    const dir = carpeta();
    fs.writeFileSync(modoDe(dir), 'plan\n');
    const r = entrada(prompt, dir);
    assert.match(r.stdout, /plan aprobado/, prompt);
    assert.match(r.stdout, /herramienta Skill/, prompt);
    assert.ok(r.stdout.includes(`"${dir.split(path.sep).join('/')}"`), r.stdout);
    assert.equal(leerModo(dir), null, prompt);
  }
});

test('el no a un plan levanta el bloqueo sin añadir nada', () => {
  for (const prompt of ['no', 'no, gracias', 'cancela']) {
    const dir = carpeta();
    fs.writeFileSync(modoDe(dir), 'plan\n');
    assert.equal(entrada(prompt, dir).stdout, '', prompt);
    assert.equal(leerModo(dir), null, prompt);
  }
});

test('el modo se anota en el proyecto indicado aunque la terminal esté en una subcarpeta', () => {
  const dir = carpeta(), dentro = path.join(dir, 'src');
  fs.mkdirSync(dentro);
  const r = spawnSync('node', [path.join(raiz, 'hooks', 'modo.js'), 'plan', dir], { cwd: dentro, env: { ...process.env, CLAUDE_PROJECT_DIR: '' } });
  assert.equal(r.status, 0);
  assert.equal(leerModo(dir), 'plan');
});

test('modo.js anota el modo desde la terminal y rechaza valores desconocidos', () => {
  const dir = carpeta(), script = path.join(raiz, 'hooks', 'modo.js');
  assert.equal(node([script, 'plan'], dir).status, 0);
  assert.equal(leerModo(dir), 'plan');
  assert.equal(node([script, 'otra'], dir).status, 1);
  assert.equal(leerModo(dir), 'plan');
});

test('en Windows, sin git, mayúsculas y minúsculas de la ruta dan el mismo modo', { skip: process.platform !== 'win32' }, () => {
  const dir = carpeta();
  assert.equal(modoDe(dir.toUpperCase()), modoDe(dir.toLowerCase()));
});

test('el aviso de inicio entrega el enrutado completo con la ruta del plugin', () => {
  const r = node([path.join(raiz, 'scripts', 'entrada.js'), 'router'], carpeta());
  assert.match(r.stdout, /\| Fase \|/);
  assert.doesNotMatch(r.stdout, /\{(ROOT|DIR)\}/);
  assert.ok(r.stdout.length < 9500, `el enrutado ocupa ${r.stdout.length}`);
  assert.match(fs.readFileSync(path.join(raiz, 'hooks', 'hooks.json'), 'utf8'), /entrada\.js\\" router/);
});

const leerRaiz = (f) => fs.readFileSync(path.join(raiz, f), 'utf8');
const BLOQUES = /bloques de una hora/;

test('las reglas por bloques solo entran al aprobar con explicación', () => {
  for (const [prompt, entran] of [['sí con explicación', true], ['sí, con explicación', true], ['sí rápido', false], ['sí', false]]) {
    const dir = carpeta();
    fs.writeFileSync(modoDe(dir), 'plan\n');
    assert.equal(BLOQUES.test(entrada(prompt, dir).stdout), entran, prompt);
  }
  assert.doesNotMatch(leerRaiz('reglas.md') + leerRaiz('router.md'), BLOQUES);
  assert.match(leerRaiz('router.md'), /\{ROOT\}\/bloques\.md/);
});

test('al reanudar una sesión en modo explicado vuelven las reglas por bloques', () => {
  const script = path.join(raiz, 'scripts', 'entrada.js'), dir = carpeta();
  assert.doesNotMatch(node([script, 'router'], dir).stdout, BLOQUES);
  fs.writeFileSync(modoDe(dir), 'explicado\n');
  assert.match(node([script, 'router'], dir).stdout, BLOQUES);
});

test('el texto de inicio se mantiene corto', () => {
  const largo = leerRaiz('reglas.md').replace(/\r/g, '').length + leerRaiz('router.md').replace(/\r/g, '').length;
  assert.ok(largo < 10900, `reglas y router ocupan ${largo}`);
});

test('las reglas mandan borrar lo temporal propio y nada del usuario', () => {
  assert.match(leerRaiz('reglas.md'), /borra lo temporal que hayas creado.*nunca archivos del usuario/is);
});

test('condensar las reglas no quita protecciones', () => {
  const reglas = leerRaiz('reglas.md');
  for (const p of [/validación de entradas/, /nunca borres código que ya existía/, /piden sí antes/, /400 líneas/, /solo si se piden/,
    /nunca subas \.env/, /necesita un sí/, /k1:security-audit/, /copia de la base/, /read_only=true/, /nunca escribas en producción/,
    /sin secretos ni datos personales/i]) assert.match(reglas, p);
});

test('pendientes: el hook los atiende y corta el mensaje', () => {
  const dir = carpeta(), r = entrada('pendiente: revisar correo', dir);
  assert.equal(JSON.parse(r.stdout).decision, 'block');
  assert.match(fs.readFileSync(path.join(dir, 'docs', 'pendientes.md'), 'utf8'), /revisar correo/);
});

test('comprobar.js pasa con el paquete actual', () => {
  const r = node([path.join(raiz, 'scripts', 'comprobar.js')], raiz);
  assert.equal(r.status, 0, r.stdout);
});

test('comprobar.js falla si router.md y el manual dan fases distintas', () => {
  const copia = carpeta();
  fs.cpSync(raiz, copia, { recursive: true, filter: (f) => path.basename(f) !== '.git' });
  const router = path.join(copia, 'router.md');
  fs.writeFileSync(router, fs.readFileSync(router, 'utf8').replace('| Vigilancia |', '| Pruebas |'));
  const r = node([path.join(copia, 'scripts', 'comprobar.js')], copia);
  assert.equal(r.status, 1, r.stdout);
  assert.match(r.stdout, /errores/);
});
