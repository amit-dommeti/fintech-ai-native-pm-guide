export const labIntros = {
  eval: {
    topic: "Support message routing",
    intro:
      "AI suggests a team and scores the match. The cutoff is the minimum score for sending a message without a person checking first.",
    why: "If a report of theft goes to the wrong team, a customer may wait longer for urgent help.",
    start:
      "Select “Try 99” and watch how many minutes people need to review all the messages that score below 99.",
  },
  policy: {
    topic: "Purchase permissions",
    intro:
      "An AI agent can place an order for a buyer. Permission rules define which purchases the buyer has agreed to.",
    why: "A buyer who approves $50 at one shop could end up paying a different seller if a rule is missing.",
    start:
      "Open “Different shop” in the order tests. Compare what the current rules allow with what the buyer approved.",
  },
  recovery: {
    topic: "Missing payment receipts",
    intro:
      "A timeout means checkout stopped waiting for an answer. The payment may already have gone through.",
    why: "Trying again can charge a buyer twice. Two payment notices can also send two parcels for the same order.",
    start:
      "Choose “Read order status” and look at the amount paid. What can you tell while the order is still pending?",
  },
  metrics: {
    topic: "Checkout conversion",
    intro:
      "Conversion is the share of checkout attempts that end in a purchase. Each customer group can have a different completion rate.",
    why: "An increase in first visits can make checkout look worse and lead a team to undo a useful change.",
    start:
      "Select “Before” to use the earlier customer mix for both periods. Watch whether the overall change stays negative.",
  },
  capacity: {
    topic: "Planning for busy periods",
    intro:
      "Capacity is how many checkout attempts a system can handle each second. Each worker is a program that processes those attempts.",
    why: "A flash sale can leave shoppers waiting even when the system handles an average day easily.",
    start:
      "Choose “8× Sale” and compare the target with what the remaining workers can handle during an outage.",
  },
  economics: {
    topic: "Cost of checking orders",
    intro:
      "AI and people can catch orders that would lose money. Subtracting their costs from the losses they prevent gives monthly savings.",
    why: "Reviewing more orders can prevent losses while using up the team’s available hours or costing more than it saves.",
    start:
      "Choose “1%” under “Orders sent to people” and watch how the number of losses prevented and monthly savings change.",
  },
};
