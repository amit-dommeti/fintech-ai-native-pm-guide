import { evaluate, messages, clears } from "../core/eval.mjs?v=da9901028725";
import { tests, checks, base, inspect } from "../core/policy.mjs?v=da9901028725";
import { download } from "../core/desk.mjs?v=da9901028725";

// The changed label affects the decision, but it cannot change the queue size.
export function stressVerdict(cutoff) {
  const base = evaluate(cutoff);
  if (base.auto === 0)
    return "Hold. Reviewing every message catches the new error but takes 200 minutes. No cutoff meets both targets.";
  return (
    "Hold. Messages sent to the wrong team rise from " +
    base.wrong +
    " to " +
    (base.wrong + 1) +
    ". Review time stays at " +
    base.minutes +
    " minutes. No cutoff meets both targets."
  );
}

export function routing(el, { threshold = 80, complete = () => {} } = {}) {
  let cutoff = threshold;
  // Reorder for a ten by ten board without placing errors in score order.
  const ordered = messages.map(
    (_, i) => messages[(i * 37 + 7) % messages.length],
  );
  el.innerHTML = `<div class="routing large">
  <div class="row"><span class="kicker"><i class="lamp"></i> Sorting messages</span><span class="mono subtle">100 messages</span></div>
  <h2>Can you meet both goals?</h2>
  <p>Each mark is one message. Set the minimum score for AI to send it automatically. Get <b>every message to the right team</b> with <b>90 minutes or less</b> of staff time.</p>
  <div class="instrument">
   <div class="pixels" aria-hidden="true">${ordered.map(() => "<i></i>").join("")}</div>
   <dl><div><dt><i class="dot correct"></i>Right team</dt><dd data-n="correct"></dd></div>
    <div><dt><i class="dot wrong"></i>Wrong team</dt><dd data-n="wrong"></dd></div>
    <div><dt><i class="dot review"></i>Human review</dt><dd data-n="review"></dd></div>
    <div><dt>Review time</dt><dd data-n="minutes"></dd></div></dl>
  </div>
  <div class="slide"><label for="cutoff">Score cutoff</label><input id="cutoff" type="range" min="70" max="100" step="1" value="${cutoff}"><output for="cutoff"></output></div>
  <div class="verdict" role="status"></div>
  <button class="minor" id="compare" type="button" hidden></button>
  <div class="row presets"><button data-level="80">Reset to 80</button><button data-level="92">Try 92</button><button data-level="99">Try 99</button></div>
  <p class="one-message" aria-live="polite"></p>
 </div><div class="deep">
   <p class="kicker">Behind the numbers</p><h2>Which messages did AI get wrong?</h2>
   <p>Routing means choosing a team. A score ranks AI’s suggestions. A score of 91 doesn’t guarantee a 91% chance of being right. Each message below the cutoff takes a person two minutes to check.</p>
   <div class="rundown"></div>
   <div class="misses"></div>
   <details><summary>How the sample works</summary><p>These 100 hand-labeled examples are synthetic. Two have each score from 70 to 98 and 42 have score 99. Six predictions are wrong in the original sample and seven in the stress test. Each square represents one example. Review time excludes queueing. A reviewed message leaves the automatic group, so it no longer counts toward that group’s accuracy.</p></details>
   <h3>Would you turn this on for customers?</h3>
   <p>Even a perfect run here leaves uncertainty. Compare against fresh labeled messages before expanding access. A new high-scoring mistake can change the decision.</p>
   <label class="tick"><input type="checkbox" id="shift"> Make one high-scoring suggestion wrong (score 99)</label>
   <p id="shift-result"></p>
   <button class="action" id="run-export">Download decision memo ↓</button>
 </div>`;
  const $ = (s) => el.querySelector(s);
  const cells = [...el.querySelectorAll(".pixels i")];
  let memo = "";
  function refresh(touched) {
    const stress = $("#shift")?.checked;
    const data = stress
      ? messages.map((m) =>
          m.id === 100
            ? {
                ...m,
                wrong: true,
                example: [
                  "A transfer I did not approve just appeared.",
                  "Transfer history",
                  "Account safety",
                ],
              }
            : m,
        )
      : messages;
    const r = evaluate(cutoff, data),
      ok = clears(r);
    for (const node of el.querySelectorAll("[data-n]"))
      node.textContent =
        r[node.dataset.n] + (node.dataset.n === "minutes" ? " min" : "");
    cells.forEach((cell, index) => {
      const m = data[ordered[index].id - 1];
      cell.className =
        m.score < cutoff ? "review" : m.wrong ? "wrong" : "correct";
    });
    $("output").textContent = cutoff;
    $("#cutoff").style.setProperty("--fill", ((cutoff - 70) / 30) * 100 + "%");
    let verdict;
    if (stress) verdict = stressVerdict(cutoff);
    else if (ok) verdict = "Both targets met on this sample.";
    else if (r.wrong)
      verdict = `${r.wrong} message${r.wrong === 1 ? " goes" : "s go"} to the wrong team. Raise the cutoff for more human review.`;
    else verdict = `${r.minutes - 90} minutes over budget. Lower the cutoff.`;
    $(".verdict").classList.toggle("pass", ok);
    $(".verdict").textContent = verdict;
    if (ok && touched) complete("eval");
    const watched = data.find((m) => m.score === 91 && m.wrong);
    $(".one-message").innerHTML =
      `<b>Follow the withdrawal report · ${watched.score}</b>${watched.score < cutoff ? "A person checks this message before it goes out. That takes two minutes." : "AI sends it to Cash access. The customer reported a withdrawal they never made, so Account safety should see it."}`;
    $("#compare").hidden = !stress && !ok;
    $("#compare").textContent = stress
      ? "Restore the original sample"
      : "Test a score-99 mistake →";
    const acc = r.auto ? r.accuracy.toFixed(1) + "%" : "—";
    $(".rundown").innerHTML =
      `<b>${r.auto} automated</b><b>${acc} accuracy</b><b>${r.minutes} / 90 min</b>`;
    $(".misses").innerHTML = data
      .filter((m) => m.wrong)
      .sort((a, b) => b.score - a.score)
      .map(
        (m) =>
          `<div><span class="mono">${m.score}</span><div>“${m.example[0]}”<small>AI picked ${m.example[1]} · Needed ${m.example[2]}</small></div><b class="${m.score < cutoff ? "held" : ""}">${m.score < cutoff ? "Review" : "Wrong team"}</b></div>`,
      )
      .join("");
    $("#shift-result").textContent = stress
      ? "No score meets both targets. Even at 99, AI sends the new message to the wrong team. At 100, review takes 200 minutes. Try a separate check for reports of theft."
      : "The original examples are in use. Try adding one serious mistake before deciding.";
    memo = [
      "# Routing decision",
      "Synthetic exercise · " + (stress ? "High-score failure" : "Base sample"),
      "Score cutoff " + cutoff,
      r.correct +
        " correct and " +
        r.wrong +
        " incorrect of " +
        r.auto +
        " automatic routes (" +
        acc +
        " accuracy).",
      r.review +
        " manual reviews at 2 minutes each = " +
        r.minutes +
        " minutes.",
      verdict,
      stress
        ? "Test a separate escalation rule for unauthorized activity on a fresh sample. Measure missed reports and total review time."
        : ok
          ? "Try fresh examples with known answers before sending any customer messages automatically."
          : "Hold the change. Investigate errors and staffing before retesting.",
      "The sample cannot establish production safety.",
    ].join("\n\n");
  }
  $("#cutoff").oninput = (e) => {
    cutoff = Number(e.target.value);
    refresh(true);
  };
  for (const b of el.querySelectorAll("[data-level]"))
    b.onclick = () => {
      cutoff = Number(b.dataset.level);
      $("#cutoff").value = cutoff;
      if (cutoff === 80) $("#shift").checked = false;
      refresh(true);
    };
  $("#shift").onchange = () => refresh(true);
  $("#compare").onclick = () => {
    $("#shift").checked = !$("#shift").checked;
    refresh(true);
    if ($("#compare").hidden) $("#cutoff").focus();
  };
  $("#run-export").onclick = () => download("routing-decision.md", memo);
  // A shared answer is a preview until the reader tries a setting.
  refresh(false);
}

