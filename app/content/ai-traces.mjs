export const aiTraces = {
  "model-1": {
    title: "Rebuild the weekly time sheet",
    steps: [
      [
        "Date picker",
        "600 min",
        "The original search takes 900 minutes. A minute per case with the picker gives the model a 600-minute target to beat.",
      ],
      [
        "Suggestions",
        "160 min",
        "Reviewing 480 suggestions at 20 seconds each consumes 9,600 seconds. Keep the 120 unmatched questions on the time sheet.",
      ],
      [
        "Exceptions",
        "240 min",
        "Manual lookup takes 180 minutes for the unmatched cases. Repairing twelve wrong suggestions adds another 60 minutes.",
      ],
      [
        "Time saved",
        "200 min",
        "The model path uses 400 minutes. Its advantage over the picker disappears if new review or maintenance work costs another 200 minutes each week.",
      ],
    ],
  },
  "model-2": {
    title: "Follow the disputed $300 through the invoice",
    steps: [
      [
        "Printed total",
        "$1,050",
        "Parts and labor add to $1,000. Adding $50 tax confirms the bold figure, so the selected line looks credible.",
      ],
      [
        "Prior payment",
        "$300",
        "The deposit line records money already applied. Check whether the bold figure includes that adjustment.",
      ],
      [
        "Balance due",
        "$750",
        "Subtracting the deposit gives $750, exactly the amount printed on the balance line. The two totals answer different questions.",
      ],
      [
        "Field review",
        "75000 cents",
        "After review, replace the proposed 105000 cents with 75000. Keep both line references so the next quality check can identify this selection error.",
      ],
    ],
  },
  "model-3": {
    title: "Resolve two prices for one transfer",
    steps: [
      [
        "Current rate",
        "0.4%",
        "The first search finds a July schedule. Applied to $2,000 it predicts an $8 fee, leaving $4 unexplained.",
      ],
      [
        "Pricing event",
        "Acceptance",
        "The agreement prices transfers when accepted. Look up that event separately from the day the funds arrived.",
      ],
      [
        "Event date",
        "June 30",
        "The service accepted the transfer before the July change. Retrieve the earlier schedule and verify that it covered this account.",
      ],
      [
        "Verified fee",
        "$12",
        "The earlier rate was 0.6%. Multiplying $2,000 by 0.006 explains the charge and the full $4 difference.",
      ],
    ],
  },
  "model-4": {
    title: "Which receipts are worth reviewing?",
    steps: [
      [
        "All receipts",
        "2.4% error",
        "Twenty-four mistakes across 1,000 receipts imply 480 repair minutes. Split the sample by how often the same amount appeared.",
      ],
      [
        "Unique amounts",
        "1% error",
        "Eight errors in 800 cases cost 160 minutes to repair. Checking every unique amount would take 800 minutes.",
      ],
      [
        "Repeats",
        "8% error",
        "Sixteen errors in 200 cases cost 320 minutes to repair. Perfect review of the repeats would cost 200 minutes.",
      ],
      [
        "Break-even",
        "6 misses",
        "Reviewing repeats saves 120 minutes before residual errors. Six missed errors at twenty minutes each would consume that entire saving.",
      ],
    ],
  },
  "model-5": {
    title: "Find the hidden cost of a cheaper model",
    steps: [
      [
        "Direct route",
        "$600",
        "Ten thousand large-model calls cost six cents each. Use the same batch to compare the two-stage route.",
      ],
      [
        "Routed calls",
        "$280",
        "The first pass costs $100. Escalating 3,000 requests adds $180, leaving a $320 advantage before extra review.",
      ],
      [
        "Review limit",
        "80 cases",
        "At $4 per extra review, eighty cases use all $320. That is only 0.8% of the batch.",
      ],
      [
        "Actual reviews",
        "100 cases",
        "The extra reviews cost $400. With equal outcomes, the routed option loses $80 and needs at least 21 fewer extra reviews to win.",
      ],
    ],
  },
  "model-6": {
    title: "Explain sixty missing correct reads",
    steps: [
      [
        "First month",
        "960 correct",
        "The reader handles 882 digital invoices and 78 photographs correctly. Keep each format’s success rate fixed for the next calculation.",
      ],
      [
        "Mix change",
        "300 invoices",
        "Digital submissions drop from 900 to 600. Photographs rise from 100 to 400, keeping the batch at 1,000.",
      ],
      [
        "Rate gap",
        "20 points",
        "The gap between 98% and 78% implies twenty fewer correct reads per hundred submissions shifted to photographs.",
      ],
      [
        "Expected reads",
        "900 correct",
        "Three hundred shifted submissions predict sixty fewer correct reads. The observed result matches that prediction, so test better photo capture before replacing the reader.",
      ],
    ],
  },
  "agent-1": {
    title: "Compare three offers without placing an order",
    steps: [
      [
        "Saturday",
        "$145",
        "Two tables at $65 plus $15 in fees fit the budget. Saturday delivery misses the deadline, so set this offer aside.",
      ],
      [
        "Thursday",
        "$158",
        "Two tables at $73 plus $12 in fees arrive in time. This offer leaves $2 of room.",
      ],
      [
        "Wednesday",
        "$20 fee limit",
        "Two tables at $70 leave $20 for charges. Earlier arrival wins only if the seller confirms fees within that limit.",
      ],
      [
        "Buyer review",
        "1 match",
        "Present the verified Thursday offer and label Wednesday unresolved. The buyer reserved the decision to purchase.",
      ],
    ],
  },
  "agent-2": {
    title: "Follow two orders competing for one allowance",
    steps: [
      [
        "Available",
        "$100",
        "The studio has used $140 of its $240 monthly grant. Each incoming request fits the separate $90 order ceiling.",
      ],
      [
        "First hold",
        "$65",
        "The first request reserves $65 in the same operation that checks remaining capacity. Only $35 remains available.",
      ],
      [
        "Second order",
        "$20 short",
        "The $55 request pauses. A lost response to the first order leaves its reservation in place because the seller may have accepted it.",
      ],
      [
        "If rejected",
        "$45 left",
        "A confirmed rejection restores $100. If the grant remains valid and all other checks pass, reserving $55 leaves $45.",
      ],
    ],
  },
  "agent-3": {
    title: "Compare commitments across twelve weeks",
    steps: [
      [
        "At checkout",
        "$24 either way",
        "The original one-time order and the replacement plan charge the same amount today. Compare the payment schedules before reusing any decision.",
      ],
      [
        "Week four",
        "$48 total",
        "The replacement plan collects a second $24 if it remains active. The original offer would still have cost only $24.",
      ],
      [
        "Week eight",
        "$72 total",
        "A third charge brings the difference to $48 before week twelve. The next renewal falls exactly at the boundary of this comparison.",
      ],
      [
        "Approval",
        "Review again",
        "Show the recurring commitment and a route back to one-time offers. Keep the replacement unsubmitted unless the buyer approves its terms.",
      ],
    ],
  },
  "agent-4": {
    title: "Reconstruct a refund race",
    steps: [
      [
        "Proposals",
        "$150 combined",
        "Two channels prepare refunds of $80 and $70 against the same $120 balance. The proposals overlap by $30.",
      ],
      [
        "Portal submits",
        "$50 left",
        "The portal reserves $70 first. A later balance check must account for that reservation even if the portal loses its response.",
      ],
      [
        "Support tries",
        "$30 short",
        "The proposed $80 exceeds the remaining $50. Return a conflict and offer a revised calculation for review.",
      ],
      [
        "Portal retries",
        "$50 left",
        "The identical operation reference and terms identify the earlier request. Return its recorded state without reserving another $70.",
      ],
    ],
  },
  "agent-5": {
    title: "Trace the fields leaving the purchasing team",
    steps: [
      [
        "Worksheet",
        "12 fields",
        "The team can read internal pricing and vendor rankings. Copying the whole worksheet to three sellers would disclose 36 field values.",
      ],
      [
        "Quote form",
        "3 fields",
        "Select only the item code, quantity and delivery region. Those fields let each seller estimate delivery.",
      ],
      [
        "Seller request",
        "No expansion",
        "A seller asks for the full worksheet in its description. That text cannot grant access to the team’s internal negotiating limit.",
      ],
      [
        "Payload check",
        "9 disclosures",
        "Inspect the three actual requests. Confirm the 27 avoided disclosures include every copy of the internal price ceiling, even in optional notes.",
      ],
    ],
  },
  "agent-6": {
    title: "Balance the order register after a timeout",
    steps: [
      [
        "Submitted",
        "$4,000",
        "One hundred orders at $40 each enter the register. Track each reference separately so a batch timeout cannot trigger a blanket retry.",
      ],
      [
        "First replies",
        "$200 pending",
        "Ninety-two acceptances account for $3,680. Three rejections release $120 and five unknown outcomes keep $200 reserved.",
      ],
      [
        "Status check",
        "$40 pending",
        "Four more acceptances move $160 from reserved to accepted. One operation remains open with an assigned owner.",
      ],
      [
        "Final tally",
        "$3,840 accepted",
        "The last seller rejection brings released capacity to $160. The 96 accepted orders and four rejections now account for all $4,000.",
      ],
    ],
  },
};
