import {
  actions,
  bands,
  capacity,
  cohorts,
  economics,
  metrics,
  recovery,
  routes,
} from "../core/experiments.mjs?v=da9901028725";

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
    "Plan for 36 million checkout attempts in 30 days. Find the fewest workers that can handle a sale plus 30% extra traffic with one worker offline.",
  initial: { millions: 36, peak: 2, workers: 2 },
  controls:
    `<label class="xp-volume">Monthly attempts <output data-value="millions"></output><input type="range" aria-label="Monthly attempts, millions" min="1" max="90" step="1" value="36" data-dial="millions"></label>` +
    choices("peak", "Busiest moment compared with average", [
      [2, "2×", "Typical"],
      [8, "8×", "Sale"],
      [15, "15×", "Viral"],
    ]) +
    `<div><small>Total workers</small><div class="xp-step"><button type="button" data-delta="-1" aria-label="Remove a worker">−</button><output data-value="workers"></output><button type="button" data-delta="1" aria-label="Add a worker">+</button></div></div>
    <p>Each worker can handle 50 attempts per second. One worker is offline throughout this test.</p>`,
  explain: detail(
    "How to calculate the target",
    `<p>A 30-day month has 2,592,000 seconds. Divide the monthly total by that number to get attempts per second. Multiply by the traffic spike you chose, then by 1.30 to allow for 30% extra demand.</p><p>Divide that target by 50, round up to a whole worker and add one for the outage. The chart rounds rates for display only. A real checkout may also need to handle retries and waits for other services.</p>`,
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
      html: `<div class="xp-label">Checkout attempts per second</div>
      ${bar("Monthly average", mean, scale, mean.toFixed(1), "xp-gray")}
      ${bar("Busiest moment × " + peak, surge, scale, surge.toFixed(1), "xp-dark")}
      ${bar("Target with 30% extra", target, scale, target.toFixed(1), "xp-accent")}
      ${bar("Capacity during outage", limit, scale, limit.toFixed(1), "xp-green")}
      <div class="xp-pool" aria-hidden="true">${Array.from({ length: workers }, (_, i) => `<span>${i === workers - 1 ? "×" : i + 1}</span>`).join("")}</div>
      <p>${workers - 1} online · 1 offline · <strong>${note}</strong></p>`,
      message:
        millions !== 36
          ? "Restore 36 million attempts for the challenge."
          : peak !== 8
            ? "Switch to the 8× sale spike."
            : workers < minimum
              ? "The workers still online cannot handle the target. Add another worker."
              : workers > minimum
                ? "You have more workers than you need. Can you remove one?"
                : "Four workers cover the sale. With one offline, the other three can handle 150 attempts per second. The target is 144.4.",
    };
  },
};

