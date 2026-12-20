import { cases } from "../content/cases.mjs?v=da9901028725";
import { caseIntros } from "../content/case-intros.mjs?v=da9901028725";

const number = (n) => String(n).padStart(2, "0");
const labels = ["A", "B", "C"];
const solutionLabels = ["Decide", "Implement", "Verify"];

// Keep the state serializable and independent of the view and completion store.
export function casePath(item, choices) {
  if (!Array.isArray(choices) || choices.length > item.stages.length)
    throw new RangeError("Invalid path length");
  return Array.from(choices, (index, step) => {
    const stage = item.stages[step];
    if (!Number.isInteger(index) || !stage.options[index])
      throw new RangeError("Invalid choice");
    return { stage, move: stage.options[index], index };
  });
}

export function reviewMarkdown(item, choices, checks = []) {
  const path = casePath(item, choices);
  if (path.length !== item.stages.length)
    throw new Error("Finish the case before exporting");
  const lines = [
    "# " + item.title,
    "",
    "Fictional practice case · " + item.theme,
    "",
    item.brief,
    "",
    ...item.metrics.map(([key, value]) => "- " + key + " — " + value),
  ];
  if (item.exhibit) {
    const { kind, title, lines: rows } = item.exhibit;
    lines.push("", "## " + title, "");
    if (kind === "diff") {
      lines.push(
        "```diff",
        ...rows.map(
          ([type, code]) =>
            ({ add: "+", remove: "-", same: " " })[type] + " " + code,
        ),
        "```",
      );
    } else lines.push(...rows.map(([k, v], i) => i + 1 + ". " + k + " — " + v));
  }
  path.forEach(({ stage, move, index }, step) => {
    lines.push(
      "",
      "## " + (step + 1) + ". " + stage.title,
      "",
      stage.evidence,
      "",
      stage.question,
      "",
      "**My decision** · " + labels[index] + " — " + move.label,
      "",
      "**Simulated outcome** · " + move.outcome,
      "",
      "**Lesson** · " + move.lesson,
    );
    if (move.carry) lines.push("", "**Next constraint** · " + move.carry);
  });
  lines.push("", "## One worked resolution", "");
  item.solution.forEach((text, i) =>
    lines.push("**" + solutionLabels[i] + "** · " + text, ""),
  );
  lines.push("## Self-review", "");
  item.review.forEach((text, i) =>
    lines.push("- [" + (checks[i] ? "x" : " ") + "] " + text),
  );
  lines.push(
    "",
    "All figures are illustrative. The checklist records reflection only.",
    "",
  );
  return lines.join("\n");
}

function el(tag, cls = "", ...children) {
  const node = document.createElement(tag);
  if (cls)
    node.className = cls
      .split(" ")
      .map((c) => "case-" + c)
      .join(" ");
  for (const child of children) if (child != null) node.append(child);
  return node;
}
const text = (copy, cls = "") => el("p", cls, copy);
function link(href, copy, cls = "link") {
  const a = el("a", cls, copy);
  a.href = href;
  return a;
}
function button(label, handler, cls = "button") {
  const b = el("button", cls, label);
  b.type = "button";
  b.addEventListener("click", handler);
  return b;
}

function chooser(root, done) {
  const count = cases.filter((c) => done.includes(c.id)).length;
  const grid = el("ol", "grid");
  cases.forEach((item, i) => {
    const intro = caseIntros[item.id];
    const anchor = link("#case/" + item.id, "", "card");
    anchor.append(
      el(
        "h2",
        "",
        el("span", "topic", el("span", "index", number(i + 1)), intro.topic),
        item.title,
      ),
      text(intro.question),
      el(
        "div",
        "start",
        done.includes(item.id) ? "Replay case" : "Open case",
        done.includes(item.id) ? el("span", "finished", "Reviewed") : null,
      ),
    );
    grid.append(el("li", "", anchor));
  });
  root.append(
    el(
      "header",
      "head",
      text("Practice studio", "kicker"),
      el("h1", "", "Choose a case"),
      text(
        "Make three choices, see what happens after each one, then compare your approach with an example.",
        "lead",
      ),
      el(
        "div",
        "counter",
        count + " of " + cases.length + " reviewed · Fictional scenarios",
      ),
    ),
    grid,
  );
}

