import { firstDecision, startPage } from "./views/basics.mjs?v=da9901028725";
import {
  firstSteps,
  everydayTerms,
  chapterWhy,
  matchesTerm,
} from "./content/basics.mjs?v=da9901028725";
import { labIntros } from "./content/lab-intros.mjs?v=da9901028725";
import { caseIntros } from "./content/case-intros.mjs?v=da9901028725";
import { walk } from "./views/walk.mjs?v=da9901028725";
import {
  lessons,
  chapters,
  cards,
  labs,
  references,
} from "./content/catalog.mjs?v=da9901028725";
import { cases } from "./content/cases.mjs?v=da9901028725";
import {
  hydrate,
  key,
  fresh,
  dueCards,
  schedule,
  findLessons,
  forTrack,
  plan,
  download,
  escapeText as esc,
} from "./core/desk.mjs?v=da9901028725";
import { plate } from "./views/plates.mjs?v=da9901028725";
import { routing, policy } from "./views/labs.mjs?v=da9901028725";
import { renderExperiment } from "./views/experiments.mjs?v=da9901028725";
import { renderCases } from "./views/cases.mjs?v=da9901028725";
import { renderBrief } from "./views/brief.mjs?v=da9901028725";

const $ = (s) => document.querySelector(s);
const main = $("#main");
const num = (i) => String(i).padStart(2, "0");
const valid = {
  lessons: lessons.map((l) => l.id),
  labs: labs.map((l) => l[0]),
  cases: cases.map((c) => c.id),
  cards: cards.map((c) => c.id),
  paths: ["core", ...chapters.map((c) => c[0])],
};
const tally = (kind, ids) =>
  ids.filter((id) => state[kind].includes(id)).length;
const title = "Fintech AI Native PM Guide";
const track = (l) => l.id.split("-")[0];
const chapter = (l) => chapters.find((c) => c[0] === track(l));
let state = fresh(),
  cleanup;
function warn() {
  $("#notice").textContent =
    "Browser storage unavailable. Your progress lasts for this tab. You can still download a backup.";
}
try {
  state = hydrate(JSON.parse(localStorage.getItem(key)), valid);
} catch {
  warn();
}
function progress() {
  const label = state.lessons.length + " of " + lessons.length + " lessons";
  $("#progress").setAttribute(
    "aria-label",
    "Progress and saved lessons, " + label,
  );
  $(".ring").style.setProperty(
    "--arc",
    (state.lessons.length / lessons.length) * 360 + "deg",
  );
  $("#progress-label").textContent = state.lessons.length ? label : "Progress";
}
function save() {
  try {
    localStorage.setItem(key, JSON.stringify(state));
  } catch {
    warn();
  }
  progress();
}
function complete(group, id) {
  if (!valid[group].includes(id) || state[group].includes(id)) return;
  state[group].push(id);
  save();
}
const block = (tag, name, why = "") =>
  `<div class="page-head"><div class="kicker">${tag}</div><h1>${name}</h1>${why ? "<p>" + why + "</p>" : ""}</div>`;
const words = (text) =>
  text
    .split("\n\n")
    .map((s) =>
      s.includes("\n")
        ? `<pre><code>${esc(s)}</code></pre>`
        : `<p>${esc(s)}</p>`,
    )
    .join("");
const essentials = forTrack(lessons, "core");
const badge = (l) => (l.level === "core" ? "PM essential" : "Deep dive");
const lessonLink = (l, mode) =>
  `<a class="reading" href="#lesson/${l.id}${mode === "core" ? "/core" : ""}"><span class="index">${state.lessons.includes(l.id) ? "✓" : num(lessons.indexOf(l) + 1)}</span><div><span class="topic">${esc(l.topic)} <span>· ${badge(l)}</span></span><strong>${esc(l.title)}</strong><p>${esc(l.intro)}</p></div><span class="right">${state.marks.includes(l.id) ? "★ " : ""}→</span></a>`;
