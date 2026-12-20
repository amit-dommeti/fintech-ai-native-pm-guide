import {
  actions,
  bands,
  capacity,
  cohorts,
  economics,
  metrics,
  recovery,
  routes,
} from "../core/experiments.mjs?v=0a40cd79172f";

const usd = (n) =>
  (n < 0 ? "−" : "") + "$" + Math.abs(n).toLocaleString("en-US");
const rate = (n) => n.toFixed(1) + "%";
const pp = (n) => (n > 0 ? "+" : "") + n.toFixed(1) + " pp";
const badge = (text, yes) =>
  `<span class="xp-badge" data-hit="${yes}">${yes ? "✓" : "○"} ${text}</span>`;
const detail = (title, body) =>
  `<details class="xp-detail"><summary>${title}</summary>${body}</details>`;
function choices(name, title, items, column = false) {
  return `<fieldset class="xp-field"><legend>${title}</legend><div class="xp-choice ${column ? "xp-stack" : ""}">${items.map(([value, label, sub]) => `<button type="button" data-key="${name}" data-val="${value}" aria-pressed="false">${label}${sub ? `<small>${sub}</small>` : ""}</button>`).join("")}</div></fieldset>`;
}
const bar = (label, n, scale, v, tone = "") =>
  `<div class="xp-bar"><div><span>${label}</span><b>${v}</b></div><i><i class="${tone}" style="width:${(100 * n) / scale}%"></i></i></div>`;
const grid = (a, b) =>
  `<div class="xp-grid"><div class="xp-controls">${a}</div><div class="xp-result">${b}</div></div>`;
const num = (k, v) => `<div><small>${k}</small><strong>${v}</strong></div>`;

const capacityLab = {
  prompt:
    "Handle 36 million attempts in a 30-day month. Size the smallest pool for a sale, with 30% headroom and one worker offline.",
  initial: { millions: 36, peak: 2, workers: 2 },
  controls:
    `<label class="xp-volume">Monthly attempts <output data-value="millions"></output><input type="range" aria-label="Monthly attempts, millions" min="1" max="90" step="1" value="36" data-dial="millions"></label>` +
    choices("peak", "Peak load", [
      [2, "2×", "Typical"],
      [8, "8×", "Sale"],
      [15, "15×", "Viral"],
    ]) +
    `<div><small>Workers provisioned</small><div class="xp-step"><button type="button" data-delta="-1" aria-label="Remove a worker">−</button><output data-value="workers"></output><button type="button" data-delta="1" aria-label="Add a worker">+</button></div></div>
    <p>Each available worker sustains 50 attempts per second at the chosen latency target.</p>`,
  explain: detail(
    "Check the units",
    `<p>Divide monthly attempts by 2,592,000 seconds. Multiply the average by the peak factor, then by 1.30. Divide by 50, round up and add one worker for the outage. Displayed rates are rounded after sizing.</p><p>The exercise assumes one request per attempt. Measure retry bursts, model calls and downstream bottlenecks before using this in a real capacity plan.</p>`,
  ),
  update(state) {
    const { millions, workers, peak } = state;
    const { mean, surge, target, limit, minimum, solved } = capacity(state);
    const scale = Math.max(target, limit);
    const gap = limit - target;
    const note =
      gap < 0
        ? `${(-gap).toFixed(1)} attempts/s short`
        : `${gap.toFixed(1)} attempts/s spare`;
    return {
      solved,
      html: `<div class="xp-label">Throughput · attempts / second</div>
      ${bar("Monthly average", mean, scale, mean.toFixed(1), "xp-gray")}
      ${bar("Peak × " + peak, surge, scale, surge.toFixed(1), "xp-dark")}
      ${bar("Test target", target, scale, target.toFixed(1), "xp-accent")}
      ${bar("Capacity during outage", limit, scale, limit.toFixed(1), "xp-green")}
      <div class="xp-pool" aria-hidden="true">${Array.from({ length: workers }, (_, i) => `<span>${i === workers - 1 ? "×" : i + 1}</span>`).join("")}</div>
      <p>${workers - 1} online · 1 offline · <strong>${note}</strong></p>`,
      message:
        millions !== 36
          ? "Restore 36 million attempts for the challenge."
          : peak !== 8
            ? "Switch to the 8× sale spike."
            : workers < minimum
              ? "The remaining workers cannot absorb the test target. Add capacity."
              : workers > minimum
                ? "You have headroom to spare. Can you remove another worker?"
                : "Four workers cover the sale. With one offline, the other three can serve 150 attempts/s against a 144.4 target.",
    };
  },
};

