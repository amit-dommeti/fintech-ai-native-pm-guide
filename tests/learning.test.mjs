import test from "node:test";
import assert from "node:assert/strict";
import {
  fresh,
  hydrate,
  schedule,
  dueCards,
  findLessons,
  plan,
  escapeText,
} from "../app/core/desk.mjs";
import {
  inspect,
  base,
  checks,
  tests as examples,
} from "../app/core/policy.mjs";
import { messages, evaluate, clears } from "../app/core/eval.mjs";
import { stressVerdict } from "../app/views/labs.mjs";

const valid = {
  lessons: ["flow-1", "model-1", "flow-2"],
  labs: ["metrics", "capacity"],
  cases: ["cutover"],
  paths: ["all", "flow", "model"],
  cards: ["a", "b", "c"],
};
const day = 86_400_000;
const now = 1_700_000_000_000;

test("Imported progress keeps valid identifiers once and strips extra fields", () => {
  const imported = {
    lessons: ["flow-2", "missing", "flow-1", "flow-2", null],
    labs: ["cutover", "capacity", "capacity"],
    cases: ["cutover", {}],
    marks: ["flow-1", "flow-1", "metrics"],
    path: "flow",
    last: "flow-1",
    lessonMode: "",
    pace: 3,
    cards: {
      a: { due: 0, box: 0, other: "ignored" },
      unknown: { due: 1, box: 1 },
    },
    extra: "ignored",
  };
  const restored = hydrate(imported, valid);
  assert.deepEqual(restored, {
    lessons: ["flow-2", "flow-1"],
    labs: ["capacity"],
    cases: ["cutover"],
    marks: ["flow-1"],
    path: "flow",
    last: "flow-1",
    lessonMode: "",
    pace: 3,
    cards: { a: { due: 0, box: 0 } },
  });
  imported.cards.a.due = now;
  imported.lessons.length = 0;
  assert.equal(restored.cards.a.due, 0);
  assert.equal(restored.lessons.length, 2);
});

test("Malformed backups and unknown paths leave clean, independent defaults", () => {
  for (const data of [
    null,
    42,
    "bad",
    [],
    {
      lessons: true,
      marks: {},
      cards: { a: null },
      path: "none",
      last: "missing",
    },
  ]) {
    assert.deepEqual(hydrate(data, valid), fresh());
  }
  const a = fresh();
  a.lessons.push("flow-1");
  a.cards.a = { due: 1, box: 0 };
  assert.deepEqual(fresh().lessons, []);
  assert.deepEqual(fresh().cards, {});
});

test("Only safe review dates and supported box numbers survive a restore", () => {
  const restore = (record) => hydrate({ cards: { a: record } }, valid).cards;
  const record = { due: 8_640_000_000_000_000, box: 4 };
  assert.deepEqual(restore(record), { a: record });
  for (const due of [-1, 0.5, "1", null, Infinity, record.due + 1]) {
    assert.deepEqual(restore({ ...record, due }), {});
  }
  for (const box of [-1, 1.5, "3", 5, undefined]) {
    assert.deepEqual(restore({ ...record, box }), {});
  }
});

test("Recall advances through four delays, saturates and resets on a miss", () => {
  let card;
  for (const [box, days] of [
    [1, 1],
    [2, 3],
    [3, 7],
    [4, 21],
    [4, 21],
  ]) {
    card = schedule(card, true, now);
    assert.deepEqual(card, { box, due: now + days * day });
  }
  assert.deepEqual(schedule(card, false, now), { box: 0, due: now });
});

test("A review unlocks only after lesson completion, exactly on its deadline", () => {
  const cards = [
    { id: "a", lesson: "flow-1" },
    { id: "b", lesson: "flow-1" },
    { id: "c", lesson: "model-1" },
  ];
  const state = hydrate(
    {
      lessons: ["flow-1"],
      cards: { a: { box: 1, due: now }, c: { box: 1, due: 0 } },
    },
    valid,
  );
  assert.deepEqual(dueCards(cards, state, now - 1), [cards[1]]);
  assert.deepEqual(dueCards(cards, state, now), cards.slice(0, 2));
  assert.deepEqual(dueCards(cards, fresh(), now), []);
});

test("Search joins terms across examples, sections and definitions", () => {
  const item = {
    title: "Queued payments",
    summary: "Check timing",
    terms: [["Reserve", "A buffer"]],
    sections: [{ heading: "Settle", body: "Count once" }],
    example: { title: "Receipt", body: "Read the reference" },
  };
  const other = { ...item, terms: [] };
  const lessons = [item, other];
  assert.deepEqual(findLessons(lessons, "  Settle   BUFFER  receipt  "), [
    item,
  ]);
  assert.deepEqual(findLessons(lessons, "timing count absent"), []);
  assert.deepEqual(findLessons(lessons, "  "), lessons);
  assert.deepEqual(findLessons(lessons, "[.*]"), []);
});

test("Planning preserves lesson order, track boundaries and partial weeks", () => {
  const lessons = valid.lessons.map((id) => ({ id }));
  assert.deepEqual(plan(lessons, "all", 2), [
    lessons.slice(0, 2),
    lessons.slice(2),
  ]);
  assert.deepEqual(plan(lessons, "flow", 1), [[lessons[0]], [lessons[2]]]);
  assert.deepEqual(plan(lessons, "flo", 2), []);
  for (const pace of [0, -1, "1", NaN, 1.5])
    assert.throws(() => plan(lessons, "all", pace));
});

