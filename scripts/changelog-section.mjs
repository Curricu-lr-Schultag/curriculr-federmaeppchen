#!/usr/bin/env node
// Gibt den CHANGELOG-Abschnitt einer Version aus (für GitHub Releases).
// Aufruf: node scripts/changelog-section.mjs 1.4.0
import { readFileSync } from "node:fs";

const version = process.argv[2];
if (!version) { console.error("Version fehlt: node scripts/changelog-section.mjs X.Y.Z"); process.exit(2); }

const text = readFileSync("CHANGELOG.md", "utf8");
const lines = text.split(/\r?\n/);
const start = lines.findIndex((l) => l.startsWith(`## [${version}]`));
if (start === -1) { console.error(`Kein Abschnitt "## [${version}]" in CHANGELOG.md`); process.exit(1); }
let end = lines.findIndex((l, i) => i > start && l.startsWith("## ["));
if (end === -1) end = lines.length;

console.log(lines.slice(start + 1, end).join("\n").trim());
