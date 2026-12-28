// Atiende lo que escribe el usuario: pendientes (sin gastar tokens), "k1: ..." (plan obligatorio) y el resto
// de mensajes (recordatorio de fase). Con el argumento "router" entrega el enrutado al arrancar la sesión.
const fs = require('fs'), path = require('path');
const raiz = path.join(__dirname, '..').split(path.sep).join('/');
const barras = (p) => p.split(path.sep).join('/');
const router = (dir) => fs.readFileSync(path.join(__dirname, '..', 'router.md'), 'utf8').split('{ROOT}').join(raiz).split('{DIR}').join(barras(dir));
const bloques = () => fs.readFileSync(path.join(__dirname, '..', 'bloques.md'), 'utf8');
// Solo un sí o un no sueltos responden al plan: cualquier otra cosa (dudas, correcciones) mantiene el bloqueo.
const si = /^(s[ií]|vale|ok|okey|dale|adelante|hazlo|ejec[uú]talo|aprobado)([\s,.!]+(s[ií]|con explicaci[oó]n|r[aá]pido|sin parar|adelante|hazlo|ejec[uú]talo))*[\s,.!]*$/i;
const no = /^(no|cancela|olv[ií]dalo|d[eé]jalo)([\s,.!]+gracias)?[\s.!]*$/i;
// Tampoco abren una tarea nueva: "sigue", comandos y avisos automáticos.
const sinRecordatorio = /^([\/<]|((gracias|siguiente|sigue|contin[uú]a)(\s+sin parar)?[\s.,!]*)?$)/i;
if (process.argv[2] === 'router') { // aviso de inicio; al reanudar en modo explicado, también las reglas por bloques
  const d = process.env.CLAUDE_PROJECT_DIR || process.cwd();
  let estado = '';
  try { estado = fs.readFileSync(require('../hooks/modo')(d), 'utf8').trim(); } catch {}
  process.stdout.write(router(d) + (estado === 'explicado' ? `\n${bloques()}` : ''));
  process.exit(0);
}
let entrada = '';
process.stdin.on('data', (d) => (entrada += d)).on('end', () => {
  const ev = JSON.parse(entrada || '{}');
  let texto = (ev.hook_event_name === 'UserPromptExpansion' ? ev.command_args || '' : ev.prompt || '').trim();
  const dir = process.env.CLAUDE_PROJECT_DIR || ev.cwd || process.cwd();
  const modo = require('../hooks/modo')(dir);
  let pide = false, aprobado = false;
  if (ev.hook_event_name === 'UserPromptSubmit') {
    if (si.test(texto) || no.test(texto)) {
      try { if (fs.readFileSync(modo, 'utf8').trim() === 'plan') { fs.rmSync(modo); aprobado = si.test(texto); } } catch {}
    }
    const r = texto.match(/^k1:\s*([\s\S]+)$/i);
    if (r) [pide, texto] = [true, r[1].trim()];
  }
  let accion, dato;
  let m;
  if (ev.hook_event_name === 'UserPromptExpansion') {
    if ((m = texto.match(/^hecho\s+(\d+)$/i))) [accion, dato] = ['cerrar', m[1]];
    else if (texto) [accion, dato] = ['apuntar', texto];
    else accion = 'listar';
  } else if ((m = texto.match(/^(?:pendiente|apunta):[ \t]*([^\n]+)$/i))) [accion, dato] = ['apuntar', m[1]];
  else if ((m = texto.match(/^cerrar pendiente (\d+)$/i))) [accion, dato] = ['cerrar', m[1]];
  else if (/^¿?\s*(qu[eé] )?pendientes( hay| tengo)?\s*\??$/i.test(texto)) accion = 'listar';
  else if (pide) { // bloquea ediciones hasta tu respuesta y añade las instrucciones
    fs.writeFileSync(modo, 'plan\n');
    console.log(`El mensaje empieza por "k1:": si hay algo que cambiar, presenta el plan aunque sea trivial. Si solo es una pregunta, respóndela y levanta el bloqueo con node "${raiz}/hooks/modo.js" rapido "${barras(dir)}".\n\n${router(dir)}`);
    return;
  } else { // mensaje normal: sigue hacia Claude, con un recordatorio corto
    if (aprobado) {
      console.log(`K1: plan aprobado. Anota el modo con node "${raiz}/hooks/modo.js" explicado (o rapido) "${barras(dir)}", empieza con «Fase: … · Herramientas: …» ` +
        'y, antes de editar o probar, carga con la herramienta Skill cada skill del plan (k1:…): no las apliques de memoria.' +
        (/explicaci/i.test(texto) ? `\n\n${bloques()}` : ''));
    } else if (![si, no, sinRecordatorio].some((r) => r.test(texto))) {
      console.log('K1: si pide trabajo de software, empieza con «Fase: … · Herramientas: …»; si continúa un plan ya aprobado, sigue. ' +
        'En una tarea nueva, añadir o cambiar un comportamiento no es trivial, aunque otro protocolo lo llame «simple»: ' +
        `antes de editar ejecuta node "${raiz}/hooks/modo.js" plan "${barras(dir)}", presenta el plan y espera el sí ` +
        '(salvo que el usuario pida no preguntar o fije él el modo). Actuar en pantalla: k1:escritorio. Si no es nada de esto, ignora K1.');
    }
    return;
  }

  const archivo = path.join(dir, 'docs', 'pendientes.md');
  let lineas = ['# Pendientes', ''];
  try { lineas = fs.readFileSync(archivo, 'utf8').replace(/\r/g, '').replace(/\n+$/, '').split('\n'); } catch {}
  const item = /^- \[( |x)\] (\d+) · /;
  const d = new Date(), hoy = [d.getFullYear(), d.getMonth() + 1, d.getDate()].map((n) => String(n).padStart(2, '0')).join('-');
  const guardar = () => { fs.mkdirSync(path.dirname(archivo), { recursive: true }); fs.writeFileSync(archivo, lineas.join('\n') + '\n'); };
  let salida;
  if (accion === 'apuntar') {
    const id = 1 + Math.max(0, ...lineas.map((l) => Number((l.match(item) || [])[2] || 0)));
    lineas.push(`- [ ] ${id} · ${hoy} · ${dato.trim()}`); guardar();
    salida = `Apuntado el pendiente ${id} (${hoy}): ${dato.trim()}`;
  } else if (accion === 'cerrar') {
    const i = lineas.findIndex((l) => l.startsWith(`- [ ] ${dato} · `));
    if (i < 0) salida = `No hay ningún pendiente abierto con el número ${dato}.`;
    else { lineas[i] = `${lineas[i].replace('[ ]', '[x]')} · cerrado ${hoy}`; guardar(); salida = `Cerrado el pendiente ${dato}.`; }
  } else {
    const abiertos = lineas.filter((l) => l.startsWith('- [ ] ')).map((l) => '  ' + l.slice(6));
    salida = abiertos.length ? `Pendientes (número · fecha · texto):\n${abiertos.join('\n')}` : 'No hay pendientes abiertos.';
  }
  console.log(JSON.stringify({ decision: 'block', reason: salida,
    hookSpecificOutput: { hookEventName: ev.hook_event_name, suppressOriginalPrompt: true } }));
});
