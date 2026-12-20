import { moneyTraces } from "../content/money-traces.mjs?v=0a40cd79172f";
import { launchTraces } from "../content/launch-traces.mjs?v=0a40cd79172f";
import { aiTraces } from "../content/ai-traces.mjs?v=0a40cd79172f";
import { escapeText as esc } from "../core/desk.mjs?v=0a40cd79172f";
export const traces = { ...moneyTraces, ...aiTraces, ...launchTraces };
export function walk(node, id) {
  const { title, steps } = traces[id];
  node.innerHTML = `<div class="row"><span class="kicker">Follow the example</span><span class="mono" data-count></span></div>
 <h3>${esc(title)}</h3>
 <div class="stops">${steps.map(([label, value], i) => `<button data-i="${i}"><span>${esc(label)}</span><strong>${esc(value)}</strong></button>`).join("")}</div>
 <div class="row"><p aria-live="polite"></p><button type="button" class="advance">→</button></div>`;
  const buttons = node.querySelectorAll("[data-i]"),
    next = node.querySelector(".advance");
  let active = 0;
  function show(i) {
    active = i;
    buttons.forEach((b, j) => b.setAttribute("aria-pressed", i === j));
    node.querySelector("[data-count]").textContent = i + 1 + " / 4";
    node.querySelector("p").textContent = steps[i][2];
    next.setAttribute(
      "aria-label",
      i === 3 ? "Restart walkthrough" : "Next step",
    );
    next.textContent = i === 3 ? "↺" : "→";
  }
  buttons.forEach((b, i) => (b.onclick = () => show(i)));
  next.onclick = () => show((active + 1) % steps.length);
  show(0);
}
