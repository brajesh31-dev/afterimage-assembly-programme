import assert from 'node:assert/strict';import {sessions} from '../site/assets/data.mjs';import {minutes,overlaps,normalize,toggle,duration,filter} from '../src/model.mjs';
assert.ok(Number.isNaN(minutes('25:10')));assert.equal(minutes('18:45'),1125);
assert.equal(overlaps(sessions[0],sessions[1]),true);assert.equal(overlaps(sessions[0],sessions[2]),false);assert.equal(overlaps(sessions[0],sessions[4]),false);
assert.deepEqual(normalize(['one-field','one-fold','one-index','two-index','unknown','one-index'],sessions),['one-field','one-index','two-index']);
assert.equal(toggle(['one-field'],'one-fold',sessions).conflict,'one-field');
assert.deepEqual(toggle(['one-field'],'one-index',sessions).ids,['one-field','one-index']);
assert.deepEqual(toggle(['one-field'],'one-field',sessions).ids,[]);assert.equal(duration(['one-field','one-index','two-index'],sessions),135);
assert.equal(filter(sessions,'Night 01','Light').length,2);assert.equal(filter(sessions,'Night 01','Print','fold').length,0);console.log('PASS clock bounds, half-open intervals, cross-night, duplicate/invalid IDs, conflict, touching, remove, total and filters.');