function exhibitView(exhibit) {
  const box = el("figure", "exhibit", el("figcaption", "", exhibit.title));
  if (exhibit.kind === "diff") {
    const code = el("code", "");
    const sign = { same: " ", add: "+", remove: "−" };
    const description = { same: "Unchanged", add: "Added", remove: "Removed" };
    for (const [kind, line] of exhibit.lines) {
      const marker = el("span", "", sign[kind]);
      marker.setAttribute("aria-label", description[kind]);
      code.append(el("span", "line " + kind, marker, line + "\n"));
    }
    box.append(el("pre", "", code));
  } else {
    const flow = el("ol", "flow");
    exhibit.lines.forEach(([name, detail], i) =>
      flow.append(
        el(
          "li",
          "",
          el("span", "", number(i + 1)),
          el("div", "", el("strong", "", name), text(detail)),
        ),
      ),
    );
    box.append(flow);
  }
  return box;
}

function historyView(path) {
  const log = el(
    "details",
    "history",
    el("summary", "", "Earlier decisions (" + path.length + ")"),
  );
  path.forEach(({ stage, move }, i) =>
    log.append(
      el("h3", "", number(i + 1) + " · " + stage.title),
      el("strong", "", move.label),
      text(move.outcome),
      text(move.lesson),
    ),
  );
  return log;
}

function downloadReview(item, choices, checks) {
  const blob = new Blob([reviewMarkdown(item, choices, checks)], {
    type: "text/markdown;charset=utf-8",
  });
  const href = URL.createObjectURL(blob);
  const a = link(href, "");
  a.download = item.id + "-review.md";
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(href), 2000);
}

