// Keep the opening question short enough to scan in the case list.
// The introduction explains the stakes before the reader sees the figures.
export const caseIntros = {
  "refund-preview": {
    topic: "Customer refunds",
    question:
      "Can an assistant understand a refund request and still send the wrong amount?",
    intro:
      "A customer may want money back for just one item. When an assistant handles the request, a small mistake can refund the whole order or pay the customer twice.",
    exhibitHint:
      "A minus sign marks the old step. A plus sign marks a proposed change. The word max means the larger of two amounts.",
  },
  settlement: {
    topic: "Tracking missing payments",
    question:
      "A bank deposit is smaller than expected. Where did the rest of the money go?",
    intro:
      "A single bank deposit can cover hundreds of sales. Matching those sales to the deposit helps a seller tell which payments arrived, which are still on the way and which need investigation.",
    exhibitHint:
      "Follow one sale from the first payment record to the bank deposit. The last step is for payments that still need an explanation.",
  },
  disputes: {
    topic: "Payment disputes",
    question:
      "Which challenged charges need attention first when the team can only review a few?",
    intro:
      "When a buyer questions a charge, the seller may have a deadline to respond. If an assistant marks too many cases as urgent, sellers may miss that deadline.",
  },
  "payout-time": {
    topic: "Payout timing",
    question:
      "How precise should a delivery date be when a seller needs the money for payroll?",
    intro:
      "A payout moves sales money into a seller’s bank account. Sellers plan bills around the arrival date, so even a short delay can leave them scrambling to cover expenses.",
  },
  "invoice-match": {
    topic: "Matching payments to bills",
    question:
      "One payment could cover several different bills. Which ones should you mark as paid?",
    intro:
      "An invoice tells a customer what they owe. When two sets of invoices add up to the same amount, a wrong guess can leave a paid bill looking overdue.",
  },
  activation: {
    topic: "Measuring signup success",
    question:
      "More sellers finish the signup form. Are more of them able to take a payment?",
    intro:
      "Filling in a form for a new seller can save time. If someone later has to correct those answers, the seller may wait longer to make their first sale.",
  },
  "expense-rules": {
    topic: "Expense reimbursement",
    question:
      "Which meal limit applies when the rules change between dinner and the expense claim?",
    intro:
      "Reimbursement means paying someone back for an expense. An assistant can find a genuine policy and still give the wrong answer if that policy took effect after the purchase.",
  },
  "paid-already": {
    topic: "Automatic reminders",
    question:
      "How do you keep a payment reminder from reaching someone who just paid?",
    intro:
      "Hours can pass between writing a reminder and sending it. A customer who pays during that time may see the message and worry that their payment failed, or even pay again.",
  },
  "quote-clock": {
    topic: "Currency exchange",
    question:
      "What should happen if the exchange rate changes while someone reviews a transfer?",
    intro:
      "An exchange rate determines how much money arrives in another currency. Once an offered rate expires, keeping the same amount for the recipient can cost the sender more.",
  },
  "routing-cost": {
    topic: "The cost of using AI",
    question:
      "Does a cheaper AI tool save money if more documents need a second look?",
    intro:
      "Each document costs money to process. When the assistant needs help, a person spends time reviewing it. Both costs matter when choosing how to handle thousands of requests.",
  },
  renewal: {
    topic: "Subscription renewals",
    question:
      "What can an assistant agree to when the subscription price or billing schedule changes?",
    intro:
      "A customer can give an assistant permission to renew a plan within a budget. A discount may turn a small monthly payment into a full year’s charge today.",
  },
  "thin-sample": {
    topic: "Checking AI accuracy",
    question:
      "Can a tool that reads most forms correctly still fail the same group of customers?",
    intro:
      "An assistant might read common forms well and struggle with an unusual layout. Those customers may have to resubmit documents even when the overall error rate looks low.",
  },
};
