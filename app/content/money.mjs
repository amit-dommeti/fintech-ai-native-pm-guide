export const money = [
  {
    id: "flow-1",
    title: "Who can confirm the purchase?",
    summary:
      "Trace a card purchase across the parties that can approve a payment, accept an order and deliver the goods.",
    sections: [
      {
        heading: "Draw the trip the message takes",
        body: "A buyer asks an assistant to order a framed print. The seller sets the price and accepts the order. In a typical card flow, a processor helps the seller reach its acquiring institution. The request travels through a card network to the institution that issued the buyer’s card. The issuer usually makes the approval decision. Its response travels back through the chain. One provider may perform several roles, so label the responsibility at each step before drawing company boundaries.",
      },
      {
        heading: "Give each promise an owner",
        body: "An issuer can approve spending without knowing whether a frame is in stock. A seller can reserve inventory while payment is still pending. Keep the order, payment attempt and shipment separate. Give each a durable identifier and record how they relate. For every sentence the assistant might say, identify a record that supports it. An approval supports a statement about payment authorization. A delivery promise needs evidence from the seller’s fulfillment process.",
      },
      {
        heading: "Measure the gaps between systems",
        body: "Start with distinct buying decisions. Count how many reach a payment attempt, receive approval, become accepted orders and eventually ship. Separately count how many attempts each decision needed. This gives a buyer who tried three times the right weight in both reports. Inspect approvals without orders alongside orders without approvals. Each gap calls for different evidence, a different support response and potentially a different remedy. Give the assistant a way to report a gap without guessing its cause.",
      },
    ],
    example: {
      title: "Seven approvals with no order number",
      body: "A print shop records 240 buyer requests. Twelve fail the stock check. The remaining 228 buyers each make one payment attempt, and 214 receive approval. Only 207 accepted orders appear. The payments team sees a 93.9% approval rate, while the seller converts 86.3% of original requests into orders. A lookup by attempt reference finds seven approvals that lost their order link during a restart. The assistant tells those buyers that payment was authorized and the shop is checking the order. Staff check for existing orders before creating any replacements or releasing unused authorizations.",
    },
    question:
      "An approval arrives while inventory is still unconfirmed. What can the assistant report?",
    choices: [
      {
        label: "The item is reserved",
        why: "Inventory allocation belongs to the seller. An issuer cannot verify it.",
      },
      {
        label: "Payment was authorized and stock is being checked",
        why: "This reflects the approval and preserves the unresolved seller decision.",
      },
      {
        label: "The merchant has received the money",
        why: "The approval alone gives no evidence of a deposit.",
      },
    ],
    answer: 1,
    exercise:
      "A shop records 90 buying decisions, 102 attempts, 84 distinct approved decisions and 80 accepted orders, all approved. Calculate the order conversion rate and define the queue for investigation.",
    solution:
      "Divide 80 orders by 90 buying decisions for 88.9% conversion. Join approved decisions to orders by decision identifier. Four approvals lack an accepted order and need investigation. The 12 extra attempts belong in a separate retry report. Check whether any decision received multiple approvals before releasing funds or creating a replacement order.",
    terms: [
      [
        "Issuer",
        "The institution that provides the buyer’s card and usually decides whether to approve a transaction.",
      ],
      [
        "Acquirer",
        "The institution that enables a merchant to accept card transactions through the network.",
      ],
    ],
    cards: [
      [
        "Which record supports a promise that an order is accepted?",
        "An accepted order in the seller’s system, linked to the correct purchase.",
      ],
      [
        "Why count both attempts and buying decisions?",
        "Attempts describe processing work. Decisions describe the number of customer goals served.",
      ],
    ],
    lab: "metrics",
  },
  {
    id: "flow-2",
    title: "What changed when the box shipped?",
    summary:
      "Separate the amount approved from the amount collected and the funds eventually settled.",
    sections: [
      {
        heading: "Read an approval as a limited permission",
        body: "A retailer may ask for card authorization at checkout and collect payment when it ships. Approval can place a hold on available funds. Track the authorized amount, currency, provider reference and capture deadline returned for this transaction. The rules for expiry, partial collection and adjustments vary. An assistant that promises to hold the price for a week needs a separate inventory and pricing commitment, even if the customer’s payment authorization happens to last that long.",
      },
      {
        heading: "Choose a capture policy for missing items",
        body: "Capture asks the processor to collect an authorized amount. Suppose a store ships a tent today and a stove next week. If its arrangement permits only one capture, collecting the tent price now may close the authorization. The store must decide how to handle the stove before submitting that request. Alternatives include waiting, arranging a separately approved payment or dropping the delayed item. Each has a different cost in delivery speed, conversion and buyer effort.",
      },
      {
        heading: "Follow the money after capture",
        body: "Clearing exchanges transaction details and establishes obligations between participants. Settlement transfers funds to discharge those obligations. A seller’s bank deposit may follow another schedule. Track these stages separately when evidence is available. A support assistant should describe what has happened to the order and the payment in language a buyer can verify. Avoid promising when the remaining hold will disappear from a banking screen. The issuer controls what the buyer sees there.",
      },
    ],
    example: {
      title: "The stove misses the truck",
      body: "A buyer authorizes $210 for a $150 tent and a $60 stove. The store can make one final capture, and the buyer has selected cancellation for unavailable items. The warehouse confirms only the tent shipped. The store captures $150, confirms the remaining $60 authorization was released through its provider and cancels the stove. The customer may still see a pending entry for $210. The assistant explains the $150 collection and the release request. Issuing a $60 refund would return money from the tent sale even though the stove was never collected.",
    },
    question:
      "A $75 authorization allows one final capture. Only $48 of goods ship and the rest are canceled. Which instruction fits?",
    choices: [
      {
        label: "Capture $75, then refund $27",
        why: "This creates an avoidable collection and a separate credit for goods already canceled.",
      },
      {
        label: "Refund $27 from the open authorization",
        why: "There is no captured payment against which to issue this refund.",
      },
      {
        label: "Capture $48 and verify the unused hold is released",
        why: "The collection matches the shipment and the remaining authorization is accounted for.",
      },
    ],
    answer: 2,
    exercise:
      "A $320 order can be captured once. A $200 item is ready and a $120 item is expected after authorization expiry. The buyer wants both. Draft a decision rule for the assistant.",
    solution:
      "Check the available capture options and the promised delivery date. Offer to ship the $200 item now and seek fresh approval for the remaining $120 when ready. Explain any change in delivery cost before the buyer chooses. If a single shipment is essential, obtain agreement to wait and arrange authorization for the full amount closer to dispatch.",
    terms: [
      [
        "Authorization",
        "Approval for a payment amount under specific conditions, potentially accompanied by a temporary hold.",
      ],
      [
        "Capture",
        "A request to collect all or part of a previously authorized amount.",
      ],
    ],
    cards: [
      [
        "Which limit matters before splitting a shipment?",
        "Check the allowed capture count, amount and deadline on the actual authorization.",
      ],
      [
        "What does settlement establish?",
        "Funds have moved to discharge obligations between the settling participants.",
      ],
    ],
    lab: "policy",
  },
  {
    id: "flow-3",
    title: "Explain a deposit to the last cent",
    summary:
      "Connect an internal ledger to a payout report and bank entry without hiding unexplained differences.",
    sections: [
      {
        heading: "Record claims before cash arrives",
        body: "Imagine a merchant whose processor owes it the proceeds of a completed sale. In a simplified double-entry ledger, debit the amount due from the processor and credit sales for the same amount. A processing fee debits fee expense and credits the amount due. When the deposit arrives, debit bank cash and credit the amount due. Each posting balances, and the remaining receivable tells the team what it still expects to collect. Keep each currency separate.",
      },
      {
        heading: "Match three independent views",
        body: "Start with the merchant’s transaction ledger, the processor’s payout breakdown and the bank statement. Use transaction references to match sales, fees, returns and adjustments to a payout. Then match that payout to bank activity using the transfer reference, currency and amount. Providers sometimes combine batches or split transfers. Record those relationships explicitly. Two deposits for the same amount on the same day are plausible, so an amount match alone is weak evidence.",
      },
      {
        heading: "Make differences visible until resolved",
        body: "A missing deposit could be a timing difference, an omitted fee or a failed transfer. Track an owner, first observed date, amount and next check for every unresolved difference. Let an AI assistant rank possible matches and show the shared references. Require evidence before posting an adjustment. Correct a mistaken entry with a linked offset and replacement so a reviewer can reconstruct the balance as it looked when the seller first reported the problem.",
      },
    ],
    example: {
      title: "A gallery receives $820 on $1,000 of sales",
      body: "A gallery’s ledger shows $1,000 due before adjustments. Its payout file lists $100 in refunds, $30 in fees and $50 withheld as a temporary reserve. The expected deposit is $820. The bank shows exactly $820 with the matching transfer reference. The gallery moves the $50 into a separate reserve receivable because this example assumes it remains owed. The cash deposit reconciles, yet the gallery still has an outstanding claim for the full reserve amount. When the processor releases the reserve in a later batch, the gallery clears that receivable instead of recording another sale.",
    },
    question:
      "Two payouts for $610 are due. One bank credit for $610 arrives without a usable reference. What should the matching system do?",
    choices: [
      {
        label: "Flag both candidates and seek transfer evidence",
        why: "The deposit is real, but the system lacks enough evidence to assign its source.",
      },
      {
        label: "Clear the oldest payout automatically",
        why: "Age ranks candidates without proving which transfer reached the bank.",
      },
      {
        label: "Apply half to each payout",
        why: "The split invents two partial settlements and obscures the missing transfer.",
      },
    ],
    answer: 0,
    exercise:
      "A baker has $2,400 in sales, $75 in fees, $120 in refunds and a $40 reserve release from an earlier period. The bank deposit is $2,225. Identify the difference and next checks.",
    solution:
      "Expected cash is $2,400 less $75 and $120, plus $40, or $2,245. The deposit is $20 short. Confirm the transfer reference and payout cutoff, then inspect the batch for a separate adjustment or a sale moved to the next batch. Leave the $20 open with an owner and review date until a source record explains it.",
    terms: [
      ["Receivable", "An amount another party owes the business."],
      [
        "Reconciliation",
        "Matching independent records of the same activity and explaining differences.",
      ],
    ],
    cards: [
      [
        "Can a balanced ledger still be wrong?",
        "Yes. A duplicate sale can have balanced entries and still overstate the amount owed.",
      ],
      [
        "How does a temporary reserve affect available cash?",
        "It reduces the current payout while the merchant may retain a separate claim for later release.",
      ],
    ],
    lab: "economics",
  },
  {
    id: "flow-4",
    title: "How much can support still refund?",
    summary:
      "Protect a shared refund limit when people and automated assistants can act on the same purchase.",
    sections: [
      {
        heading: "Start with the payment that collected money",
        body: "A buyer says two items arrived damaged. First locate the order lines and the capture that paid for each. A shopping cart may contain a gift balance, a card payment and multiple shipments. Allocate discounts and eligible shipping charges according to the store’s return policy. The answer to what the seller owes the buyer can differ from the amount still refundable through one payment. Preserve both values and their supporting calculations.",
      },
      {
        heading: "Reserve room for work in progress",
        body: "For a simple single-capture policy, subtract completed refunds and outstanding refund reservations from the captured amount. Check the requested amount and reserve it in one database operation that protects against competing writers. Otherwise two support channels can see the same remaining balance and both spend it. A confirmed failure can release a reservation. An unanswered request stays reserved until the processor can establish its outcome. Display this distinction to staff deciding whether to intervene.",
      },
      {
        heading: "Handle a dispute as a separate claim",
        body: "A buyer may also challenge a transaction through the issuer. That dispute follows its own process and may overlap a return already in progress. Link the two cases, collect the relevant references and route overlapping amounts to review under the provider’s rules. Give the assistant separate wording for a return approved by the store, a refund submitted to the processor and a credit confirmed by the buyer. A buyer checking a bank statement cares about those differences.",
      },
    ],
    example: {
      title: "Two screens share one refund balance",
      body: "A store captured $96 and already returned $20. A staff member requests another $45. The store reserves $45 before submitting it, but the processor response never arrives. A chat assistant then receives a separate request for $40. Available room is $31, calculated as $96 less $20 and $45. The assistant pauses the $40 request and checks the pending operation against the original provider reference. If the processor confirms failure, room rises to $76. If the $45 succeeded, room stays at $31 because the completed amount replaces the reservation in the same update.",
    },
    question:
      "The original refund times out. Which event makes the reserved amount available again?",
    choices: [
      {
        label: "The buyer closes the chat",
        why: "A chat session can close while the processor is still working.",
      },
      {
        label: "The provider confirms final failure with no credit issued",
        why: "The reserved amount can safely return to the available balance after that outcome is recorded.",
      },
      {
        label: "A second employee opens the case",
        why: "A different operator still shares the same capture and refund limit.",
      },
    ],
    answer: 1,
    exercise:
      "A $150 capture has $35 returned and $50 pending. Two distinct $40 requests arrive together. Show a safe ordering and explain why unique request identifiers alone are insufficient.",
    solution:
      "The initial room is $65. Commit one $40 reservation while holding the balance check and reservation together. The other request now sees only $25 and must stop. Both requests can have valid unique identifiers because they represent separate actions. Duplicate detection cannot enforce a shared monetary ceiling. Revisit the blocked action if evidence later releases a reservation.",
    terms: [
      [
        "Refund reservation",
        "An internal allocation that keeps unresolved refund amounts from being spent again.",
      ],
      [
        "Dispute",
        "A challenge to a payment that can trigger an investigation through the payment system.",
      ],
    ],
    cards: [
      [
        "Why keep a timed-out refund reserved?",
        "The processor may have issued the credit even though its reply was lost.",
      ],
      [
        "What changes when a reserved refund succeeds?",
        "Move its amount from pending to completed in one update. Remaining room stays the same.",
      ],
    ],
    lab: "recovery",
  },
  {
    id: "flow-5",
    title: "Split a sale without losing a cent",
    summary:
      "Allocate a marketplace payment across sellers and fees, then follow each obligation through failure and reversal.",
    sections: [
      {
        heading: "Agree on the unit of allocation",
        body: "A marketplace can collect one payment for several sellers. Decide which order lines belong to each seller, who funds discounts and which amount earns the platform fee. Write those choices into the order snapshot. Work in integer units of the currency’s smallest supported denomination. If percentages leave fractions, define how to distribute the remaining units and break ties. Replaying the same order should produce the same allocation even after a seller changes its fee agreement.",
      },
      {
        heading: "Distinguish what is owed from what moved",
        body: "Create a payable for each seller and track transfers against it. A payout failure for one seller leaves that obligation outstanding even if every other seller has received funds. Preserve a unique reference per transfer. A support assistant can explain the affected portion by reading the seller’s own payable and transfer history. It should reveal neither another seller’s earnings nor details from a different seller’s account when describing a shared order.",
      },
      {
        heading: "Plan for a return after payout",
        body: "A refund can arrive after the seller has withdrawn the proceeds. Use the original line allocation and the applicable return policy to determine who funds the refund and whether the platform returns its fee. If the seller owes money back, record a recoverable amount and identify the allowed recovery path. Track the platform’s own funding need separately. The buyer’s refund may become due before the marketplace can recover anything from the seller.",
      },
    ],
    example: {
      title: "One basket and a stalled transfer",
      body: "A market collects $100 for $60 of ceramics and $40 of textiles. The agreed platform fee is 10% of each line. The market records $54 due to the potter, $36 due to the weaver and $10 for itself. The potter receives $54. The weaver’s transfer fails definitively. A service assistant recommends retrying the entire basket, which would pay the potter twice. Operations repairs the weaver’s destination through a verified process, checks that the $36 obligation remains open and creates a replacement transfer linked to the failed attempt. Both transfer records remain visible on the same payable.",
    },
    question:
      "The $60 ceramics line is fully refunded after payout. This market returns its line fee and recovers the seller’s original proceeds. Who funds what?",
    choices: [
      {
        label: "The market returns $6 and records $54 due from the potter",
        why: "These amounts reverse the original ceramics allocation and add up to the buyer’s refund.",
      },
      {
        label: "Both sellers fund the return in proportion to sales",
        why: "The return belongs entirely to the ceramics line.",
      },
      {
        label: "The potter owes $60 and the market keeps $6",
        why: "That would charge the seller for the fee the market agreed to return.",
      },
    ],
    answer: 0,
    exercise:
      "Split a 101-cent promotion among three equally priced lines. Give leftover cents to the largest fractional remainders, using ascending line number to break ties. Then return line two.",
    solution:
      "Each line’s exact share is 33 and one third cents. Assign 33 cents to each first, leaving two cents. All remainders tie, so lines one and two each get an extra cent. Save 34, 34 and 33 cents. For the return, subtract line two’s original 34-cent discount from its list price. Recomputing the split among surviving lines would rewrite the original sale.",
    terms: [
      ["Payable", "An obligation to deliver funds to another party."],
      [
        "Allocation",
        "A recorded division of an amount across recipients, order lines or funding sources.",
      ],
    ],
    cards: [
      [
        "Which check detects rounding drift?",
        "Sum the allocated units and compare them with the exact total in the same currency.",
      ],
      [
        "What survives a failed seller transfer?",
        "The seller’s unpaid obligation and a record of the failed attempt.",
      ],
    ],
    lab: "economics",
  },
  {
    id: "flow-6",
    title: "What exactly did the member cancel?",
    summary:
      "Model renewal, payment permission and access separately so a cancellation changes the intended outcome.",
    sections: [
      {
        heading: "Ask which future behavior should stop",
        body: "A member says to stop charging the old card. They might want a new payment method, a pause or an end to membership. An assistant can identify likely intent, explain the effective date and ask a narrow question when the outcomes differ. Give customers a direct path for a clear cancellation. Record the confirmed choice and timing so a later support agent can explain exactly what the member requested and what the service changed.",
      },
      {
        heading: "Give each clock a separate field",
        body: "Track the paid service period, the next scheduled renewal, permission to initiate future payments and the effective end of access. A failed renewal may begin a grace period if the service offers one. A cancellation may leave prepaid access intact. A change of payment method can preserve both service and renewal. Build a small table of transitions and expected communications. Check that the assistant’s wording agrees with all four fields after every change.",
      },
      {
        heading: "Close the race with scheduled work",
        body: "A renewal worker might select a member before cancellation and submit a charge afterward. Recheck permission and the current subscription revision when claiming the right to send. Coordinate that decision with cancellation writes. If the payment has already crossed the external boundary, record the in-flight attempt and check its outcome separately. A later payment notification should update the relevant invoice without silently turning renewal back on. Measure charge attempts after effective cancellation as a distinct failure.",
      },
    ],
    example: {
      title: "A cancellation beats the overnight job",
      body: "A language club sells 30 days of access for $24. A member paid through day 30 and requests no further renewal on day 24. The club’s policy preserves the six remaining full days. A batch prepared earlier still includes the next $24 charge under membership revision 8. Cancellation writes revision 9 and turns renewal off. At dispatch the worker sees that its expected revision is stale and skips the charge. The assistant confirms access through the end of day 30. On day 31, the access check expires without issuing a new invoice.",
    },
    question:
      "A late success message arrives for an invoice created before the member stopped renewal. Which update is justified?",
    choices: [
      {
        label: "Discard the payment message",
        why: "Ignoring a real payment would leave the financial record incomplete.",
      },
      {
        label: "Restart renewal because money arrived",
        why: "The message says nothing about fresh permission for future charges.",
      },
      {
        label:
          "Record the payment against that invoice and preserve the cancellation",
        why: "Payment history and permission to renew answer different questions.",
      },
    ],
    answer: 2,
    exercise:
      "A subscriber says to keep their lessons and stop using the saved payment method. Draft a response and a verification checklist for the next billing run.",
    solution:
      "Confirm that the subscriber wants to retain access and remove the saved method from future charges. Explain the paid-through date and offer another supported payment arrangement. Record the method change and check scheduled renewals, outstanding invoices and queued retries for references to the old permission. Verify access against the paid period. Explain any unresolved charge already submitted before the change.",
    terms: [
      [
        "Entitlement",
        "The service or feature a member can use for a specified period.",
      ],
      [
        "Grace period",
        "A defined interval during which access continues despite a renewal problem.",
      ],
    ],
    cards: [
      [
        "What protects a cancellation from an old batch?",
        "Recheck current permission and revision when the worker claims the charge.",
      ],
      [
        "Does stopping a billing method settle an open invoice?",
        "An existing obligation needs its own status and resolution.",
      ],
    ],
    lab: "policy",
  },
  {
    id: "systems-1",
    title: "When a new field breaks an old promise",
    summary:
      "Design an API contract that keeps the meaning of money and outcomes stable across client versions.",
    sections: [
      {
        heading: "Specify the meaning of a request",
        body: "An application programming interface, or API, lets another program request a specific action. A payment request needs a defined amount unit, currency, recipient reference, operation identifier and expected order revision. Specify valid ranges, omitted fields and who supplies each value. The assistant might infer that a buyer wants to pay the outstanding balance. The service should calculate that balance from the current invoice and compare it with the amount the buyer actually approved.",
      },
      {
        heading: "Make responses useful without reading prose",
        body: "A successful request can mean a task entered a queue. A later result can confirm that money moved. Return an operation reference and explicit state so a client knows which outcome it has. For an error, provide a stable problem category and the next action allowed by the service. A client can fetch a fresh quote when the price changed or request a correction for an invalid amount. Keep the human explanation free to evolve independently.",
      },
      {
        heading: "Test the oldest client you still serve",
        body: "A new optional field is often harmless when old readers ignore unknown fields. A new state can be dangerous if existing code treats every unfamiliar value as success. Test actual supported clients against recorded examples of new responses. Include the schemas used by AI tools. Where meanings must change, introduce a distinct contract version, run both during migration and track remaining usage. Retire the old behavior only after callers can interpret the new one safely.",
      },
    ],
    example: {
      title: "A successful response causes premature dispatch",
      body: "A parts supplier’s old integration dispatches an order whenever its payment call succeeds. A new fraud review step accepts a request while withholding the payment decision. In a rehearsal with 1,000 orders, 940 complete immediately and 60 enter review. Nine of the 60 later fail. The old client would dispatch all 1,000, exposing nine unpaid shipments. The team keeps immediate decisions on the old contract and introduces explicit pending results on the new one. It runs the same rehearsal again and verifies that only 991 orders become eligible after review.",
    },
    question:
      "A new client receives an unfamiliar payment state. Which default best protects shipment decisions?",
    choices: [
      {
        label: "Treat a successful network response as payment",
        why: "The service may have accepted only the request for processing.",
      },
      {
        label: "Declare a decline and offer another payment",
        why: "The original request might complete and cause an unnecessary second payment.",
      },
      {
        label: "Block dispatch and fetch a supported decision",
        why: "An unknown state cannot establish the positive evidence required to ship.",
      },
    ],
    answer: 2,
    exercise:
      "An old endpoint accepts a decimal amount in dollars. A new endpoint needs integer cents. Sketch a migration for $18.50, including a test that detects accidental reinterpretation.",
    solution:
      "Keep the old decimal field on its original version. Give the new version an explicit minor-unit amount and currency. Convert both inputs into a common internal representation of 1,850 cents. Test the old value 18.50 alongside the new value 1850 and compare the amounts reaching the payment boundary. Reject mixed representations and unexpected precision before any submission.",
    terms: [
      [
        "Contract",
        "The agreed inputs, outcomes, errors and behaviors of an interface.",
      ],
      [
        "Backward compatibility",
        "Existing supported clients continue to behave correctly when a service changes.",
      ],
    ],
    cards: [
      [
        "How can a new response state break an old integration?",
        "The old reader may choose an unsafe fallback for an unfamiliar value.",
      ],
      [
        "What should a queued operation return?",
        "A durable reference, an explicit pending state and a way to retrieve the outcome.",
      ],
    ],
    lab: "eval",
  },
  {
    id: "systems-2",
    title: "The reply vanished. Did the payment land?",
    summary:
      "Give each payment decision a stable identity so that retries can recover an outcome without repeating the purchase.",
    sections: [
      {
        heading: "Separate an action from its attempts",
        body: "An assistant may send a request, lose the reply and reconstruct the conversation on another device. Save a durable identifier for the approved action before sending. Reuse it for attempts to complete exactly that action. Scope the identifier to the relevant account and operation. Two purchases of the same amount from the same supplier can be legitimate. Similar language, price or timing can help staff investigate, but none uniquely identifies a buyer’s decision.",
      },
      {
        heading: "Store the decision where concurrency matters",
        body: "At the service boundary, claim the operation identifier and store the normalized amount, currency, recipient and business reference in one atomic write. A second caller seeing the same identifier and matching details gets the recorded result or a pending reference. Conflicting details must be rejected. Enforce uniqueness in shared storage so two workers cannot each win a private check. Document how long retry records survive and keep a durable business record beyond that interval.",
      },
      {
        heading: "Account for a lost external reply",
        body: "A worker can crash after the provider accepts a payment but before the local record is updated. A local uniqueness check cannot settle that uncertainty. Keep the operation pending, query the provider by the original reference and use an identical retry only where the provider’s contract still protects it. If protection has expired and the result remains unclear, escalate for reconciliation. Let the assistant explain the pending state and offer a status check.",
      },
    ],
    example: {
      title: "Three attempts to pay one repair bill",
      body: "A workshop approves a $480 invoice payment. Its assistant submits one request and retries once after a slow response, while an employee taps Pay on another device. All three callers resolve to the same approved invoice action. One worker acquires the record and sends the provider request. The provider completes the payment, but the worker loses its connection before saving success. The other callers receive the pending reference. A lookup finds the completed $480 transfer and updates the original record. Three attempts produced one transfer, while the workshop can still trace each caller’s experience.",
    },
    question:
      "A retry arrives with the original operation identifier and a new recipient. How should the service respond?",
    choices: [
      {
        label: "Reject the mismatch and require a separately approved change",
        why: "The stored decision remains intact and the new instruction receives its own review.",
      },
      {
        label: "Return the earlier success with no explanation",
        why: "That could make the caller believe the new recipient was paid.",
      },
      {
        label: "Pay the new recipient using the same identifier",
        why: "Changing the recipient changes the action that was approved.",
      },
    ],
    answer: 0,
    exercise:
      "The provider retains retry protection for 24 hours. A $280 payment is still marked pending after 27 hours. Draft a support workflow for an assistant that has no reliable provider lookup.",
    solution:
      "Block further payment submissions against that unresolved obligation. Show the original reference, amount and last confirmed step to an authorized reviewer. Check provider reports and settlement records, allowing for reporting delays. A missing line in an incomplete report proves little. Record the conclusion and require a fresh authorized action only after the reviewer establishes that the original payment cannot complete.",
    terms: [
      [
        "Idempotency",
        "Repeating the same operation has the same intended effect as performing it once.",
      ],
      [
        "Unknown outcome",
        "A request may have taken effect, but the caller lacks reliable evidence either way.",
      ],
    ],
    cards: [
      [
        "Why is amount plus recipient a poor retry key?",
        "A buyer can intentionally make two payments for the same amount to the same recipient.",
      ],
      [
        "What does a timeout establish?",
        "The caller did not receive a timely answer. The underlying operation may still have succeeded.",
      ],
    ],
    lab: "recovery",
  },
  {
    id: "systems-3",
    title: "Yesterday’s event arrives last",
    summary:
      "Process duplicate and out-of-order messages without losing history or reversing a more recent decision.",
    sections: [
      {
        heading: "Find the identity of each fact",
        body: "An event records something the source says happened. A delivery is one attempt to tell you about it. Store the source and event identifier together when that pair uniquely identifies the event. Also record the object it concerns and any revision supplied by the source. A second delivery of the same event can be acknowledged without repeating its effect. Two different events can still concern the same refund, so protect the financial effect by refund identifier too.",
      },
      {
        heading: "Determine whether a message replaces or adds",
        body: "A complete balance snapshot at revision 15 can replace an older snapshot if both cover the same account, currency and scope. A change of minus $20 at revision 15 cannot explain a missing change at revision 14. Ask whether the source promises consecutive revisions for your subscription. If it does, buffer changes after a gap and request missing information. If it does not, reconcile against an authoritative history or current snapshot before inferring an omission.",
      },
      {
        heading: "Keep readers honest about freshness",
        body: "Store the time an event occurred and when it arrived. Neither clock alone establishes authoritative business order across services. Keep a per-object revision where available and show the latest confirmed value along with any unresolved gap. An assistant can answer a historical question from the event log while a spend decision checks a current balance. Tie acknowledgment to durable storage so a crash after receipt leaves work that another worker can finish.",
      },
    ],
    example: {
      title: "The missing $30 credit",
      body: "A membership wallet holds $90 at revision 20. Its feed guarantees consecutive changes. Revision 22 arrives first with a $45 debit, then arrives again under the same event identifier. Applying both deliveries immediately would show zero. The service records one pending change and requests revision 21. That missing event credits $30 for a returned booking. The service applies the credit once, then the debit once, giving $75. During the gap the assistant can describe the last confirmed $90 balance and the pending update, while new spending waits for a reliable check.",
    },
    question:
      "A complete current snapshot shows revision 42. A delayed snapshot for the same scope shows revision 40. What belongs in the current view?",
    choices: [
      {
        label: "Use revision 40 because it arrived last",
        why: "Delivery time can differ from the source’s ordering.",
      },
      {
        label: "Keep revision 42 and preserve the older event for history",
        why: "The newer complete snapshot already describes the later state for this object.",
      },
      {
        label: "Add both balances",
        why: "Each snapshot already represents a total. Adding them double counts the same balance.",
      },
    ],
    answer: 1,
    exercise:
      "A feed delivers one refund twice under different event identifiers. Both refer to the same completed $32 refund. Design a record layout and explain what a replay should produce.",
    solution:
      "Keep both source events in the receipt history. For this single completion effect, enforce one posting per account, refund identifier and effect type. Commit the posting and its processing marker together. On replay, the first event finds the recorded posting and the second points to that same outcome. The ledger retains one $32 credit with two traceable pieces of evidence.",
    terms: [
      [
        "Snapshot",
        "A complete representation of a defined state at a point in its history.",
      ],
      ["Delta", "A change that must be applied to an appropriate prior state."],
    ],
    cards: [
      [
        "Why can a missing revision matter for a delta?",
        "The delta assumes earlier changes have already been applied.",
      ],
      [
        "What prevents two events from creating one refund twice?",
        "A uniqueness rule on the business effect in addition to delivery deduplication.",
      ],
    ],
    lab: "recovery",
  },
  {
    id: "systems-4",
    title: "Where should the assistant stop?",
    summary:
      "Place the boundary between a model’s proposal and the service that can commit a financial action.",
    sections: [
      {
        heading: "Turn a suggestion into a reviewable proposal",
        body: "A small business wants an assistant to identify bills that qualify for early payment discounts. Give the model read access to the relevant invoice details and a way to propose candidates. Have the service resolve the supplier, calculate eligible savings and present an exact amount, destination and expiry for review. Treat invoice text as information supplied by another party. Language inside an attachment cannot change the payer’s approval limits or designate a new authorized recipient.",
      },
      {
        heading: "Check what can change after approval",
        body: "Bind approval to the proposal revision and the facts a reviewer saw. Before committing, verify that the amount, payee, invoice state, expiry and spending authority remain valid. Coordinate the budget check with reservation so two workers cannot consume the same allowance. If a critical fact changed, invalidate the proposal and show the difference. This design lets the assistant answer questions and draft a revision without granting it the power to reinterpret earlier consent.",
      },
      {
        heading: "Make the handoff recoverable",
        body: "In one database transaction, store the approved instruction, its budget reservation and an outgoing work record. A separate worker reads that record and submits the payment. This pattern closes the gap where a service saves an instruction and crashes before notifying the worker. Delivery can still repeat, so use the same durable operation reference at the external boundary. Expose recorded stages to support staff and let the assistant summarize progress from those stages.",
      },
    ],
    example: {
      title: "Two discounts compete for one budget",
      body: "A studio has $1,000 of approved early payment capacity. One invoice costs $700 after a $14 discount. Another costs $500 after a $25 discount. Both proposals fit when read separately. The reviewer chooses the $500 payment first because it saves more and both deadlines are equal. The service reserves $500 and records the outgoing instruction together. The other proposal now exceeds remaining capacity by $200. The assistant explains the shortfall and offers to revisit it later. Splitting the $700 invoice would require new terms because the discount requires full payment.",
    },
    question:
      "The supplier destination changes after a reviewer approves the payment. The amount is unchanged. What should happen?",
    choices: [
      {
        label: "Use the latest destination automatically",
        why: "The reviewer approved a different recipient destination.",
      },
      {
        label: "Ask the model which destination looks most plausible",
        why: "A language judgment cannot establish authority over a payment destination.",
      },
      {
        label:
          "Suspend execution, verify the change and request fresh approval",
        why: "The destination is a material part of the approved instruction.",
      },
    ],
    answer: 2,
    exercise:
      "Draw the recovery sequence when an approved payment and its outgoing work record commit successfully, but the service crashes before it reports success to the reviewer.",
    solution:
      "The reviewer’s client looks up the existing operation instead of creating another. A worker reads the durable outgoing record and checks whether external submission has already begun. If it has, resolve any unknown outcome using the original reference. If it has not, send the approved instruction under that reference. Show the reviewer the recorded stage and keep the reservation until resolution.",
    terms: [
      [
        "Transactional outbox",
        "A record of outgoing work committed together with the business change that requires it.",
      ],
      [
        "Approval scope",
        "The exact action, limits, destination and conditions covered by a decision.",
      ],
    ],
    cards: [
      [
        "Which component decides whether a proposal fits the current budget?",
        "The service that checks and reserves the shared budget.",
      ],
      [
        "What failure remains possible after adding an outbox?",
        "A worker can deliver the instruction more than once, so the receiving operation still needs duplicate protection.",
      ],
    ],
    lab: "policy",
  },
  {
    id: "systems-5",
    title: "Can the service absorb payday?",
    summary:
      "Translate a burst of customer activity into queue growth, recovery time and a measurable reliability target.",
    sections: [
      {
        heading: "Count the work behind each customer action",
        body: "A payroll approval may create hundreds of employee transfers. Each transfer can also generate status requests and reconciliation work. Estimate peak arrivals in the same unit as the bottleneck’s capacity. If a provider limits individual transfer submissions, counting payroll files hides the real load. Measure fan-out by customer size and model retries separately. An assistant that polls every pending item once a second can exhaust shared capacity while adding very little useful information.",
      },
      {
        heading: "Estimate the backlog and its longest wait",
        body: "For a steady burst, multiply the excess arrival rate by the burst duration to estimate work added to a queue. Once the burst ends, divide the backlog by spare processing capacity to estimate drain time. The queue cannot shrink if normal arrivals already consume the whole service rate. Track the oldest waiting item and completion times by customer group. A small number of large batches can delay smaller employers even when the daily average looks healthy.",
      },
      {
        heading: "Write a target a customer would recognize",
        body: "A service level objective specifies a measurable outcome, the eligible population, the threshold and a time window. One example is completing 99.9% of accepted transfers within ten minutes over 30 days. Define the clock start and stop and count unresolved items once their deadlines pass. Report rejection rates separately to detect a service that protects completion times by refusing more traffic. Keep assistant-generated explanations off the critical processing path when deadlines are tight.",
      },
    ],
    example: {
      title: "A six-minute payroll burst",
      body: "A provider can process 80 transfers per second. For six minutes, 110 arrive each second. Starting with an empty queue, the service accumulates 30 extra transfers per second for 360 seconds, or 10,800 waiting transfers. Normal arrivals then fall to 50 per second. The spare 30 per second clears the backlog in six more minutes. Under a strict first-in, first-out model, the last transfer in the burst waits roughly 10,800 divided by 80, or 135 seconds, before processing. Later arrivals extend the drain time without joining the line ahead of that transfer.",
    },
    question:
      "A queue holds 9,000 items. Capacity is 100 per second and fresh arrivals continue at 70 per second. When will it empty under constant rates?",
    choices: [
      {
        label: "90 seconds",
        why: "This uses all capacity for the backlog and ignores continuing arrivals.",
      },
      {
        label: "300 seconds",
        why: "Spare capacity is 30 per second. Clearing 9,000 items at that net rate takes five minutes.",
      },
      {
        label: "About 129 seconds",
        why: "Dividing by the arrival rate does not measure the spare capacity clearing the queue.",
      },
    ],
    answer: 1,
    exercise:
      "A 30-day window contains 200,000 eligible transfers with a 99.9% on-time objective. Of these, 145 finished late and 35 more remain unresolved past the deadline. Calculate the remaining allowance and propose a release decision.",
    solution:
      "The allowed miss rate is 0.1%, giving 200 misses. The 145 late and 35 overdue unresolved transfers consume 180, leaving 20 for this fixed population. A change expected to add 30 misses exceeds that allowance. Delay the full rollout, isolate a smaller trial with an early stop condition and investigate which queue accounts for the existing delays.",
    terms: [
      [
        "Service level objective",
        "A target for a defined measure of service quality over a specified population and time window.",
      ],
      [
        "Error budget",
        "The amount of missed performance the chosen objective allows over its measurement window.",
      ],
    ],
    cards: [
      [
        "Which rate controls how quickly a queue empties?",
        "The service rate minus continuing arrivals, provided that difference is positive.",
      ],
      [
        "Why can a transfer wait less time than the queue takes to drain?",
        "Later arrivals add to total backlog while a first-in, first-out queue keeps them behind the existing transfer.",
      ],
    ],
    lab: "capacity",
  },
  {
    id: "systems-6",
    title: "Restore service, then prove the balances",
    summary:
      "Contain an incident, recover uncertain payments and verify the financial outcome before declaring the work complete.",
    sections: [
      {
        heading: "Stop the behavior that can increase harm",
        body: "A release changes the way an assistant interprets slow responses. Pending transfers begin triggering replacement requests. Disable that action path, pause affected workers and preserve status lookups where they remain reliable. Assign someone to coordinate decisions, someone to reconcile payment records and someone to communicate with customers. Record the time range, affected versions and first known bad action. A rollback can stop new errors while previously submitted payments continue moving outside your system.",
      },
      {
        heading: "Count decisions, attempts and money separately",
        body: "Build an incident table with one row per intended action and links to every submission, provider response and ledger posting. Classify actions by verified outcome. Some completed once, some never left the service, some completed twice and others remain uncertain. Report confirmed excess money separately from potential exposure. Deduplicate customer counts when one person initiated several actions. Use automation to group similar cases, then verify each proposed correction against the underlying transaction evidence.",
      },
      {
        heading: "Reopen with explicit stopping conditions",
        body: "Restart a small share of traffic after testing the fix against a replay of the failure. Monitor new duplicates, aging pending items and reconciliation discrepancies. Define in advance which signals will pause the rollout. Correct verified errors through approved, traceable adjustments. Give affected users a clear next update even if a provider investigation continues. Close the incident with an owner and deadline for each prevention measure, including a test that fails under the original behavior.",
      },
    ],
    example: {
      title: "Counting the extra transfers",
      body: "A service receives 400 intended transfers of $25 each and records 430 submission attempts. Provider evidence shows 370 intended transfers completed exactly once, 12 completed twice and eight each had a single failed attempt. Ten intended transfers have unknown outcomes, each with one submission. The remaining 18 attempts were rejected before funds moved. Confirmed excess is 12 extra transfers times $25, or $300. The ten unknowns represent $250 of unresolved principal. The 30 extra attempts alone would have suggested $750 in duplicates. Staff investigate the ten, prepare corrections for the 12 and contact the eight customers whose transfers failed.",
    },
    question:
      "A rollback restores normal latency. Twelve known duplicate transfers remain open. Which update is accurate?",
    choices: [
      {
        label:
          "Service performance recovered and financial corrections are in progress",
        why: "It separates restored processing from unresolved customer impact.",
      },
      {
        label: "All transfers are correct because latency recovered",
        why: "Response times cannot establish what happened to prior transfers.",
      },
      {
        label: "Resubmit every request from the incident period",
        why: "Replaying successful payments can create further duplicates.",
      },
    ],
    answer: 0,
    exercise:
      "A release caused 16 confirmed duplicate credits of $40. Five other intended credits of $40 each have unknown outcomes. Write an internal update with amounts, containment and a condition for restarting.",
    solution:
      "Report $640 of confirmed excess credits and $200 of unresolved principal. State that automatic replacement credits are paused and status lookups remain available. Assign reviewers to confirm each duplicate and check provider history for the unknowns. Restart a limited share only after a lost-response test produces one credit per intended action. Pause immediately if a new duplicate appears.",
    terms: [
      [
        "Containment",
        "An action that limits further damage while investigation and repair continue.",
      ],
      [
        "Compensating entry",
        "A new linked posting that corrects a prior financial effect while preserving the original history.",
      ],
    ],
    cards: [
      [
        "Why can extra submissions overstate duplicate losses?",
        "Some requests fail or refer to an action the provider has already processed once.",
      ],
      [
        "What evidence supports closing the financial work?",
        "Each affected action has a verified outcome, required corrections reconcile and outstanding customer obligations are accounted for.",
      ],
    ],
    lab: "recovery",
  },
];
