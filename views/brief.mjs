import { download, escapeText } from "../core/desk.mjs?v=da9901028725";
import { evaluate, messages } from "../core/eval.mjs?v=da9901028725";
import { base, inspect, tests } from "../core/policy.mjs?v=da9901028725";
import { recovery } from "../core/experiments.mjs?v=da9901028725";

const result = evaluate(92);
const shifted = evaluate(
  92,
  messages.map((m) => (m.id === 100 ? { ...m, wrong: true } : m)),
);
const passed = tests.filter(
  ([, change, expected]) => inspect({ ...base, ...change })[0] === expected,
).length;
const replay = recovery(["replay", "perOrder"]);
const duplicate = recovery(["fresh"]);

// Seed data always comes from the same fictional cases as the labs. Visiting a
// lab never overwrites the reader's interpretation of its results.
export const examples = {
  routing: {
    name: "Support routing",
    link: "#lab/eval",
    prompt: "What if a serious error scores 99?",
    challenge: `Changing one score-99 prediction produces ${shifted.wrong} misroute among ${shifted.auto} automatic routes at 92. A cutoff of 100 would require ${evaluate(100).minutes} review minutes. Escalate urgent reports through a separate check and retest.`,
    fields: {
      title: "Which support requests can AI route?",
      decision:
        "Test a score cutoff of 92 in parallel with the existing queue. Keep every customer message under human control. Hold the public rollout.",
      scope:
        "AI can suggest which support team should handle each card question. Staff decide where to send each message and handle every account action.",
      assumption:
        "A high score distinguishes routine requests from ambiguous ones. Reports of unauthorized activity could still receive a confident but incorrect label.",
      evidence: `At 92, the model would route ${result.auto} of ${result.total} fictional messages automatically with ${result.wrong} misroutes. The other ${result.review} need ${result.minutes} minutes of review at two minutes each. That leaves ${90 - result.minutes} minutes of headroom. The sample is small and synthetic.`,
      criteria:
        "Before considering a limited pilot, run three fresh batches of 100 independently labeled messages. Require zero misroutes and at most 90 estimated review minutes in each batch. Test urgent cases separately.",
      fallback:
        "A single misroute pauses the experiment. Keep normal manual routing in place, inspect the missed example and rerun the checks on fresh messages.",
      owner:
        "Support operations reviews results with the model lead after the third batch. Only a separate decision can authorize a customer-facing test.",
    },
  },
  order: {
    name: "Delegated orders",
    link: "#lab/policy",
    prompt: "What if delivery changes below the cap?",
    challenge:
      "A $42 order still needs fresh confirmation when delivery moves to a new location. A price check alone misses that material change.",
    fields: {
      title: "Can a shopping assistant place one order?",
      decision:
        "Approve a rehearsal with simulated orders only. Let the assistant prepare the basket and require a separate service to check the buyer’s permission.",
      scope:
        "One order at one approved shop, in US dollars, up to $50. The saved delivery point must match and the approval must be less than 15 minutes old.",
      assumption:
        "A buyer expects one approval to cover one purchase. A repeated request should show the prior result, while a material change needs a new decision.",
      evidence: `With all rules enabled, ${passed} of ${tests.length} fictional order checks pass. The $42 basket is eligible, $50.01 needs confirmation and a revoked approval blocks the purchase. The exercise does not test simultaneous submissions.`,
      criteria:
        "Pass every existing case and 100 paired submissions of the same order. Require one execution per pair, no action after revocation and fresh confirmation for changed delivery.",
      fallback:
        "Stop automated submissions on any duplicate or unauthorized order. Return the buyer to manual checkout after operations verifies the original order status.",
      owner:
        "The checkout lead and risk reviewer inspect the paired submissions before deciding whether to invite a small test group.",
    },
  },
  timeout: {
    name: "Payment recovery",
    link: "#lab/recovery",
    prompt: "What if two valid events confirm one payment?",
    challenge: `Using a different shipping job for each confirmation creates ${recovery(["replay", "perEvent"]).jobs} jobs for a single order. Reserve the shipment against the order reference even when both event identifiers are valid.`,
    fields: {
      title: "How should checkout recover a lost receipt?",
      decision:
        "Pilot a read-only payment status assistant for the operations team. Keep replacement payments and shipment release outside the assistant’s permissions.",
      scope:
        "Cover one payment and one shipment per order. Staff can inspect the original request reference and provider response. Split shipments remain in the existing workflow.",
      assumption:
        "Showing a clear pending state will reduce attempts to pay twice. Staff may still submit a new request if they cannot tell when the next check will run.",
      evidence: `In a fictional $84 order, replaying the original protected request and reserving shipment by order leaves $${replay.paid} paid and ${replay.jobs} shipping job. A new payment key produces $${duplicate.paid} in payments. This example assumes the provider still recognizes the old key.`,
      criteria:
        "Replay 200 lost responses with delayed and repeated confirmations. Require zero duplicate payments, exactly one shipment for each confirmed order and a visible next check for every unknown outcome.",
      fallback:
        "If an extra charge or shipment appears, pause the pilot. Preserve each request reference, reconcile the payment and ask fulfillment to hold any unverified shipment.",
      owner:
        "Payment operations reviews exceptions daily. The fulfillment lead signs off on shipment counts before any expansion.",
    },
  },
};

