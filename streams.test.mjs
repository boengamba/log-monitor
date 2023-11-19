import assert from 'node:assert/strict';
import { scan, counts } from './tool.mjs';
const { records, rejected } = scan('2024-05-05T03:14:00Z INFO queue item\r\n2024-05-05T03:14:01Z INFO queue item\r\n\r\n');
assert.equal(rejected, 0);
assert.equal(counts(records)['INFO queue'], 2);
