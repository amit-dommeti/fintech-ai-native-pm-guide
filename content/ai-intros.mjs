export const aiIntros = {
  "model-1": {
    topic: "Choosing a job for AI",
    intro:
      "An AI model is software that learns patterns from examples and uses them to make predictions. It might guess which deposit a shop owner means in a message.",
    why: "A wrong guess can send a shop owner chasing the wrong payment. Compare the time spent checking and correcting guesses with simply letting people pick a date.",
    level: "core",
  },
  "model-2": {
    topic: "Reading bills with AI",
    intro:
      "Software can read a bill and copy amounts into a form. A single bill might show both the original price and what remains to be paid.",
    why: "If the software overlooks a deposit, a customer could pay twice for part of the bill. Decide when a person should check the numbers.",
    level: "deeper",
  },
  "model-3": {
    topic: "Evidence behind an answer",
    intro:
      "An AI assistant can look up a rule before explaining a charge. The right rule depends on the customer’s agreement and when the charge was set.",
    why: "Today’s fee may differ from last month’s. Choose which records the assistant should check so customers can see exactly how a charge was calculated.",
    level: "core",
  },
  "model-4": {
    topic: "Human review of AI decisions",
    intro:
      "An automatic receipt matcher can get stuck when two purchases cost the same amount. It can ask someone to check which purchase the receipt belongs to.",
    why: "Sending every match for review makes customers wait. Decide which mistakes are costly enough to justify that wait and who can resolve them.",
    level: "core",
  },
  "model-5": {
    topic: "The cost of getting help",
    intro:
      "A question might pass through a quick lookup, an AI model and a support specialist. Each step adds time or cost, even if it fails.",
    why: "A cheap first attempt can make customers wait through a second one. Compare the full cost and time it takes to get a correct answer.",
    level: "deeper",
  },
  "model-6": {
    topic: "Changes in accuracy over time",
    intro:
      "An invoice reader may struggle more with photos than digital files. If more people submit photos this month, its overall score can fall even when the software stays the same.",
    why: "Check each file type separately before undoing an update. Customers struggling with blurry photos may get more help from a better camera screen.",
    level: "deeper",
  },
  "agent-1": {
    topic: "Permission to act",
    intro:
      "An AI agent is software that can take steps toward a goal for someone. A shopper might ask it to compare prices while keeping the final purchase decision.",
    why: "Choosing a winner and paying a deposit have different consequences. Decide where the agent must pause so a request for options never becomes an unwanted order.",
    level: "core",
  },
  "agent-2": {
    topic: "Limits on repeat purchases",
    intro:
      "A buyer can let an assistant reorder supplies within a monthly budget. Two orders placed at the same time might each count on spending the same money.",
    why: "Decide when to set money aside for a pending order and how buyers can stop future purchases. Otherwise, two small orders can break a larger spending limit.",
    level: "deeper",
  },
  "agent-3": {
    topic: "Approval at checkout",
    intro:
      "A buyer agrees to a particular offer. If the seller replaces a single purchase with a subscription, the buyer faces a new decision even when today’s price stays the same.",
    why: "Choose which changes require a fresh approval. A customer who sees only today’s total may discover the subscription when the next charge arrives.",
    level: "core",
  },
  "agent-4": {
    topic: "Rules for issuing refunds",
    intro:
      "An assistant can prepare a refund and ask a payment service to issue it. Another refund may have used part of the available amount in the meantime.",
    why: "Decide what the customer sees when a refund amount changes or a reply goes missing. A second attempt could otherwise send the same refund twice.",
    level: "deeper",
  },
  "agent-5": {
    topic: "Control over shared information",
    intro:
      "An assistant may read a buyer’s private notes to compare offers. Asking a seller for a quote raises a separate question about which details the seller may see.",
    why: "A buyer could lose bargaining power if the assistant reveals their maximum price. Specify exactly what each seller needs to receive and check what actually leaves the app.",
    level: "core",
  },
  "agent-6": {
    topic: "Orders with missing confirmations",
    intro:
      "A seller can accept an order just before the connection drops. The buyer cannot tell from the checkout screen whether the order went through.",
    why: "A retry could place a second order. Decide who checks with the seller, what the customer sees while waiting and when to follow up.",
    level: "deeper",
  },
};
