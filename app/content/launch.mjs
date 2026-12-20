export const launch = [
  {
    id: "measure-1",
    title: "Count the purchase once",
    summary:
      "A checkout can get better for shoppers while its payment attempt success rate gets worse.",
    sections: [
      {
        heading: "Choose the unit before counting",
        body: "Imagine a shopper who tries twice, changes payment method and finally pays. The shopper made one purchase. A processor saw three attempts. Both records are useful, but only one of them describes whether checkout worked for this shopper. Start with the decision. To decide whether to keep a new recovery prompt, count unique eligible checkouts that reach a confirmed paid state within a fixed window. Give each checkout one chance to enter the numerator.",
      },
      {
        heading: "Keep the people who never tried",
        body: "Record eligibility when the shopper reaches the payment step, before any prompt can appear. Generate a stable checkout identifier then and carry it across payment attempts. A disabled button or slow response can prevent an attempt from ever reaching the server. Dropping those sessions rewards a broken interface. Keep separate counts for entering the step, submitting a payment, receiving a response and confirming payment. Investigate missing links before interpreting a change.",
      },
      {
        heading: "Let the clock finish",
        body: "Suppose the business promises a decision within 30 minutes. Compare groups only after every checkout has had that long, plus the agreed allowance for delayed events. Track late confirmations in a separate report. A paid order at minute 34 still matters to the shopper even if it missed the target. Pair conversion with duplicate payments, time to confirmation and support contacts so the team can see the cost of encouraging another attempt.",
      },
    ],
    example: {
      title: "A better checkout with a worse ratio",
      body: "Two equal groups each contain 1,000 eligible checkouts. In the original flow, 900 submit once and 810 pay. Attempt success is 90% and checkout conversion is 81%. In the revised flow, the first attempts produce the same results. Sixty of the unsuccessful shoppers try once more and 30 recover. Now 840 out of 960 attempts succeed, or 87.5%. Checkout conversion reaches 84%. The prompt appears promising on the shopper outcome. Before expanding it, inspect the 60 retry paths for duplicate charges and check whether the 30 recoveries would have happened later without intervention.",
    },
    question:
      "A new prompt occasionally fails to render. Which denominator best measures the effect of offering it?",
    choices: [
      {
        label: "Checkouts that saw the prompt",
        why: "Successful rendering selects a subset and hides the very failures the change introduced.",
      },
      {
        label: "All eligible checkouts assigned to each flow",
        why: "Assignment precedes rendering, so failed displays and abandoned sessions remain visible.",
      },
      {
        label: "All completed payment attempts",
        why: "The prompt can change how many attempts one purchase generates.",
      },
    ],
    answer: 1,
    exercise:
      "Of 600 eligible checkouts, 540 submit. There are 480 distinct paid checkouts by minute 30 and 12 more by minute 60. Calculate the 30-minute conversion rate, the submission rate and the improvement from allowing another half hour.",
    solution:
      "At 30 minutes, 480 divided by 600 gives 80% conversion. Submission reaches 540 divided by 600, or 90%. By 60 minutes, 492 have paid, so conversion reaches 82%. The extra two percentage points describe later confirmations in the same population. They do not establish that changing a timeout would recover those purchases.",
    terms: [
      [
        "Denominator",
        "The complete population against which a result is evaluated.",
      ],
      [
        "Observation window",
        "The time allowed for an eligible event to reach the outcome being measured.",
      ],
    ],
    cards: [
      [
        "Why can more recoveries lower attempt success?",
        "Each retry adds an attempt, and only some retries succeed.",
      ],
      [
        "Where should checkout eligibility be recorded?",
        "Before the new experience can affect whether a person proceeds.",
      ],
    ],
    lab: "recovery",
  },
  {
    id: "measure-2",
    title: "Find the drop hiding in the mix",
    summary:
      "Separate a change in who arrived from a change in how well the flow served them.",
    sections: [
      {
        heading: "Start with a partition you can explain",
        body: "An overall payout setup rate falls after a navigation change. Begin with a distinction known before users enter the flow, such as first setup versus replacement of an existing destination. Make groups mutually exclusive and keep an unknown bucket. For each period, check that the group counts add back to the total. A device switch halfway through a session should never give the same setup two votes in a device breakdown.",
      },
      {
        heading: "Make the query count the intended thing",
        body: "Assume setup_starts has one row per eligible setup, including its week and entry path. The outcomes table may repeat a success. This SQL query keeps starts with no success and collapses repeated outcomes. The flag completed_24h is computed relative to that setup’s start. Restrict the input to mature weeks.\n\nSELECT s.week_id, s.path, COUNT(*) AS starts, COUNT(o.setup_id) AS done FROM setup_starts s LEFT JOIN (SELECT DISTINCT setup_id FROM outcomes WHERE completed_24h = 1) o ON s.setup_id = o.setup_id GROUP BY s.week_id, s.path",
      },
      {
        heading: "Hold the mix still",
        body: "Divide completions by starts within each group. Then multiply each current rate by that group’s share of starts in the earlier week. The sum estimates what the current flow would look like with the old mix. Compare this standardized result with both observed totals. The exercise can explain an arithmetic change without proving a cause. A new acquisition campaign, incomplete event collection or a policy change could still explain the shift in traffic.",
      },
    ],
    example: {
      title: "Every path improves while the total falls",
      body: "Last week, 800 replacement setups finished at 95% and 200 first setups finished at 60%. That is 760 plus 120 completions, or 88% overall. This week the split reverses. Of 200 replacement setups, 96% finish. Of 800 first setups, 65% finish. The total falls to 712 of 1,000, or 71.2%. Applying this week’s rates to last week’s volumes gives 768 plus 130, or 89.8%. Both paths improved despite the headline decline. Investigate why the harder path grew, then study the 280 incomplete first setups before spending a sprint reversing the navigation change.",
    },
    question:
      "What happens if the completion filter moves from the joined subquery into the outer WHERE clause?",
    choices: [
      {
        label: "It preserves every start and runs faster",
        why: "A completion condition in the outer filter rejects unmatched rows regardless of query speed.",
      },
      {
        label: "It makes the groups mutually exclusive",
        why: "Group membership comes from the entry path attached to the original setup.",
      },
      {
        label: "Starts without a qualifying outcome disappear",
        why: "Unmatched rows have no qualifying flag, which inflates the apparent completion rate.",
      },
    ],
    answer: 2,
    exercise:
      "A query shows 1,040 starts but the source has 1,000 unique setups. Forty successful setups each emitted a second identical success event. There are 700 distinct completed setups. What does a naive left join report, and how would you verify the repair?",
    solution:
      "The join creates 740 rows with a success and 1,040 total rows, yielding about 71.2%. Deduplicate qualifying outcomes by setup ID before joining. Confirm that the output has 1,000 starts, 700 successes and 300 unmatched starts. Then reconcile the counts by week and path. The corrected completion rate is 70%.",
    terms: [
      [
        "Grain",
        "What a single row represents, such as one setup or one event.",
      ],
      [
        "Standardization",
        "Comparing group rates under a common set of population weights.",
      ],
    ],
    cards: [
      [
        "Why keep an unknown group?",
        "A measurement failure stays visible and group totals can still reconcile.",
      ],
      [
        "What does a fixed traffic mix reveal?",
        "How current group rates would combine under the chosen reference population.",
      ],
    ],
    lab: "metrics",
  },
  {
    id: "measure-3",
    title: "Price the work that still happens",
    summary:
      "Estimate whether assisted reconciliation saves money after review, rework and operating costs.",
    sections: [
      {
        heading: "Follow a case all the way through",
        body: "A finance team wants AI to suggest which invoice belongs to an incoming payment. Map the work for one eligible payment under both processes. The current team searches invoices, confirms a match and occasionally repairs one. The proposed process runs a model on every case, asks a reviewer to confirm uncertain matches and samples accepted ones for quality. Record which costs apply to every case and which depend on the route the case takes.",
      },
      {
        heading: "Use the right value for a minute",
        body: "A minute freed during an overloaded shift might avoid paid overtime. A minute freed on a quiet shift might create capacity without changing payroll. Show these benefits separately. For the capacity estimate, multiply minutes saved by eligible volume and the loaded cost per minute. For the cash estimate, ask the operations lead which shifts or vendor invoices would actually change. Keep integration costs and ongoing maintenance in the same time horizon as the claimed savings.",
      },
      {
        heading: "Ask what would erase the gain",
        body: "Calculate the difference in variable cost per eligible payment, then divide recurring fixed cost by that difference to find the volume needed to break even. If the difference is zero or negative, additional volume alone cannot pay for the fixed cost. Test the assumption with the weakest evidence. Doubling a small model charge may matter less than discovering that reviewers still open every suggested match or that repairs take a full afternoon.",
      },
    ],
    example: {
      title: "An attractive pilot with a narrow margin",
      body: "Manual matching takes four minutes at $0.50 per minute, or $2 per payment. A proposal costs $0.08 per payment to run. Reviewers spend five minutes on 30% of cases, adding $0.75 on average. Corrections affect 2% of all cases and cost $12 each, adding $0.24. Assume existing correction costs are already included in the manual figure. The new variable cost is $1.07, leaving $0.93 per case. With $9,300 in monthly maintenance, the proposal breaks even at 10,000 cases. At 12,000 cases it creates $1,860 in monthly capacity value before one-time integration work.",
    },
    question:
      "Which change alone would eliminate the positive margin at 12,000 cases?",
    choices: [
      {
        label: "The review share rises from 30% to 40%",
        why: "An extra $0.25 per payment costs $3,000 per month, more than the $1,860 margin.",
      },
      {
        label: "The model charge doubles to $0.16",
        why: "That adds $960 per month and leaves $900 in estimated value.",
      },
      {
        label: "Monthly maintenance rises by $1,000",
        why: "The remaining estimated value is still positive at $860.",
      },
    ],
    answer: 0,
    exercise:
      "Keep the original assumptions. Integration costs $11,160 once. Estimate the simple payback period at 12,000 payments per month. Then recalculate the operating result if only half of the released labor value becomes cash savings.",
    solution:
      "Dividing $11,160 by $1,860 gives six months of simple payback on the capacity estimate. Monthly labor value released is 12,000 times the difference between $2 and $0.75, or $15,000. Half converts to $7,500 cash. Deduct $960 in inference, $2,880 in corrections and $9,300 in maintenance. Assuming those costs are cash expenses, the monthly cash result is negative $5,640.",
    terms: [
      [
        "Variable cost",
        "A cost that changes with the volume of work processed.",
      ],
      [
        "Break-even volume",
        "The case count at which recurring benefits equal recurring costs under the stated assumptions.",
      ],
    ],
    cards: [
      [
        "What is the denominator for model cost per successful match?",
        "All model spending divided by confirmed successful matches, including spending on failed attempts.",
      ],
      [
        "Can capacity increase without payroll falling?",
        "Yes. The team may absorb more work within the same paid hours.",
      ],
    ],
    lab: "economics",
  },
  {
    id: "measure-4",
    title: "Would they have paid anyway?",
    summary:
      "Design a reminder experiment that can distinguish incremental payments from earlier payments.",
    sections: [
      {
        heading: "Choose a comparison that can answer the question",
        body: "A billing team wants to send a clearer reminder for unpaid invoices. Some customers will pay on their usual schedule regardless of the wording. Comparing payers who opened a message with people who ignored it rewards differences in attention. Instead, randomly assign eligible accounts to the current or revised reminder before sending. Keep each account in the same group across its invoices to reduce the chance that one version changes responses to the other.",
      },
      {
        heading: "Separate earlier payment from extra payment",
        body: "Write down the decision before starting. If the objective is faster cash collection, a seven-day payment rate can be informative. If the objective is more invoices paid by the end of the month, wait for that window to close. Define the primary outcome at the assignment level, such as whether an account pays its oldest eligible invoice. Record message delivery problems, opt-outs and support contacts alongside payment so a pushier message cannot win on speed alone.",
      },
      {
        heading: "Decide how much evidence is enough",
        body: "Set a minimum useful effect and plan sample size around the baseline, desired power and acceptable false alarm rate. Specify the analysis date or a valid sequential testing plan in advance. Check assignment balance and missing outcome records before interpreting results. Report an interval alongside the estimated difference. A wide interval that includes both a meaningful benefit and a meaningful loss leaves the decision unresolved even if the point estimate looks favorable.",
      },
    ],
    example: {
      title: "A four-point lift that mostly disappears",
      body: "A team assigns 5,000 accounts to each reminder. Within seven days, 3,100 treatment accounts and 2,900 control accounts pay their oldest invoice. The difference is four percentage points. By day 30 the figures reach 4,015 and 4,000, a difference of 0.3 points. A simple large-sample 95% interval for the day-30 difference is roughly negative 1.3 to positive 1.9 points, assuming independent accounts and a fixed analysis. The team can investigate faster collection, but the data leave substantial uncertainty about additional month-end payments. It also needs the value of earlier cash before justifying extra messaging cost.",
    },
    question:
      "Eight percent of revised reminders fail to send. How should those accounts enter the primary analysis?",
    choices: [
      {
        label: "Exclude failed deliveries from both arms",
        why: "Delivery happens after assignment and may depend on the intervention.",
      },
      {
        label: "Move the failed accounts into control",
        why: "Reassignment destroys the original random comparison.",
      },
      {
        label: "Keep them in their assigned arm",
        why: "The policy being evaluated includes its delivery failures. Delivery is a useful secondary diagnostic.",
      },
    ],
    answer: 2,
    exercise:
      "A shared collections team calls overdue accounts whenever its queue is short. The new message frees staff to call more control accounts. Explain the problem and propose a redesign.",
    solution:
      "The intervention changes what the control group receives, so the difference between arms may understate the effect of changing the whole operation. If feasible, randomize independent teams with separate queues and enough teams per arm. Size and analyze the experiment at that level. Alternatively, hold calling rules and capacity fixed during a narrower test of message wording.",
    terms: [
      [
        "Intention to treat",
        "Analyzing participants according to original assignment, regardless of actual exposure.",
      ],
      [
        "Interference",
        "A change assigned to one unit also affects an outcome for another unit.",
      ],
    ],
    cards: [
      [
        "Why assign repeated invoices together?",
        "It reduces contamination from a customer receiving both versions.",
      ],
      [
        "What can a short collection window confuse?",
        "A payment moving earlier and a payment that would otherwise never happen.",
      ],
    ],
    lab: "metrics",
  },
  {
    id: "measure-5",
    title: "Match retention to the job’s rhythm",
    summary:
      "Measure whether customers return for the next meaningful task when it becomes due.",
    sections: [
      {
        heading: "Anchor the clock to value",
        body: "A payroll tool can look inactive for weeks while doing exactly what an employer expects. Define activation as the first completed payroll run and group employers by the week it happened. Then define a return event that reflects another completed run. An administrator checking settings or downloading a receipt may be engaged, yet neither action proves the next payroll succeeded. Keep those actions as clues when investigating why a run was missed.",
      },
      {
        heading: "Compare accounts at the same age",
        body: "Capture the intended payroll schedule at activation. For each employer, calculate the next due date and allow a specified grace period. Include the employer in a mature comparison once that grace period has passed, whether or not it returned. Keep cancellations in the original group so churn remains visible. When the schedule is missing, report that coverage gap separately. A denominator built from the next observed payroll silently drops everyone who never returned.",
      },
      {
        heading: "Track late returns separately",
        body: "An employer who skips the second scheduled run and returns for the third is useful evidence. Report the second-run miss and the later return separately. If a new onboarding flow attracts more monthly employers, compare schedules within each cohort before interpreting an aggregate shift. Pair account retention with run volume or processed value. Losing a single large employer can change the business substantially even when the share of employers returning barely moves.",
      },
    ],
    example: {
      title: "Half the cohort has no second run due",
      body: "A launch cohort contains 120 employers. Sixty run payroll weekly and 60 monthly. On day 14, the first weekly follow-up and its grace period have closed for all weekly employers. Fifty-four finished that run on time. None of the monthly employers has reached its second due date. Dividing 54 by 120 produces 45%, which describes early repeat use. The on-time rate among mature employers is 54 of 60, or 90%. When all monthly windows close, 48 monthly employers have returned on time. The complete second-run rate is then 102 of 120, or 85%.",
    },
    question:
      "An employer closes its account before the next scheduled run. How should a fixed activation cohort handle it?",
    choices: [
      {
        label: "Delete it from the cohort",
        why: "Removing early departures makes the product appear stickier than it was.",
      },
      {
        label: "Count the missed return when its window closes",
        why: "The original activation population stays intact and the employer contributes a missed outcome.",
      },
      {
        label: "Count its final receipt download as a return",
        why: "That changes the outcome from a completed payroll to administrative activity.",
      },
    ],
    answer: 1,
    exercise:
      "A later cohort contains 20 weekly and 80 monthly employers. Eighteen weekly employers and 64 monthly employers return on time. Compare this cohort with the earlier 85% result using both its actual mix and the earlier mix.",
    solution:
      "The new cohort retains 82 of 100 employers, or 82%. Weekly retention is still 90% and monthly retention is still 80%. Applying the earlier equal weights gives 85% again. The three-point decline comes from the schedule mix. Investigate the lower monthly return rate as its own product opportunity without claiming that retention deteriorated within either schedule.",
    terms: [
      [
        "Activation cohort",
        "Accounts grouped by the period when they first completed a defined value-producing action.",
      ],
      [
        "Right censoring",
        "The observation period ends before the outcome window is complete.",
      ],
    ],
    cards: [
      [
        "Why record a schedule at activation?",
        "It defines when to look for a return even for accounts that never return.",
      ],
      [
        "How does reactivation differ from on-time retention?",
        "A late return restores activity but cannot retroactively meet a missed deadline.",
      ],
    ],
    lab: "metrics",
  },
  {
    id: "measure-6",
    title: "Put different prices on different mistakes",
    summary:
      "Compare review policies using the harm each type of error creates and the volume of work it sends to people.",
    sections: [
      {
        heading: "Draw the four outcomes",
        body: "A screening system flags possible duplicate reimbursements for review. A genuinely duplicated claim caught before payment avoids work later. A legitimate claim sent to review delays a person who is owed money. A duplicate that passes may require recovery, and a legitimate claim that passes creates no extra work. Write the action and the later verified outcome for each cell. Label a flag as a request for review, never as proof of wrongdoing.",
      },
      {
        heading: "Estimate costs without counting twice",
        body: "Start with reviewer time for every flag. Add delay costs only where a legitimate claim waits. For missed duplicates, estimate the amount unlikely to be recovered plus separate recovery work. If an estimate already includes staff time, remove that component before adding it elsewhere. Compare total cost per thousand eligible claims and inspect large claims separately. Set explicit limits for serious harm, since low average cost can conceal unacceptable delays for a small group.",
      },
      {
        heading: "Find the errors that never reach review",
        body: "Reviewers can tell you which flagged claims were legitimate. They cannot directly tell you how many duplicates slipped through. Sample unflagged cases independently and wait for outcomes to mature. If expensive claims are oversampled, weight the results back to their actual share of the population. Show uncertainty alongside estimated losses and check peak-hour queue capacity. Extra review creates different delays once incoming work exceeds what staff can clear.",
      },
    ],
    example: {
      title: "A more expensive policy with fewer misses",
      body: "Among 10,000 claims, 100 are verified duplicates. Policy A catches 80 and flags 120 legitimate claims. Policy B catches 95 and flags 405 legitimate claims. Reviewing any flag costs $4. Each legitimate delay adds $3. A missed duplicate costs $100 after recovery. Policy A costs $800 in review, $360 in delay and $2,000 in misses, totaling $3,160. Policy B costs $2,000, $1,215 and $500 respectively, totaling $3,715. Catching 15 more duplicates costs an extra $555 overall. A larger loss per miss could reverse the choice, provided the team can handle 500 reviews.",
    },
    question:
      "At what average cost per missed duplicate do both example policies have equal total cost?",
    choices: [
      {
        label: "$137",
        why: "Policy B adds $2,055 in review and delay to avoid 15 misses. Dividing gives $137 per avoided miss.",
      },
      {
        label: "$100",
        why: "At the original $100 assumption, policy A costs $555 less.",
      },
      {
        label: "$37",
        why: "This is the additional loss above the original assumption needed to reach the break-even point.",
      },
    ],
    answer: 0,
    exercise:
      "Suppose each miss now costs $180 and staff can complete only 350 reviews in the period. Recalculate both policies and recommend a next test.",
    solution:
      "Policy A costs $1,160 plus $3,600, or $4,760. Policy B costs $3,215 plus $900, or $4,115 before congestion. Its 500 reviews exceed capacity by 150. Test a third policy that prioritizes cases with the greatest expected avoidable loss within 350 slots. Recalculate missed losses and delay costs from the observed cases rather than assuming the full savings survive.",
    terms: [
      [
        "False positive",
        "A legitimate case incorrectly flagged by the screening rule.",
      ],
      [
        "False negative",
        "A genuine target case that passes the screening rule undetected.",
      ],
    ],
    cards: [
      [
        "Which cases reveal missed duplicates?",
        "A representative sample of cases that passed, observed through a suitable outcome window.",
      ],
      [
        "Why can higher recall increase total loss?",
        "The extra review burden and harm to legitimate users may exceed avoided losses.",
      ],
    ],
    lab: "capacity",
  },
  {
    id: "build-1",
    title: "Write the decision into the spec",
    summary:
      "Give an AI feature a narrow job, a defined source of truth and a useful response when evidence runs out.",
    sections: [
      {
        heading: "Start with a person making a decision",
        body: "A support specialist receives a question about a delayed transfer. The specialist needs to know which status can be stated confidently and what evidence to inspect next. A request to summarize the case leaves both choices open. Write a narrower goal. Given an authorized transfer record and its event history, prepare a draft that describes the latest confirmed state and identifies any unresolved discrepancy. The specialist decides what reaches the customer.",
      },
      {
        heading: "Separate facts from language",
        body: "Specify where each fact comes from. A transfer service supplies the current state, amount and currency. A rules table supplies the next permitted action. A model may translate those facts into plain language. Ask it to return a proposed explanation and supporting event identifiers. The application checks that each identifier belongs to this transfer and displays amounts directly from the record. A fluent sentence about a completion date must never create a promise the source cannot support.",
      },
      {
        heading: "Describe what happens when evidence fails",
        body: "Write acceptance cases for a clean history, a missing record, conflicting events and a timeout. Decide what remains visible, what the specialist can do and which outcome to record. When the model is unavailable, the existing status screen should still work. When sources disagree, show both states to an authorized reviewer and withhold the outward-facing draft. Record a reason for each fallback so the team can distinguish data problems from model failures.",
      },
    ],
    example: {
      title: "The word “sent” costs a second contact",
      body: "A transfer history contains an instruction accepted at noon and a dispatch request five minutes later. There is no confirmation from the receiving institution. In a trial of 40 similar cases, the draft says the recipient has the funds in nine. The team changes the specification. Dispatch may support wording about submission, while receipt requires a separate confirmation event. A deterministic check blocks unsupported receipt claims before display. Reviewers now see the relevant event next to the draft. The nine failures become regression cases, and a fresh sample is reserved for measuring whether the change works on unfamiliar histories.",
    },
    question:
      "Which acceptance test draws the clearest boundary around what the model can assert?",
    choices: [
      {
        label: "The response sounds reassuring to a reviewer",
        why: "Tone matters, but a reassuring draft can still invent receipt of funds.",
      },
      {
        label: "The draft contains fewer than 60 words",
        why: "A length limit controls presentation without establishing factual support.",
      },
      {
        label: "A dispatch-only history cannot produce a claim of receipt",
        why: "This links a precise claim to a required event and defines an observable failure.",
      },
    ],
    answer: 2,
    exercise:
      "Write a short acceptance case for a transfer that shows completed in a cached view but pending in the current authoritative record. Include the user experience, the prohibited action and the event you would log.",
    solution:
      "Given conflicting states, display the authoritative pending status and flag the cached discrepancy to the specialist. Suppress the completion draft and provide a refresh or escalation action. Do not send a message or initiate another transfer. Record a state-conflict fallback with the two record versions and an internal case reference. Avoid logging the full conversation just to count conflicts.",
    terms: [
      [
        "Source of truth",
        "The record designated to resolve a particular factual question.",
      ],
      [
        "Abstention",
        "An explicit decision to withhold a proposed answer because the evidence or conditions are insufficient.",
      ],
    ],
    cards: [
      [
        "Who should supply the amount shown in a transfer summary?",
        "The application should render it from the authoritative record.",
      ],
      [
        "Why give fallbacks different reason codes?",
        "A timeout and conflicting evidence require different fixes and owners.",
      ],
    ],
    lab: "policy",
  },
  {
    id: "build-2",
    title: "Review the prototype that looks right",
    summary:
      "Trace a working invoice suggestion through ambiguous inputs, stale records and an unexpected change in list order.",
    sections: [
      {
        heading: "Build a small, falsifiable prototype",
        body: "A clerk wants help matching a deposit to an open invoice. Start with a read-only screen containing a synthetic deposit, three candidate invoices and a button that previews a suggestion. Put the proposed evidence beside the choice. Include a manual search option from the first version. The question for this prototype is whether the clerk can identify a bad match quickly. Connecting the button to the accounting system would add consequences before answering that question.",
      },
      {
        heading: "Read each operation as a product decision",
        body: "Consider this implementation.\n\nif (score < 0.9) return null\nreturn rows.find(r => r.cents === payment.cents)\n\nThe score may describe one candidate while the search returns a different one. The first amount match wins, so changing the sort order can change the answer. Currency, account scope and open status are absent. A missing score can also slip past a less-than comparison. Ask the author to name the evidence that links a particular score to a particular invoice.",
      },
      {
        heading: "Replace the shortcut with a testable rule",
        body: "Start with authorized invoices. Keep only open invoices for the same account, currency and exact outstanding amount. Require a single candidate and a valid score for that specific invoice.\n\nif (eligible.length !== 1) return review()\nconst [invoice] = eligible\nif (invoice.id !== suggestion.id) return review()\nif (!Number.isFinite(score) || score < 0.9 || score > 1) return review()\nreturn preview(invoice.id, invoice.version)\n\nA separate confirmation step must recheck the current version and balance before any accounting change.",
      },
    ],
    example: {
      title: "Reverse the rows and the answer changes",
      body: "A payment of 12,500 cents arrives in one currency. Invoice A has the same numeric balance in a different currency. Invoices B and C match the amount and currency, but C is already closed. The model assigns B a score of 0.96. The shortcut picks A when the list starts with A and C when the list is reversed. After filtering, only B qualifies. The revised preview shows B and its current version. A clerk then records a partial payment elsewhere. Confirmation detects a changed balance, withdraws the stale suggestion and asks the user to refresh.",
    },
    question:
      "A second open invoice appears with the same account, amount and currency. What should the revised prototype do?",
    choices: [
      {
        label: "Prefer whichever invoice was created first",
        why: "An ordering convention supplies no evidence about which invoice the payer meant.",
      },
      {
        label: "Return an ambiguous result and preserve manual search",
        why: "The prototype explicitly requires one eligible match. An additional candidate defeats that condition.",
      },
      {
        label: "Raise the existing model score by a small amount",
        why: "The new ambiguity gives no basis for greater confidence.",
      },
    ],
    answer: 1,
    exercise:
      "Write three regression tests that would catch different defects even if the original demonstration always selected the intended invoice. Include one case where the right answer changes between preview and confirmation.",
    solution:
      "Permute the candidate list and verify that every order yields the same eligible invoice. Replace the score with a missing value and verify that the result routes to review. Finally, preview an open invoice, reduce its balance in a separate action and confirm the old preview. Expect a stale-version result and no accounting write. These tests cover order dependence, input validation and changing state.",
    terms: [
      [
        "Invariant",
        "A condition that must remain true across valid variations in input or execution.",
      ],
      [
        "Optimistic concurrency check",
        "A check that a record still has the version observed when a proposed change was prepared.",
      ],
    ],
    cards: [
      [
        "Why reverse the candidate list in a test?",
        "It reveals whether presentation order accidentally determines the business decision.",
      ],
      [
        "Why validate the score and the candidate ID together?",
        "A valid score can belong to a different candidate than the one displayed.",
      ],
    ],
    lab: "policy",
  },
  {
    id: "build-3",
    title: "Build a test set that can disagree with you",
    summary:
      "Use representative cases to estimate routine performance and a separate challenge set to probe costly failures.",
    sections: [
      {
        heading: "Write the judging instructions first",
        body: "An assistant reads support requests about unexpected fees and proposes a queue. Define the allowed destinations and what evidence distinguishes them. A request for an explanation may belong with billing. A claim that the underlying transaction was never authorized requires a different review path. Include an insufficient-evidence option. Have two reviewers label a small batch independently before showing model suggestions. Their disagreements reveal ambiguities in the instructions that another round of prompt editing cannot fix.",
      },
      {
        heading: "Protect the estimate from familiar examples",
        body: "Draw a sample from the actual eligible population across relevant channels, languages and times. Keep related messages from the same underlying case together when splitting development and evaluation data. Otherwise, near-duplicate wording can make the evaluation look easier than future traffic. Remove unnecessary sensitive fields under the approved data-handling process. Reserve a final set for release decisions. Each time a team studies failures and changes the system to fit them, those examples become development material.",
      },
      {
        heading: "Give rare failures a separate test",
        body: "A random sample may contain few requests that mention both a fee and an unfamiliar transaction. Build a deliberate challenge set for these cases, including terse messages, conflicting clues and plausible paraphrases. Score each critical failure type separately. Keep the results alongside the representative estimate. Pooling the two sets without accounting for how they were sampled makes the overall error rate depend on how many difficult examples the team happened to write.",
      },
    ],
    example: {
      title: "When a single score hides the problem",
      body: "Reviewers label 500 representative requests and 100 deliberately difficult requests. The assistant routes 480 routine-sample cases and 74 challenge cases correctly. That gives 96% and 74% respectively. Pooling the sets produces 554 of 600, or 92.3%, a figure with no clear connection to live traffic. Looking closer, 18 of the 26 challenge failures involve a fee attached to an unfamiliar transaction. The team adds an explicit priority rule for that combination, preserves the failed examples as regression tests and asks reviewers to prepare fresh challenge cases before the next release decision.",
    },
    question:
      "Two nearly identical messages about the same issue appear in the dataset. How should they be split?",
    choices: [
      {
        label: "Keep the entire case in a single partition",
        why: "Related evidence stays together, reducing leakage between development and final evaluation.",
      },
      {
        label: "Put one message in development and one in the final set",
        why: "Seeing a close copy during development can inflate the estimate of generalization.",
      },
      {
        label: "Keep both only when the model agrees with the reviewers",
        why: "Selecting easy examples based on model output biases the evaluation.",
      },
    ],
    answer: 0,
    exercise:
      "Two reviewers disagree on 24 of 120 pilot cases. Sixteen disagreements involve customers asking about a fee and denying the original purchase. What would you do before scaling annotation to 5,000 cases?",
    solution:
      "The observed disagreement rate is 20%, with two-thirds of disagreements concentrated in one pattern. Ask a policy owner to resolve how the two intents interact. Add positive examples, near misses and an explicit fallback to the rubric. Have reviewers independently label a fresh batch containing both ordinary and mixed-intent cases. Report disagreement by category before committing to the larger labeling effort.",
    terms: [
      [
        "Labeling rubric",
        "Written criteria that tell reviewers which outcome to assign and how to handle ambiguity.",
      ],
      [
        "Data leakage",
        "Information from the evaluation set influences development in a way that overstates future performance.",
      ],
    ],
    cards: [
      [
        "What does a representative sample estimate?",
        "Performance under the population mix and conditions from which it was drawn.",
      ],
      [
        "Can an inspected release test remain useful?",
        "Yes, as a regression test. Use fresh held-out examples for an independent estimate.",
      ],
    ],
    lab: "eval",
  },
  {
    id: "build-4",
    title: "Choose a threshold you can operate",
    summary:
      "Set release criteria that account for error severity, review capacity and uncertainty in small samples.",
    sections: [
      {
        heading: "Specify what a score controls",
        body: "An expense tool can apply a suggested category automatically or send the item to a bookkeeper. Treat the score as a ranking signal until its relationship to observed correctness has been measured. A score of 0.95 alone cannot establish a 95% chance of success. Evaluate several thresholds on the same development cases. For each threshold, report the share handled automatically, the error rate among those items and the work left for reviewers.",
      },
      {
        heading: "Write the release rule before looking",
        body: "Suppose the team requires at least 65% automation, no more than 350 daily reviews per 1,000 items, and a one-sided 95% upper confidence bound below 0.5% for serious errors among automatic decisions. These are illustrative product constraints. Choose a threshold on development data, freeze the rule and evaluate it on fresh cases. Check mandatory exclusions separately. A category that always requires human sign-off must stay outside automation regardless of the score.",
      },
      {
        heading: "Read zero errors carefully",
        body: "For independent representative decisions with a common error probability, observing zero serious errors in n cases gives an exact one-sided 95% upper bound of 1 minus 0.05 raised to the power of 1 divided by n. This follows by setting the probability of seeing no errors equal to 5%. Repeated copies of one invoice do not supply independent evidence. Plan a sample large enough for the decision and avoid repeatedly checking the same fixed-sample rule until it passes.",
      },
    ],
    example: {
      title: "The stricter setting overwhelms the queue",
      body: "In development, a cutoff of 0.97 automates 540 of 1,000 items and leaves 460 reviews. A cutoff of 0.92 automates 700 and leaves 300. The team freezes 0.92 for a new test because the stricter setting fails the capacity rule. An exploratory batch with zero serious errors among 200 automatic decisions still permits an upper bound of about 1.49%. The team plans a separate fixed test of 600 independent automatic decisions. With zero serious errors, the upper bound would be about 0.498%. The team must also verify coverage and review load on the full eligible stream.",
    },
    question:
      "The fixed test finds zero serious errors among 600 automatic decisions, but only 60% of eligible items were automated. What follows?",
    choices: [
      {
        label: "Release because serious errors were absent",
        why: "The release rule also requires sufficient coverage and a manageable queue.",
      },
      {
        label: "Hold expansion and investigate the coverage gap",
        why: "At 60% automation, 400 of every 1,000 items require review. Both operating requirements fail.",
      },
      {
        label: "Lower the cutoff until this same test passes",
        why: "Selecting a new cutoff on the final test turns that test into development data.",
      },
    ],
    answer: 1,
    exercise:
      "A proposed threshold automates 720 items per 1,000. Demand rises to 1,500 items daily while review capacity stays at 350. Calculate the daily backlog increase and the minimum automation rate needed to keep up.",
    solution:
      "At 72% automation, 28% of 1,500 items need review, or 420 per day. The queue grows by 70 daily. To keep incoming work at or below 350, the team must automate at least 1,150 of 1,500 items, about 76.7%. That capacity calculation does not establish that lowering the threshold is safe. Compare staffing or limited rollout against a newly evaluated policy.",
    terms: [
      [
        "Coverage",
        "The share of eligible items the system handles automatically.",
      ],
      [
        "Upper confidence bound",
        "An upper limit produced by a procedure designed to cover the true parameter at the stated rate across repeated samples.",
      ],
    ],
    cards: [
      [
        "Which denominator measures errors in automatic actions?",
        "The automatic decisions with mature, verified outcomes in the evaluation sample.",
      ],
      [
        "Why might a stricter threshold still cause harm?",
        "It can create a backlog large enough to delay necessary human decisions.",
      ],
    ],
    lab: "capacity",
  },
  {
    id: "build-5",
    title: "Rehearse the stop before the rollout",
    summary:
      "Use silent comparisons to find defects, then limit exposure and practice restoring the previous workflow.",
    sections: [
      {
        heading: "Observe decisions without executing them",
        body: "A team wants AI to prioritize stalled payout investigations. In shadow mode the existing process still controls the queue. The candidate computes a proposed ordering from the same point-in-time inputs and stores only the data needed to compare decisions. Disable its ability to move cases, contact customers or initiate transfers. Compare disagreements, latency and missing evidence. A silent run cannot tell you how quickly reviewers will work once their actual queue changes.",
      },
      {
        heading: "Limit what can go wrong at each step",
        body: "Choose an exposure unit that contains the likely spillover. Reordering one shared queue affects everyone waiting in it. Start with a small independent queue and a cap on the number of cases the candidate can move. Specify observation time, minimum volume, maximum waiting time and who may approve the next step. Keep urgent cases under existing priority rules. Plan how to pause expansion if traffic becomes too sparse to judge the result.",
      },
      {
        heading: "Restore the work as well as the software",
        body: "A switch that stops new recommendations may leave hundreds of cases in the wrong order. Record original priority, age, assignment and the policy version behind each change. Rehearse stopping new writes and rebuilding the waiting list from the last reliable state. Preserve legitimate work completed during the rollout. Verify that no case was duplicated or lost, and have the operations lead inspect the oldest unresolved cases before declaring the queue restored.",
      },
    ],
    example: {
      title: "Nine old cases disappear from the first page",
      body: "In a shadow run over 4,000 investigations, the proposed order pushes nine urgent cases outside the first 50 positions. The team fixes a missing priority override and repeats the comparison on new cases. A limited release then allows 100 moves in one isolated queue. Its stop rule requires every urgent case to receive attention within 15 minutes. One case reaches 16 minutes. The operator disables reordering, restores the prior priority rules and reconciles 82 waiting cases plus 18 already handled. The investigation finds that a priority update arriving after the initial sort failed to trigger a refresh.",
    },
    question:
      "Which finding requires a live, limited rollout to establish directly?",
    choices: [
      {
        label: "How often the proposed order differs from today’s order",
        why: "Both orderings can be computed and compared silently.",
      },
      {
        label: "Whether a required priority field is often missing",
        why: "The shadow run can measure missing inputs before any queue changes.",
      },
      {
        label: "How the revised queue changes actual reviewer behavior",
        why: "People cannot respond to a new ordering they never see.",
      },
    ],
    answer: 2,
    exercise:
      "A rollout changed the order of 240 cases. At rollback, 60 are completed, 25 are actively being handled and 153 are waiting. Write the reconciliation check and the immediate operational response.",
    solution:
      "The three reported states total 238, leaving two case IDs unexplained. Stop new reordering, compare the original exposure list with the union of current case IDs and check that no ID appears in two states. Preserve completed and in-progress work. Investigate the missing IDs, including any legitimate transfers to another queue, before restoring the waiting order and confirming that urgent work has an owner.",
    terms: [
      [
        "Shadow mode",
        "Computing candidate outputs alongside the active process without letting them affect decisions.",
      ],
      [
        "Rollback",
        "Restoring the prior operating policy and reconciling state affected by the change.",
      ],
    ],
    cards: [
      [
        "Why isolate a whole queue for the initial release?",
        "Moving one item changes the waiting time of other items in the same queue.",
      ],
      [
        "What can remain broken after a switch is turned off?",
        "Work already reordered, left unassigned or duplicated by the previous version.",
      ],
    ],
    lab: "policy",
  },
  {
    id: "build-6",
    title: "Replace a model without losing the history",
    summary:
      "Turn corrections into reliable evidence and migrate open cases without erasing earlier decisions.",
    sections: [
      {
        heading: "Make disagreement useful",
        body: "A statement categorizer lets users correct a suggested expense category. Record the original suggestion, the chosen replacement, the relevant rule version and an optional reason. A change might indicate a genuine classification error, a personal preference or a new bookkeeping convention. Separate these before turning edits into training examples. Sample accepted suggestions too. Users often ignore small errors, so a falling correction rate can mean declining attention as easily as improved quality.",
      },
      {
        heading: "Compare old and new on the same cases",
        body: "Before migrating, freeze a representative set of inputs and run both versions against it. Count corrected errors, newly introduced errors and cases where both versions fail. Inspect the changes that matter most to users, including categories used in reports. If the category definitions changed, publish a mapping and identify entries that need human interpretation. Comparing model scores across two different label systems can mistake a taxonomy change for a quality improvement.",
      },
      {
        heading: "Decide which history is allowed to change",
        body: "Keep finalized statements attached to the policy and category definitions used when they were issued. Start the new version on newly created work. For open drafts, preview proposed changes, preserve human edits and require confirmation where the meaning changes. Maintain a record of migrated items so a retry cannot apply the same update twice. Retire the old path only after remaining drafts, historical reports and rollback needs have an explicit owner and a tested solution.",
      },
    ],
    example: {
      title: "A net improvement still creates new errors",
      body: "On 1,000 reviewed transactions, the current model makes 90 errors. Its replacement fixes 45 of those but introduces 20 new ones, leaving 65 errors. Accuracy rises from 91% to 93.5%. Twelve new errors affect a category that appears in a monthly reimbursement report. The team keeps that category on the prior rule while testing the rest on new drafts. Of 300 existing drafts, 70 contain manual edits. A migration preview protects those edits and identifies 18 additional drafts with ambiguous category mappings. The remaining 212 can be reviewed as a separate migration batch.",
    },
    question:
      "A correction rate falls after the edit control moves into a secondary menu. What should the team do first?",
    choices: [
      {
        label: "Audit a sample of accepted items and measure edit discovery",
        why: "Independent review and interface usage help separate better suggestions from harder-to-find correction controls.",
      },
      {
        label: "Treat every unedited suggestion as a correct label",
        why: "Users can miss mistakes or decide the effort of correcting them is too high.",
      },
      {
        label: "Rewrite finalized statements with the new model",
        why: "A change in observed editing does not justify altering historical records.",
      },
    ],
    answer: 0,
    exercise:
      "A batch contains 212 eligible drafts. A worker commits 130 changes and stops before recording that the batch completed. How should the next run proceed, and what must be checked before retiring the old version?",
    solution:
      "Give each draft and target version a unique migration record committed with the update. On restart, verify the 130 recorded changes and consider only the remaining 82. Recheck the current version and human edits before each write. Reconcile migrated, skipped and disputed IDs against the original batch. Confirm that finalized reports still reproduce their historical categories and that any remaining legacy drafts have an owner.",
    terms: [
      [
        "Regression",
        "A case that was handled correctly before a change and incorrectly afterward.",
      ],
      [
        "Idempotent migration",
        "An update designed so that repeating it produces the same intended state without duplicate effects.",
      ],
    ],
    cards: [
      [
        "Why audit suggestions nobody edited?",
        "Silence may reflect low attention or interaction friction instead of correctness.",
      ],
      [
        "What should a version comparison count beyond net accuracy?",
        "Previously wrong cases fixed, newly broken cases and failures shared by both versions.",
      ],
    ],
    lab: "eval",
  },
];
