// Dónde se guarda el modo (plan, explicado, rapido): dentro de .git o, sin git, en la carpeta temporal.
// Desde la terminal: node modo.js plan|explicado|rapido [carpeta del proyecto]
const fs = require('fs'), path = require('path'), os = require('os'), crypto = require('crypto'), { execFileSync } = require('child_process');
const modoDe = (dir) => {
  try {
    return path.resolve(dir, execFileSync('git', ['-C', dir, 'rev-parse', '--git-path', 'k1-modo'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim());
  } catch {
    let clave = path.resolve(dir);
    if (process.platform === 'win32') clave = clave.toLowerCase(); // el hook y la terminal no siempre escriben igual la ruta
    return path.join(os.tmpdir(), 'k1-modo-' + crypto.createHash('sha1').update(clave).digest('hex').slice(0, 12));
  }
};
module.exports = modoDe;

if (require.main === module) {
  const valor = process.argv[2];
  if (!['plan', 'explicado', 'rapido'].includes(valor)) {
    console.error('Uso: node modo.js plan|explicado|rapido [carpeta]');
    process.exit(1);
  }
  fs.writeFileSync(modoDe(process.argv[3] || process.env.CLAUDE_PROJECT_DIR || process.cwd()), valor + '\n');
}
