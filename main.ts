// Writes the entry line to entry.txt
const fs = require('node:fs');
const path = require('node:path');
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(path.join(outputDir, 'entry.txt'), "Rudolph's backup: Kevin, a reindeer with a headlamp and a lot to prove.", 'utf8');
