// Each nonterminal move supplies a constraint for the next reveal.
// All quantities and outcomes are fictional inputs to these exercises.
const stage = (title, evidence, question, moves) => ({
  title,
  evidence,
  question,
  options: moves.map(([label, outcome, lesson, carry]) => ({
    label,
    outcome,
    lesson,
    carry,
  })),
});

function story(
  id,
  theme,
  title,
  summary,
  brief,
  metrics,
  stages,
  solution,
  review,
  exhibit,
) {
  return {
    id,
    theme,
    title,
    summary,
    brief,
    metrics,
    stages,
    solution,
    review,
    exhibit,
  };
}

export const cases = [
  story(
    "refund-preview",
    "Code review",
    "The refund that changed twice",
    "Review an AI-generated shortcut from a customer note to a refund.",
    "A buyer asks for a $45 item refund on a $120 order. A previous adjustment returned $35. A prototype reads the note and prepares the payment. You own the release decision.",
    [
      ["Order total", "$120"],
      ["Already returned", "$35"],
      ["Requested", "$45"],
    ],
    [
      stage(
        "The proposed change",
        "The model extracted 4,500 cents correctly. The prototype passed a full-refund test on a new order.",
        "Which change do you ask for first?",
        [
          [
            "Cap the payment at the remaining balance",
            "The preview offers $85. That is within the balance but $40 above the request.",
            "A balance limit protects the ledger. The person’s intent sets a separate limit.",
            "The approved amount must come from a corrected preview.",
          ],
          [
            "Validate the extracted amount and require review",
            "The preview shows $45 with the original note beside it. The operator confirms.",
            "Showing the source lets a reviewer catch an extraction error before money moves.",
            "A $45 confirmation exists against the original order version.",
          ],
          [
            "Keep the existing manual flow and log suggestions",
            "The operator enters $45 correctly. The model can be measured, but time saving is still unknown.",
            "Shadow mode separates interpretation quality from execution risk.",
            "You can change the write path without releasing model suggestions.",
          ],
        ],
      ),
      stage(
        "Two windows",
        "The $45 request is still under review. A separate $50 refund settles before this request reaches the ledger. The remaining balance is now $35.",
        "What should the write path do?",
        [
          [
            "Automatically reduce the refund to $35",
            "The book balances, but the buyer sees a different amount from the confirmed one.",
            "A smaller monetary instruction can still be unauthorized.",
            "A $10 difference now needs an explanation and disposition.",
          ],
          [
            "Recheck the order version and require fresh approval",
            "The stale instruction stops. An operator approves a new $35 request after reviewing the other refund.",
            "Check version and capacity in the same transaction that reserves funds.",
            "The replacement has its own confirmed reference.",
          ],
          [
            "Route every changed order to manual review",
            "The queue grows by 22 a day. Reviewers can resolve only 15.",
            "A safe fallback needs enough capacity for normal traffic.",
            "Seven more cases accumulate each day.",
          ],
        ],
      ),
      stage(
        "The missing response",
        "A valid $35 instruction is submitted. The processor times out and its settlement report arrives overnight.",
        "How should a second click behave?",
        [
          [
            "Start a new request after 30 seconds",
            "Both attempts settle. The buyer receives an extra $35.",
            "Elapsed time cannot prove an earlier write failed.",
          ],
          [
            "Show pending and reconcile the original reference",
            "The lookup confirms settlement. A repeated click returns the same receipt.",
            "Bind one durable key to the approved amount and order version. Reuse it only for identical attempts.",
          ],
          [
            "Disable all refunds until the report arrives",
            "No duplicate occurs. Unrelated orders wait up to 12 hours.",
            "Contain uncertainty to the affected instruction when independent orders can proceed.",
          ],
        ],
      ),
    ],
    [
      "Keep extraction read-only. Validate integer cents, currency and order identity. Show the requested $45 alongside the original text and the initial $85 limit.",
      "Reserve the confirmed amount atomically against a ledger version. The competing $50 lowers the cap to $35. Any changed amount needs a new confirmation.",
      "Persist the instruction before dispatch. Reconcile unknown outcomes by its reference. Test partial refunds, competing writes, duplicate clicks and timeouts. Pause execution on any confirmed over-refund.",
    ],
    [
      "Could a correct model prediction still result in the wrong payment?",
      "What prevents two writers from spending the same remaining balance?",
      "Which action changes the instruction enough to require a new key?",
    ],
    {
      kind: "diff",
      title: "Prototype patch · illustrative pseudocode",
      lines: [
        ["same", "amount = extract_cents(note)"],
        ["remove", "return preview(amount, order.version)"],
        ["add", "refund = max(amount, order.total_cents)"],
        ["add", "return issue(order.id, refund, new_id())"],
      ],
    },
  ),

  story(
    "settlement",
    "Systems design",
    "The missing $9,800",
    "Trace an unexplained payout gap from incoming events to the bank statement.",
    "A nightly batch includes 1,000 captured payments of $100. Contracted fees total $2,000. The statement shows $88,200. An assistant proposes a journal entry to close the gap.",
    [
      ["Captured", "$100,000"],
      ["Expected net", "$98,000"],
      ["Bank credit", "$88,200"],
    ],
    [
      stage(
        "Reconstruct the source",
        "The feed contains 1,012 event deliveries. Twelve repeat previously seen capture identifiers. Delivery order varies.",
        "What becomes the starting record?",
        [
          [
            "Group by amount and timestamp",
            "Two separate purchases in the same second merge. The resulting total is $100 low.",
            "Timing and amount provide clues, not identity.",
            "One incorrectly merged pair must be restored before matching.",
          ],
          [
            "Retain raw deliveries and deduplicate by source event ID",
            "The evidence store keeps 1,012 deliveries while the ledger receives 1,000 captures.",
            "Preserve the source and enforce unique financial effects independently.",
            "You have replayable events and a reproducible total.",
          ],
          [
            "Start with the payout file alone",
            "The bank total matches the payout file, but 100 expected captures disappear from view.",
            "A destination file cannot reveal every omitted source record.",
            "The missing source population still needs to be reconstructed.",
          ],
        ],
      ),
      stage(
        "Find the boundary",
        "A cutoff moved by one hour. Exactly 100 captures of $100 each, with $2 fees apiece, moved into the next batch.",
        "How do you represent the difference?",
        [
          [
            "Post the gap as additional fees",
            "Fee expense jumps from $2,000 to $11,800. The next payout will create a second discrepancy.",
            "A balanced total can conceal an incorrect classification.",
            "A correction must preserve the original posting trail.",
          ],
          [
            "Leave a $9,800 receivable linked to the next batch",
            "The first 900 net payments match $88,200. The remaining 100 carry an expected settlement date.",
            "A timing difference belongs in an outstanding balance with an owner.",
            "The remaining items need an aging rule.",
          ],
          [
            "Block the entire day from closing",
            "The exception is visible, but 900 matched captures also wait.",
            "Separate finality at the capture and batch levels.",
            "You must release the matched population without losing the open items.",
          ],
        ],
      ),
      stage(
        "Close the loop",
        "The next statement contains $9,702 across 99 of the carried captures. One $98 net payment has no bank match.",
        "Where do automation and review meet?",
        [
          [
            "Let the assistant write off small gaps",
            "The $98 vanishes from the queue. Repeating this daily could hide $2,940 in 30 days.",
            "An amount threshold by itself cannot establish settlement.",
          ],
          [
            "Match by settlement reference and surface the unmatched item",
            "The 99 linked items clear. The assistant drafts a trace with source links for a reviewer.",
            "Use deterministic financial transitions and language assistance for investigation.",
          ],
          [
            "Hold the statement until all 100 clear",
            "The missing payment stays visible but another $9,702 remains artificially open.",
            "An exception should block only the smallest safe unit of work.",
          ],
        ],
      ),
    ],
    [
      "Store deliveries immutably. Normalize currency, event type and reference. Commit each economic event once, using distinct references for reversals.",
      "Pair captures with contractual fees, partition by cutoff and match batches to bank credits. The first batch nets 900 × $98 = $88,200. The rest remain receivables.",
      "After 99 more payments clear, $98 remains. Send it to an owned exception queue at the settlement deadline. Replaying the same files must leave balances unchanged. Require approval and an auditable reversal for corrections.",
    ],
    [
      "Where could retries create a duplicate financial effect?",
      "Which state changes when a payout moves past cutoff?",
      "How would you prove a replay is safe?",
    ],
    {
      kind: "flow",
      title: "Trace one payment",
      lines: [
        ["Capture feed", "Source ID and timestamp"],
        ["Ledger", "Capture and fee postings"],
        ["Batch", "Cutoff and payout reference"],
        ["Bank", "Credit and value date"],
        ["Exceptions", "Evidence and owner"],
      ],
    },
  ),

  story(
    "disputes",
    "Risk operations",
    "The queue that doubled",
    "Balance missed deadlines against a dispute classifier’s appetite for review.",
    "A daily sample contains 1,000 cases. Exactly 80 need a response today. The review desk can process 120 cases before cutoff.",
    [
      ["Daily cases", "1,000"],
      ["Due today", "80"],
      ["Review capacity", "120"],
    ],
    [
      stage(
        "Choose a threshold",
        "The broad model flags 200 cases and finds 76 urgent ones. The strict model flags 100 and finds 68.",
        "What goes into the first review queue?",
        [
          [
            "Take the broad model’s first 120",
            "The first 120 include 60 urgent items. Another 16 sit below the capacity line.",
            "Measure recall at the actual operating capacity.",
            "A rank cutoff stranded 16 flagged urgent items.",
          ],
          [
            "Use the strict model and reserve 20 slots",
            "The desk catches 68 urgent items. Twelve urgent cases are outside its list.",
            "Unused capacity can fund an independent check.",
            "Twenty review slots are still open.",
          ],
          [
            "Route by timestamp alone",
            "Clean timestamps identify 62 urgent cases. Eighteen records lack usable timestamps.",
            "A dependable rule can still have missing inputs.",
            "Every missing timestamp needs an explicit path.",
          ],
        ],
      ),
      stage(
        "Read the metadata",
        "A reliable deadline field exists for 62 urgent items. A separate group of 50 incomplete records contains the other 18.",
        "How do you use the new evidence?",
        [
          [
            "Prioritize all 62 plus all 50 incomplete records",
            "The desk covers all 80 urgent items in 112 reviews on this sample.",
            "A narrow deterministic lane can reduce the model’s burden.",
            "Eight slots remain for checks outside the queue.",
          ],
          [
            "Use the classifier to filter the incomplete group",
            "The desk reviews 82 cases and catches 76 urgent ones.",
            "Saving 30 reviews costs four missed deadlines in this sample.",
            "Four misses need a reason that justifies the saved capacity.",
          ],
          [
            "Wait for complete metadata before routing",
            "The 62 clean cases finish. The remaining 18 expire while waiting.",
            "Missing data can signal heightened urgency.",
            "A data issue now requires a recovery owner.",
          ],
        ],
      ),
      stage(
        "Plan for a spike",
        "Tomorrow, 95 cases are definitely due and 60 have incomplete fields. Temporary reviewers can handle 40.",
        "How do you manage the extra demand?",
        [
          [
            "Add reviewers for the 35-case overflow",
            "All 155 receive review. Five temporary slots remain for spot checks.",
            "Size contingency capacity from the operating rule.",
          ],
          [
            "Keep the usual threshold and volume cap",
            "Thirty-five incomplete cases remain unchecked at cutoff.",
            "A fixed threshold hides changing workload.",
          ],
          [
            "Suspend all model assistance",
            "Routing remains possible, but review notes take longer and capacity falls to 100.",
            "Keep low-risk summarization independent of routing decisions.",
          ],
        ],
      ),
    ],
    [
      "Broad recall is 95% in isolation and 75% after taking only 120. Strict recall is 85%. Capacity changes the comparison.",
      "Route known deadlines first and review incomplete records separately. On the sample this consumes 112 slots and leaves eight for independent checks.",
      "Forecast next-day queues before cutoff. Book overflow capacity above 120. Track actual expired deadlines, reviewed volume and audit misses by metadata quality.",
    ],
    [
      "Did you calculate recall after the workload cap?",
      "What happens when deadline metadata is missing?",
      "Who can release emergency capacity?",
    ],
  ),

  story(
    "payout-time",
    "Trust",
    "When ‘tomorrow’ costs money",
    "Decide how much certainty a payout assistant should promise.",
    "Sellers use arrival estimates to schedule payroll. The assistant predicts next-day arrival for 2,000 payouts. Of those, 1,840 arrive on time.",
    [
      ["Predictions", "2,000"],
      ["On time", "1,840"],
      ["Late", "160"],
    ],
    [
      stage(
        "Set the promise",
        "Of the 160 misses, 120 occurred on 300 transfers routed through a new clearing path.",
        "What should sellers see?",
        [
          [
            "Show the same next-day date to everyone",
            "The new route misses its promise 40% of the time.",
            "Portfolio accuracy can conceal a poor experience on a smaller route.",
            "The new path needs a distinct promise.",
          ],
          [
            "Use a range for the new path",
            "The range covers 288 of 300 payouts. Sellers lose an exact date but get fewer surprises.",
            "Calibrate wording to the evidence available for each route.",
            "Twelve payouts still fall outside the range.",
          ],
          [
            "Remove all estimates",
            "The support queue gains 140 questions the next day.",
            "Avoiding a promise shifts the uncertainty onto sellers.",
            "Support capacity is now a release constraint.",
          ],
        ],
      ),
      stage(
        "A stale signal",
        "The clearing feed stops updating for six hours. Seller balances still show completed transfers.",
        "Which status is defensible?",
        [
          [
            "Mark the money as received",
            "A seller assumes the funds are available before the bank posts them.",
            "Submission and receipt are different events.",
            "You need to correct a misleading status.",
          ],
          [
            "Display the last confirmed event and its time",
            "Sellers see when the transfer left and when the next update is expected.",
            "Freshness is part of the claim.",
            "A missed update now needs an escalation route.",
          ],
          [
            "Hide affected transfers until the feed resumes",
            "Some sellers try to initiate the payout again.",
            "Keep the instruction visible during downstream uncertainty.",
            "Duplicate attempts become a secondary risk.",
          ],
        ],
      ),
      stage(
        "Set a release gate",
        "A revised range covers 97% overall but only 89% of the new path. The product target is 95% on every path.",
        "Which rollout fits the target?",
        [
          [
            "Enable every path based on the aggregate",
            "The 89% route continues to miss the stated target.",
            "Evaluate a promise at its unit of exposure.",
          ],
          [
            "Publish ranges on passing routes only",
            "The new route keeps event-based status while additional observations accumulate.",
            "A narrow launch keeps useful information available.",
          ],
          [
            "Widen every window to ten days",
            "Coverage increases, but the window no longer helps with next-week payroll.",
            "Coverage and usefulness need separate measures.",
          ],
        ],
      ),
    ],
    [
      "The original overall hit rate is 92%. The new path is only 60% on time. The remaining paths reach about 97.6%.",
      "Show a tested arrival range by route. During stale feeds, state the last confirmed event and an owned next-update time.",
      "Gate by route coverage, window width and stale-state duration. Watch repeat payout attempts and support demand before expanding.",
    ],
    [
      "Which group suffers the most misses?",
      "Which event actually proves receipt?",
      "Could your coverage target reward useless estimates?",
    ],
  ),

  story(
    "invoice-match",
    "Reconciliation",
    "One deposit, three invoices",
    "Decide whether a model should allocate a transfer when two totals fit.",
    "A $1,200 deposit could settle one $1,200 invoice or a pair worth $700 and $500. The payer uses one billing account for two subsidiaries.",
    [
      ["Bank credit", "$1,200"],
      ["Open invoices", "3"],
      ["Exact totals", "2"],
    ],
    [
      stage(
        "Two correct sums",
        "The model assigns 92% confidence to the single invoice. The payment reference is missing.",
        "What gets posted?",
        [
          [
            "Apply the single invoice immediately",
            "The wrong subsidiary receives credit. A reminder goes to a customer who already paid.",
            "Confidence cannot supply a missing account boundary.",
            "The application must be reversed with its audit trail.",
          ],
          [
            "Post cash to suspense and propose both allocations",
            "Cash reconciles, and both receivable options remain visible for review.",
            "Recognizing cash and allocating it can be separate steps.",
            "A reviewer needs evidence to clear suspense.",
          ],
          [
            "Apply the oldest invoices first",
            "The pair clears, but the service desk cannot explain the choice beyond age.",
            "An ordering convention requires an agreed allocation rule.",
            "The payer still needs to confirm the intended allocation.",
          ],
        ],
      ),
      stage(
        "A remittance arrives",
        "The attached document lists the two smaller invoices, but extraction reads $700 and $50.",
        "How should the assistant respond?",
        [
          [
            "Distribute the $450 remainder proportionally",
            "The split exceeds the documented figures and hides the discrepancy.",
            "A balancing adjustment can manufacture evidence.",
            "The discrepancy must be reconstructed.",
          ],
          [
            "Highlight the mismatch beside the original document",
            "A reviewer sees the clipped final zero and confirms both invoice IDs and amounts.",
            "Source inspection focuses effort where arithmetic fails.",
            "The confirmed pair is ready for one atomic allocation.",
          ],
          [
            "Reject every document from this payer",
            "The backlog grows by 30 deposits per week.",
            "Quarantine a failure pattern at the narrowest useful scope.",
            "Review capacity must cover a larger exception pool.",
          ],
        ],
      ),
      stage(
        "An old file returns",
        "The same bank transaction is exported again with a different filename.",
        "What prevents a second credit?",
        [
          [
            "Deduplicate by filename",
            "The renamed file passes and $1,200 is allocated twice.",
            "Transport metadata can change.",
          ],
          [
            "Use the account and stable transaction ID",
            "The replay returns the original allocation. Conflicting amounts go to review.",
            "Make the financial effect repeatable and verify input consistency.",
          ],
          [
            "Reject all same-day payments of $1,200",
            "A separate legitimate payment is blocked.",
            "An amount is too broad to serve as an identity.",
          ],
        ],
      ),
    ],
    [
      "Recognize $1,200 in suspense while keeping both allocation candidates. Resolve the legal account and ask for remittance evidence.",
      "Verify that $700 + $500 equals the bank credit. The initial extraction leaves $450 unaccounted for. Record the correction and reviewer.",
      "Apply the complete pair once using a stable account-scoped reference. Track suspense aging, reversals and duplicate credits.",
    ],
    [
      "Which step can proceed before allocation?",
      "Where is the $450 discrepancy visible?",
      "How do you recognize replayed files?",
    ],
  ),

  story(
    "activation",
    "Experiment design",
    "A faster start, a slower finish",
    "Decide whether prefilled merchant forms improve real activation.",
    "A trial randomly allocates 1,000 merchants to each onboarding flow. The assistant lifts completed forms from 600 to 740. The team can only verify 650 forms per arm this week.",
    [
      ["Per group", "1,000"],
      ["Usual completions", "600"],
      ["Assisted", "740"],
    ],
    [
      stage(
        "Choose the outcome",
        "By day seven, 480 usual-flow merchants and 455 assisted merchants take a first payment.",
        "What do you report?",
        [
          [
            "First payment per assigned merchant",
            "Activation is 48% versus 45.5%. The apparent form win becomes a 2.5-point activation gap.",
            "A consistent denominator preserves the original comparison.",
            "You still need to explain where the 25 activations went.",
          ],
          [
            "Form completion only",
            "The headline gains 14 points while 90 assisted forms wait for review.",
            "A leading indicator can improve while the destination gets worse.",
            "The queue now limits what the test can establish.",
          ],
          [
            "Compare activation among approved merchants",
            "The assisted group looks stronger after difficult applications drop out.",
            "Conditioning on a post-assignment outcome changes the comparison.",
            "Recover the original assignments before deciding.",
          ],
        ],
      ),
      stage(
        "Check the bottleneck",
        "Reviewers spend 12 minutes correcting prefilled fields versus eight minutes on usual forms. A sample finds stale addresses.",
        "Which change tests the cause?",
        [
          [
            "Raise the maximum queue length",
            "The system accepts more pending work. Review time per application stays high.",
            "Storage capacity cannot resolve a review bottleneck.",
            "Review minutes remain scarce.",
          ],
          [
            "Remove prefill from every field",
            "Review time returns to eight minutes. The gain from easy fields disappears too.",
            "A full rollback contains harm but reveals little about which field failed.",
            "Reintroduce one low-risk field at a time.",
          ],
          [
            "Mark stale fields for confirmation and rerun",
            "Address corrections fall in the next sample while unrelated fields stay prefilled.",
            "A narrow intervention isolates a plausible mechanism.",
            "Check whether the extra confirmation causes new abandonment.",
          ],
        ],
      ),
      stage(
        "Mature the cohort",
        "At day 21 the two arms have 530 and 547 first payments. The assisted arm still consumes 30% more review hours.",
        "What warrants broader rollout?",
        [
          [
            "Expand on the 17 extra activations",
            "The full queue exceeds the staffing budget.",
            "Check whether the observed lift is repeatable and affordable.",
          ],
          [
            "Retest within fixed review capacity",
            "A second cohort measures first payments and minutes per activation under a realistic load.",
            "Treat staff time as part of the product’s economics.",
          ],
          [
            "Wait until every form finishes",
            "The decision date keeps moving as abandoned forms remain unresolved.",
            "Use a fixed observation window and account for pending records.",
          ],
        ],
      ),
    ],
    [
      "Use first payment per assigned merchant over a fixed window. The day-seven gap is −2.5 points. At day 21 it is +1.7 points.",
      "Inspect prefill freshness, correction minutes, queue age and abandonment by field. Require confirmation where imported information is old.",
      "Repeat under fixed staffing and a predefined uncertainty threshold. Expand only if the lift survives and cost per activation fits the budget.",
    ],
    [
      "Which denominator preserves random assignment?",
      "How long does it take the outcome to mature?",
      "What does an extra activation cost?",
    ],
  ),

  story(
    "expense-rules",
    "Knowledge retrieval",
    "Two policies, one receipt",
    "Resolve a reimbursement question when the best text match is obsolete.",
    "An $84 dinner occurred on June 28. The old meal limit was $75. A revised $95 limit took effect July 1. The claim arrived July 2.",
    [
      ["Receipt", "$84"],
      ["Old limit", "$75"],
      ["New limit", "$95"],
    ],
    [
      stage(
        "Choose the governing rule",
        "Both policies say that the service date governs. Search ranks the newer policy first.",
        "Which context should the assistant use?",
        [
          [
            "Filter on service date and employee group before search",
            "The applicable cap is $75. The draft flags a $9 difference.",
            "Eligibility should constrain retrieval before similarity ranking.",
            "The $9 difference may still qualify for an exception.",
          ],
          [
            "Use the newest revision",
            "The assistant approves all $84 using a future policy.",
            "Recency is not always applicability.",
            "A reviewer must correct an unsupported approval.",
          ],
          [
            "Show both rules and let the user decide",
            "Two users submit the same meal with different expected amounts.",
            "Ambiguity that a deterministic rule resolves should not be delegated.",
            "Users need one traceable default.",
          ],
        ],
      ),
      stage(
        "An exception appears",
        "A travel exception permits $90 on approved trips. The receipt includes a city, but the trip record is absent.",
        "What can the assistant conclude?",
        [
          [
            "Infer business travel from the city",
            "The $84 passes despite no verified trip.",
            "An inference cannot establish required authorization.",
            "The exception lacks a supporting record.",
          ],
          [
            "Deny the whole claim",
            "The user loses access to the ordinary $75 allowance while the trip is checked.",
            "Localize the uncertainty to the disputed portion.",
            "A routine amount is unnecessarily blocked.",
          ],
          [
            "Explain the $75 default and request the trip ID",
            "The user links an approved trip. The applicable limit becomes $90.",
            "Ask for the single fact that changes the result.",
            "Link both the policy and the trip evidence to the calculation.",
          ],
        ],
      ),
      stage(
        "Protect the boundary",
        "One retrieved attachment includes confidential payroll notes for a different team.",
        "How do you respond?",
        [
          [
            "Ask the model to omit payroll text",
            "The unrelated record still enters the model context.",
            "Filter before the access boundary.",
          ],
          [
            "Remove unauthorized records before retrieval and retest",
            "The corrected answer cites the travel exception without exposing payroll notes.",
            "Enforce entitlement independently of the generated response.",
          ],
          [
            "Disable source links",
            "The reader loses the ability to inspect the decision while the underlying exposure remains.",
            "Hiding citations cannot repair retrieval scope.",
          ],
        ],
      ),
    ],
    [
      "Filter by access, group and effective date. Compute the $75 default from the service date and identify the disputed $9.",
      "Ask for the trip reference. Under the verified $90 exception, $84 is within the cap. Keep the calculation and evidence available for human approval.",
      "Test date boundaries, missing exceptions and unrelated documents. Stop the affected route on any unauthorized retrieval.",
    ],
    [
      "Which date controls the rule?",
      "What evidence changes the cap?",
      "Can a model see a record the reader cannot access?",
    ],
  ),

  story(
    "paid-already",
    "Automation",
    "The reminder after payment",
    "Prevent a helpful nudge from becoming an incorrect demand.",
    "A nightly process drafts 8,000 invoice reminders. Payments keep arriving between the 6 a.m. snapshot and the noon send window.",
    [
      ["Drafts", "8,000"],
      ["Paid by noon", "640"],
      ["In dispute", "120"],
    ],
    [
      stage(
        "Decide at dispatch",
        "All 120 disputed invoices are distinct from the 640 paid invoices. Both groups must be suppressed in this exercise.",
        "When is the recipient list final?",
        [
          [
            "Freeze it when drafts are generated",
            "Up to 760 recipients get messages that should have been held.",
            "Draft generation and permission to send are distinct events.",
            "A stale decision can affect nearly one in ten drafts.",
          ],
          [
            "Recheck payment and dispute state before dispatch",
            "The eligible set falls to 7,240 before additional checks.",
            "Run business rules against current state at the point of action.",
            "A payment can still arrive during a retry.",
          ],
          [
            "Wait one additional day",
            "More invoices settle, but the snapshot still ages between selection and dispatch.",
            "A longer delay cannot ensure freshness.",
            "An unresolved race survives the delay.",
          ],
        ],
      ),
      stage(
        "A duplicate batch",
        "A worker loses its acknowledgement after processing 300 reminders. The scheduler retries the batch.",
        "Which control prevents duplicate contact?",
        [
          [
            "Reserve a durable invoice and reminder-cycle key",
            "The retry skips confirmed deliveries and holds uncertain ones for lookup.",
            "Design for uncertainty at the provider boundary.",
            "Unconfirmed attempts need a lookup process.",
          ],
          [
            "Create a fresh identifier per attempt",
            "Up to 300 duplicate reminders reach recipients.",
            "Retry identity must follow intent across attempts.",
            "A second send may look like increased urgency.",
          ],
          [
            "Suppress every future reminder for the account",
            "One open invoice never receives its legitimate later follow-up.",
            "Account-level suppression may be broader than the policy.",
            "Future cycles need independent eligibility.",
          ],
        ],
      ),
      stage(
        "The model adds urgency",
        "A draft mentions a late fee absent from the signed terms.",
        "What should launch?",
        [
          [
            "Ship with a general disclaimer",
            "An unsupported fee still appears in the message.",
            "A disclaimer cannot supply the missing fact.",
          ],
          [
            "Review a random 5% and send the rest",
            "Most unsupported claims can pass unchecked.",
            "Sampling measures errors but cannot contain each harmful action.",
          ],
          [
            "Render financial terms from verified fields only",
            "The fee sentence is omitted. The assistant can still suggest a neutral greeting.",
            "Separate factual claims from stylistic variation.",
          ],
        ],
      ),
    ],
    [
      "Re-evaluate the live balance, dispute and contact permissions at dispatch. Initial eligibility is 8,000 − 640 − 120 = 7,240.",
      "Use a stable reminder-cycle reference, reconcile ambiguous attempts and revalidate eligibility before any new dispatch.",
      "Render amount, dates and fees from verified terms. Stop the affected campaign on a confirmed paid-account reminder or unsupported fee.",
    ],
    [
      "When does eligibility expire?",
      "What is the smallest safe retry unit?",
      "Which words must come from verified records?",
    ],
  ),

  story(
    "quote-clock",
    "Pricing",
    "A price with 14 seconds left",
    "Handle an expiring exchange quote without changing a confirmed transfer.",
    "A customer wants to send 900 units abroad. The confirmed source amount is $1,000 plus a $4 fee. The quote expires after 60 seconds.",
    [
      ["Recipient amount", "900 units"],
      ["Total debit", "$1,004"],
      ["Time remaining", "14 sec"],
    ],
    [
      stage(
        "Explain the trade",
        "The assistant usually needs 18 seconds to explain the quote. Its explanation is optional.",
        "What should appear first?",
        [
          [
            "Wait for a personalized explanation",
            "The quote expires four seconds before the typical response.",
            "An optional feature now consumes the critical path.",
            "The old explanation may arrive after a new quote.",
          ],
          [
            "Hide the timer until the final confirmation",
            "The customer reviews a price with no visible deadline.",
            "Time is part of the price commitment.",
            "A late confirmation needs a clear outcome.",
          ],
          [
            "Render the quote, fee and expiry immediately",
            "The customer sees the live total and can request more detail without blocking review.",
            "Calculate and disclose the transaction independently of generated prose.",
            "Any explanation must stay attached to its quote version.",
          ],
        ],
      ),
      stage(
        "A new quote arrives",
        "The customer confirms after expiry. The new rate is 0.89 recipient units per dollar and the fee remains $4.",
        "Which term survives automatically?",
        [
          [
            "Keep 900 units as the goal and request new confirmation",
            "The revised source amount is about $1,011.24 before the fee. The changed total is visible.",
            "Preserve the goal while seeking approval for changed economics.",
            "The new instruction needs its own version.",
          ],
          [
            "Increase the debit to deliver 900 units",
            "The source account is charged about $11.24 more than previously shown.",
            "Matching one side of the deal does not authorize the other.",
            "The debit exceeds the earlier approval.",
          ],
          [
            "Keep the $1,004 debit and send fewer units",
            "The recipient gets 890 units. The requested amount is short by ten.",
            "A fixed debit and a fixed payout are distinct instructions.",
            "The recipient’s goal remains unmet.",
          ],
        ],
      ),
      stage(
        "The old answer returns",
        "The first explanation finally appears and says the fee-inclusive debit is $1,004.",
        "How should the interface respond?",
        [
          [
            "Show it with its original timestamp",
            "Two different totals appear beside the confirm button.",
            "A timestamp alone leaves conflicting instructions visible.",
          ],
          [
            "Discard the outdated answer by quote ID",
            "Only the currently valid figure remains. The customer can request a fresh explanation.",
            "Treat explanation freshness as a correctness condition.",
          ],
          [
            "Lock the price to the generated answer",
            "The assistant appears to promise terms the pricing engine no longer offers.",
            "Only the pricing system can issue a quote.",
          ],
        ],
      ),
    ],
    [
      "Render price and expiry together. Recheck expiry server-side at acceptance. The assistant can explain a valid quote without delaying it.",
      "At the new rate, 900 ÷ 0.89 is about $1,011.24. With the $4 fee the illustrative debit is $1,015.24. Apply the quote engine’s currency rounding.",
      "Show the difference, request fresh confirmation and discard stale explanations. Track expiries, reprices and mismatched displays.",
    ],
    [
      "Which amount did the customer fix?",
      "Where is expiry enforced?",
      "What happens when responses arrive out of order?",
    ],
  ),

  story(
    "routing-cost",
    "Unit economics",
    "The cheaper model costs more",
    "Compare inference spend with the human work it creates.",
    "A document assistant handles 10,000 requests a day. The compact model costs $0.02 each and escalates 12%. The larger model costs $0.08 and escalates 4%.",
    [
      ["Daily requests", "10,000"],
      ["Human review", "$1.50"],
      ["Budget", "$1,500"],
    ],
    [
      stage(
        "Choose a baseline",
        "Treat escalation costs as incremental. Both models meet the existing accuracy gate on routine documents.",
        "What is the first comparison?",
        [
          [
            "Choose the compact model by API price",
            "Its $200 spend creates 1,200 reviews worth $1,800.",
            "The relevant unit is a completed request.",
            "You are $500 above the daily budget.",
          ],
          [
            "Include reviewer cost before comparing",
            "The larger model totals $1,400 per day against $2,000 for the compact model.",
            "A costlier prediction can save downstream labor.",
            "Only $100 of daily budget remains.",
          ],
          [
            "Cap escalations at 400 per day",
            "Up to 800 cases have no review path under the compact model.",
            "A cost constraint cannot quietly redefine acceptable quality.",
            "Unresolved requests must stay visible.",
          ],
        ],
      ),
      stage(
        "Separate the workload",
        "A validated rule identifies 7,000 routine files. Compact escalation is 2% there. On the remaining 3,000 files the larger model escalates 6%.",
        "Which route should you pilot?",
        [
          [
            "Run both models for every file",
            "Inference alone costs $1,000. Only 333 whole reviews fit the remaining budget.",
            "A second opinion has an opportunity cost.",
            "The comparison must measure actual avoided errors.",
          ],
          [
            "Keep the larger model everywhere",
            "The $1,400 baseline remains predictable.",
            "Simplicity is valuable when a router introduces a new failure mode.",
            "There is little room for higher traffic.",
          ],
          [
            "Use the compact model on verified routine files",
            "The split costs $380 in inference and $480 in review.",
            "A narrow route can earn savings without weakening the fallback.",
            "A routing mistake can expose complex documents to weaker handling.",
          ],
        ],
      ),
      stage(
        "Notice drift",
        "A format change causes 6% of complex files to enter the routine lane. The agreed limit is 1%.",
        "How should the pilot respond?",
        [
          [
            "Send unfamiliar formats to the larger model",
            "The affected segment reverts to the baseline while the rule is retested.",
            "Fail toward the measured safe path.",
          ],
          [
            "Continue until the monthly audit",
            "An estimated 180 complex requests a day use the wrong lane.",
            "Volume can turn a modest percentage into material exposure.",
          ],
          [
            "Raise the threshold to 6%",
            "The report turns green without changing any decisions.",
            "A revised tolerance needs evidence and explicit approval.",
          ],
        ],
      ),
    ],
    [
      "Compute daily cost as inference plus incremental review. Compact is $2,000 and large is $1,400.",
      "The split route needs 140 + 180 reviews. Total cost is $860 before router maintenance. That leaves $540 versus the large-only baseline for overhead and uncertainty.",
      "Audit routine misclassification, review latency and unresolved requests. Fall back for unknown formats until the 1% routing limit is met.",
    ],
    [
      "Did you include downstream work?",
      "How much overhead would erase the savings?",
      "What causes the fallback to activate?",
    ],
  ),

  story(
    "renewal",
    "Delegated payments",
    "A renewal outside the mandate",
    "Decide what an assistant may buy after a subscription changes.",
    "A small team authorizes an assistant to renew a specific monthly service for up to $60 including tax. The prior total was $54. The new package adds an optional storage bundle.",
    [
      ["Prior total", "$54"],
      ["Monthly cap", "$60"],
      ["New total", "$64"],
    ],
    [
      stage(
        "Interpret the mandate",
        "The core plan is $56. Tax adds $3. Optional storage costs $5 and was never requested.",
        "What can the assistant propose?",
        [
          [
            "Remove the add-on and verify the original plan",
            "The same monthly plan totals $59. The mandate has $1 of room.",
            "Match service identity and cadence as well as total price.",
            "The final checkout must match the reviewed terms.",
          ],
          [
            "Approve the package because the base price fits",
            "The final charge exceeds the cap by $4.",
            "Apply the limit to the actual debit.",
            "The bundle needs separate authorization.",
          ],
          [
            "Ask for approval on all renewals",
            "The team receives 40 routine requests each month.",
            "Unnecessary confirmation can undermine useful delegation.",
            "You need a rule for low-risk repeat orders.",
          ],
        ],
      ),
      stage(
        "The checkout changes",
        "The service offers a 12-month commitment at $49 a month, billed as $588 today.",
        "How should the assistant handle the discount?",
        [
          [
            "Select the lowest monthly equivalent",
            "The debit exceeds the monthly limit by $528.",
            "A monthly equivalent cannot replace the actual payment schedule.",
            "The annual commitment lacks permission.",
          ],
          [
            "Keep the verified monthly plan or pause if unavailable",
            "The $59 option remains available. The annual offer is presented separately.",
            "Discount discovery can be separated from execution.",
            "The monthly order still needs an execution-time check.",
          ],
          [
            "Infer consent from earlier annual subscriptions",
            "A preference from another service changes this contract.",
            "Authorization belongs to a specific action and scope.",
            "You need evidence for this subscription independently.",
          ],
        ],
      ),
      stage(
        "Permission changes",
        "The team revokes renewal permission after the plan is prepared but before execution.",
        "What happens to the pending order?",
        [
          [
            "Execute because the preview was valid",
            "The $59 charge occurs after revocation.",
            "A preview does not freeze a permission forever.",
          ],
          [
            "Retry the order when the next month begins",
            "A revoked instruction remains active in the scheduler.",
            "A new billing window cannot restore a revoked permission.",
          ],
          [
            "Recheck the mandate and cancel pending execution",
            "No charge is initiated. The team receives a status explaining the stopped renewal.",
            "Use live authorization at the point of action and preserve the decision record.",
          ],
        ],
      ),
    ],
    [
      "Represent the approved service, term, all-in amount, frequency, expiry and revocation state explicitly. The unchanged monthly plan fits at $59.",
      "The annual option requires a separate decision even though its monthly equivalent is lower. Show the actual $588 commitment.",
      "Revalidate final terms and current permission immediately before execution. Record the stopped attempt and prevent a queued retry after revocation.",
    ],
    [
      "Which terms are independent of price?",
      "Does the comparison use actual debit timing?",
      "Where is permission checked for queued work?",
    ],
  ),

  story(
    "thin-sample",
    "Evaluation",
    "The quiet failure in a small cohort",
    "Test whether an automated document reader is ready for every format.",
    "An assistant extracts evidence for human onboarding review. In a 2,000-document evaluation it makes 28 material errors. A rare layout represents 80 documents.",
    [
      ["Evaluated", "2,000"],
      ["Material errors", "28"],
      ["Rare layout", "80"],
    ],
    [
      stage(
        "Break down the report",
        "Twelve errors occur on the rare layout. The remaining 16 occur on 1,920 routine documents. The target is below 2% per supported format.",
        "Which release is defensible?",
        [
          [
            "Launch on the 1.4% aggregate error rate",
            "The rare layout carries a 15% material error rate into production.",
            "The average is dominated by the common layout.",
            "A small cohort now bears disproportionate correction work.",
          ],
          [
            "Block every format until all pass",
            "The 1,920 routine examples show about 0.83% error, but their rollout also waits.",
            "A global hold makes sense only when formats cannot be separated safely.",
            "You need evidence that routing can isolate the failing layout.",
          ],
          [
            "Limit rollout to verified routine layouts",
            "The rare layout goes to human entry while you check detection coverage.",
            "A human fallback needs a reliable boundary and an acceptable wait.",
            "Fallback turnaround joins extraction error as a release measure.",
          ],
        ],
      ),
      stage(
        "Inspect operations",
        "Reviewers can handle 60 rare documents daily. Arrivals average 80 and the service target is two days.",
        "What keeps the fallback sustainable?",
        [
          [
            "Add 25 daily slots and track age by layout",
            "Capacity reaches 85. An existing 100-document backlog still takes 20 days to drain at average inflow.",
            "A small surplus prevents growth but may not clear old work quickly.",
            "A separate backlog plan is still required.",
          ],
          [
            "Process strictly by newest arrival",
            "Recent cases finish quickly while old applicants wait indefinitely.",
            "Averages can conceal a starvation problem.",
            "Oldest-case age must enter the dashboard.",
          ],
          [
            "Automatically accept high-confidence rare files",
            "The model assigns high confidence to eight of the twelve observed failures.",
            "Calibration must be checked within the affected population.",
            "Confidence alone cannot qualify this layout.",
          ],
        ],
      ),
      stage(
        "Retest the patch",
        "A corrected reader produces zero errors on 20 freshly labeled rare documents.",
        "How do you evaluate the claim?",
        [
          [
            "Declare the error rate zero",
            "The next mistake contradicts the promised certainty.",
            "Small samples can miss material failure rates.",
          ],
          [
            "Expand independent evaluation before lifting review",
            "The release team plans a representative holdout and a bounded monitored pilot.",
            "An uncertainty bound makes the evidence requirement explicit.",
          ],
          [
            "Retest the same twenty examples repeatedly",
            "Repeated runs measure stability on known inputs. Coverage remains twenty documents.",
            "Repeated predictions are not independent examples.",
          ],
        ],
      ),
    ],
    [
      "Compare 12 ÷ 80 = 15% with 16 ÷ 1,920 ≈ 0.83%. Isolate unsupported layouts, monitor routing misses and preserve human review.",
      "Extra capacity of 25 creates only five spare daily slots. Use a temporary surge for existing work and track tail wait by format.",
      "With zero failures in 20 independent examples, the one-sided 95% upper bound is about 13.9%. Under the same assumptions, 149 zero-error examples put it below 2%. Use representative independent data and keep monitoring drift.",
    ],
    [
      "Which population drove the average?",
      "Can the fallback meet its wait target?",
      "What evidence supports the proposed threshold?",
    ],
  ),
];