const economicsLab = {
  prompt:
    "Assume each loss costs $70. Prevent at least 60 losses and save at least $1,600 a month while keeping human review within 24 hours.",
  initial: { route: 0, coverage: 0, loss: 80 },
  controls:
    choices(
      "route",
      "AI model",
      routes.map((r, i) => [i, r.name, r.cents + "¢ per order"]),
    ) +
    choices(
      "coverage",
      "Orders sent to people",
      bands.map((n) => [n, n + "%"]),
    ) +
    choices("loss", "Cost of each loss", [
      [70, "$70", "Downside"],
      [80, "$80", "Base"],
      [100, "$100", "Upside"],
    ]) +
    `<p>Of 20,000 monthly orders, 120 could cause a loss. AI checks every order. A person takes five minutes to review an order at $30 an hour.</p>`,
  explain: detail(
    "How many losses does each option prevent?",
    `<p>The table counts losses caught by AI and people together, once per order. Each column sends a different share of orders to people. The 4% group includes the 1% group. These examples are fictional.</p>
    <table><thead><tr><th>Review</th>${bands.map((b) => `<th>${b}%</th>`).join("")}</tr></thead>
    <tbody>${routes.map((r) => `<tr><th>${r.name}</th>${r.blocks.map((n) => `<td>${n}</td>`).join("")}</tr>`).join("")}</tbody></table>
    <p>Multiply the losses prevented by the cost of each loss. Subtract the cost of running AI and paying reviewers. Before a real trial, also check fixed costs, delays and how often people stop legitimate orders.</p>`,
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
      ${bar(prevents + " losses × " + usd(state.loss), avoided, scale, "+" + usd(avoided), "xp-green")}
      ${bar("AI checks", inference, scale, usd(-inference), "xp-dark")}
      ${bar(reviews.toLocaleString("en-US") + " manual reviews", payroll, scale, usd(-payroll), "xp-accent")}
      <div class="xp-badges">${badge(prevents + " prevented", prevents >= 60)}${badge(hours.toFixed(1) + " hours", hours <= 24)}${badge(usd(net) + " saved", net >= 1600)}</div>
      <p>${state.loss === 70 ? "Each loss prevented saves $70 before costs." : "Try $70 to see if the plan still saves enough."}</p>`,
      message:
        state.loss !== 70
          ? "Set each loss to $70 to test the plan when catching an order saves less."
          : hours > 24
            ? "Reviews take more than 24 hours. Send fewer orders to people."
            : prevents < 60
              ? "Too many losses slip through. Try a different AI model or review more orders."
              : net < 1600
                ? "You prevented enough losses. To save more money, check how much each AI model costs per order."
                : "Balanced with 1% review prevents 62 losses. Compact with the same review rate saves slightly more and catches only 48.",
    };
  },
};

function splitMix(label, share) {
  return `<div class="xp-mix"><b>${label}</b><div><span style="width:${share}%">${share}%</span><span>${100 - share}%</span></div></div>`;
}
const metricsLab = {
  prompt:
    "Both groups finished checkout more often, yet overall conversion fell. Use the earlier mix of customers for both periods and explain the gap.",
  initial: { mix: "observed", answer: "" },
  controls:
    `<div class="xp-base"><small>Completed checkouts / starts</small>
    <table><thead><tr><th>Customer</th><th>Before</th><th>After</th></tr></thead>
    <tbody>${cohorts.map((g) => `<tr><th>${g.name}</th>${[g.old, g.recent].map(([n, d]) => `<td>${rate((n * 100) / d)}<small>${n.toLocaleString("en-US")} / ${d.toLocaleString("en-US")}</small></td>`).join("")}</tr>`).join("")}</tbody></table></div>` +
    choices("mix", "Customer mix for the comparison", [
      ["observed", "Actual"],
      ["before", "Before"],
      ["after", "After"],
      ["equal", "50 / 50"],
    ]) +
    choices(
      "answer",
      "What do these numbers tell you?",
      [
        ["cause", "The redesign caused more people to finish checkout."],
        ["traffic", "Traffic shifted toward first visits."],
        ["decline", "Both groups finished checkout less often."],
      ],
      true,
    ),
  explain: detail(
    "How to compare the same mix",
    `<p>Count each checkout start once. Allow seven days for a purchase. In the earlier period, repeat customers started 80% of checkouts and first-time visitors started 20%. The overall rate is 80% of 95% plus 20% of 70%, or 90%.</p>
    <p>Keep the same 80% and 20% shares and use the later completion rates. That gives 80% of 96% plus 20% of 74%, or 91.6%. This lets you measure the effect of changing the mix. The cause of each group’s improvement is still unknown.</p>`,
  ),
  update(state) {
    const { shares, rates, delta, solved } = metrics(state.mix, state.answer);
    return {
      solved,
      html: `<div class="xp-label">Share of starts</div>
      <div class="xp-legend"><span>Repeat</span><span>First visit</span></div>
      ${splitMix("Before", shares[0])}${splitMix("After", shares[1])}
      <div class="xp-label xp-rule">Overall checkout conversion</div>
      <div class="xp-numbers">${num("Before", rate(rates[0]))}${num("After", rate(rates[1]))}${num("Change", pp(delta))}</div>
      <p>${
        state.mix === "observed"
          ? "The overall rate falls from 90% to 78.4%, a drop of 11.6 percentage points (pp). Try using the same customer mix for both periods."
          : "With the same mix, conversion rises " +
            delta.toFixed(1) +
            " percentage points (pp). The observed change was −11.6 pp."
      }</p>
      ${state.mix === "before" ? "<p><strong>+1.6 pp within groups</strong><br>−13.2 pp from shifting traffic<br>= −11.6 pp overall</p>" : ""}`,
      message:
        state.mix !== "before"
          ? "Choose Before to use the earlier customer mix for both periods."
          : !state.answer
            ? "Choose an explanation for the change."
            : state.answer === "cause"
              ? "Other changes could also affect how often people buy. Look at who started checkout."
              : state.answer === "decline"
                ? "Repeat customers improved by one percentage point. First visits improved by four. Compare their shares of all checkout starts."
                : "First visits grew from 20% to 80% of starts. That shift outweighed the gains in each group. Find out what brought in new visitors before undoing a change.",
    };
  },
};

function traceView(history) {
  const { step, trace, paid, jobs, available, solved } = recovery(history);
  let panel = `<div class="xp-label">Order 41 · What we know</div><div class="xp-numbers">${num("Paid", paid === null ? "Unknown" : usd(paid))}${num("Shipping jobs", jobs)}</div>`;
  if (step === "paid") {
    panel += `<div class="xp-events"><small>Two notices about one payment</small><p>E1 · Payment P7 succeeded</p><p>E2 · Order 41 paid by P7</p></div><h3>How should these notices trigger shipping?</h3>`;
  } else if (available.length) {
    panel += `<h3>${step === "unknown" ? "What is your next move?" : "Status is pending. What now?"}</h3>
      <p>A key is a label for a payment request. This service remembers the result for a day. Repeat the same request with the same key to get any result already recorded.</p>`;
  }
  if (available.length)
    panel += `<div class="xp-stack xp-choice">${available.map((action) => `<button type="button" data-act="${action}">${actions[action]}</button>`).join("")}</div>`;
  else
    panel += `<h3>${solved ? "Ready to ship" : "Pause and check the order"}</h3><p>${solved ? "One paid order now has one shipping job. The shipping service also needs a way to recognize repeat requests." : "Select Reset to try another path. In this example the first payment went through even though the receipt never arrived."}</p>`;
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
        ? "Try again. Aim for one payment and one shipping job."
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
      "Find out what happened to an $84 order after checkout stopped waiting. Charge the buyer once and ship one parcel.",
    explain: detail(
      "Why payments and shipments need separate labels",
      `<p>The payment key tells the service which request you are repeating. The shipping key tells the warehouse which parcel to send. Two updates about the same purchase can have different event IDs, the labels for those updates.</p><p>Here, the whole order ships as one parcel. If orders can split into several parcels, give each planned shipment its own key. Save the key and the shipping job together so a failure cannot leave one without the other.</p>`,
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