export function policy(el, complete) {
  el.innerHTML = `<div class="two-col"><div class="sheet"><span class="kicker">One-time order</span><h2>What did the buyer approve?</h2><p>One order, A7, at Pine Goods. Up to $50 USD at the saved delivery point. Approval expires after 15 minutes. The original basket costs $42.</p>
 <p>Some checks are missing. Inspect the mismatches and enable the rules needed to pass every case.</p>
 <fieldset><legend>Rules in use</legend>${Object.entries(checks)
   .map(
     ([name, text]) =>
       `<label class="tick"><input type="checkbox" value="${name}" ${name === "live" ? "checked" : ""}>${text}</label>`,
   )
   .join("")}</fieldset>
 <button class="minor" id="restart">Reset rules</button></div><div class="sheet"><div class="row"><h2>Order tests</h2><b id="count" role="status"></b></div><div id="fixtures"></div><p class="subtle">Ready means this simulation would accept the request. Replay returns an existing result. Neither action places an order.</p></div></div>`;
  const boxes = [...el.querySelectorAll("input")];
  function run() {
    const enabled = boxes.filter((b) => b.checked).map((b) => b.value);
    let n = 0;
    el.querySelector("#fixtures").innerHTML = tests
      .map(([name, patch, expected]) => {
        const [result, explanation] = inspect({ ...base, ...patch }, enabled);
        const ok = result === expected;
        n += Number(ok);
        return `<details class="fixture ${ok ? "held" : ""}"><summary>${name}<b>${ok ? "✓" : "×"} ${result}</b></summary><p>Expected ${expected}. ${explanation}.</p></details>`;
      })
      .join("");
    el.querySelector("#count").textContent =
      n + " / " + tests.length + " passed";
    if (n === tests.length) complete("policy");
  }
  for (const b of boxes) b.onchange = run;
  el.querySelector("#restart").onclick = () => {
    for (const b of boxes) b.checked = b.value === "live";
    run();
  };
  run();
}
