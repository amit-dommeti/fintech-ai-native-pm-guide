import test from "node:test";
import assert from "node:assert/strict";
import {
  examples,
  compileBrief,
  fields,
  markdown,
} from "../app/views/brief.mjs";
import { evaluate } from "../app/core/eval.mjs";
import { tests } from "../app/core/policy.mjs";

test("each brief has an independent eight-field memo and a relevant stress case", () => {
  assert.equal(Object.keys(examples).length, 3);
  for (const { fields: draft, prompt, challenge, link } of Object.values(
    examples,
  )) {
    const compiled = compileBrief(draft);
    assert.deepEqual(Object.keys(draft), Object.keys(fields));
    assert.equal(compiled.rows.length, 8);
    assert.equal(compiled.missing.length, 0);
    assert.ok(compiled.words > 110);
    assert.match(prompt, /\?$/);
    assert.ok(challenge.length > 60);
    assert.match(link, /^#lab\/(eval|policy|recovery)$/);
    assert.equal(markdown(draft).split("\n## ").length, 8);
    assert.match(markdown(draft), /Fictional exercise/);
  }
});

test("routing evidence reflects the cutoff and cannot imply a public launch", () => {
  const run = evaluate(92);
  const { evidence, decision } = examples.routing.fields;
  assert.ok(evidence.includes(run.auto + " of " + run.total));
  assert.ok(evidence.includes(run.wrong + " misroutes"));
  assert.ok(
    evidence.includes(run.review + " need " + run.minutes + " minutes"),
  );
  assert.match(decision, /Hold the public rollout/);
  assert.match(examples.routing.challenge, /1 misroute among 56/);
  assert.match(examples.routing.challenge, /200 review minutes/);
});

test("order checks and recovery amounts agree with the exercises", () => {
  const order = examples.order;
  assert.ok(
    order.fields.evidence.includes(tests.length + " of " + tests.length),
  );
  assert.match(order.fields.evidence, /\$50\.01/);
  assert.match(
    examples.timeout.fields.evidence,
    /\$84 paid and 1 shipping job/,
  );
  assert.match(examples.timeout.fields.evidence, /\$168 in payments/);
  assert.match(examples.timeout.challenge, /2 jobs/);
});

test("a partial draft has stable missing-field order in the preview and export", () => {
  const draft = {
    ...examples.order.fields,
    title: "  ",
    scope: "\n ",
    fallback: undefined,
  };
  const report = compileBrief(draft);
  assert.deepEqual(
    report.missing.map((r) => r.id),
    ["title", "scope", "fallback"],
  );
  const memo = markdown(draft);
  assert.match(memo, /^# Untitled decision/);
  assert.match(memo, /Incomplete draft/);
  assert.match(memo, /Memo title, Scope and authority, Stop rule and fallback/);
  assert.equal(memo.split("To be completed.").length, 3);
  assert.equal(compileBrief({}).words, 0);
  assert.ok(!markdown(examples.order.fields).includes("Incomplete draft"));
});

test("free text cannot create embedded images, raw tags or additional sections", () => {
  const payload = "<b>trial</b>\n## Fake section\n![image](hidden)\nA & B";
  const draft = {
    ...examples.timeout.fields,
    title: "Demo\n## Extra",
    decision: payload,
  };
  const memo = markdown(draft);
  assert.equal(memo.split("\n## ").length, 8);
  assert.ok(!memo.includes("<b>"));
  assert.ok(!memo.includes("![image]"));
  assert.ok(memo.includes("&lt;b&gt;trial"));
  assert.ok(memo.includes("A &amp; B"));
  assert.equal(compileBrief(draft).rows[1].value, payload);
});
