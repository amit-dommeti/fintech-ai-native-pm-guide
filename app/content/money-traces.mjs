export const moneyTraces = {
  "flow-1": {
    title: "Find the seven missing order links",
    steps: [
      [
        "Requests",
        "240 buyers",
        "Start with one row per buyer request. Twelve prints fail the stock check before any payment request leaves the shop.",
      ],
      [
        "Submitted",
        "228 attempts",
        "All 228 remaining buyers try once. Fourteen attempts receive no approval, leaving 214 approved requests to match.",
      ],
      [
        "Orders",
        "207 accepted",
        "Join approved attempts to accepted orders by reference. The approval rate of 93.9% conceals a gap between these records.",
      ],
      [
        "Investigate",
        "7 unmatched",
        "Search the seller’s order history around the restart. An existing order needs its link repaired, while an unused approval may need release.",
      ],
    ],
  },
  "flow-2": {
    title: "Read the tent buyer’s pending charge",
    steps: [
      [
        "Basket",
        "$210 approved",
        "The tent accounts for $150 and the stove for $60. The initial hold covers both items.",
      ],
      [
        "Packing slip",
        "1 tent",
        "The stove misses dispatch. The buyer chose cancellation for unavailable goods, so the store removes that line before collection.",
      ],
      [
        "Capture",
        "$150 final",
        "The store uses its single capture for the shipped tent. The payment record now supports a $150 receipt.",
      ],
      [
        "Release",
        "$60 unused",
        "Verify the release against the authorization. A separate $60 refund would reduce the amount paid for the tent to $90.",
      ],
    ],
  },
  "flow-3": {
    title: "Rebuild the gallery’s payout",
    steps: [
      [
        "Sales",
        "$1,000",
        "Match each completed sale to a line in the payout file. The starting claim is $1,000.",
      ],
      [
        "Deductions",
        "$130",
        "Subtract $100 in refunds and $30 in fees. The processor still owes the gallery $870.",
      ],
      [
        "Reserve",
        "$50 held",
        "Move $50 into a separate claim for later release. The expected bank transfer falls to $820.",
      ],
      [
        "Deposit",
        "$820 matched",
        "Match the transfer reference and amount. Cash plus the outstanding reserve accounts for all $870, so a later release clears the remaining claim.",
      ],
    ],
  },
  "flow-4": {
    title: "Test whether the next $40 fits",
    steps: [
      [
        "Prior credit",
        "$20 returned",
        "Start from the $96 capture. Deduct the completed credit to find $76 of remaining refund capacity.",
      ],
      [
        "Open request",
        "$45 reserved",
        "The processor reply goes missing. Staff keep $45 committed while they investigate the original reference.",
      ],
      [
        "Chat request",
        "$9 short",
        "Available room is $31. The assistant pauses the new $40 request and explains why the full amount cannot proceed yet.",
      ],
      [
        "Decision",
        "$31 or $76",
        "Confirmed success leaves $31 available. Confirmed failure restores $76, enough to approve the new $40 and leave $36.",
      ],
    ],
  },
  "flow-5": {
    title: "Isolate the unpaid seller",
    steps: [
      [
        "Basket",
        "$100",
        "Keep the $60 ceramics line separate from the $40 textiles line. Each has a different seller and transfer reference.",
      ],
      [
        "Market fee",
        "$10",
        "Take $6 from ceramics and $4 from textiles under the agreed 10% fee. The sellers’ combined claim is $90.",
      ],
      [
        "Potter",
        "$54 paid",
        "Match the confirmed transfer to the ceramics payable. Repeating the whole payout would send the potter an extra $54.",
      ],
      [
        "Weaver",
        "$36 open",
        "Confirm the textile transfer failed, verify the repaired destination and link the replacement to the same $36 payable. Close it only on confirmation.",
      ],
    ],
  },
  "flow-6": {
    title: "Race a cancellation against a renewal",
    steps: [
      [
        "Batch prepared",
        "Revision 8",
        "The scheduler copies an upcoming $24 renewal into its queue. The queued copy describes permission at selection time.",
      ],
      [
        "Cancellation",
        "Revision 9",
        "On day 24 the member stops renewal. The service keeps access through day 30 and records the new decision.",
      ],
      [
        "Dispatch",
        "$0 submitted",
        "The worker compares its expected revision 8 with current revision 9. It skips the stale renewal before sending money instructions.",
      ],
      [
        "Access check",
        "Day 31",
        "The prepaid period has ended. Confirm that access expires and no new invoice appears, then close the cancellation request.",
      ],
    ],
  },
  "systems-1": {
    title: "Replay the change in dispatch rules",
    steps: [
      [
        "Old behavior",
        "1,000 releases",
        "Every request receives a successful response. The old client treats each response as permission to ship.",
      ],
      [
        "New contract",
        "940 ready",
        "Only 940 orders have an immediate positive payment decision. The other 60 carry an explicit pending state.",
      ],
      [
        "Review",
        "51 pass",
        "Nine of the 60 fail. Only the remaining 51 can join the dispatch list after review.",
      ],
      [
        "Compare",
        "991 eligible",
        "The revised client releases 940 plus 51 orders. Inspect the nine excluded order references to verify the exact unpaid shipments it prevented.",
      ],
    ],
  },
  "systems-2": {
    title: "Trace one invoice across three requests",
    steps: [
      [
        "Approval",
        "$480",
        "Create a durable payment reference when the workshop approves the invoice. Both the assistant and staff can retrieve it.",
      ],
      [
        "Submissions",
        "3 attempts",
        "The initial request, assistant retry and employee click share the reference. Only the first worker claims the right to submit payment.",
      ],
      [
        "Lost reply",
        "Pending",
        "The worker loses its connection after submission. The other callers see the unresolved record and can check its status.",
      ],
      [
        "Lookup",
        "1 transfer",
        "The provider confirms $480 against the original reference. Update the shared record so all three callers see the same receipt.",
      ],
    ],
  },
  "systems-3": {
    title: "Reconstruct the wallet in source order",
    steps: [
      [
        "Revision 20",
        "$90",
        "The wallet has a confirmed balance and expects change 21 next. Keep that revision beside the amount.",
      ],
      [
        "Revision 22",
        "−$45 waiting",
        "A debit arrives twice with one event identifier. Save a single pending debit and request the missing change before updating available funds.",
      ],
      [
        "Revision 21",
        "+$30 found",
        "The returned booking explains the gap. Apply the credit to $90 to reconstruct the intermediate $120 balance.",
      ],
      [
        "Catch up",
        "$75",
        "Apply the buffered $45 debit once. Publish $75 at revision 22 after both changes commit and the gap closes.",
      ],
    ],
  },
  "systems-4": {
    title: "Choose between two early payment offers",
    steps: [
      [
        "Allowance",
        "$1,000",
        "Read the shared spending limit before comparing proposals. The two discounted payments would consume $1,200 together.",
      ],
      [
        "Compare",
        "$14 or $25",
        "The $700 payment saves $14. The $500 payment saves $25 and has the same deadline, so the reviewer selects it first.",
      ],
      [
        "Reserve",
        "$500 left",
        "Record the selected instruction and its $500 reservation together. The next decision must use this updated allowance.",
      ],
      [
        "Shortfall",
        "$200",
        "The remaining $700 invoice needs full payment for its discount. Defer the proposal until capacity changes or the supplier offers different terms.",
      ],
    ],
  },
  "systems-5": {
    title: "Separate transfer wait from queue drain time",
    steps: [
      [
        "Burst",
        "39,600 in",
        "At 110 transfers per second, six minutes bring 39,600 transfers. The provider can process 80 per second throughout.",
      ],
      [
        "Backlog",
        "10,800",
        "In 360 seconds the provider completes 28,800 transfers. Subtract those from arrivals to find the queue at the end of the burst.",
      ],
      [
        "Last arrival",
        "About 135 sec",
        "Divide 10,800 by 80. The last burst transfer waits behind the existing queue, and later arrivals join behind it.",
      ],
      [
        "Empty queue",
        "6 more min",
        "Normal arrivals use 50 slots per second. The spare 30 clear 10,800 waiting transfers in 360 seconds.",
      ],
    ],
  },
  "systems-6": {
    title: "Account for all 430 submission attempts",
    steps: [
      [
        "Intended",
        "400 transfers",
        "At $25 each, customers intended to move $10,000. All 30 extra attempts need an explanation.",
      ],
      [
        "Completed",
        "394 payments",
        "Count 370 single completions and 24 payments from 12 doubled instructions. Those second payments account for $300 of confirmed excess.",
      ],
      [
        "No movement",
        "26 attempts",
        "Eight instructions failed outright. Another 18 attempts were rejected before funds moved, bringing the accounted attempt count to 420.",
      ],
      [
        "Unresolved",
        "10 attempts",
        "Ten unknown outcomes complete the count of 430. Track their $250 of unresolved principal separately from the $300 of confirmed duplicates.",
      ],
    ],
  },
};
