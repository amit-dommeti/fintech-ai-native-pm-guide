export const moneyIntros = {
  "flow-1": {
    topic: "Card payments",
    intro:
      "When someone pays by card, the shop asks the buyer’s bank to approve the amount. The shop still has to accept the order.",
    why: "Choose when checkout says “Order confirmed.” Show it too soon and buyers may wait for something the shop never agreed to send.",
    level: "core",
  },
  "flow-2": {
    topic: "Card holds and charges",
    intro:
      "A card hold temporarily sets money or credit aside. When the shop ships the order, it can collect the amount due for the items it sends.",
    why: "If only the tent ships, the buyer needs to know why the missing stove still appears in the pending amount and how much they’ll actually pay.",
    level: "core",
  },
  "flow-3": {
    topic: "Seller deposits",
    intro:
      "A shop’s bank deposit can be smaller than its sales total. Refunds, fees and money held for later can all explain the difference.",
    why: "Show sellers which amounts they can spend today and which they’re still owed. Otherwise a missing payment can look like an ordinary fee.",
    level: "deeper",
  },
  "flow-4": {
    topic: "Refund limits",
    intro:
      "A refund limit is how much of a payment the shop can still return. Refunds already sent or still being processed use up part of that limit.",
    why: "A buyer asks for $40 back while another refund is pending. Staff and the chat assistant need the same limit so neither promises too much.",
    level: "core",
  },
  "flow-5": {
    topic: "Payments to multiple sellers",
    intro:
      "One shopping basket can contain goods from several sellers. The marketplace divides the buyer’s payment into its own fee and the amount each seller should receive.",
    why: "If only one seller’s payment fails, staff need a way to pay that seller without paying everyone else twice.",
    level: "deeper",
  },
  "flow-6": {
    topic: "Subscription renewals",
    intro:
      "A renewal extends a membership for another paid period. A member can stop the next renewal while keeping the days they’ve already paid for.",
    why: "The cancellation screen should tell members when access ends and whether another charge is coming. Those answers can depend on different dates.",
    level: "deeper",
  },
  "systems-1": {
    topic: "Rules for exchanging data",
    intro:
      "When two programs work together, they need shared rules about what each message means. A payment service might acknowledge a request while it’s still deciding whether to approve it.",
    why: "Before changing a payment message, check what older shopping apps will do with it. A misunderstood reply can send unpaid orders to the warehouse.",
    level: "deeper",
  },
  "systems-2": {
    topic: "Safe payment retries",
    intro:
      "A payment can go through even if the receipt never arrives. A safe retry lets the service recognize a repeat attempt to pay the same bill.",
    why: "A buyer taps Pay again while the assistant is also trying. Your checkout needs to recognize that both attempts belong to one purchase.",
    level: "core",
  },
  "systems-3": {
    topic: "Delayed balance updates",
    intro:
      "Messages about money coming in or going out can arrive late, twice or in the wrong order. The app has to piece together what actually happened.",
    why: "Decide what balance to show while an update is missing. Counting the same withdrawal twice could make someone with money left think their account is empty.",
    level: "deeper",
  },
  "systems-4": {
    topic: "AI spending permissions",
    intro:
      "Spending permissions define what an assistant can do with someone’s money. A business might let it suggest which bills to pay early and require a person to approve each payment.",
    why: "Two suggested payments can each fit a budget and still exceed it together. Decide how to check the remaining budget before each payment goes out.",
    level: "core",
  },
  "systems-5": {
    topic: "Payment processing capacity",
    intro:
      "Capacity is how many payments a service can handle in a given time. If more arrive than it can finish, the rest wait in line.",
    why: "A payday rush can delay wages even when the service usually runs quickly. Use the busiest minutes to decide what delivery time you can promise.",
    level: "deeper",
  },
  "systems-6": {
    topic: "Recovery after payment errors",
    intro:
      "Fixing a payment bug can stop new mistakes. Recovery also means finding every affected transfer, checking where the money went and correcting any extra payments.",
    why: "Customers need to know whether their own money is back. Give them a separate update on corrections when the app starts working again.",
    level: "deeper",
  },
};