test("Escaping protects text and quoted attributes without changing digits", () => {
  assert.equal(
    escapeText(`5 < 6 & "a" > 'b'`),
    "5 &lt; 6 &amp; &quot;a&quot; &gt; &#39;b&#39;",
  );
  assert.equal(escapeText(42), "42");
});

const decision = (patch, enabled) => inspect({ ...base, ...patch }, enabled)[0];
test("Every approval example passes and each control guards a distinct case", () => {
  const controls = Object.keys(checks);
  for (const [name, patch, expected] of examples)
    assert.equal(decision(patch), expected, name);
  for (const removed of controls) {
    const enabled = controls.filter((rule) => rule !== removed);
    assert.ok(
      examples.some(
        ([, patch, expected]) => decision(patch, enabled) !== expected,
      ),
      removed,
    );
  }
});

test("The price cap is inclusive, the expiry boundary is exclusive, and revocation wins", () => {
  assert.equal(decision({ amount: 5000, age: 14 }), "Ready");
  assert.equal(decision({ amount: 5001, age: 14 }), "Confirm");
  assert.equal(decision({ amount: 4999, age: 15 }), "Confirm");
  assert.equal(decision({ amount: 5001, age: 15, revoked: true }), "Block");
  assert.equal(decision({ amount: 5001, reference: "new" }), "Block");
  assert.equal(decision({ amount: 1, age: 0 }), "Ready");
});

test("Bad order values are blocked even with every optional control disabled", () => {
  for (const patch of [
    { amount: 0 },
    { amount: 1.5 },
    { amount: "42" },
    { amount: NaN },
    { amount: 2 ** 53 },
    { age: undefined },
    { age: -1 },
    { age: Infinity },
    { age: 0.5 },
    { delivery: "unknown" },
    { merchant: "  " },
    { reference: "" },
    { currency: 42 },
    { used: "false" },
    { revoked: 0 },
  ]) {
    assert.equal(decision(patch, []), "Block", Object.keys(patch)[0]);
  }
});

test("A spent approval cannot replay a different request, even if the new amount is lower", () => {
  assert.equal(decision({ used: true, age: 19 }), "Replay");
  for (const change of [
    { amount: 4100 },
    { merchant: "New shop" },
    { reference: "A8" },
    { delivery: "new" },
    { currency: "CAD" },
  ]) {
    assert.equal(decision({ used: true, ...change }), "Block");
  }
});

test("Each routing threshold partitions all messages and conserves review time", () => {
  const passing = [];
  for (let t = 70; t <= 100; t++) {
    const r = evaluate(t);
    assert.equal(r.total, 100);
    assert.equal(r.correct + r.wrong, r.auto);
    assert.equal(r.auto + r.review, 100);
    assert.equal(r.minutes, 2 * r.review);
    if (clears(r)) passing.push(t);
  }
  assert.deepEqual(passing, [92]);
  assert.equal(evaluate(91).wrong, 1);
  assert.equal(evaluate(92).minutes, 88);
  assert.equal(evaluate(93).minutes, 92);
});

test("Scores at the cutoff route automatically and review-only accuracy is undefined", () => {
  const rows = [
    { score: 80, wrong: false },
    { score: 80, wrong: true },
    { score: 79, wrong: true },
  ];
  assert.deepEqual(evaluate(80, rows), {
    total: 3,
    auto: 2,
    review: 1,
    minutes: 2,
    correct: 1,
    wrong: 1,
    accuracy: 50,
  });
  assert.equal(evaluate(100).accuracy, null);
  assert.equal(evaluate(100).minutes, 200);
  for (const threshold of [69, 101, 80.2, "92", NaN])
    assert.throws(() => evaluate(threshold), RangeError);
});

test("One high-score miss makes the fixed budget infeasible without changing the base trial", () => {
  const stressed = messages.map((m) =>
    m.id === 100 ? { ...m, wrong: true } : m,
  );
  for (let t = 70; t <= 100; t++)
    assert.equal(clears(evaluate(t, stressed)), false);
  assert.equal(evaluate(99, stressed).wrong, 1);
  assert.equal(evaluate(99).wrong, 0);
  assert.equal(clears(evaluate(92)), true);
});

test("The stress test explains the hold at every cutoff, including full manual review", () => {
  for (let t = 70; t <= 100; t++) {
    const { wrong, minutes } = evaluate(t);
    const verdict = stressVerdict(t);
    assert.match(verdict, /^Hold\./);
    assert.ok(verdict.includes(minutes + " minutes"));
    assert.match(verdict, /No cutoff meets both targets/);
    if (t < 100) assert.ok(verdict.includes("from " + wrong + " to " + (wrong + 1)));
    else assert.doesNotMatch(verdict, /wrong team rise/);
  }
});

test("An absent order cannot pass approval or break inspection", () => {
  for (const order of [null, undefined, false, {}, []]) {
    assert.equal(inspect(order)[0], "Block");
    assert.equal(inspect(order, [])[0], "Block");
  }
});

test("An empty evaluation has no accuracy or passing threshold", () => {
  for (const cutoff of [70, 92, 100]) {
    const result = evaluate(cutoff, []);
    assert.equal(result.total, 0);
    assert.equal(result.accuracy, null);
    assert.equal(clears(result), false);
  }
});

test("The review budget admits exactly 90 minutes and rejects the next case", () => {
  const routed = { score: 92, wrong: false };
  const review = Array.from({ length: 45 }, () => ({ score: 91, wrong: true }));
  const boundary = evaluate(92, [routed, ...review]);
  assert.equal(boundary.minutes, 90);
  assert.equal(clears(boundary), true);
  assert.equal(clears(evaluate(92, [routed, ...review, review[0]])), false);
});