export function renderCases(
  container,
  { id, done = [], complete = () => {} } = {},
) {
  const root = el("section", "studio");
  container.replaceChildren(root);
  if (!id) return chooser(root, done);
  const item = cases.find((c) => c.id === id);
  if (!item) {
    root.append(
      el("h1", "", "Case unavailable"),
      link("#cases", "Browse all cases"),
    );
    return;
  }
  const intro = caseIntros[item.id];
  const position = cases.indexOf(item);
  const next = cases[(position + 1) % cases.length];
  const choices = [];
  let reveal = false;
  let recorded = done.includes(id);
  const steps = item.stages.length;
  const stageNav = el("ol", "steps");
  stageNav.setAttribute("aria-label", "Case progress");
  const heading = el(
    "header",
    "head",
    el(
      "div",
      "meta",
      link("#cases", "All cases"),
      el("span", "counter", "Case " + number(position + 1) + " of " + number(cases.length)),
    ),
    el("h1", "", el("span", "topic", intro.topic), item.title),
    text(intro.intro, "lead"),
  );
  const brief = el(
    "aside",
    "brief",
    el("h2", "kicker", "The situation"),
    text(item.brief),
  );
  const metrics = el("dl", "metrics");
  for (const [key, value] of item.metrics)
    metrics.append(el("div", "", el("dt", "", key), el("dd", "", value)));
  brief.append(metrics);
  if (item.exhibit) {
    brief.append(text(intro.exhibitHint, "hint"), exhibitView(item.exhibit));
  }
  brief.append(
    text(
      "Fictional scenario. All figures and outcomes are illustrative.",
      "note",
    ),
  );
  const panel = el("section", "panel");
  root.append(
    heading,
    el("div", "layout", brief, el("div", "main", stageNav, panel)),
  );

  function focus(node) {
    node.tabIndex = -1;
    node.focus({ preventScroll: true });
    node.scrollIntoView?.({ block: "nearest" });
  }

  function paint(moveFocus = true) {
    const path = casePath(item, choices);
    const n = path.length - (reveal ? 1 : 0);
    const finished = n === steps;
    stageNav.replaceChildren();
    const markers = [
      ...item.stages.map((_, i) => "Decision " + (i + 1)),
      "Review",
    ];
    markers.forEach((name, i) => {
      const mark = el("li", i < n ? "past" : i === n ? "current" : "", name);
      if (i === n) mark.setAttribute("aria-current", "step");
      stageNav.append(mark);
    });
    panel.replaceChildren();
    if (finished) {
      const title = el("h2", "", "One worked resolution");
      panel.append(
        title,
        text(
          "Compare this approach with the choices you made. Several paths can be defensible.",
          "support",
        ),
      );
      item.solution.forEach((part, i) =>
        panel.append(
          el(
            "section",
            "resolution",
            el("h3", "", solutionLabels[i]),
            text(part),
          ),
        ),
      );
      const recap = historyView(path);
      recap.querySelector("summary").textContent = "Your three decisions";
      panel.append(recap);
      const review = el(
        "fieldset",
        "review",
        el("legend", "", "Self-review"),
        text(
          "Check each question you can answer. These notes stay on this screen unless you export them.",
          "note",
        ),
      );
      const boxes = item.review.map((prompt) => {
        const check = el("input");
        check.type = "checkbox";
        review.append(el("label", "", check, prompt));
        return check;
      });
      panel.append(
        review,
        el(
          "div",
          "actions",
          button("Export review (.md)", () =>
            downloadReview(
              item,
              choices,
              boxes.map((input) => input.checked),
            ),
          ),
          button(
            "Replay case",
            () => {
              choices.length = 0;
              paint();
            },
            "button quiet",
          ),
        ),
        link("#case/" + next.id, "Next case · " + next.title),
      );
      if (moveFocus) focus(title);
      return;
    }
    const stage = item.stages[n];
    const title = el("h2", "", stage.title);
    panel.append(title);
    if (n)
      panel.append(
        el(
          "div",
          "carry",
          el("strong", "", "From your last decision"),
          text(path[n - 1].move.carry),
        ),
      );
    panel.append(text(stage.evidence, "signal"));
    if (reveal) {
      const { move, index } = path[n];
      const outcome = el("h3", "kicker", "Simulated outcome");
      panel.append(
        el("div", "picked", el("span", "index", labels[index]), move.label),
        el(
          "section",
          "result",
          outcome,
          text(move.outcome),
          el("h3", "kicker", "Why this matters"),
          text(move.lesson),
        ),
      );
      const advance = button(
        n === steps - 1 ? "See worked resolution" : "Reveal next decision",
        () => {
          reveal = false;
          paint();
          if (choices.length === steps && !recorded) {
            recorded = true;
            complete(item.id);
          }
        },
      );
      panel.append(
        el(
          "div",
          "actions",
          advance,
          button(
            "Try another choice",
            () => {
              choices.pop();
              reveal = false;
              paint();
            },
            "button quiet",
          ),
        ),
      );
      if (moveFocus) focus(outcome);
    } else {
      const options = el("div", "options");
      const prompt = el("h3", "prompt", stage.question);
      options.setAttribute("role", "group");
      options.setAttribute("aria-label", stage.question);
      stage.options.forEach((move, i) => {
        const b = button(
          move.label,
          () => {
            choices.push(i);
            reveal = true;
            paint();
          },
          "option",
        );
        b.prepend(el("span", "index", labels[i]));
        options.append(b);
      });
      panel.append(prompt, options);
      if (n)
        panel.append(
          button(
            "Revisit previous decision",
            () => {
              reveal = true;
              paint();
            },
            "link",
          ),
        );
      if (moveFocus) focus(title);
    }
    if (n) panel.append(historyView(path.slice(0, n)));
  }
  paint(false);
}
