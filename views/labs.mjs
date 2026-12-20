import { evaluate, messages, clears } from "../core/eval.mjs?v=0a40cd79172f";
import { tests, checks, base, inspect } from "../core/policy.mjs?v=0a40cd79172f";
import { download } from "../core/desk.mjs?v=0a40cd79172f";

// The changed label affects the decision, but it cannot change the queue size.
export function stressVerdict(cutoff) {
  const base = evaluate(cutoff);
  if (base.auto === 0)
    return "Hold. Reviewing every message catches the new error but takes 200 minutes. No cutoff meets both targets.";
  return (
    "Hold. Misroutes rise from " + base.wrong + " to " + (base.wrong + 1) +
    ". Review time stays at " + base.minutes + " minutes. No cutoff meets both targets."
  );
}

export function routing(
  el,
  { small = false, threshold = 80, complete = () => {} } = {},
) {
  let cutoff = threshold;
  // Reorder for a ten by ten board without placing errors in score order.
  const ordered = messages.map(
    (_, i) => messages[(i * 37 + 7) % messages.length],
  );
  el.innerHTML = `<div class="routing ${small ? "mini" : "large"}">
  <div class="row"><span class="kicker"><i class="lamp"></i> Routing simulator</span><span class="mono subtle">100 messages</span></div>
  <h2>When should AI step aside?</h2>
  <p>A model routes card support requests. Find a score cutoff with <b>zero misroutes</b> and <b>90 minutes</b> or less of human review.</p>
  <div class="instrument">
   <div class="pixels" aria-hidden="true">${ordered.map(() => "<i></i>").join("")}</div>
   <dl><div><dt><i class="dot correct"></i>Correct routes</dt><dd data-n="correct"></dd></div>
    <div><dt><i class="dot wrong"></i>Misroutes</dt><dd data-n="wrong"></dd></div>
    <div><dt><i class="dot review"></i>Human review</dt><dd data-n="review"></dd></div>
    <div><dt>Review time</dt><dd data-n="minutes"></dd></div></dl>
  </div>
  <div class="slide"><label for="cutoff">Score cutoff</label><input id="cutoff" type="range" min="70" max="100" step="1" value="${cutoff}"><output for="cutoff"></output></div>
  <div class="verdict" role="status"></div>
  ${small ? "" : '<button class="minor" id="compare" type="button" hidden></button>'}
  ${small ? '<a class="textlink" id="go-lab">Inspect the decisions <span>↗</span></a>' : '<div class="row presets"><button data-level="80">Reset to 80</button><button data-level="92">Try 92</button><button data-level="99">Try 99</button></div>'}
 </div>${
   small
     ? ""
     : `<div class="deep">
   <p class="kicker">Model review</p><h2>Inspect the misses</h2>
   <p>The score is a ranking signal. Messages scoring at or above the cutoff route automatically. A person handles the rest in two minutes each.</p>
   <div class="rundown"></div>
   <div class="misses"></div>
   <details><summary>How the sample works</summary><p>These 100 hand-labeled examples are synthetic. Two have each score from 70 to 98 and 42 have score 99. Six predictions are wrong in the original sample and seven in the stress test. Each square represents one example. Review time excludes queueing. A reviewed message leaves the automatic group, so it no longer counts toward that group’s accuracy.</p></details>
   <h3>What would you ship?</h3>
   <p>Even a perfect run here leaves uncertainty. Compare against fresh labeled messages before expanding access. A new high-scoring mistake can change the decision.</p>
   <label class="tick"><input type="checkbox" id="shift"> Reclassify one score-99 prediction as a serious miss</label>
   <p id="shift-result"></p>
   <button class="action" id="run-export">Download decision memo ↓</button>
 </div>`
 }`;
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
      verdict = `${r.wrong} misroute${r.wrong === 1 ? "" : "s"}. Raise the cutoff.`;
    else verdict = `${r.minutes - 90} minutes over budget. Lower the cutoff.`;
    $(".verdict").classList.toggle("pass", ok);
    $(".verdict").textContent = verdict;
    if (ok && touched) complete("eval");
    if (small) {
      $("#go-lab").href = "#lab/eval/" + cutoff;
      return;
    }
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
          `<div><span class="mono">${m.score}</span><div>“${m.example[0]}”<small>Predicted ${m.example[1]} · Expected ${m.example[2]}</small></div><b class="${m.score < cutoff ? "held" : ""}">${m.score < cutoff ? "Review" : "Misroute"}</b></div>`,
      )
      .join("");
    $("#shift-result").textContent = stress
      ? "No score meets both targets. Even 99 routes the new error. At 100, review takes 200 minutes. Add a separate escalation rule or rethink the workflow."
      : "The base sample still applies. Try a change in the mix before committing to a rollout.";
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
          ? "Shadow the policy on fresh labels before routing real tickets."
          : "Hold the change. Investigate errors and staffing before retesting.",
      "The sample cannot establish production safety.",
    ].join("\n\n");
  }
  $("#cutoff").oninput = (e) => {
    cutoff = Number(e.target.value);
    refresh(true);
  };
  if (!small) {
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
  }
  refresh(!small);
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
