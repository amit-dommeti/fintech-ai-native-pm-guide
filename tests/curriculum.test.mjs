import test from "node:test";
import assert from "node:assert/strict";
import {
  cards,
  lessons,
  chapters,
  labs,
  references,
} from "../app/content/catalog.mjs";
import { cases } from "../app/content/cases.mjs";
import { traces } from "../app/views/walk.mjs";
import { readFileSync } from "node:fs";
import { findLessons, plan } from "../app/core/desk.mjs";

test("the learning path covers six complete chapters, including review cards", () => {
  assert.equal(lessons.length, 36);
  assert.equal(new Set(lessons.map((l) => l.title)).size, 36);
  assert.equal(new Set(cards.map((c) => c.id)).size, 72);
  assert.equal(chapters.length, 6);
  for (const [id] of chapters) {
    const units = lessons.filter((l) => l.id.startsWith(id + "-"));
    assert.equal(units.length, 6);
    assert.equal(plan(lessons, id, 3).length, 2);
    for (const [, url] of references[id])
      assert.equal(new URL(url).protocol, "https:");
  }
});
test("all checks have feedback and a valid answer, worked solution and linked lab", () => {
  for (const l of lessons) {
    assert.equal(l.sections.length, 3);
    assert.equal(l.choices.length, 3);
    assert.equal(l.cards.length, 2);
    assert.equal(l.terms.length, 2);
    assert.ok(l.choices[l.answer]);
    assert.ok(l.choices.every((c) => c.why && c.label));
    assert.ok(l.exercise && l.solution && l.example.title && l.example.body);
    assert.ok(labs.some(([id]) => id === l.lab));
  }
});
test("every decision walkthrough contains four complete states", () => {
  assert.deepEqual(Object.keys(traces).sort(), lessons.map((l) => l.id).sort());
  for (const { steps, title } of Object.values(traces)) {
    assert.ok(title);
    assert.equal(steps.length, 4);
    for (const t of steps) {
      assert.equal(t.length, 3);
      assert.ok(t.every((x) => x.trim()));
    }
  }
});
test("links cover every experiment, simulation and example on the home page", () => {
  assert.equal(labs.length, 6);
  assert.equal(cases.length, 12);
  for (const [, name, description, link] of labs)
    assert.ok(name && description && lessons.some((l) => l.id === link));
  for (const f of ["guide", "lab", "case", "lesson"]) {
    const b = readFileSync(
      new URL("../docs/images/" + f + ".jpg", import.meta.url),
    );
    assert.equal(b.readUInt16BE(0), 0xffd8);
  }
});
test("search recognizes lesson vocabulary without regard to case", () => {
  for (const l of lessons) {
    const key = l.terms[0][0];
    assert.ok(findLessons(lessons, key).includes(l));
  }
  assert.equal(findLessons(lessons, "   ").length, 36);
  assert.ok(findLessons(lessons, "RETRIEVAL").length > 0);
});