const sources = (ref) =>
  references[ref]
    .map(
      ([name, url]) =>
        `<a class="ref" rel="noopener noreferrer" target="_blank" href="${url}">${name} ↗</a>`,
    )
    .join("");
function home() {
  const last = lessons.find((l) => l.id === state.last);
  const resume = last && !state.lessons.includes(last.id) ? last : null;
  main.innerHTML = `<section class="cover">
 <div class="lead"><div class="kicker"><span class="rule"></span> A field guide by Amit Dommeti</div>
  <h1>Fintech <em>AI Native</em><br>PM Guide</h1>
  <p>What does a product manager do when AI is part of the product? Learn where it can help, what it can get wrong and when a person should step in.</p>
  <div class="buttons"><a class="action" href="#start">Start with the basics <span>→</span></a><a class="minor" href="#lessons/core">PM essentials</a></div>
  <div class="figures"><a href="#lessons"><b>${lessons.length}</b> lessons</a><a href="#labs"><b>${labs.length}</b> live labs</a><a href="#cases"><b>${cases.length}</b> cases</a></div>
  ${resume ? `<a class="textlink resume" href="#lesson/${resume.id}${state.lessonMode ? "/" + state.lessonMode : ""}">Resume · ${esc(resume.topic)} →</a>` : ""}
 </div><div class="preview"></div>
 </section>
 <section class="collection"><div class="row"><h2>Explore the chapters</h2><a class="textlink" href="#lessons">All lessons →</a></div>
 <div class="tiles">${chapters.map(([id, name, why], i) => `<a href="#lessons/${id}" class="tile tone${i}"><div class="banner"><span>CH. ${num(i + 1)}</span>${plate(i)}<span>↗</span></div><div class="description"><h3>${name}</h3><p>${why}</p></div></a>`).join("")}</div>
 </section><section class="afterword"><div><span class="kicker">From practice to a product brief</span><h2>Write down the launch decision.</h2><p>Choose a worked example. Explain your choice, name a reason to stop and export a short plan for your team.</p></div><a class="action" href="#brief">Build a brief →</a></section>
 <p class="ethics">All examples are fictional. Simulations use fixed rules and sample data. No live financial actions, model requests or accounts.</p>`;
  firstDecision($(".preview"));
}

