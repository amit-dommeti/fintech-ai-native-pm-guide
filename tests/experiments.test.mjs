import test from "node:test";
import assert from "node:assert/strict";
import {
  bands,
  capacity,
  economics,
  metrics,
  recovery,
  routes,
} from "../app/core/experiments.mjs";

test("The smallest sale pool leaves one worker offline", () => {
  const ok = capacity({ peak: 8, workers: 4 });
  assert.equal(ok.target.toFixed(1), "144.4");
  assert.equal(ok.limit, 150);
  assert.ok(ok.solved);
  assert.equal(capacity({ peak: 8, workers: 5 }).solved, false);
  assert.equal(capacity({ peak: 8, workers: 3 }).solved, false);
  assert.equal(capacity({ millions: 1, peak: 8, workers: 2 }).solved, false);
});
test("Sizing covers the entire input range and rounds only after headroom", () => {
  for (let millions = 1; millions <= 90; millions++) {
    for (const peak of [2, 8, 15]) {
      const { minimum, target } = capacity({ millions, peak });
      assert.ok(minimum <= 16);
      assert.ok((minimum - 1) * 50 >= target);
      assert.ok((minimum - 2) * 50 < target);
    }
  }
  assert.throws(() => capacity({ millions: 0 }));
});
test("Downside goal admits one plan across all routes and review bands", () => {
  const winners = [];
  for (let route = 0; route < routes.length; route++) {
    for (const coverage of bands) {
      for (const loss of [70, 80, 100]) {
        const run = economics({ route, coverage, loss });
        if (run.solved) winners.push([route, coverage, loss]);
        assert.equal(run.avoided - run.inference - run.payroll, run.net);
        assert.equal(run.inference, routes[route].cents * 200);
      }
    }
  }
  assert.deepEqual(winners, [[1, 1, 70]]);
  const solution = economics({ route: 1, coverage: 1, loss: 70 });
  assert.equal(solution.net, 1640);
  assert.equal(solution.prevents, 62);
  assert.equal(solution.reviews, 200);
  assert.ok(economics({ route: 0, coverage: 1, loss: 70 }).net > solution.net);
  assert.throws(() => economics({ coverage: 2 }));
});
test("The headline falls despite gains under every common traffic mix", () => {
  assert.deepEqual(metrics().rates, [90, 78.4]);
  assert.equal(metrics().delta, -11.6);
  assert.equal(metrics("before").delta, 1.6);
  assert.equal(metrics("after").delta, 3.4);
  assert.equal(metrics("equal").delta, 2.5);
  assert.equal(metrics("before", "cause").solved, false);
  assert.ok(metrics("before", "traffic").solved);
  assert.throws(() => metrics("invalid"));
});
test("A timeout shows no evidence of success or failure", () => {
  assert.equal(recovery().paid, null);
  assert.equal(recovery(["lookup"]).paid, null);
  assert.throws(() => recovery(["perOrder"]));
  assert.throws(() => recovery(["toString"]));
});
test("Only one confirmed payment and one shipping job pass", () => {
  for (const path of [["replay"], ["lookup", "wait"], ["lookup", "replay"]]) {
    assert.equal(recovery(path).paid, 84);
    assert.equal(recovery(path).solved, false);
    assert.equal(recovery([...path, "perEvent"]).jobs, 2);
    assert.equal(recovery([...path, "ignore"]).jobs, 0);
    const success = recovery([...path, "perOrder"]);
    assert.equal(success.jobs, 1);
    assert.ok(success.solved);
    assert.deepEqual(success.available, []);
  }
  assert.equal(recovery(["fresh"]).paid, 168);
  assert.equal(recovery(["lookup", "fresh"]).paid, 168);
  assert.throws(() => recovery(["fresh", "replay"]));
});
