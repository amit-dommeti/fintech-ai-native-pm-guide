import assert from "node:assert/strict";
import test from "node:test";
import { cases } from "../app/content/cases.mjs";
import { caseIntros } from "../app/content/case-intros.mjs";
import { casePath, reviewMarkdown, renderCases } from "../app/views/cases.mjs";

test("the studio contains unique cases with complete branch handoffs", () => {
  assert.equal(cases.length, 12);
  assert.equal(new Set(cases.map((c) => c.id)).size, 12);
  for (const item of cases) {
    assert.match(item.id, /^[a-z]+(-[a-z]+)*$/);
    assert.ok(item.title && item.summary && item.brief);
    assert.equal(item.stages.length, 3);
    assert.equal(item.solution.length, 3);
    assert.equal(item.review.length, 3);
    assert.equal(item.metrics.length, 3);
    for (const [index, stage] of item.stages.entries()) {
      assert.equal(stage.options.length, 3);
      assert.equal(new Set(stage.options.map((move) => move.outcome)).size, 3);
      assert.equal(new Set(stage.options.map((move) => move.label)).size, 3);
      for (const move of stage.options) {
        assert.ok(move.label && move.lesson && move.outcome);
        assert.equal(Boolean(move.carry), index < 2);
      }
    }
  }
});

test("324 complete decision paths export the selected evidence and checklist", () => {
  for (const item of cases) {
    const exports = new Set();
    for (let n = 0; n < 27; n++) {
      const choices = [Math.floor(n / 9), Math.floor(n / 3) % 3, n % 3];
      const result = reviewMarkdown(item, choices, [true, false, true]);
      exports.add(result);
      item.stages.forEach((stage, idx) => {
        const move = stage.options[choices[idx]];
        for (const part of [
          move.label,
          move.outcome,
          move.lesson,
          move.carry,
        ].filter(Boolean))
          assert.ok(result.includes(part));
      });
      assert.equal(result.match(/^- \[x\]/gm)?.length, 2);
      assert.equal(result.match(/^- \[ \]/gm)?.length, 1);
      assert.ok(result.includes(item.solution[2]));
      assert.ok(!result.includes("undefined"));
    }
    assert.equal(exports.size, 27);
  }
});

test("incomplete and invalid routes cannot create a review", () => {
  for (const choices of [null, [-1], [0, 3], ["0"], [1, 2, 0, 2]]) {
    assert.throws(() => casePath(cases[0], choices), RangeError);
  }
  assert.throws(() => reviewMarkdown(cases[0], [0, 2]), /Finish the case/);
});

test("both technical exhibits are carried into the offline review", () => {
  const diff = reviewMarkdown(
    cases.find((c) => c.id === "refund-preview"),
    [1, 1, 1],
  );
  assert.match(diff, /\+ refund = max/);
  assert.match(diff, /\- return preview/);
  const trace = reviewMarkdown(
    cases.find((c) => c.id === "settlement"),
    [1, 1, 1],
  );
  assert.match(trace, /1\. Capture feed/);
  assert.match(trace, /5\. Exceptions/);
  assert.ok(trace.includes("$98 remains"));
});

// A minimal event surface keeps the navigation contract test independent of a browser.
class Node {
  constructor(tag) {
    this.tag = tag;
    this.children = [];
  }
  append(...nodes) {
    this.children.push(...nodes);
  }
  prepend(...nodes) {
    this.children.unshift(...nodes);
  }
  replaceChildren(...nodes) {
    this.children = nodes;
  }
  get textContent() {
    return this.children
      .map((c) => (typeof c === "string" ? c : c.textContent))
      .join(" ");
  }
  set textContent(value) {
    this.children = [value];
  }
  addEventListener(type, fn) {
    this[type] = fn;
  }
  setAttribute(key, value) {
    this[key] = value;
  }
  focus() {
    this.focused = true;
  }
  *walk() {
    yield this;
    for (const child of this.children)
      if (child instanceof Node) yield* child.walk();
  }
  querySelector(tag) {
    return Array.from(this.walk()).find((child) => child.tag === tag);
  }
}

test("navigation lets a reader revise a choice, finish once, then replay", (t) => {
  const previous = globalThis.document;
  globalThis.document = { createElement: (tag) => new Node(tag) };
  t.after(() => {
    if (previous) globalThis.document = previous;
    else delete globalThis.document;
  });
  const root = new Node("main");
  const buttons = () =>
    Array.from(root.walk()).filter((n) => n.tag === "button");
  const choose = (copy) => {
    const action = buttons().find((b) => b.textContent.includes(copy));
    assert.ok(action, copy);
    action.click();
  };
  const completed = [];
  const item = cases[0];
  renderCases(root, { done: [item.id] });
  assert.equal(Array.from(root.walk()).filter((n) => n.tag === "a").length, 12);
  assert.equal(root.querySelector("a").href, "#case/" + item.id);
  renderCases(root, { id: "unknown" });
  assert.equal(root.querySelector("a").href, "#cases");
  renderCases(root, { id: item.id, complete: (id) => completed.push(id) });
  choose(item.stages[0].options[0].label);
  choose("Try another choice");
  choose(item.stages[0].options[1].label);
  choose("Reveal next decision");
  assert.ok(root.textContent.includes(item.stages[0].options[1].carry));
  choose("Revisit previous decision");
  choose("Reveal next decision");
  choose(item.stages[1].options[1].label);
  choose("Reveal next decision");
  choose(item.stages[2].options[1].label);
  assert.equal(completed.length, 0);
  choose("See worked resolution");
  assert.deepEqual(completed, [item.id]);
  assert.ok(root.textContent.includes(item.solution[2]));
  choose("Replay case");
  assert.ok(root.textContent.includes(item.stages[0].question));
  assert.ok(!root.textContent.includes(item.solution[2]));
  assert.deepEqual(completed, [item.id]);
});


test("every case introduces a distinct topic before the scenario and its figures", (t) => {
  const previous = globalThis.document;
  globalThis.document = { createElement: (tag) => new Node(tag) };
  t.after(() => {
    if (previous) globalThis.document = previous;
    else delete globalThis.document;
  });
  assert.deepEqual(Object.keys(caseIntros).sort(), cases.map((item) => item.id).sort());
  assert.equal(new Set(Object.values(caseIntros).map((entry) => entry.topic)).size, cases.length);

  const root = new Node("main");
  renderCases(root);
  assert.ok(root.textContent.includes("Make three choices"));
  const cards = Array.from(root.walk()).filter((node) => node.tag === "a");
  assert.equal(cards.length, cases.length);
  for (const item of cases) {
    const { topic, question, intro, exhibitHint } = caseIntros[item.id];
    assert.ok(topic.length <= 36);
    assert.ok(question.endsWith("?"));
    assert.ok(intro.split(/\s+/).length <= 36);
    assert.doesNotMatch([topic, question, intro, exhibitHint].join(" "), /[:;]/);

    const card = cards.find((node) => node.href === "#case/" + item.id);
    assert.ok(card.textContent.includes(question));
    renderCases(root, { id: item.id });
    for (const heading of [card.querySelector("h2"), root.querySelector("h1")]) {
      const label = heading.textContent;
      assert.ok(label.includes(topic));
      assert.ok(label.indexOf(topic) < label.indexOf(item.title));
    }
    const body = root.textContent;
    assert.ok(body.includes(intro));
    assert.ok(body.indexOf(intro) < body.indexOf(item.brief));
    if (item.exhibit) {
      assert.ok(body.includes(exhibitHint));
      assert.ok(body.indexOf(exhibitHint) < body.indexOf(item.exhibit.title));
    }
  }
});