const economicsLab = {
  prompt:
    "At $70 per avoided loss, prevent at least 60 losses and save $1,600 per month with at most 24 hours of review.",
  initial: { route: 0, coverage: 0, loss: 80 },
  controls:
    choices(
      "route",
      "Model route",
      routes.map((r, i) => [i, r.name, r.cents + "¢ per call"]),
    ) +
    choices(
      "coverage",
      "Share sent to reviewers",
      bands.map((n) => [n, n + "%"]),
    ) +
    choices("loss", "Value of an avoided loss", [
      [70, "$70", "Downside"],
      [80, "$80", "Base"],
      [100, "$100", "Upside"],
    ]) +
    `<p>Monthly replay of 20,000 orders with 120 preventable losses. Each order gets one model call. Reviewers take five minutes per case at $30 an hour.</p>`,
  explain: detail(
    "Check the replay assumptions",
    `<p>Losses prevented by the model and reviewers together, counted once per order. Each wider review band includes the earlier band. These counts come from a fictional labeled sample.</p>
    <table><thead><tr><th>Review</th>${bands.map((b) => `<th>${b}%</th>`).join("")}</tr></thead>
    <tbody>${routes.map((r) => `<tr><th>${r.name}</th>${r.blocks.map((n) => `<td>${n}</td>`).join("")}</tr>`).join("")}</tbody></table>
    <p>Monthly savings equal avoided losses in dollars less inference and review costs. Fixed costs, customer friction and wrongly stopped orders are outside this comparison. Check those separately before a pilot.</p>`,
  ),
  update(state) {
    const {
      net,
      avoided,
      prevents,
      inference,
      hours,
      reviews,
      payroll,
      solved,
    } = economics(state);
    const scale = Math.max(avoided, payroll, inference);
    return {
      solved,
      html: `<div class="xp-label">Monthly savings</div>
      <div class="xp-amount ${net < 0 ? "xp-negative" : ""}">${usd(net)}</div>
      ${bar(prevents + " prevented × " + usd(state.loss), avoided, scale, "+" + usd(avoided), "xp-green")}
      ${bar("Inference", inference, scale, usd(-inference), "xp-dark")}
      ${bar(reviews.toLocaleString("en-US") + " manual reviews", payroll, scale, usd(-payroll), "xp-accent")}
      <div class="xp-badges">${badge(prevents + " prevented", prevents >= 60)}${badge(hours.toFixed(1) + " hours", hours <= 24)}${badge(usd(net) + " saved", net >= 1600)}</div>
      <p>${state.loss === 70 ? "Downside scenario" : "Try the $70 downside scenario before deciding."}</p>`,
      message:
        state.loss !== 70
          ? "Set the loss value to $70 so the plan holds under the downside scenario."
          : hours > 24
            ? "Reviews exceed 24 hours. Target a smaller share."
            : prevents < 60
              ? "Too many losses slip through. Try a stronger route or review more orders."
              : net < 1600
                ? "The protection goal holds, but savings fall short. Check the price of a model call."
                : "Balanced with 1% review prevents 62 losses. The cheaper compact route saves slightly more here, but misses the protection goal.",
    };
  },
};

