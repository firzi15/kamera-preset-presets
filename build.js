// Jalankan `node build.js` setelah menambah atau mengubah .xmp, lalu commit presets.json.
const fs = require('fs');
const presets = fs.readdirSync(__dirname).filter((f) => f.endsWith('.xmp')).sort()
  .map((file) => ({ file, xmp: fs.readFileSync(`${__dirname}/${file}`, 'utf8') }));
fs.writeFileSync(`${__dirname}/presets.json`, JSON.stringify({ version: 1, presets }) + '\n');
console.log(presets.length, 'preset');
