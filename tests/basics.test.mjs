import test from "node:test";
import assert from "node:assert/strict";
import { lessons, labs, chapters } from "../app/content/catalog.mjs";
import {
  firstSteps,
  chapterWhy,
  everydayTerms,
  matchesTerm,
} from "../app/content/basics.mjs";
import { labIntros } from "../app/content/lab-intros.mjs";
import { messages, evaluate } from "../app/core/eval.mjs";
import { startIndex } from "../app/views/basics.mjs";
import { forTrack, plan, findLessons, hydrate } from "../app/core/desk.mjs";

test("Every lesson starts with a distinct concept and a brief reason to care", () => {
  assert.equal(new Set(lessons.map((l) => l.topic)).size, 36);
  for (const [id] of chapters) assert.ok(chapterWhy[id]);
  for (const l of lessons) {
    assert.notEqual(l.title, l.topic);
    for (const [field, limit] of [
      ["topic", 6],
      ["intro", 32],
      ["why", 30],
    ]) {
      assert.ok(
        l[field].trim() && l[field].trim().split(/\s+/).length <= limit,
        l.id + " " + field,
      );
    }
    assert.ok(["core", "deeper"].includes(l.level));
    assert.ok(findLessons(lessons, l.topic).includes(l));
  }
});
test("All five guided decisions give feedback and lead to a matching PM essential", () => {
  assert.equal(firstSteps.length, 5);
  assert.equal(startIndex("missing"), 0);
  for (const [i, step] of firstSteps.entries()) {
    assert.equal(startIndex(step.lesson), i);
    assert.ok(forTrack(lessons, "core").some((l) => l.id === step.lesson));
    assert.ok(step.choices[step.best] && step.choices.length === 2);
    assert.ok(step.choices.every(([option, reason]) => option && reason));
    assert.ok(step.takeaway && step.idea && step.example);
  }
});
test("The essentials plan follows the curriculum, skips deep dives and restores from backup", () => {
  const course = forTrack(lessons, "core");
  assert.equal(course.length, 17);
  assert.deepEqual(
    course,
    lessons.filter((l) => l.level === "core"),
  );
  assert.deepEqual(plan(lessons, "core", 3).flat(), course);
  const valid = {
    lessons: lessons.map((l) => l.id),
    labs: [],
    cases: [],
    paths: ["core"],
    cards: [],
  };
  assert.equal(hydrate({ path: "core" }, valid).path, "core");
  assert.equal(hydrate({ path: "all" }, valid).path, "all");
});
test("Search recognizes everyday language and preserves links to real lessons", () => {
  for (const term of everydayTerms)
    assert.ok(lessons.some((l) => l.id === term[2]));
  const routing = everydayTerms.find((t) => t[0] === "Routing");
  for (const q of ["model routes", "ROUTING", "wrong team", "route"])
    assert.ok(matchesTerm(routing, q));
  assert.ok(!matchesTerm(routing, "financial forecasts"));
});
test("All six labs explain the concept, consequence and first action", () => {
  assert.deepEqual(Object.keys(labIntros).sort(), labs.map((l) => l[0]).sort());
  for (const info of Object.values(labIntros)) {
    assert.ok(info.topic && info.intro && info.why && info.start);
    assert.match(info.start, /“.+”/);
  }
});
test("The first customer message changes hands when the cutoff moves from 91 to 92", () => {
  const watched = messages.filter((m) => m.wrong && m.score === 91);
  assert.equal(watched.length, 1);
  assert.deepEqual(watched[0].example.slice(1), [
    "Cash access",
    "Account safety",
  ]);
  assert.equal(evaluate(91).wrong, 1);
  assert.equal(evaluate(92).wrong, 0);
  assert.equal(evaluate(92).minutes, 88);
});

test("Resuming a lesson preserves the path and weekly pace, including older backups", () => {
  const valid = {
    lessons: ["model-1"],
    labs: [],
    cases: [],
    paths: ["core"],
    cards: [],
  };
  const old = hydrate({ last: "model-1" }, valid);
  assert.equal(old.pace, 3);
  assert.equal(old.lessonMode, "");
  const current = hydrate(
    { last: "model-1", lessonMode: "core", path: "core", pace: 1 },
    valid,
  );
  assert.equal(current.lessonMode, "core");
  assert.equal(current.pace, 1);
  const invalid = hydrate(
    { last: "invalid", lessonMode: "start", pace: -2 },
    valid,
  );
  assert.equal(invalid.lessonMode, "");
  assert.equal(invalid.pace, 3);
});