function library(filter) {
  const selected = valid.paths.includes(filter) ? filter : "all";
  const shown = forTrack(lessons, selected);
  main.innerHTML =
    block(
      "The curriculum",
      selected === "core" ? "PM essentials" : "Lessons",
      selected === "core"
        ? "Start with these " +
            essentials.length +
            " lessons on everyday product decisions. The optional deep dives stay in the full collection."
        : "Each lesson opens with the big idea and why it matters. Choose PM essentials for the shorter path, or include deep dives for technical detail.",
    ) +
    `
 <div class="columns lesson-library"><aside class="rail"><button class="chapter-toggle" aria-expanded="false" aria-controls="chapter-list">${selected === "all" ? "All lessons" : selected === "core" ? "PM essentials" : chapters.find(([key]) => key === selected)[1]} <span>Browse chapters ＋</span></button><div id="chapter-list"><a href="#start">New to AI? Start here ↗</a><a class="${selected === "core" ? "active" : ""}" href="#lessons/core">PM essentials <span>${tally(
   "lessons",
   essentials.map((l) => l.id),
 )}/${essentials.length}</span></a><a class="${selected === "all" ? "active" : ""}" href="#lessons">All lessons <span>36</span></a>${chapters
   .map(
     ([id, n], i) =>
       `<a href="#lessons/${id}" class="${selected === id ? "active" : ""}">${num(i + 1)} · ${n}<span>${tally(
         "lessons",
         valid.lessons.filter((k) => k.startsWith(id)),
       )}/6</span></a>`,
   )
   .join("")}<a href="#progress">Saved &amp; study plan ↗</a></div></aside>
 <section><label for="filter" class="sr">Filter these lessons</label><input type="search" id="filter" placeholder="Filter by topic, concept or term"><div id="listed"></div></section></div>`;
  const toggle = $(".chapter-toggle");
  toggle.onclick = () => {
    const open = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!open));
    toggle.querySelector("span").textContent = open
      ? "Browse chapters ＋"
      : "Close −";
  };
  function list() {
    const hits = findLessons(shown, $("#filter").value);
    $("#listed").innerHTML =
      chapters
        .map(([id, n]) => {
          const matches = hits.filter((l) => track(l) === id);
          return matches.length
            ? `<h2 class="section-title">${n}</h2><p class="chapter-why">${esc(chapterWhy[id])}</p>` +
                matches.map((l) => lessonLink(l, selected)).join("")
            : "";
        })
        .join("") ||
      "<p>No matches in this selection. Clear the filter or try another chapter.</p>";
  }
  $("#filter").oninput = list;
  list();
}
function lesson(l, mode) {
  const isCore = mode === "core" && l.level === "core";
  const isStarter =
    mode === "start" && firstSteps.some((s) => s.lesson === l.id);
  const order = isCore ? essentials : lessons;
  const after = order[order.indexOf(l) + 1];
  const back = isStarter
    ? "#start/" + l.id
    : isCore
      ? "#lessons/core"
      : "#lessons/" + track(l);
  const i = lessons.indexOf(l);
  const [unit, group] = chapter(l);
  state.last = l.id;
  state.lessonMode = isCore ? "core" : isStarter ? "start" : "";
  save();
  const lab = labs.find((v) => v[0] === l.lab);
  const related = order.filter((k) => track(k) === unit);
  main.innerHTML = `<div class="crumbs row"><a href="${back}">← ${isStarter ? "Start here" : isCore ? "PM essentials" : group}</a><button id="bookmark"></button></div>
 <div class="columns read"><article class="lesson-copy"><div class="kicker">${isCore ? "PM essentials · " + num(order.indexOf(l) + 1) + " / " + order.length : "Lesson " + num(i + 1) + " / 36 · " + badge(l)}</div><h1>${esc(l.topic)}</h1><p class="deck">${esc(l.intro)}</p>
 <div class="impact"><b>Why it matters</b><p>${esc(l.why)}</p></div>
 <div class="in-practice"><span class="kicker">In practice</span><h2>${esc(l.title)}</h2></div>
 <div class="walk"></div><div class="terms">${l.terms.map(([n, d]) => `<details><summary>${esc(n)}</summary><p>${esc(d)}</p></details>`).join("")}</div>
 ${l.sections.map((s, j) => `<section><h2><small>${num(j + 1)}</small>${esc(s.heading)}</h2>${words(s.body)}</section>`).join("")}
 <section class="worked"><span class="kicker">Worked example</span><h2>${esc(l.example.title)}</h2>${words(l.example.body)}</section>
 <section id="decision"><span class="kicker">Check your judgment</span><h2>${esc(l.question)}</h2>
 ${l.choices.map((choice, n) => `<button class="option" aria-pressed="false"><span>${"ABC"[n]}</span>${esc(choice.label)}</button>`).join("")}
 <div id="why" role="status"></div></section>
 <section class="task"><span class="kicker">Try it yourself</span>${words(l.exercise)}<details><summary>Compare with a worked solution</summary>${words(l.solution)}</details></section>
 <section><h3>Further reading</h3>${sources(unit)}</section>
 <div class="buttons"><a class="minor" href="#lab/${l.lab}">Related lab →</a><a class="action" href="${isStarter ? back : after ? "#lesson/" + after.id + (isCore ? "/core" : "") : "#review"}">${isStarter ? "Back to the walkthrough" : after ? (isCore ? "Next essential" : "Next lesson") : "Review cards"} →</a></div>
 </article>
 <aside class="rail curriculum"><div class="kicker">${group}</div>${related.map((k) => `<a class="${k === l ? "active" : ""}" href="#lesson/${k.id}${isCore && k.level === "core" ? "/core" : ""}">${esc(k.topic)}<span>${state.lessons.includes(k.id) ? "✓" : ""}</span></a>`).join("")}
 <div class="read-status" role="status"></div>
 <a href="#lab/${lab[0]}" class="link-lab">Lab · ${lab[1]} ↗</a>
 <a href="#review">Review cards →</a></aside></div>`;
  walk($(".walk"), l.id);
  const mark = $("#bookmark");
  function marked() {
    const on = state.marks.includes(l.id);
    mark.setAttribute("aria-pressed", on);
    mark.textContent = on ? "★ Saved" : "☆ Save lesson";
  }
  function notice() {
    $(".read-status").textContent = state.lessons.includes(l.id)
      ? "✓ Completed · 2 review cards unlocked"
      : "Answer the check correctly to unlock two review cards.";
  }
  marked();
  notice();
  mark.onclick = () => {
    state.marks = state.marks.includes(l.id)
      ? state.marks.filter((v) => v !== l.id)
      : [...state.marks, l.id];
    marked();
    save();
  };
  const choices = [...main.querySelectorAll(".option")];
  choices.forEach(
    (b, n) =>
      (b.onclick = () => {
        const correct = n === l.answer;
        for (const k of choices) k.setAttribute("aria-pressed", k === b);
        $("#why").className = correct ? "good" : "try";
        $("#why").innerHTML =
          `<strong>${correct ? "Correct. Two cards unlocked." : "Try another approach."}</strong> ${esc(l.choices[n].why)}`;
        if (correct) {
          complete("lessons", l.id);
          notice();
          $(".curriculum .active span").textContent = "✓";
        }
      }),
  );
}

