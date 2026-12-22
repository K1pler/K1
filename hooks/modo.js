// Dónde se guarda el modo (plan, explicado, rapido): dentro de .git o, sin git, en la carpeta temporal.
const path = require('path'), os = require('os'), crypto = require('crypto'), { execFileSync } = require('child_process');
module.exports = (dir) => {
  try {
    return path.resolve(dir, execFileSync('git', ['-C', dir, 'rev-parse', '--git-path', 'k1-modo'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim());
  } catch {
    return path.join(os.tmpdir(), 'k1-modo-' + crypto.createHash('sha1').update(path.resolve(dir)).digest('hex').slice(0, 12));
  }
};
