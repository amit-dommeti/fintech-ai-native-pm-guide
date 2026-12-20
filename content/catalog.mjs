import { money } from "./money.mjs?v=da9901028725";
import { ai } from "./ai.mjs?v=da9901028725";
import { launch } from "./launch.mjs?v=da9901028725";
import { moneyIntros } from "./money-intros.mjs?v=da9901028725";
import { aiIntros } from "./ai-intros.mjs?v=da9901028725";
import { launchIntros } from "./launch-intros.mjs?v=da9901028725";
const intros = { ...moneyIntros, ...aiIntros, ...launchIntros };
export const lessons = [
  ...money.slice(0, 6),
  ...ai.slice(0, 6),
  ...ai.slice(6),
  ...money.slice(6),
  ...launch,
].map((l) => ({ ...l, ...intros[l.id] }));
export const chapters = [
  [
    "flow",
    "Follow the money",
    "Learn why a bank can approve a payment while the shop still has no order.",
  ],
  [
    "model",
    "Decide where AI helps",
    "See how AI makes a guess, what it should check and when to ask a person.",
  ],
  [
    "agent",
    "Set limits on AI actions",
    "Decide when a shopping assistant can place an order and when it must ask again.",
  ],
  [
    "systems",
    "Handle payment problems",
    "Find out what to show a buyer when checkout freezes after they tap Pay.",
  ],
  [
    "measure",
    "Read the evidence",
    "Tell whether a change helped shoppers or just made the numbers look better.",
  ],
  [
    "build",
    "Make the launch call",
    "Write down the rules, test for mistakes and decide when to pause a launch.",
  ],
];
export const labs = [
  [
    "eval",
    "When should a person check a message?",
    "Find a cutoff that protects cardholders without overwhelming reviewers.",
    "build-4",
  ],
  [
    "policy",
    "What did the buyer agree to?",
    "Inspect 15 orders and fix the rules for a delegated purchase.",
    "agent-2",
  ],
  [
    "recovery",
    "Did the buyer already pay?",
    "Resolve a timeout and two confirmations without shipping twice.",
    "systems-2",
  ],
  [
    "metrics",
    "Why are fewer shoppers finishing?",
    "Change the traffic mix and compare like with like.",
    "measure-2",
  ],
  [
    "capacity",
    "Can checkout keep up with a sale?",
    "Survive a peak in demand with one worker offline.",
    "systems-5",
  ],
  [
    "economics",
    "Is it worth checking more orders?",
    "Balance model cost, manual work and the downside of a missed incident.",
    "measure-3",
  ],
];
export const references = {
  flow: [
    [
      "BIS · Payments and settlement glossary",
      "https://www.bis.org/committees/cpmi/glossary",
    ],
    [
      "U.S. Treasury · How card acquiring works",
      "https://fiscal.treasury.gov/payments-to-government/card-acquiring-service-cas/how-cas-works",
    ],
  ],
  model: [
    [
      "Guo et al. · Calibration of modern neural networks",
      "https://proceedings.mlr.press/v70/guo17a.html",
    ],
    [
      "Lewis et al. · Retrieval-augmented generation",
      "https://arxiv.org/abs/2005.11401",
    ],
  ],
  agent: [
    [
      "IETF · Rich authorization requests",
      "https://www.rfc-editor.org/rfc/rfc9396.html",
    ],
    [
      "W3C · Review and correction of submissions",
      "https://www.w3.org/WAI/WCAG22/Understanding/error-prevention-legal-financial-data.html",
    ],
  ],
  systems: [
    [
      "IETF · Idempotent methods",
      "https://www.rfc-editor.org/rfc/rfc9110.html#section-9.2.2",
    ],
    [
      "IETF · Problem details for HTTP APIs",
      "https://www.rfc-editor.org/rfc/rfc9457.html",
    ],
  ],
  measure: [
    [
      "NIST · Randomized designs",
      "https://www.itl.nist.gov/div898/handbook/pri/section3/pri331.htm",
    ],
    [
      "NIST · AI risk management playbook",
      "https://airc.nist.gov/airmf-resources/playbook/",
    ],
  ],
  build: [
    [
      "NIST · Generative AI risk profile",
      "https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-generative-artificial-intelligence",
    ],
    [
      "NIST · AI risk management playbook",
      "https://airc.nist.gov/airmf-resources/playbook/",
    ],
  ],
};
export const cards = lessons.flatMap((l) =>
  l.cards.map(([q, a], i) => ({ id: l.id + "-" + i, lesson: l.id, q, a })),
);