function allLabs() {
  main.innerHTML =
    block(
      "Interactive experiments",
      "Labs",
      "Each lab is a practice version of a real decision. Read the short introduction, try the suggested first move and see what changes. All numbers are simulated.",
    ) +
    `<div class="lab-list">${labs.map(([id, n, why], i) => `<a href="#lab/${id}" class="lab-item tone${i}"><span class="index">${state.labs.includes(id) ? "✓" : num(i + 1)}</span><div><span class="topic">${esc(labIntros[id].topic)}</span><h2>${n}</h2><p>${esc(labIntros[id].intro)}</p></div><span class="right">↗</span></a>`).join("")}</div>`;
}
function labPage(lab, value) {
  const [id, n, , read] = lab;
  const index = labs.indexOf(lab);
  const info = labIntros[id];
  main.innerHTML =
    `<div class="crumbs row"><a href="#labs">← All labs</a><span id="solved" role="status"></span></div>` +
    `<div class="lab-start"><div class="kicker">Lab ${num(index + 1)} / 06 · ${esc(info.topic)}</div><h1>${esc(n)}</h1>
    <div class="lab-lead">${[
      ["The idea", info.intro],
      ["Why it matters", info.why],
      ["Try this first", info.start],
    ]
      .map(([a, b]) => `<div><b>${a}</b><p>${esc(b)}</p></div>`)
      .join("")}</div></div>` +
    `<div id="lab" class="${id === "eval" ? "two-col routing-grid" : ""}"></div>
 <div class="row bottom"><a class="textlink" href="#lesson/${read}">Read the lesson →</a><a class="textlink" href="#brief">Build a brief →</a><a class="textlink" href="#lab/${labs[(index + 1) % labs.length][0]}">Next lab →</a></div>`;
  const show = () =>
    ($("#solved").textContent = state.labs.includes(id)
      ? id === "eval"
        ? "✓ Original sample solved"
        : "✓ Completed once"
      : "Practice mode");
  show();
  const finish = (id) => {
    complete("labs", id);
    show();
  };
  if (id === "eval")
    routing($("#lab"), {
      threshold: /^(?:[7-9]\d|100)$/.test(value) ? Number(value) : 80,
      complete: finish,
    });
  else if (id === "policy") policy($("#lab"), finish);
  else return renderExperiment($("#lab"), { id, complete: finish });
}

