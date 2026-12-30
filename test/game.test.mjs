import test from "node:test";
import assert from "node:assert/strict";
import { create, act, restore, tick } from "../app/game.mjs";
test("저장 후 1시간 경과", () => {
  const g = act(create(0), 0);
  assert.equal(g.xp, 10);
  assert.equal(restore(JSON.stringify(g), 3600000).stats[0], 90);
  assert.deepEqual(restore("bad", 0), create(0));
});
test("놀이와 휴식, 최솟값과 최댓값", () => {
  const g = tick(create(0), 86400000);
  assert.deepEqual(g.stats, [0, 0, 0]);
  assert.equal(act(g, 1), g);
  const rested = act(act(g, 2), 0);
  assert.deepEqual(act(rested, 1).stats, [25, 38, 30]);
  assert.equal(act(create(0), 2).stats[2], 100);
});
