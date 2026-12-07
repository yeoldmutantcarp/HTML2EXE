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

const icon = readFileSync(resolve(root, 'assets/icons/app.ico'));
assert.ok(icon.length >= 22, 'Windows app icon is empty or too small');
assert.equal(icon.readUInt16LE(0), 0, 'Invalid ICO reserved header');
assert.equal(icon.readUInt16LE(2), 1, 'Invalid ICO type header');
const iconCount = icon.readUInt16LE(4);
assert.ok(iconCount > 0, 'ICO contains no image entries');
let has256pxImage = false;
for (let i = 0; i < iconCount; i++) {
  const entry = 6 + i * 16;
  const width = icon.readUInt8(entry) || 256;
  const height = icon.readUInt8(entry + 1) || 256;
  const imageBytes = icon.readUInt32LE(entry + 8);
  const imageOffset = icon.readUInt32LE(entry + 12);
  assert.ok(imageBytes > 0 && imageOffset + imageBytes <= icon.length,
    `ICO image entry ${i + 1} is truncated`);
  if (width >= 256 && height >= 256) has256pxImage = true;
}
assert.ok(has256pxImage, 'Windows app icon must include a complete 256x256 image');

const pkg = JSON.parse(readFileSync(resolve(root, 'package.json'), 'utf8'));
assert.equal(pkg.main, 'electron/main.cjs');
assert.equal(pkg.devDependencies.electron, '45.6.1');
console.log('PASS: website controls, ZIP import/export, valid 256px Windows icon, Electron shell and packaging config.');