function review() {
  const unlocked = cards.filter((c) => state.lessons.includes(c.lesson));
  let queue = dueCards(cards, state);
  let count = 0;
  const preview = unlocked.length === 0;
  if (preview) queue = cards.slice(0, 2);
  main.innerHTML =
    block(
      "Recall practice",
      "Review cards",
      preview
        ? "Try two preview cards. A correct lesson check adds that lesson’s cards to your schedule."
        : "Recall the answer before you flip. Known cards return in 1, 3, 7 and then 21 days. Missed cards return after the current set.",
    ) + '<section id="recall" class="sheet"></section>';
  const el = $("#recall");
  function flip() {
    const c = queue[0];
    if (!c) {
      el.innerHTML =
        '<h2>Set complete</h2><p role="status">' +
        (preview
          ? "Preview complete. Start a lesson to save your progress."
          : count +
            " reviewed this round. " +
            dueCards(cards, state).length +
            " due now.") +
        '</p><div class="buttons">' +
        (dueCards(cards, state).length
          ? '<button class="action" id="again">Practice missed cards</button>'
          : "") +
        '<a class="minor" href="#lessons">Choose a lesson →</a></div>';
      if ($("#again")) $("#again").onclick = review;
      return;
    }
    el.innerHTML = `<div class="row"><span class="kicker">${preview ? "Preview" : "Recall"} · ${queue.length} left</span><a href="#lesson/${c.lesson}">Lesson ↗</a></div>
  <h2>${esc(c.q)}</h2><button class="action" id="reveal">Reveal answer</button>
  <div hidden id="answer"><p>${esc(c.a)}</p><div class="buttons"><button class="minor">Review again</button><button class="action">Got it</button></div></div>`;
    $("#reveal").onclick = () => {
      $("#reveal").hidden = true;
      $("#answer").hidden = false;
      $("#answer button").focus();
    };
    el.querySelectorAll("#answer button").forEach(
      (b, i) =>
        (b.onclick = () => {
          if (!preview) {
            state.cards[c.id] = schedule(state.cards[c.id], i === 1);
            save();
          }
          count++;
          queue.shift();
          flip();
          $("#reveal")?.focus();
        }),
    );
  }
  flip();
}

function progressPage() {
  main.innerHTML =
    block(
      "Your study desk",
      "Progress & saved lessons",
      "Completion records and bookmarks live in this browser. You can carry them to another device with a backup.",
    ) +
    `<div class="summary-row">${[
      ["Lessons", state.lessons.length, 36],
      ["Labs", state.labs.length, 6],
      ["Cases", state.cases.length, cases.length],
      ["Cards due", dueCards(cards, state).length, state.lessons.length * 2],
    ]
      .map(([s, n, total]) => `<div><b>${n} / ${total}</b>${s}</div>`)
      .join("")}</div>
 <div class="two-col"><div><h2>Saved lessons</h2>${
   lessons
     .filter((l) => state.marks.includes(l.id))
     .map(lessonLink)
     .join("") || "<p>Save a lesson with the star at the top of its page.</p>"
 }
 <a href="#review" class="textlink">Practice review cards →</a>
 <h2 class="section-title">Backup</h2><div class="buttons"><button id="backup" class="minor">Export progress</button><label class="minor" for="restore">Load backup<input class="sr" type="file" id="restore" accept=".json"></label></div><div id="restore-out" role="status"></div><button class="textlink" id="erase">Reset progress</button></div>
 <section class="sheet"><h2>Build a reading plan</h2><label class="field">Track<select id="track"><option value="all">All chapters</option><option value="core">PM essentials</option>${chapters.map(([id, n]) => `<option value="${id}">${n}</option>`).join("")}</select></label>
 <label class="field">Lessons per week<select id="pace">${[1, 2, 3, 6].map((k) => `<option ${k === 3 ? "selected" : ""}>${k}</option>`).join("")}</select></label>
 <div id="weeks"></div></section></div>`;
  $("#backup").onclick = () =>
    download(
      "field-guide-progress.json",
      JSON.stringify({ version: 1, progress: state }, null, 2),
      "application/json",
    );
  $("#restore").onchange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    try {
      if (file.size > 150000) throw Error();
      const raw = JSON.parse(await file.text());
      if (
        raw.version !== 1 ||
        !["lessons", "labs", "cases", "marks"].every((g) =>
          Array.isArray(raw.progress?.[g]),
        )
      )
        throw Error();
      const next = hydrate(raw.progress, valid);
      $("#restore-out").innerHTML =
        `<p>This backup has ${next.lessons.length} lessons, ${next.labs.length} labs and ${next.cases.length} cases completed. Replace local progress?</p><button id="accept" class="action">Replace progress</button> <button id="cancel" class="minor">Cancel</button>`;
      $("#accept").onclick = () => {
        state = next;
        save();
        progressPage();
      };
      $("#cancel").onclick = progressPage;
    } catch {
      $("#restore-out").textContent =
        "Could not load this backup. Choose a valid progress file.";
    }
    e.target.value = "";
  };
  $("#erase").onclick = () => $("#reset-dialog").showModal();
  $("#track").value = state.path;
  $("#pace").value = String(state.pace);
  const update = () => {
    state.path = $("#track").value;
    state.pace = Number($("#pace").value);
    save();
    $("#weeks").innerHTML = plan(lessons, state.path, Number($("#pace").value))
      .map(
        (set, i) =>
          `<details><summary>Week ${i + 1} · ${set.filter((l) => state.lessons.includes(l.id)).length} of ${set.length} done</summary>${set.map((l) => lessonLink(l, state.path)).join("")}</details>`,
      )
      .join("");
  };
  $("#track").onchange = update;
  $("#pace").onchange = update;
  update();
}

