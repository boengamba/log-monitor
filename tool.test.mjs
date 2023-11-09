import assert from 'node:assert/strict';
import { parseLine, scan, counts } from './tool.mjs';

const example = scan('2024-05-05T05:01:00Z WARN worker slow\ninvalid');
assert.equal(example.rejected, 1);
assert.deepEqual(counts(example.records), { 'WARN worker': 1 });
