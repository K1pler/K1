// Atiende lo que escribe el usuario: pendientes (sin gastar tokens) y "k1: ..." (plan primero).
const fs = require('fs'), path = require('path');
let entrada = '';
process.stdin.on('data', (d) => (entrada += d)).on('end', () => {
  const ev = JSON.parse(entrada || '{}');
  let texto = (ev.hook_event_name === 'UserPromptExpansion' ? ev.command_args || '' : ev.prompt || '').trim();
  const dir = process.env.CLAUDE_PROJECT_DIR || ev.cwd || process.cwd();
  const modo = require('../hooks/modo')(dir);
  let pide = false;
  if (ev.hook_event_name === 'UserPromptSubmit') {
    // Solo un sí (o descartarlo) levanta el bloqueo del plan; dudas y correcciones lo mantienen.
    const si = /^(s[ií](\s*[,.!]|\s+(con|r[aá]pido|adelante|hazlo)|\s*$)|(vale|ok|okey|dale|adelante|hazlo|ejec[uú]talo|aprobado)(?![a-záéíóúñ]))/i;
    const no = /^(no(\s*[,.!]|\s*$)|cancela|olv[ií]dalo|d[eé]jalo)/i;
    if (no.test(texto) || (si.test(texto) && !/\bpero\b/i.test(texto))) {
      try { if (fs.readFileSync(modo, 'utf8').trim() === 'plan') fs.rmSync(modo); } catch {}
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
    const raiz = path.join(__dirname, '..').split(path.sep).join('/');
    console.log(fs.readFileSync(path.join(__dirname, '..', 'router.md'), 'utf8').split('{ROOT}').join(raiz));
    return;
  } else return; // mensaje normal: sigue hacia Claude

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
