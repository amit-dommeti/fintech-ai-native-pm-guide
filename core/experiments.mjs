// All volumes, error paths and operating targets in these exercises are fictional.
const integer = (n, min, max) =>
  Number.isSafeInteger(n) && n >= min && n <= max;
export function capacity({ millions = 36, peak = 2, workers = 2 } = {}) {
  if (
    !integer(millions, 1, 90) ||
    ![2, 8, 15].includes(peak) ||
    !integer(workers, 1, 16)
  )
    throw RangeError("Invalid workload");
  // Keep full precision through the final worker rounding.
  const mean = (millions * 1_000_000) / (30 * 86400);
  const surge = mean * peak;
  const target = surge * 1.3;
  const limit = (workers - 1) * 50;
  const minimum = Math.ceil(target / 50) + 1;
  return {
    mean,
    surge,
    target,
    limit,
    minimum,
    solved: peak === 8 && millions === 36 && workers === minimum,
  };
}

export const routes = [
  { name: "Compact", cents: 5, blocks: [30, 48, 61, 72] },
  { name: "Balanced", cents: 11, blocks: [50, 62, 75, 83] },
  { name: "Deep", cents: 20, blocks: [63, 73, 81, 88] },
];
export const bands = [0, 1, 4, 10];
export function economics({ route = 0, coverage = 0, loss = 80 } = {}) {
  if (
    !integer(route, 0, routes.length - 1) ||
    !bands.includes(coverage) ||
    ![70, 80, 100].includes(loss)
  )
    throw RangeError("Invalid replay");
  const plan = routes[route];
  const orders = 20_000;
  const prevents = plan.blocks[bands.indexOf(coverage)];
  const reviews = (orders * coverage) / 100;
  const minutes = reviews * 5;
  const payroll = (minutes * 30) / 60;
  const inference = (orders * plan.cents) / 100;
  const avoided = prevents * loss;
  const net = avoided - inference - payroll;
  return {
    orders,
    prevents,
    reviews,
    hours: minutes / 60,
    payroll,
    inference,
    avoided,
    net,
    solved: loss === 70 && minutes <= 24 * 60 && net >= 1600 && prevents >= 60,
  };
}

// Once per checkout start, with seven days of observed outcomes in each window.
export const cohorts = [
  { name: "Repeat", old: [7600, 8000], recent: [1920, 2000] },
  { name: "First visit", old: [1400, 2000], recent: [5920, 8000] },
];
export function metrics(mix = "observed", answer = "") {
  if (!["observed", "before", "after", "equal"].includes(mix))
    throw RangeError("Unknown mix");
  const shares = {
    observed: [80, 20],
    before: [80, 80],
    after: [20, 20],
    equal: [50, 50],
  }[mix];
  const rates = ["old", "recent"].map((k, i) =>
    cohorts.reduce(
      (sum, g, n) =>
        sum + ((n ? 100 - shares[i] : shares[i]) * g[k][0]) / g[k][1],
      0,
    ),
  );
  return {
    shares,
    rates,
    delta: Math.round(10 * (rates[1] - rates[0])) / 10,
    solved: mix === "before" && answer === "traffic",
  };
}

// A finite trace for a single shipment. This simulated server keeps the original
// response under the order key, and the amount never changes on retries.
const resolution = {
  replay: [
    "paid",
    "Same key, original receipt",
    "The server replays payment P7. The order is paid once.",
  ],
  fresh: [
    "double",
    "A second payment posts",
    "The server treats the new key as another request. Reconcile both payments and resolve the duplicate before shipping.",
  ],
};
const transitions = {
  unknown: {
    ...resolution,
    lookup: [
      "waiting",
      "Order status still pending",
      "The read replica has not caught up. No new charge has been requested.",
    ],
  },
  waiting: {
    ...resolution,
    wait: [
      "paid",
      "Confirmed by event",
      "A payment confirmation arrives for P7. A status read now agrees.",
    ],
  },
  paid: {
    perEvent: [
      "sentTwice",
      "Two shipping jobs",
      "Both event IDs are valid and different. Deduplicating event IDs alone leaves two jobs for one order.",
    ],
    perOrder: [
      "done",
      "One job committed",
      "Both handlers try to reserve the same shipment. A unique order key in the shipping queue admits one job.",
    ],
    ignore: [
      "stalled",
      "A paid order is waiting",
      "Neither event created a shipping job. The buyer paid and still needs a delivery.",
    ],
  },
};
export const actions = {
  lookup: "Read order status",
  fresh: "Retry with a new key",
  replay: "Replay the original key",
  wait: "Wait for confirmation",
  perEvent: "One job per event ID",
  perOrder: "One job per order ID",
  ignore: "Discard both events",
};
export function recovery(history = []) {
  const trace = [
    [
      "Reply timed out",
      "The buyer approved one $84 order. Request K4 left the checkout. No receipt came back.",
    ],
  ];
  let step = "unknown";
  for (const action of history) {
    const choices = transitions[step];
    if (!choices || !Object.hasOwn(choices, action))
      throw Error("Action out of sequence");
    const [next, title, body] = choices[action];
    trace.push([title, body, actions[action]]);
    step = next;
  }
  const paid = ["unknown", "waiting"].includes(step)
    ? null
    : step === "double"
      ? 168
      : 84;
  const jobs = step === "done" ? 1 : step === "sentTwice" ? 2 : 0;
  return {
    step,
    trace,
    paid,
    jobs,
    available: Object.keys(transitions[step] ?? {}),
    solved: step === "done",
  };
}
