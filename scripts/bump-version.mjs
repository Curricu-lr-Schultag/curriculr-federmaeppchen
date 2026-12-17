#!/usr/bin/env node
// Sets the version everywhere. Usage: node scripts/bump-version.mjs 1.0.0
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';

const version = process.argv[2];
if (!/^\d+\.\d+\.\d+(-[\w.]+)?$/.test(version ?? '')) {
  console.error('Bitte gültige Version angeben, z. B. 1.0.0');
  process.exit(2);
}

const replace = (file, pattern) => {
  const text = readFileSync(file, 'utf8');
  if (!pattern.test(text)) throw new Error(`${file}: Version nicht gefunden`);
  writeFileSync(file, text.replace(pattern, `$1${version}`));
  console.log(`${file} → ${version}`);
};

replace('package.json', /("version":\s*")[^"]+/);
// The bundled tools carry versions from their own releases.
const bundledTools = new Set(['klausuruhr.html', 'sitzplan.html']);
for (const name of readdirSync('site').filter((f) => f.endsWith('.html') && !bundledTools.has(f))) {
  replace(`site/${name}`, /(Version )\d+\.\d+\.\d+(?:-[\w.]+)?/);
}
