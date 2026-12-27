import fs from 'node:fs';
import path from 'node:path';
import { transform } from 'esbuild';

const srcDir = path.resolve('src');
const exts = new Set(['.js', '.jsx']);

function walk(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  let files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files = files.concat(walk(full));
    } else if (exts.has(path.extname(entry.name))) {
      files.push(full);
    }
  }
  return files;
}

const files = walk(srcDir);
for (const file of files) {
  const code = fs.readFileSync(file, 'utf8');
  const loader = file.endsWith('.jsx') ? 'jsx' : 'js';
  await transform(code, { loader, sourcefile: file, jsx: 'automatic' });
}

console.log(`Syntax check passed (${files.length} JS/JSX files).`);