function reference() {
  const terms = [
    ...everydayTerms.map(([n, d, id, aliases]) => ({
      n,
      d,
      aliases,
      l: lessons.find((l) => l.id === id),
    })),
    ...lessons.flatMap((l) => l.terms.map(([n, d]) => ({ n, d, l }))),
  ].sort((a, b) => a.n.localeCompare(b.n));
  main.innerHTML =
    block(
      "Desk reference",
      "Glossary & sources",
      "Open a term in context or explore background reading for each chapter. Calculations and scenarios are original teaching examples.",
    ) +
    `<div class="two-col"><section><label for="findterm" class="sr">Filter terms</label><input type="search" id="findterm" placeholder="Search ${terms.length} definitions"><div id="dictionary"></div></section>
 <aside class="sheet"><h2>Further reading</h2>${chapters.map(([id, n]) => `<h3>${n}</h3>${sources(id)}`).join("")}</aside></div>`;
  const update = () =>
    ($("#dictionary").innerHTML =
      terms
        .filter((t) =>
          matchesTerm([t.n, t.d, t.l.id, t.aliases], $("#findterm").value),
        )
        .map(
          (t) =>
            `<details><summary>${esc(t.n)}</summary><p>${esc(t.d)}</p><a class="textlink" href="#lesson/${t.l.id}">${esc(t.l.topic)} →</a></details>`,
        )
        .join("") || "<p>No matching term.</p>");
  $("#findterm").oninput = update;
  update();
}