function splitMix(label, share) {
  return `<div class="xp-mix"><b>${label}</b><div><span style="width:${share}%">${share}%</span><span>${100 - share}%</span></div></div>`;
}
const metricsLab = {
  prompt:
    "Both customer groups improved, yet checkout conversion fell. Hold the earlier traffic mix fixed and explain the gap.",
  initial: { mix: "observed", answer: "" },
  controls:
    `<div class="xp-base"><small>Completed checkouts / starts</small>
    <table><thead><tr><th>Customer</th><th>Before</th><th>After</th></tr></thead>
    <tbody>${cohorts.map((g) => `<tr><th>${g.name}</th>${[g.old, g.recent].map(([n, d]) => `<td>${rate((n * 100) / d)}<small>${n.toLocaleString("en-US")} / ${d.toLocaleString("en-US")}</small></td>`).join("")}</tr>`).join("")}</tbody></table></div>` +
    choices("mix", "Weight both periods by", [
      ["observed", "Actual"],
      ["before", "Before"],
      ["after", "After"],
      ["equal", "50 / 50"],
    ]) +
    choices(
      "answer",
      "What do the data support?",
      [
        ["cause", "The redesign caused a lift."],
        ["traffic", "Traffic shifted toward first visits."],
        ["decline", "Both groups converted less often."],
      ],
      true,
    ),
  explain: detail(
    "Rebuild the comparison",
    `<p>Count each checkout start once. Check for completion within seven days and give each start the same observation window. Overall conversion is the sum of each group’s conversion multiplied by its share of starts.</p>
    <p>Use the earlier weights to isolate changes in group rates. The remaining difference comes from the shift in mix. Choosing later weights changes the split. Neither calculation proves what caused a change.</p>`,
  ),
  update(state) {
    const { shares, rates, delta, solved } = metrics(state.mix, state.answer);
    return {
      solved,
      html: `<div class="xp-label">Share of starts</div>
      <div class="xp-legend"><span>Repeat</span><span>First visit</span></div>
      ${splitMix("Before", shares[0])}${splitMix("After", shares[1])}
      <div class="xp-label xp-rule">Conversion · weighted</div>
      <div class="xp-numbers">${num("Before", rate(rates[0]))}${num("After", rate(rates[1]))}${num("Change", pp(delta))}</div>
      <p>${
        state.mix === "observed"
          ? "The headline rate drops 11.6 percentage points (pp). Replace actual traffic shares with one common mix."
          : "With the same mix, conversion rises " +
            delta.toFixed(1) +
            " percentage points (pp). The observed change was −11.6 pp."
      }</p>
      ${state.mix === "before" ? "<p><strong>+1.6 pp within groups</strong><br>−13.2 pp from shifting traffic<br>= −11.6 pp overall</p>" : ""}`,
      message:
        state.mix !== "before"
          ? "Choose Before to hold the earlier shares fixed."
          : !state.answer
            ? "Choose an explanation for the change."
            : state.answer === "cause"
              ? "A weighted comparison cannot isolate the effect of a redesign. Look at who arrived."
              : state.answer === "decline"
                ? "Repeat conversion rose one point. First visits improved four points. Compare their traffic shares."
                : "First visits grew from 20% to 80% of starts. That shift more than offset the gains in each group. Ask what changed in acquisition before rolling back.",
    };
  },
};

function traceView(history) {
  const { step, trace, paid, jobs, available, solved } = recovery(history);
  let panel = `<div class="xp-label">Order 41 · observed state</div><div class="xp-numbers">${num("Paid", paid === null ? "Unknown" : usd(paid))}${num("Shipping jobs", jobs)}</div>`;
  if (step === "paid") {
    panel += `<div class="xp-events"><small>Inbox · two events</small><p>E1 · Payment P7 succeeded</p><p>E2 · Order 41 paid by P7</p></div><h3>How should the queue handle them?</h3>`;
  } else if (available.length) {
    panel += `<h3>${step === "unknown" ? "What is your next move?" : "Status is pending. What now?"}</h3>
      <p>This service stores the response for a day. Reusing a key with the same request within that window returns the previous result when one exists.</p>`;
  }
  if (available.length)
    panel += `<div class="xp-stack xp-choice">${available.map((action) => `<button type="button" data-act="${action}">${actions[action]}</button>`).join("")}</div>`;
  else
    panel += `<h3>${solved ? "Ready to ship" : "Pause and reconcile"}</h3><p>${solved ? "One paid order now has one shipping job. Make the delivery handoff safe to retry, too." : "Reset the trace and try another path. The first attempt always succeeds behind the timeout."}</p>`;
  return {
    solved,
    ended: !available.length,
    html: grid(
      `<ol class="xp-trace">${trace.map(([title, body, action], i) => `<li><span>${i + 1}</span><div>${action ? `<small>${action}</small>` : ""}<h3>${title}</h3><p>${body}</p></div></li>`).join("")}</ol>`,
      panel,
    ),
  };
}