export const fields = {
  title: ["Memo title", "Name the decision in a few words."],
  decision: ["Recommendation", "What should happen now, and what should wait?"],
  scope: ["Scope and authority", "Who is included? What may the assistant do?"],
  assumption: [
    "Critical assumption",
    "What belief could invalidate the decision?",
  ],
  evidence: [
    "Evidence and limits",
    "Say what happened, how many examples you checked and what you still don’t know.",
  ],
  criteria: [
    "Launch criteria",
    "What must pass, at what volume and over what period?",
  ],
  fallback: [
    "Stop rule and fallback",
    "What triggers a pause? How do people continue safely?",
  ],
  owner: [
    "Owner and review point",
    "Which role decides, and when will it review the evidence?",
  ],
};

const groups = [
  ["Decision", ["title", "decision", "scope"]],
  ["Evidence", ["assumption", "evidence"]],
  ["Release", ["criteria", "fallback", "owner"]],
];

export function compileBrief(draft) {
  const rows = Object.entries(fields).map(([id, [label]]) => ({
    id,
    label,
    value: String(draft[id] ?? "").trim(),
  }));
  const missing = rows.filter((row) => !row.value);
  const words = rows.reduce(
    (n, row) => n + (row.value.match(/\S+/g)?.length ?? 0),
    0,
  );
  return { rows, missing, words };
}

