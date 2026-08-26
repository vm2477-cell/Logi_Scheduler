#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const packageJsonPath = path.join(rootDir, 'package.json');
const versionConfigPath = path.join(rootDir, 'js', 'config', 'version.js');
const releaseNotesPath = path.join(rootDir, 'release-notes.json');

function parseArgs(argv) {
  const args = { type: 'patch', message: '', dryRun: false };

  for (let i = 0; i < argv.length; i += 1) {
    const item = argv[i];

    if (item === '--dry-run') {
      args.dryRun = true;
      continue;
    }

    if (item === '--minor' || item === '--major' || item === '--patch') {
      args.type = item.replace(/^--/, '');
      continue;
    }

    if (item === '--message') {
      args.message = argv[i + 1] || '';
      i += 1;
      continue;
    }

    if (item.startsWith('--message=')) {
      args.message = item.split('=').slice(1).join('=');
      continue;
    }

    if (['minor', 'major', 'patch'].includes(item)) {
      args.type = item;
      continue;
    }

    if (!args.message) {
      args.message = item;
    }
  }

  return args;
}

function bumpVersion(version, type) {
  const [major, minor, patch] = version.split('.').map(Number);

  if (type === 'major') return `${major + 1}.0.0`;
  if (type === 'minor') return `${major}.${minor + 1}.0`;
  return `${major}.${minor}.${patch + 1}`;
}

function readJson(filePath) {
  const raw = fs.readFileSync(filePath, 'utf8');
  return JSON.parse(raw);
}

function formatDescription(message) {
  return message && message.trim()
    ? message.trim()
    : '자동 버전 관리 업데이트';
}

function writeVersionConfig(nextVersion, description, date) {
  const raw = fs.readFileSync(versionConfigPath, 'utf8');

  const next = raw
    .replace(/export const APP_VERSION = '.*?';/, `export const APP_VERSION = '${nextVersion}';`)
    .replace(/export const RELEASE_DATE = '.*?';/, `export const RELEASE_DATE = '${date}';`)
    .replace(/export const VERSION_DESCRIPTION = '.*?';/, `export const VERSION_DESCRIPTION = '${description.replace(/'/g, "\\'")}';`);

  if (next === raw) {
    throw new Error('version.js 형식이 예상과 다릅니다.');
  }

  fs.writeFileSync(versionConfigPath, next, 'utf8');
}

function writeReleaseNotes(nextVersion, date, description) {
  let releases = [];

  if (fs.existsSync(releaseNotesPath)) {
    releases = readJson(releaseNotesPath);
    if (!Array.isArray(releases)) {
      throw new Error('release-notes.json 형식이 올바르지 않습니다.');
    }
  }

  const nextRelease = {
    version: nextVersion,
    date,
    changes: [description]
  };

  releases.unshift(nextRelease);
  fs.writeFileSync(releaseNotesPath, `${JSON.stringify(releases, null, 4)}\n`, 'utf8');
}

function main() {
  const { type, message, dryRun } = parseArgs(process.argv.slice(2));
  const packageJson = readJson(packageJsonPath);
  const currentVersion = packageJson.version || '0.0.0';
  const nextVersion = bumpVersion(currentVersion, type);
  const today = new Date().toISOString().slice(0, 10);
  const description = formatDescription(message);

  if (dryRun) {
    console.log(JSON.stringify({ currentVersion, nextVersion, type, date: today, description }, null, 2));
    return;
  }

  packageJson.version = nextVersion;
  fs.writeFileSync(packageJsonPath, `${JSON.stringify(packageJson, null, 2)}\n`, 'utf8');

  writeVersionConfig(nextVersion, description, today);
  writeReleaseNotes(nextVersion, today, description);

  console.log(`버전 업데이트: ${currentVersion} -> ${nextVersion}`);
  console.log(`설명: ${description}`);
  console.log(`기록 파일: ${releaseNotesPath}`);
}

main();