function traceLab(section, finish) {
  const history = [];
  const body = section.querySelector("[data-body]");
  const result = section.querySelector("[role=status]");
  function paint(focus = false) {
    const { solved, ended, html } = traceView(history);
    body.innerHTML = html;
    result.textContent = solved
      ? "Solved. One $84 payment and one shipping job."
      : ended
        ? "Try again. The trace stopped at a conflicting outcome."
        : "";
    if (focus) {
      const current = body.querySelector(".xp-trace li:last-child");
      current.tabIndex = -1;
      current.focus();
    }
    if (solved) finish();
  }
  section.onclick = (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;
    if (btn.hasAttribute("data-reset")) {
      history.length = 0;
      paint();
    } else if (btn.dataset.act) {
      history.push(btn.dataset.act);
      paint(true);
    }
  };
  paint();
}

const labs = {
  economics: economicsLab,
  metrics: metricsLab,
  capacity: capacityLab,
  recovery: {
    prompt:
      "Recover one $84 order after a timeout. End with a single payment and exactly one shipping job.",
    explain: detail(
      "Why two identifiers matter",
      `<p>The payment request key identifies one attempt to collect money. The shipping key identifies the fulfillment obligation. A service may emit multiple confirmation events for one purchase.</p><p>This order ships as one parcel. If an order can split, use one key per planned shipment. Record the key and queue the job in a single transaction. The shipping service must also handle repeated delivery requests.</p>`,
    ),
  },
};

export function renderExperiment(container, { id, complete }) {
  if (!Object.hasOwn(labs, id)) throw Error("Unknown experiment");
  const lab = labs[id];
  let credited = false;
  function finish() {
    if (!credited) {
      credited = true;
      complete(id);
    }
  }
  const section = document.createElement("section");
  section.className = "xp-lab xp-" + id;
  section.setAttribute("aria-label", "Practice challenge");
  const trace = id === "recovery";
  section.innerHTML = `<div class="xp-top"><div><small>Challenge · fictional data</small><p>${lab.prompt}</p></div><button type="button" data-reset>Reset</button></div>
    <div data-body>${trace ? "" : grid(lab.controls, "<div data-chart></div>")}</div>
    <div class="xp-bottom">${trace ? "" : '<button type="button" data-check>Check decision</button>'}<p role="status"></p></div>
    ${lab.explain}`;
  container.replaceChildren(section);
  if (trace) return traceLab(section, finish);

  const state = { ...lab.initial };
  const $ = (selector) => section.querySelector(selector);
  const result = $("[role=status]");
  function paint(check = false) {
    for (const btn of section.querySelectorAll("[data-key]")) {
      btn.setAttribute(
        "aria-pressed",
        String(state[btn.dataset.key]) === btn.dataset.val,
      );
    }
    if (id === "capacity") {
      $("[data-value=workers]").textContent = state.workers;
      $("[data-value=millions]").textContent = state.millions + "M";
      $("[data-dial]").value = state.millions;
      $("[data-dial]").setAttribute(
        "aria-valuetext",
        state.millions + " million attempts",
      );
      for (const btn of section.querySelectorAll("[data-delta]")) {
        const n = state.workers + Number(btn.dataset.delta);
        btn.disabled = n < 1 || n > 16;
      }
    }
    const { solved, html, message } = lab.update(state);
    $("[data-chart]").innerHTML = html;
    result.textContent = check ? (solved ? "Solved. " : "") + message : "";
    if (check && solved) finish();
  }
  section.oninput = (e) => {
    if (e.target.dataset.dial === "millions") {
      state.millions = Number(e.target.value);
      paint();
    }
  };
  section.onclick = (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;
    const { key, val, delta } = btn.dataset;
    if (btn.hasAttribute("data-reset")) Object.assign(state, lab.initial);
    else if (delta) state.workers += Number(delta);
    else if (key)
      state[key] = typeof state[key] === "number" ? Number(val) : val;
    paint(btn.hasAttribute("data-check"));
  };
  paint();
}
