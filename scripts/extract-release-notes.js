#!/usr/bin/env node
const { readFileSync } = require('node:fs');
const { resolve } = require('node:path');

const version = process.argv[2];
if (!version) {
    console.error('Usage: node scripts/extract-release-notes.js <version>');
    process.exit(1);
}

const changelog = readFileSync(resolve(__dirname, '../CHANGELOG.md'), 'utf8');
const lines = changelog.split(/\r?\n/);
const escapedVersion = version.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const headingPattern = new RegExp(`^(#{1,6})\\s+\\[?v?${escapedVersion}(?:\\]\\(|\\)|\\s|$)`);

const start = lines.findIndex(line => headingPattern.test(line));
if (start === -1) {
    console.error(`No changelog section found for version ${version}`);
    process.exit(1);
}

const startLevel = /^#+/.exec(lines[start])[0].length;
let end = lines.length;
for (let index = start + 1; index < lines.length; index++) {
    const match = /^(#{1,6})\s/.exec(lines[index]);
    if (match && match[1].length <= startLevel) {
        end = index;
        break;
    }
}

const notes = lines.slice(start, end).join('\n').trim();
if (!notes) {
    console.error(`Changelog section for version ${version} is empty`);
    process.exit(1);
}
process.stdout.write(`${notes}\n`);
