import { firstSteps } from "../content/basics.mjs?v=da9901028725";
import { escapeText as e } from "../core/desk.mjs?v=da9901028725";
import { messages } from "../core/eval.mjs?v=da9901028725";

export function firstDecision(el) {
  const [note, guess, answer] = messages.find(
    (m) => m.score === 91 && m.wrong,
  ).example;
  el.innerHTML = `<div class="dispatch">
    <div class="row"><span class="kicker"><i class="lamp"></i> Try one decision</span><span class="mono subtle">Sample inbox</span></div>
    <h2>Who should help this customer?</h2>
    <div class="letter"><div class="sender"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="3"/><path d="m3 6 9 7 9-7"/></svg>Customer message</div><blockquote>“${e(note)}”</blockquote></div>
    <p>AI suggests the <b>${e(guess)}</b> team. That team helps people get cash from an ATM. Which team would you pick?</p>
    <div class="picks" role="group" aria-label="Choose a support team">
    ${[guess, answer].map((name, i) => `<button type="button" aria-pressed="false" class="pick"><b>${i ? "B" : "A"}</b>${e(name)}</button>`).join("")}</div>
    <div class="dispatch-result" role="status"><b>Routing</b> means choosing the team that should get a message. A wrong guess could delay urgent help.</div>
    <a href="#lab/eval" class="textlink">Try sorting 100 messages <span>↗</span></a>
  </div>`;
  const picks = [...el.querySelectorAll(".pick")];
  const out = el.querySelector(".dispatch-result");
  picks.forEach(
    (button, i) =>
      (button.onclick = () => {
        picks.forEach((b) =>
          b.setAttribute("aria-pressed", String(b === button)),
        );
        out.className = "dispatch-result " + (i ? "right-pick" : "wrong-pick");
        out.innerHTML = i
          ? "<b>Account safety is the right call.</b> “Isn’t mine” signals a possible theft. As PM, you can ask for a human check when AI misses a warning like this."
          : "<b>Look at “isn’t mine.”</b> The customer says they never took out that cash. Account safety should investigate. Try that team.";
      }),
  );
}

export function startIndex(id) {
  const i = firstSteps.findIndex((s) => s.lesson === id);
  return i < 0 ? 0 : i;
}
export function startPage(el, id) {
  const index = startIndex(id),
    step = firstSteps[index],
    next = firstSteps[index + 1];
  el.innerHTML = `<section class="first">
    <div class="page-head"><div class="kicker">Start here · The PM’s job</div>
    <h1>What does an AI‑native PM do?</h1>
    ${index === 0 ? "<p>An AI-native product manager designs a product around what AI can do for a customer. You choose the problem, set limits and test how the product handles mistakes.</p>" : ""}</div>
    <div class="steps" aria-label="Five product decisions">${firstSteps.map((s, i) => `<a href="#start/${s.lesson}" ${i === index ? 'aria-current="step"' : ""}><span>0${i + 1}</span>${e(s.name)}</a>`).join("")}</div>
    <div class="starter-grid"><section class="first-copy"><div class="kicker">Decision 0${index + 1} / 05 · ${e(step.name)}</div>
    <h2>${e(step.title)}</h2><p>${e(step.idea)}</p>
    <div class="principle"><b>What you own</b><p>${e(step.takeaway)}</p></div>
    <a href="#lesson/${step.lesson}/start" class="textlink">Explore the full lesson →</a></section>
    <section class="sheet scenario"><div class="kicker"><i class="lamp"></i> Try it · A support inbox</div><p>${e(step.example)}</p>
    <h3>${e(step.ask)}</h3>
    ${step.choices.map(([text], i) => `<button class="pick" type="button" aria-pressed="false"><b>${i ? "B" : "A"}</b>${e(text)}</button>`).join("")}
    <div class="coach" role="status"></div>
    <div class="row"><a href="#lessons/core" class="textlink">PM essentials</a>
    <a class="action" href="${next ? "#start/" + next.lesson : "#lab/eval"}">${next ? "Next decision" : "Try the lab"} →</a></div>
    </section></div>
    <div class="basics-end"><b>Where to go next</b> <span>Explore the <a href="#lessons/core">PM essentials</a> at your own pace. Lessons marked <b>Deep dive</b> are optional.</span> <a href="#reference">Glossary →</a></div>
    </section>`;
  const opts = [...el.querySelectorAll(".pick")];
  const note = el.querySelector(".coach");
  opts.forEach(
    (opt, i) =>
      (opt.onclick = () => {
        opts.forEach((other) =>
          other.setAttribute("aria-pressed", String(other === opt)),
        );
        note.className =
          "coach " + (i === step.best ? "right-pick" : "wrong-pick");
        note.innerHTML = `<b>${i === step.best ? "Why this works" : "What to reconsider"}</b><p>${e(step.choices[i][1])}</p>`;
      }),
  );
}
