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
assert.ok(html.includes('Export EXE Build Project (ZIP)'), 'Native EXE project export control is missing');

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
assert.ok(pkg.scripts['dist:win'].includes('--publish never'), 'Windows build must not implicitly publish outside the Release step');
const workflow = readFileSync(resolve(root, '.github/workflows/build-windows.yml'), 'utf8');
assert.ok(workflow.includes('gh release create'), 'Windows EXEs must be published as direct Release assets');
assert.ok(workflow.includes('contents: write'), 'Release publishing needs contents write permission');
assert.ok(!workflow.includes('actions/upload-artifact'), 'Windows EXEs must not be wrapped as a ZIP workflow artifact');
assert.ok(html.includes('direct .exe downloads'), 'Website build guide must explain direct EXE downloads');
assert.ok(html.includes("'build:windows':'electron-builder --win --publish never'"), 'Generated app builds must disable implicit publishing');
assert.ok(html.includes('gh release create'), 'Generated projects must publish direct EXE downloads');
assert.ok(!html.includes('actions/upload-artifact@v4'), 'Generated projects must not wrap EXE downloads in ZIP artifacts');
console.log('PASS: website, ZIP project export, valid 256px icon, Electron shell, EXE packaging and direct Release publishing.');
