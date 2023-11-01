import { pathToFileURL } from 'node:url';
import { readFileSync } from 'node:fs';

export function parseLine(line) {
  const match = /^(\S+)\s+(DEBUG|INFO|WARN|ERROR)\s+([\w.-]+)\s+(.+)$/.exec(line);
  if (!match || !Number.isFinite(Date.parse(match[1]))) return null;
  const [, timestamp, severity, component, message] = match;
  return { timestamp, severity, component, message };
}

export function scan(text) {
  const lines = text.split(/\r?\n/).filter(line => line.trim());
  const records = lines.map(parseLine).filter(Boolean);
  return { records, rejected: lines.length - records.length };
}

export function counts(records) {
  const totals = new Map();
  for (const { severity, component } of records) {
    const key = severity + ' ' + component;
    totals.set(key, (totals.get(key) || 0) + 1);
  }
  return Object.fromEntries([...totals].sort(([a], [b]) => a.localeCompare(b)));
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const { records, rejected } = scan(readFileSync(process.argv[2], 'utf8'));
  console.log(JSON.stringify({ counts: counts(records), rejected }, null, 2));
}