// Plain text stays plain text after export, even if a draft contains a
// heading marker, HTML, an image reference or a line of Markdown.
function literal(text) {
  return text
    .split(/\r?\n/)
    .map((line) =>
      line
        .trim()
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/([\\`*_{}\[\]()#+!|~])/g, "\\$1")
        .replace(/^(-|=)/, "\\$1")
        .replace(/^(\d+)\./, "$1\\."),
    )
    .join("  \n");
}

export function markdown(draft) {
  const { rows, missing } = compileBrief(draft);
  const [title, ...body] = rows;
  return (
    [
      "# " +
        (literal(title.value).replace(/\s*\n/g, " ") || "Untitled decision"),
      "Fictional exercise · Decision brief",
      ...(missing.length
        ? [
            "Incomplete draft. Missing fields include " +
              missing.map((r) => r.label).join(", ") +
              ".",
          ]
        : []),
      ...body.map(
        (row) =>
          "## " +
          row.label +
          "\n\n" +
          (literal(row.value) || "To be completed."),
      ),
    ].join("\n\n") + "\n"
  );
}

// Module memory lasts across guide views in this tab. Nothing here is written
// to the guide's progress record or browser storage.
const drafts = new Map();
let selected = "routing";

export function renderBrief(el) {
  el.innerHTML = `
    <div class="brief-builder">
      <div class="brief-top">
        <div>
          <p class="kicker">Product workshop</p>
          <h1>Brief builder</h1>
          <p>A brief is a short document that helps a team make a decision. Start with an example, explain what you would launch and say what would make you stop.</p>
        </div>
        <p class="brief-privacy"><strong>Temporary drafts</strong>Use fictional details only. Edits stay in this tab as you browse the guide. Reloading or closing it clears them.</p>
      </div>
      <div class="brief-picks" role="group" aria-label="Choose an example">
        ${Object.entries(examples)
          .map(
            ([id, sample]) =>
              `<button type="button" data-sample="${id}">${sample.name}<i hidden>Edited</i></button>`,
          )
          .join("")}
      </div>
      <div class="brief-layout">
        <section class="brief-editor" aria-label="Edit the brief">
          <div class="brief-bar"><h2>Edit brief</h2><button type="button" class="brief-link" data-reset>Restore example</button></div>
          <div class="brief-steps" role="group" aria-label="Edit a section">
            ${groups.map(([name], i) => `<button type="button" data-group="${i}">${name}</button>`).join("")}
          </div>
          <div class="brief-form"></div>
          <div class="brief-buttons">
            <a class="brief-link" data-lab>Open related lab</a>
            <button type="button" class="minor" data-next></button>
          </div>
        </section>
        <section class="brief-preview" aria-label="Compiled memo">
          <div class="brief-toolbar">
            <span class="brief-count" role="status"></span>
            <div class="brief-buttons">
              <button type="button" class="minor" data-print>Print</button>
              <button type="button" class="action" data-download>Export Markdown</button>
            </div>
          </div>
          <div class="brief-gaps"></div>
          <article class="brief-paper" tabindex="-1"></article>
          <button type="button" class="brief-link brief-back" data-back>Back to editing</button>
        </section>
      </div>
    </div>`;
  const root = el.querySelector(".brief-builder");
  const $ = (selector) => root.querySelector(selector);
  const all = (selector) => [...root.querySelectorAll(selector)];
  const edited = (id) => {
    const saved = drafts.get(id);
    return (
      saved &&
      Object.keys(fields).some(
        (key) => saved.draft[key] !== examples[id].fields[key],
      )
    );
  };
  const session = () => {
    if (!drafts.has(selected))
      drafts.set(selected, {
        draft: { ...examples[selected].fields },
        step: 0,
        undo: null,
      });
    return drafts.get(selected);
  };

  function refresh() {
    const { draft, undo, step } = session();
    const { rows, missing, words } = compileBrief(draft);
    const changed = edited(selected);
    const restore = $("[data-reset]");
    restore.disabled = !changed && !undo;
    restore.textContent = undo ? "Undo restore" : "Restore example";
    for (const b of all("[data-sample]")) {
      b.setAttribute("aria-pressed", String(b.dataset.sample === selected));
      b.querySelector("i").hidden = !edited(b.dataset.sample);
    }
    for (const b of all("[data-group]")) {
      const i = Number(b.dataset.group);
      b.setAttribute("aria-pressed", String(i === step));
      const [name, ids] = groups[i];
      const count = missing.filter((row) => ids.includes(row.id)).length;
      b.textContent = count ? `${name} (${count})` : name;
    }
    $(".brief-count").textContent =
      `${rows.length - missing.length} of ${rows.length} fields · ${words} words`;
    $(".brief-gaps").innerHTML = missing.length
      ? `<strong>Missing fields</strong>${missing.map((r) => `<button type="button" class="brief-link" data-jump="${r.id}">${r.label}</button>`).join("")}`
      : "";
    const [title, ...body] = rows;
    $(".brief-paper").innerHTML = `
      <p class="brief-folio">Fictional exercise · ${missing.length ? "Incomplete draft" : "Decision brief"}</p>
      <h2>${escapeText(title.value || "Untitled decision")}</h2>
      ${body
        .map(
          (row) => `<div class="brief-part">
        <h3>${row.label}</h3>
        <p>${row.value ? escapeText(row.value) : "<em>To be completed.</em>"}</p>
      </div>`,
        )
        .join("")}`;
    const add = $("[data-append]");
    if (add) {
      add.disabled = draft.evidence.includes(examples[selected].challenge);
      add.textContent = add.disabled ? "Added to evidence" : "Add to evidence";
    }
  }

  function showEditor(focusId) {
    const { draft, step } = session();
    const sample = examples[selected];
    $(".brief-form").innerHTML =
      groups[step][1]
        .map((id) => {
          const [label, hint] = fields[id];
          const value = escapeText(draft[id]);
          const attrs = `id="brief-${id}" data-edit="${id}" aria-describedby="brief-hint-${id}" autocomplete="off" spellcheck="false"`;
          return `<div class="brief-field">
        <label for="brief-${id}">${label}</label>
        <small id="brief-hint-${id}">${hint}</small>
        ${id === "title" ? `<input ${attrs} value="${value}">` : `<textarea rows="${id === "evidence" ? 6 : 4}" ${attrs}>${value}</textarea>`}
      </div>`;
        })
        .join("") +
      (step === 1
        ? `<details class="brief-challenge">
      <summary>${sample.prompt}</summary>
      <p>${escapeText(sample.challenge)}</p>
      <button type="button" class="brief-link" data-append>Add to evidence</button>
    </details>`
        : "");
    $("[data-next]").textContent = [
      "Review evidence",
      "Set release rules",
      "Read memo",
    ][step];
    $("[data-lab]").href = sample.link;
    $("[data-lab]").textContent = {
      routing: "Open routing lab",
      order: "Open order lab",
      timeout: "Open recovery lab",
    }[selected];
    refresh();
    if (focusId) $("#brief-" + focusId).focus();
  }

  const controller = new AbortController();
  const options = { signal: controller.signal };
  root.addEventListener(
    "input",
    (event) => {
      const id = event.target.dataset.edit;
      if (!Object.hasOwn(fields, id)) return;
      session().draft[id] = event.target.value;
      session().undo = null;
      refresh();
    },
    options,
  );
  root.addEventListener(
    "click",
    (event) => {
      const button = event.target.closest("button");
      if (!button) return;
      const data = button.dataset;
      const state = session();
      if (data.sample) {
        selected = data.sample;
        showEditor();
      } else if ("group" in data) {
        state.step = Number(data.group);
        showEditor();
      } else if ("next" in data) {
        if (state.step === groups.length - 1) {
          $(".brief-paper").focus();
          $(".brief-paper").scrollIntoView({ block: "start" });
        } else {
          state.step++;
          showEditor(groups[state.step][1][0]);
          $(".brief-editor").scrollIntoView({ block: "start" });
        }
      } else if ("jump" in data) {
        state.step = groups.findIndex(([, ids]) => ids.includes(data.jump));
        showEditor(data.jump);
      } else if ("back" in data) {
        $("[data-edit]").focus();
        $(".brief-editor").scrollIntoView({ block: "start" });
      } else if ("append" in data) {
        state.draft.evidence = [
          state.draft.evidence.trim(),
          examples[selected].challenge,
        ]
          .filter(Boolean)
          .join("\n\n");
        state.undo = null;
        $("#brief-evidence").value = state.draft.evidence;
        refresh();
      } else if ("reset" in data) {
        const previous = state.draft;
        state.draft = state.undo || { ...examples[selected].fields };
        state.undo = state.undo ? null : previous;
        showEditor();
      } else if ("download" in data) {
        download("decision-" + selected + ".md", markdown(state.draft));
      } else if ("print" in data) {
        window.print();
      }
    },
    options,
  );
  showEditor();
  return () => controller.abort();
}