const finder = $("#finder");
const query = $("#query");
function lookup() {
  const value = query.value.toLowerCase().trim();
  const entries = [
    ...everydayTerms,
    ...lessons.flatMap((l) =>
      l.terms.map(([name, definition]) => [name, definition, l.id]),
    ),
  ];
  const definitions = value
    ? entries
        .filter(
          (t) =>
            matchesTerm(t, value) &&
            ((t[0] + " " + (t[3] || "")).toLowerCase().includes(value) ||
              t[0].toLowerCase() === value),
        )
        .sort(
          (a, b) =>
            Number(b[0].toLowerCase() === value) -
            Number(a[0].toLowerCase() === value),
        )
        .slice(0, 2)
    : [];
  const matches = [
    ...(!value ||
    "ai native product manager pm basics start here".includes(value)
      ? [["start", "", "What does an AI-native PM do?"]]
      : []),
    ...labs
      .filter((l) =>
        [l[1], l[2], ...Object.values(labIntros[l[0]])]
          .join(" ")
          .toLowerCase()
          .includes(value),
      )
      .map((l) => ["lab", l[0], labIntros[l[0]].topic + " · " + l[1]]),
    ...findLessons(lessons, value).map((l) => [
      "lesson",
      l.id,
      l.topic + " · " + l.title,
    ]),
    ...cases
      .filter((c) =>
        [c.title, c.summary, caseIntros[c.id].topic, caseIntros[c.id].intro]
          .join(" ")
          .toLowerCase()
          .includes(value),
      )
      .map((c) => ["case", c.id, caseIntros[c.id].topic + " · " + c.title]),
  ];
  const quick = definitions
    .map(
      ([name, d, id]) =>
        `<a class="definition" href="#lesson/${id}"><span><b>${esc(name)}</b> · In plain English<br>${esc(d)}</span><span>→</span></a>`,
    )
    .join("");
  $("#results").innerHTML =
    quick +
      matches
        .map(
          ([type, id, n]) =>
            `<a href="#${type}${id ? "/" + id : ""}"><small>${type}</small>${esc(n)}</a>`,
        )
        .join("") ||
    "<p>Nothing matched. Try one term, such as “score” or “routing”.</p>";
  $("#results").scrollTop = 0;
}
function openSearch() {
  query.value = "";
  lookup();
  finder.showModal();
  query.focus();
}
$("#search").onclick = openSearch;
query.oninput = lookup;
query.onkeydown = (e) => {
  if (e.key === "Enter") $("#results a")?.click();
};
$("#results").onclick = (e) => {
  if (e.target.closest("a")) finder.close();
};
document
  .querySelectorAll(".close")
  .forEach((b) => (b.onclick = () => b.closest("dialog").close()));
$("#confirm").onclick = () => {
  state = fresh();
  save();
  $("#reset-dialog").close();
  render();
};
document.addEventListener("keydown", (e) => {
  if (
    e.target.matches("input,textarea,select,[contenteditable]") ||
    document.querySelector("dialog[open]")
  )
    return;
  if (
    (e.key === "/" && !e.metaKey && !e.ctrlKey) ||
    ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k")
  ) {
    e.preventDefault();
    openSearch();
  }
});
$(".skip").onclick = (e) => {
  e.preventDefault();
  main.focus();
};

function render() {
  cleanup?.();
  cleanup = null;
  finder.close();
  progress();
  let [view, id, v] = location.hash.slice(1).split("/");
  main.replaceChildren();
  const current =
    { case: "cases", lab: "labs", lesson: "lessons" }[view] || view;
  for (const a of document.querySelectorAll("nav a")) {
    if (a.hash === "#" + current) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  }
  if (view === "lesson" && valid.lessons.includes(id))
    lesson(
      lessons.find((l) => l.id === id),
      v,
    );
  else if (view === "start") startPage(main, id);
  else if (view === "lessons") library(id);
  else if (view === "labs") allLabs();
  else if (view === "lab" && valid.labs.includes(id))
    cleanup = labPage(
      labs.find((l) => l[0] === id),
      v,
    );
  else if (view === "cases" || view === "case")
    cleanup = renderCases(main, {
      id: valid.cases.includes(id) ? id : undefined,
      done: state.cases,
      complete: (i) => complete("cases", i),
    });
  else if (view === "brief") cleanup = renderBrief(main);
  else if (view === "reference") reference();
  else if (view === "review") review();
  else if (view === "progress") progressPage();
  else home();
  document.title =
    main.querySelector("h1") && view && view !== "home"
      ? main.querySelector("h1").textContent + " · " + title
      : title;
  window.scrollTo(0, 0);
  main.focus({ preventScroll: true });
}
window.addEventListener("hashchange", render);
render();
