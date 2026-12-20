// Five product decisions in the same fictional support inbox.
export const firstSteps = [
  {
    name: "Pick the problem",
    lesson: "model-1",
    title: "Where would AI actually help?",
    idea: "A customer waits every time support passes a message to another team. An AI model is software that learns patterns from examples. It can use the words in a message to suggest who could help.",
    example:
      "Customers often pick “Cards” when reporting a purchase they never made. Staff then have to read the message and forward it.",
    ask: "What would you test first?",
    choices: [
      [
        "Let AI write a welcome message",
        "A quicker greeting leaves the customer waiting for the right team. Measure the time until a specialist can help.",
      ],
      [
        "Compare AI suggestions with a clearer contact form",
        "A better form might solve the problem on its own. Compare both options using the same requests and count how often staff have to step in.",
      ],
    ],
    best: 1,
    takeaway:
      "Start with the delay a customer feels. Compare AI with the simplest fix you can think of.",
  },
  {
    name: "Set limits",
    lesson: "agent-1",
    title: "What should AI be allowed to do?",
    idea: "Suggesting a team is a prediction. Sending a message or changing an account is an action. Product managers decide which actions the software can take and who has to approve them.",
    example:
      "A customer writes “I don’t recognize this withdrawal.” The assistant suggests the account safety team.",
    ask: "What permission does this feature need?",
    choices: [
      [
        "Show the suggested team to a support specialist",
        "A specialist can check the suggestion. The experiment can measure how useful the recommendation is without changing any accounts.",
      ],
      [
        "Let the assistant cancel the card",
        "That changes the customer’s account. A request for help alone gives the assistant too little information or permission to do that.",
      ],
    ],
    best: 0,
    takeaway:
      "Write down the exact action you want to allow and what stays with a person.",
  },
  {
    name: "Plan for mistakes",
    lesson: "model-4",
    title: "When should a person take over?",
    idea: "Routing means sending a message to the team that can help. A wrong guess can be a minor delay for one person and a serious problem for someone else.",
    example:
      "A message says “Where is my replacement card? Someone just used the old one.” The AI picks card delivery.",
    ask: "What should the product do with this message?",
    choices: [
      [
        "Handle the delivery question first",
        "The delivery question can wait. A person should check the report of unexpected card use promptly.",
      ],
      [
        "Flag the urgent part for a person to check",
        "The customer raised two issues. Give the reviewer both, with unexpected use first. Test whether the team can keep up with alerts.",
      ],
    ],
    best: 1,
    takeaway:
      "Name the most costly mistake, who catches it and what the customer sees while they wait.",
  },
  {
    name: "Test the idea",
    lesson: "build-3",
    title: "How would you know it works?",
    idea: "An evaluation is a test. Start with messages where people have agreed which team should help. Compare the AI’s suggestions with those answers and inspect its mistakes.",
    example:
      "AI picked the right team for 95 of 100 messages. All five errors were urgent reports, and those were the only five urgent reports in the test.",
    ask: "Which result would change your launch decision?",
    choices: [
      [
        "It missed every urgent report",
        "Exactly. Check how often it finds urgent messages separately. Five examples are a warning and a reason to test more cases.",
      ],
      [
        "It got 95% right overall",
        "That average hides the five urgent reports. In this sample, AI sent every one of them to the wrong team.",
      ],
    ],
    best: 0,
    takeaway:
      "Look at who experienced the failures. A good average can hide serious harm.",
  },
  {
    name: "Make a launch call",
    lesson: "build-5",
    title: "What would it take to go live?",
    idea: "A launch plan says who can try a feature first, how the team will spot trouble and how to turn it off. Decide what evidence would make you pause before customers depend on it.",
    example:
      "After a fix, a new sample has no urgent errors. Staff can now compare AI suggestions with their own decisions while keeping the normal support process in place.",
    ask: "What would you recommend next?",
    choices: [
      [
        "Switch all messages to automatic sorting",
        "One clean sample leaves a lot unknown. The next batch may contain a different kind of urgent request.",
      ],
      [
        "Compare suggestions quietly and set a stop rule",
        "Keep staff in charge. Track urgent mistakes and time to the right team. Pause expansion if an urgent report goes to the wrong team.",
      ],
    ],
    best: 1,
    takeaway:
      "Give someone the authority to stop the test and a working process to return to.",
  },
];

export const chapterWhy = {
  flow: "A customer may see a charge while the shop still has no order. Learn which records to check before telling someone their money moved.",
  model:
    "AI can interpret a messy request and still get a crucial detail wrong. Choose where a prediction saves time and what evidence someone should check.",
  agent:
    "An AI agent can carry out tasks for someone. Decide which steps the customer agreed to and where the software must ask again.",
  systems:
    "A missing receipt can make a buyer tap Pay twice. Learn enough about the software behind checkout to design a safe next step with your engineers.",
  measure:
    "A faster process can create more work for staff or leave one group worse off. Pick a measure that captures what customers experience.",
  build:
    "A convincing demo can still fail with real customers. Spell out what the team will test, who can try it and when to pause.",
};

// Include everyday search phrases as well as names someone might hear in a meeting.
export const everydayTerms = [
  [
    "AI model",
    "Software that learns patterns from examples and uses them to predict an answer, such as which team should read a support message.",
    "model-1",
    "artificial intelligence models",
  ],
  [
    "AI agent",
    "Software that can take steps toward a goal, such as comparing offers or preparing an order, within the permissions it has.",
    "agent-1",
    "agents autonomous",
  ],
  [
    "Routing",
    "Choosing where something goes. In the support example, AI reads a message and suggests the team that should receive it.",
    "model-4",
    "model routes route routed misroute routing model routing wrong team sorting support inbox",
  ],
  [
    "Human review",
    "A person checks a suggestion or makes the decision before the next action. The time that takes is part of the cost of the feature.",
    "model-4",
    "manual people human in the loop reviewer",
  ],
  [
    "Score",
    "A number the system uses to rank suggestions. In the support lab, a score of 92 does not mean the suggestion has a 92% chance of being right.",
    "build-4",
    "confidence likelihood",
  ],
  [
    "Cutoff",
    "The dividing line for a decision. With a cutoff of 80, scores of 80 and above go through automatically in the lab. A person checks lower scores.",
    "build-4",
    "threshold minimum",
  ],
  [
    "Accuracy",
    "The share of decisions that were right. Always ask which decisions were counted. The routing lab counts only the messages sent automatically.",
    "build-3",
    "percent correct percentage",
  ],
  [
    "Evaluation",
    "A test of how well the product works. Give it realistic tasks, decide what counts as success and examine the mistakes.",
    "build-3",
    "eval evals tests testing",
  ],
  [
    "Pilot",
    "A small trial before making a change widely available. Decide what to watch and when to stop before it begins.",
    "build-5",
    "limited rollout launch",
  ],
  [
    "AI-native product management",
    "Designing a product around what AI can help people do, how it can fail and who makes the final decision. PM is short for product manager.",
    "model-1",
    "ai native pm product management product manager",
  ],
];
export function matchesTerm([name, definition, , aliases], query) {
  const text = [name, aliases, definition].join(" ").toLowerCase();
  return query
    .toLowerCase()
    .trim()
    .split(/\s+/)
    .every((w) => text.includes(w));
}
