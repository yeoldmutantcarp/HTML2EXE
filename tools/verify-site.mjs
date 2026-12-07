import { readFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';
import assert from 'node:assert/strict';

const root = process.cwd();
const html = readFileSync(resolve(root, 'index.html'), 'utf8');
for (const id of ['zipInput', 'exportBtn', 'iconInput', 'htmlInput']) {
  assert.ok(html.includes(`id="${id}"`), `Missing site control: ${id}`);
}
for (const file of [
  'assets/icons/app.ico',
  'electron/main.cjs',
  'electron/preload.cjs',
  'package.json'
]) {
  assert.ok(existsSync(resolve(root, file)), `Missing application file: ${file}`);
}
assert.ok(html.includes('readZipArchive'), 'ZIP archive import routine is missing');
assert.ok(html.includes('createZip'), 'ZIP project export routine is missing');
assert.ok(html.includes('Prepare Native Windows EXE ZIP'), 'Native EXE project export control is missing');
const pkg = JSON.parse(readFileSync(resolve(root, 'package.json'), 'utf8'));
assert.equal(pkg.main, 'electron/main.cjs');
assert.equal(pkg.devDependencies.electron, '45.6.1');
console.log('PASS: website controls, ZIP import/export, Electron app shell and Windows packaging config.');
