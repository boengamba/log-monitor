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

