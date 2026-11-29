// Every place that pins a k6 version must pin the same one, so the devcontainer, CI, the Azure template
// and the docs never drift apart (k6 2.3.0 shipped vulnerable Brotli/compression libraries).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join, dirname } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (p) => readFileSync(join(root, p), 'utf8');

const PINS = [
  ['.devcontainer/install-k6.sh', /K6_VERSION=\$\{K6_VERSION:-v(\d+\.\d+\.\d+)\}/],
  ['.github/workflows/test.yml', /k6-version: '(\d+\.\d+\.\d+)'/],
  ['docs/MORE.md', /k6-version: '(\d+\.\d+\.\d+)'/],
  ['examples/azure-pipelines.demo.yml', /K6_VERSION=v(\d+\.\d+\.\d+)/],
  ['plugins/curl2k6/skills/curl2k6/templates/azure-pipelines.yml', /K6_VERSION=v(\d+\.\d+\.\d+)/],
];

test('all k6 version pins are equal and at least 2.4.0', () => {
  const found = PINS.map(([file, re]) => {
    const m = read(file).match(re);
    assert.ok(m, `no k6 pin found in ${file}`);
    return [file, m[1]];
  });
  const versions = new Set(found.map(([, v]) => v));
  assert.equal(versions.size, 1, `k6 pins differ: ${found.map(([f, v]) => `${f}=${v}`).join(', ')}`);
  const [maj, min] = [...versions][0].split('.').map(Number);
  assert.ok(maj > 2 || (maj === 2 && min >= 4), 'k6 2.4.0 or newer (2.3.0 bundles vulnerable Brotli)');
});

test('GitHub Actions are pinned by full commit SHA and checkout does not persist credentials', () => {
  const wf = read('.github/workflows/test.yml');
  const uses = [...wf.matchAll(/uses:\s*(\S+)/g)].map((m) => m[1]);
  assert.ok(uses.length > 0);
  for (const u of uses) assert.match(u, /@[0-9a-f]{40}$/, `${u} is not pinned by commit SHA`);
  const checkouts = wf.match(/actions\/checkout@/g).length;
  const noPersist = wf.match(/persist-credentials: false/g)?.length || 0;
  assert.equal(noPersist, checkouts, 'every checkout sets persist-credentials: false');
});
