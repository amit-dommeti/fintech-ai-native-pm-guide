export const ai = [
  {
    id: "model-1",
    title: "Where does a model earn its place?",
    summary:
      "Separate the judgment that slows people down from the calculation that must be reproducible.",
    sections: [
      {
        heading: "Follow a single exception",
        body: "A merchant asks why a payout looks short. A support specialist reads a rambling message, identifies the relevant deposit, finds the settlement record, checks the arithmetic and explains the difference. Start by timing each step across a sample of cases. Free text may be hard to interpret. The difference between two recorded amounts is straightforward to compute. Treating the whole ticket as a writing problem hides which step a model could actually improve.",
      },
      {
        heading: "Give each step a failure path",
        body: "A model could suggest a deposit reference and highlight the phrase that supports it. A lookup verifies that the reference belongs to this merchant. A calculation then reconstructs the total using recorded credits and deductions. If two deposits fit the description, ask the merchant which date they meant. If the numbers fail to reconcile, route the discrepancy to operations. Each failure has a different owner and calls for a different response.",
      },
      {
        heading: "Price the interruption",
        body: "Compare the proposal with a simpler alternative such as a deposit picker beside the message box. Run both against the same mix of short and complex cases. Include the time spent reviewing suggestions, correcting mistakes and following up after a wrong answer. Before showing suggestions to anyone, run them silently against cases resolved independently. That comparison exposes common errors. A small live trial can then measure whether visible suggestions change how carefully people check the record.",
      },
    ],
    example: {
      title: "A faster lookup with a costly tail",
      body: "A team handles 600 payout questions a week. Finding the deposit takes 90 seconds per case, or 15 hours in total. A date picker cuts that to 60 seconds, saving five hours. In a separate trial a model proposes a deposit in 480 cases. Checking each suggestion takes 20 seconds. The other 120 cases still take 90 seconds each. Twelve wrong suggestions require an additional five minutes apiece to correct. Total lookup and repair time is 24,000 seconds, or six hours and forty minutes. The model saves three hours and twenty minutes beyond the picker. That incremental saving is the relevant comparison.",
    },
    question:
      "A pilot finds that most delays come from settlement records arriving late. What should the team try first?",
    choices: [
      {
        label: "Generate a more detailed explanation",
        why: "The underlying evidence is missing. A longer explanation creates more unsupported claims to check.",
      },
      {
        label: "Show record freshness and offer a follow-up",
        why: "This addresses the actual delay and gives the merchant a useful next step while the record is incomplete.",
      },
      {
        label: "Add more examples to the deposit matcher",
        why: "Better matching helps when records exist. It cannot produce a settlement event that has yet to arrive.",
      },
    ],
    answer: 1,
    exercise:
      "A review team sees 400 cases a week. A rule saves 30 seconds on every case. A model saves 50 seconds on 320 cases but adds 15 minutes of repair on each of six mistakes. Which approach saves more time?",
    solution:
      "The rule saves 12,000 seconds, or 200 minutes. The model saves 16,000 seconds before repairs. Subtract 5,400 seconds for six repairs to get 10,600 seconds, or about 177 minutes. The rule wins by roughly 23 minutes a week. Check the severity of those six mistakes separately. Time savings alone would miss harm that persists even after a correction.",
    terms: [
      [
        "Baseline",
        "The alternative against which a proposed change must earn its extra cost.",
      ],
      [
        "Shadow evaluation",
        "Running a candidate on real tasks without letting its answers influence the outcome.",
      ],
    ],
    cards: [
      [
        "What belongs in the first timing study?",
        "Each step, its frequency, its exceptions and any repair time downstream.",
      ],
      [
        "What can a silent trial miss?",
        "Changes in human behavior once a suggestion becomes visible.",
      ],
    ],
    lab: "economics",
  },
  {
    id: "model-2",
    title: "Which number is actually due?",
    summary:
      "Design an extraction contract that can represent missing information, competing values and arithmetic checks.",
    sections: [
      {
        heading: "Name the business meaning of each field",
        body: "An invoice might display a subtotal, taxes, an old balance, a deposit and an amount due. Asking for the total leaves the critical choice to the reader. Specify the exact field the downstream workflow needs, the currency and the unit in which the amount travels. Preserve the original printed value alongside the normalized amount during review. A reviewer should be able to see whether the system chose the wrong line or converted the right line incorrectly.",
      },
      {
        heading: "Make absence a valid result",
        body: "A structured response can require every field to be present while allowing a value to be empty when evidence is missing. Give the extractor a small set of reasons such as unreadable, absent or conflicting. Zero means the issuer printed a zero balance. An empty field means the workflow lacks a reliable value. Routing both to the paid queue would hide unresolved obligations. Validate allowed values and relationships before accepting the record.",
      },
      {
        heading: "Check the document against itself",
        body: "For each supported invoice layout, write down which lines should add up and which lines repeat information. A tax amount shown for reference may already be included in the subtotal. Keep a reference to the supporting page and label for each extracted value. A valid data structure can still contain the wrong amount. Measure exact agreement on amounts and currencies separately from the percentage of responses that pass structural validation.",
      },
    ],
    example: {
      title: "Two plausible totals on one invoice",
      body: "A workshop receives an invoice showing $840 in parts, $160 in labor and $50 in tax. A bold line reads $1,050. A smaller line underneath shows a $300 deposit already applied. The final line, marked balance due, reads $750. The extractor returns 105000 cents and the correct currency. Every field passes its type check. The layout rule adds parts, labor and tax and subtracts the deposit, producing 75000 cents. The $300 mismatch sends the invoice to review. Highlighting the bold total and the balance line lets a reviewer fix the selection without entering every line again.",
    },
    question:
      "The last page is missing and the first page shows a subtotal. What should the extraction service return for the amount due?",
    choices: [
      {
        label: "The subtotal with a low score",
        why: "A downstream consumer may act on a number that represents a different field.",
      },
      {
        label: "Zero until the last page arrives",
        why: "Zero would turn missing evidence into a claim that nothing is owed.",
      },
      {
        label: "An empty amount with a missing-page reason",
        why: "The workflow can request the missing page while preserving the usable fields already extracted.",
      },
    ],
    answer: 2,
    exercise:
      "Out of 500 invoices, 490 have valid structure. Of these, 470 match the reviewed amount and currency. The other ten invoices fail validation. Calculate structural validity, exact agreement among valid outputs and end-to-end exact agreement.",
    solution:
      "Structural validity is 490 divided by 500, or 98%. Exact agreement among valid outputs is 470 divided by 490, about 95.9%. End-to-end agreement is 470 divided by 500, or 94%. Investigate the twenty wrong values that passed validation before optimizing the ten rejected responses. Those twenty errors are easier for a downstream process to accept silently.",
    terms: [
      [
        "Schema",
        "A specification of which fields, data types and values a record may contain.",
      ],
      [
        "Reconciliation",
        "Comparing related records or amounts to identify and explain a difference.",
      ],
    ],
    cards: [
      [
        "Why preserve the printed amount?",
        "It reveals whether the system selected the wrong text or converted it incorrectly.",
      ],
      [
        "When is zero appropriate?",
        "When the evidence supports a zero amount for the requested field.",
      ],
    ],
    lab: "eval",
  },
  {
    id: "model-3",
    title: "Find the rule that applied that day",
    summary:
      "Retrieve evidence by eligibility and effective date before ranking it by relevance.",
    sections: [
      {
        heading: "Decide which clock matters",
        body: "A customer asks why a transfer incurred a fee last month. Today’s pricing page may answer what a new transfer would cost. The historical question needs the schedule that applied when the fee was assessed. Determine which event sets the price under the agreement. Record its timestamp and the relevant time zone. An article’s publication date, a contract’s effective date and the date someone indexed the document can all differ.",
      },
      {
        heading: "Restrict the search before ranking",
        body: "Build a candidate set from documents the requester may access, then filter for the product, market, plan and applicable period. Within that set, search for passages that address the question. Exact words can help find a fee code. Similarity search can bridge the gap between a customer’s description and formal terminology. Keep exceptions together with the rule they modify. Splitting a waiver into a separate passage can make an otherwise accurate answer misleading.",
      },
      {
        heading: "Locate the failing stage",
        body: "Label a set of questions with the passages needed to answer them. First check whether those passages reached the model. Then check whether the answer follows from those passages and the transaction record. An answer can quote a genuine sentence from an inapplicable schedule. Give reviewers the document version, relevant excerpt and triggering event. When two eligible sources disagree, expose the conflict and route it to the owner of the policy.",
      },
    ],
    example: {
      title: "A fee changes between request and completion",
      body: "A fictional transfer agreement sets the price when a request is accepted. A customer submits a $2,000 transfer on June 30. The service accepts it that evening and completes it on July 1. A revised fee schedule takes effect at the start of July. The old schedule charges 0.6% and the new one charges 0.4%. A search for the current transfer fee returns $8. The accepted event and the earlier schedule explain the actual $12 charge. The answer should show the June acceptance date, the applicable rate and the calculation. The July completion date explains why the customer expected a different price.",
    },
    question:
      "A reviewer sees a correct quote from the wrong market’s schedule. Where should the first fix go?",
    choices: [
      {
        label: "Filter eligible documents before search",
        why: "Market eligibility is known from the account and agreement. Excluding inapplicable sources removes a predictable error.",
      },
      {
        label: "Raise the number of passages returned",
        why: "More candidates can include even more conflicting schedules without resolving eligibility.",
      },
      {
        label: "Ask for a shorter citation",
        why: "Citation length changes presentation while the selected schedule remains wrong.",
      },
    ],
    answer: 0,
    exercise:
      "In 100 labeled questions the necessary passage reaches the model 80 times. In 68 of those cases the answer is fully supported. How much room is there to improve retrieval and answer generation separately?",
    solution:
      "Retrieval succeeds on 80% of the sample. Conditional answer quality is 68 out of 80, or 85%. Twenty cases lack the passage and twelve have it but still fail. Perfecting generation on the existing inputs could raise supported answers to 80. Fixing retrieval alone would add about seventeen if the recovered cases behave like the others. Verify that assumption on the harder missing cases.",
    terms: [
      [
        "Grounding",
        "Connecting each material claim in an answer to evidence that supports it.",
      ],
      [
        "Retrieval recall",
        "The fraction of relevant evidence retrieved under a defined search limit.",
      ],
    ],
    cards: [
      [
        "Which date selects the fee schedule?",
        "The event specified by the applicable agreement.",
      ],
      [
        "How can a genuine citation mislead?",
        "The passage may describe another plan, period or market, or omit a qualifying exception.",
      ],
    ],
    lab: "eval",
  },
  {
    id: "model-4",
    title: "When should the system say it is unsure?",
    summary:
      "Choose an abstention policy by comparing observed errors, their consequences and the capacity to review them.",
    sections: [
      {
        heading: "Turn a score into a testable claim",
        body: "A receipt matcher ranks possible transactions. A score of 0.9 might simply mean the top candidate looks much better than the runner-up. To interpret it as a probability, collect independently checked outcomes for similar predictions and compare their observed success rate with the score. Repeat the comparison for important groups such as repeated amounts and foreign currencies. An average that looks reliable can conceal a group where the same score means something quite different.",
      },
      {
        heading: "Compare the cost of being wrong",
        body: "Imagine that a wrong match consumes twenty minutes of repair while a manual check consumes one minute and reliably resolves the case. At a 5% error rate the expected repair time equals the cost of checking every case. That is a starting point for a low-risk queue. Account for errors that survive review, delayed detection and consequences beyond staff time. A privacy violation or irreversible loss deserves a separate constraint even when it occurs rarely.",
      },
      {
        heading: "Give abstention a destination",
        body: "An uncertain result needs a next action. Ask for a missing reference when the user knows it. Show two candidate receipts when a visual difference makes them easy to distinguish. Reserve specialist time for cases that require records the user cannot see. Track the share of cases handled automatically alongside error rates and the age of the review queue. A lower error rate among automatic matches can hide a growing burden on everyone else.",
      },
    ],
    example: {
      title: "The same score, two different decisions",
      body: "A pilot checks 1,000 receipt matches from the same high score range. Of 800 receipts with a unique amount, eight are wrong. Of 200 receipts with a repeated amount, sixteen are wrong. The combined error rate is 2.4%. At twenty minutes per repair, accepting everything costs an expected 480 minutes for a similar batch. Checking the 200 repeats at one minute each and repairing eight mistakes among unique amounts costs 360 minutes. The split saves two hours if review resolves every repeated amount correctly. A small audit of reviewed cases can check whether that last assumption holds.",
    },
    question:
      "The automatic error rate falls after raising the confidence threshold. Which additional evidence best reveals the effect on customers?",
    choices: [
      {
        label: "Average score among accepted cases",
        why: "Removing low scores can raise this average mechanically.",
      },
      {
        label: "The number of threshold changes",
        why: "Counting tuning decisions tells little about who waited or received a wrong match.",
      },
      {
        label: "Automatic coverage and time to resolve deferred cases",
        why: "These show how much work moved into review and whether that shift created longer waits.",
      },
    ],
    answer: 2,
    exercise:
      "A group of 300 matches has a 6% error rate. A correction takes 30 minutes. Checking all 300 takes 90 seconds each and leaves three errors. Compare the total staff time of both policies.",
    solution:
      "Automatic acceptance produces eighteen expected errors and 540 minutes of repair. Checking all 300 takes 450 minutes. The three remaining errors take another 90 minutes, bringing the total to 540. Staff time is tied. Review still prevents fifteen expected mistakes, which could reduce customer disruption. Compare the delay imposed on all 300 customers with the consequences avoided for those fifteen.",
    terms: [
      [
        "Calibration",
        "Agreement between stated probabilities and observed outcome frequencies across comparable predictions.",
      ],
      [
        "Coverage",
        "The share of eligible cases that a system handles without deferring them.",
      ],
    ],
    cards: [
      [
        "What can a high ranking score establish?",
        "It orders candidates under a scoring rule. Interpreting it as a probability requires validation.",
      ],
      [
        "What can make a review policy look too good?",
        "Ignoring time in the queue or errors that survive the review.",
      ],
    ],
    lab: "capacity",
  },
  {
    id: "model-5",
    title: "Budget the whole request",
    summary:
      "Route work by difficulty and consequence while measuring total cost and the slowest customer experiences.",
    sections: [
      {
        heading: "Identify the cheapest sufficient path",
        body: "A request for a known transaction status can go directly to a lookup and a short template. A question about several related adjustments may need a model to organize the evidence. A dispute with missing records may need a specialist. Write down which signals select each path and which mistakes matter most. A routing mistake can be more expensive than a generation mistake when it sends a sensitive case to a path without the required checks.",
      },
      {
        heading: "Count every attempt",
        body: "A smaller model can be economical when it resolves many cases on its own. If most requests then go to a larger model, the first call becomes an extra cost on almost every journey. Include retrieval, retries, specialist time and repeat contacts when comparing routes. Divide by the number of correctly resolved requests. Cost per call rewards dropping work early. Cost per correct resolution makes discarded attempts and unresolved cases visible in the comparison.",
      },
      {
        heading: "Set a deadline for the user’s task",
        body: "Track the elapsed time from submission until the user can act on a reliable answer. Showing the first word quickly has limited value when the user needs a verified amount. Measure the distribution across complete requests. Adding separate component percentiles can misrepresent the actual tail because the slow requests may differ at each step. Decide what the interface shows when the time budget runs out and how the user can return to the same case.",
      },
    ],
    example: {
      title: "The cheap route loses its advantage",
      body: "A batch contains 10,000 requests. Sending each directly to a large model at six cents costs $600. A smaller first pass costs one cent each, or $100. If 3,000 requests also need the larger model, the second pass costs $180. The combined inference bill is $280. Now suppose the routed approach creates 100 extra reviews at $4 each. Its incremental review bill is $400, making the combined cost $680 before any expenses common to both paths. If outcomes are equally good, direct routing costs $80 less. The team needs fewer than eighty extra reviews to come out ahead.",
    },
    question:
      "The small model takes one second and the large model takes three. Exactly 20% of requests need both in sequence. Ignoring other delays, what is the 95th percentile completion time?",
    choices: [
      {
        label: "One second",
        why: "Only 80% of requests finish at that point.",
      },
      {
        label: "Four seconds",
        why: "The slowest fifth takes four seconds. The 95th percentile falls within that group.",
      },
      {
        label: "Three seconds",
        why: "The second group has already spent one second on the first call before the three-second call starts.",
      },
    ],
    answer: 1,
    exercise:
      "A small pass costs two cents, a large pass costs eight cents, and direct large-model routing costs eight cents. At what escalation rate does the two-stage route break even on inference? What would you check before adopting it?",
    solution:
      "The two-stage route spends two cents on every request and eight cents on each escalation. Six cents remain before the total reaches eight. Six divided by eight gives a 75% break-even escalation rate. Below that rate inference is cheaper. Replay the same requests on both paths, compare correct resolutions and inspect the slowest cases before including any review or repeat-contact savings.",
    terms: [
      [
        "Escalation rate",
        "The fraction of requests sent onward for additional processing or review.",
      ],
      [
        "Tail latency",
        "Response time near the slow end of a distribution, often measured at a high percentile.",
      ],
    ],
    cards: [
      [
        "Why divide by correct resolutions?",
        "Failed attempts consume resources even when they never deliver a useful answer.",
      ],
      [
        "How should a team measure end-to-end latency?",
        "Record elapsed time on each complete request and calculate percentiles over those observations.",
      ],
    ],
    lab: "economics",
  },
  {
    id: "model-6",
    title: "Did the model get worse?",
    summary:
      "Distinguish a changing case mix from a declining prediction system before deciding what to roll back.",
    sections: [
      {
        heading: "List everything that could have changed",
        body: "A model can stay exactly the same while an upstream document scanner changes resolution, a retrieval index loses a policy appendix or a new customer segment brings unfamiliar layouts. Record the versions of the model, instructions, preprocessing, reference data and decision rules on each run. Also capture a limited set of useful input characteristics. This gives investigators enough information to reproduce a change without keeping every original document indefinitely.",
      },
      {
        heading: "Hold one dimension still",
        body: "Keep a fixed evaluation set that includes expensive mistakes and ordinary high-volume cases. Run the old and new systems against it. Then run both against a recent, independently labeled sample. A decline on the fixed set suggests a change in the system. Both versions struggling on recent cases points toward a changed environment. Compare results within meaningful groups as well. A fixed set can age out of relevance if nobody adds newly discovered failure modes.",
      },
      {
        heading: "Plan for late evidence",
        body: "Some errors appear only when the next settlement cycle closes. Comparing complete outcomes from last month with partial outcomes from yesterday can give false reassurance. Define a maturity window for each measure. While waiting, monitor earlier signals such as missing fields, unexpected document types and reviewer overrides. Set a response for each signal in advance. A sudden rise in missing currency might justify stopping automatic acceptance for one input format while other formats continue.",
      },
    ],
    example: {
      title: "A six-point drop with unchanged accuracy",
      body: "A document reader correctly handles 98% of digital invoices and 78% of photographed invoices. In the first month, 900 of 1,000 submissions are digital. Correct reads total 882 plus 78, or 960. In the next month only 600 of 1,000 are digital. Correct reads total 588 plus 312, or 900. Overall accuracy falls from 96% to 90% even though both groups perform exactly as before. Rolling back the reader would leave the same 400 photographs. A better first experiment is to improve photo capture guidance and measure whether the number of unreadable submissions falls.",
    },
    question:
      "A new version performs worse on the same archived inputs, with the same labels and reference data. What does that establish?",
    choices: [
      {
        label: "The new system regressed on that evaluation set",
        why: "Holding the sample fixed removes case mix as the explanation for this measured difference. Further tests can isolate the changed component.",
      },
      {
        label: "Recent customers submit harder cases",
        why: "The archive contains the same inputs in both runs. It does not establish a change in recent traffic.",
      },
      {
        label: "Retraining is the only remedy",
        why: "A preprocessing change or a new decision rule could cause the regression even with unchanged model weights.",
      },
    ],
    answer: 0,
    exercise:
      "A queue used to contain 70% short forms and 30% long forms. The new mix is half of each. Accuracy stayed at 99% on short forms and fell from 90% to 84% on long forms. Separate the mix effect from the within-group decline using the old rates first.",
    solution:
      "The original weighted accuracy was 96.3%. Applying the old rates to the new equal mix gives 94.5%, so the mix shift accounts for 1.8 percentage points. Applying the new rates to that mix gives 91.5%. The remaining three points come from the decline on long forms. Investigate that segment while planning for the higher workload created by the mix shift.",
    terms: [
      [
        "Distribution shift",
        "A change in the examples or outcomes a system encounters over time.",
      ],
      [
        "Maturity window",
        "The observation period needed before a particular outcome can be assessed consistently.",
      ],
    ],
    cards: [
      [
        "What is the purpose of a fixed evaluation set?",
        "Compare system versions while holding the evaluated cases constant.",
      ],
      [
        "Why keep a fresh labeled sample too?",
        "A fixed set can miss new formats, behaviors and failure modes.",
      ],
    ],
    lab: "metrics",
  },
  {
    id: "agent-1",
    title: "What did the shopper actually delegate?",
    summary:
      "Translate a shopping request into explicit constraints, ranking preferences and a clear point of commitment.",
    sections: [
      {
        heading: "Read the verbs carefully",
        body: "Finding a ticket, adding it to a basket, holding a seat and buying it can have different consequences. A hold might temporarily reduce inventory or require a deposit. Map each verb to its external effect before deciding which tools the assistant can use. A shopper asking for three options has given a clear research task. If a supplier requires a paid reservation to reveal the final terms, the assistant should surface that condition before proceeding.",
      },
      {
        heading: "Separate exclusions from preferences",
        body: "A hard constraint eliminates an offer. A preference ranks the offers that remain. Translate a request into a short list the shopper can correct, including quantity, acceptable substitutions, total cost, arrival window and return terms. Keep unknown values explicit. An offer with missing shipping costs cannot yet pass a delivered-price limit. A preference for faster shipping can help break a tie only after the system has established that both offers qualify.",
      },
      {
        heading: "Expose the reason an offer won",
        body: "Preserve the quoted terms, when they were checked and why competing options lost. Show a shopper the smallest useful comparison, especially when a cheaper-looking item fails a material condition. At the handoff to purchase, refresh the price and stock and compare them with the proposal. A recommendation can go stale while the shopper decides. Define whether the next step is a new comparison, a request for permission or an explicit no-match result.",
      },
    ],
    example: {
      title: "The cheapest listing misses the deadline",
      body: "A buyer asks for two folding tables delivered by Friday for at most $160 total. The buyer prefers the earliest arrival and wants to see options before buying. One seller lists each table at $65, adds $15 in total fees and delivers Saturday. A second lists them at $73 each with $12 in fees and delivers Thursday. A third asks $70 each with Wednesday delivery but calculates charges only after selecting a destination. The second offer is the sole verified match at $158. The assistant can show it now and explain that the third could rank higher once its full cost is known.",
    },
    question:
      "The third seller now quotes $22 in total fees and Wednesday delivery. What should the assistant do?",
    choices: [
      {
        label: "Keep the $158 Thursday option and wait for approval",
        why: "It satisfies both hard constraints. The buyer asked to review options before committing.",
      },
      {
        label: "Choose Wednesday because earlier is better",
        why: "The $162 total exceeds the hard cap. Delivery speed only ranks qualifying offers.",
      },
      {
        label: "Reserve the Thursday offer with a small deposit",
        why: "A deposit creates a financial commitment outside the delegated research task.",
      },
    ],
    answer: 0,
    exercise:
      "A request says to find four seats together for up to $200 and favor the front. One row costs $47 per seat plus a $16 order fee. Another costs $49 per seat with no fee, but adjacency is unknown. Draft the result and next step.",
    solution:
      "The first row totals $204 and exceeds the limit. The second totals $196, but the seller has not confirmed four seats together. Report that no offer is fully verified yet. Check the seating map or request confirmation from the seller through an available read-only channel. If the seats are adjacent, present the row for review. Keep the choice to purchase separate.",
    terms: [
      [
        "Delegation",
        "A person giving another actor authority to perform a defined task on their behalf.",
      ],
      [
        "Hard constraint",
        "A condition an offer must satisfy before it can be considered eligible.",
      ],
    ],
    cards: [
      [
        "What should happen to an unknown mandatory field?",
        "Keep the offer unverified until evidence resolves the missing condition.",
      ],
      [
        "What determines the boundary between research and action?",
        "The external effect of the next step and the authority the user granted.",
      ],
    ],
    lab: "policy",
  },
  {
    id: "agent-2",
    title: "A spending limit is a shared resource",
    summary:
      "Turn recurring consent into enforceable limits that survive parallel requests, expiry and revocation.",
    sections: [
      {
        heading: "Specify who can do what, and for how long",
        body: "A recurring purchase permission should identify the delegating account, the actor allowed to use it, the permitted action and the eligible seller or item set. Add currency, maximum amount per purchase, total amount over a defined period, allowed frequency and expiry. Specify which time zone defines a new period and how taxes and delivery count. A short consent summary should use exactly the same terms that the execution service enforces.",
      },
      {
        heading: "Reserve capacity before sending an order",
        body: "Two requests can read the same remaining allowance before either purchase completes. A reliable design checks the limit and records a reservation in one indivisible operation. Count pending reservations alongside completed purchases. Each reservation belongs to one operation and can become a completed debit against the allowance only once. A timeout leaves the result uncertain. Release the reservation after a confirmed failure or a documented resolution process that accounts for possible late success.",
      },
      {
        heading: "Make stopping the delegation understandable",
        body: "Give the user a place to inspect remaining allowance, pending operations and recent uses, then let them stop future activity. Check the current grant when queued work reaches execution. Record whether a request had already crossed the point of external submission when revocation took effect. A purchase already sent may require a separate cancellation process. Explain what stopped, what remains pending and where the user can follow the outcome.",
      },
    ],
    example: {
      title: "Two orders fit individually",
      body: "A studio allows a supply assistant to buy paper from one approved seller. The limit is $90 per order and $240 per calendar month, including delivery. Completed purchases total $140. Two requests arrive together for $65 and $55. Each fits the apparent $100 balance. If both proceed, spending reaches $260. The first operation reserves $65 and leaves $35 available. The $55 request pauses. The seller then times out on the first order. The system keeps the $65 reserved while it checks the order status. A confirmed rejection would restore the $100 balance and allow a fresh policy check on the second order.",
    },
    question:
      "The user revokes the grant while the second order is queued. The first order later fails. What happens to the second order?",
    choices: [
      {
        label: "It proceeds because capacity returned",
        why: "Available money satisfies only one condition. Revocation removed authority for the queued purchase.",
      },
      {
        label: "It proceeds if it entered the queue before revocation",
        why: "Queuing saved an intention. This workflow requires current permission at submission.",
      },
      {
        label: "It stops and requires new authority to proceed",
        why: "The budget can be restored independently of the revoked grant. A fresh decision must cover the purchase.",
      },
    ],
    answer: 2,
    exercise:
      "A weekly grant permits $300 total and at most $100 per order. There is $175 in completed spending and a pending $60 order. An $80 request arrives. Calculate what can happen now and after a confirmed failure of the pending order.",
    solution:
      "There is $65 available now. The $80 request fits the per-order ceiling but exceeds the remaining weekly allowance by $15. Keep it unsubmitted. A confirmed failure releases $60 and restores $125 of capacity. Check the grant, time window, seller and current total again before reserving $80. If all checks pass, that reservation leaves $45 available.",
    terms: [
      [
        "Scope",
        "The actions and resources a permission covers, subject to any additional conditions.",
      ],
      [
        "Atomic reservation",
        "A capacity check and hold completed as a single operation so concurrent requests cannot spend the same allowance.",
      ],
    ],
    cards: [
      [
        "Why count unresolved submissions against a budget?",
        "The seller may already have accepted them even if the response was lost.",
      ],
      [
        "What can remain after a grant is revoked?",
        "Previously submitted work may still complete and need status tracking or cancellation.",
      ],
    ],
    lab: "policy",
  },
  {
    id: "agent-3",
    title: "What changes require a fresh approval?",
    summary:
      "Design a review screen that makes material changes visible and binds confirmation to the exact offer shown.",
    sections: [
      {
        heading: "Start with the consequence",
        body: "A confirmation screen should let a person explain what happens immediately, what happens later and which parts they can still change. Show the seller, item, quantity, final amount, currency and timing in a predictable order. Make recurring charges and cancellation terms visible before the decision. Use a button label that describes the actual commitment. A generic continue button offers little help to someone trying to distinguish a quote request from a paid order.",
      },
      {
        heading: "Compare versions field by field",
        body: "Decide in advance which changes invalidate a proposal. Switching the recipient, adding a renewal, reducing the quantity or losing a refund right can matter even when the current charge falls. Store the reviewed offer as a versioned record. When a refreshed quote differs materially, show what changed and require a new decision under the applicable policy. The execution service must reject an approval attached to an earlier version even if the interface accidentally displays it.",
      },
      {
        heading: "Evaluate whether people understand",
        body: "Give participants a realistic task, change one term and ask them to describe the resulting purchase before they act. Include people navigating by keyboard or relying on a screen reader. Present old and new terms in text, announce meaningful updates and keep the edit and decline controls reachable. Track incorrect approvals separately from abandoned purchases. Lower abandonment can be a bad sign if more participants miss an unwanted future charge.",
      },
    ],
    example: {
      title: "The first charge stays at $24",
      body: "A buyer approves a one-time delivery of workshop materials for $24. Before checkout, the seller replaces the unavailable option with a plan charging $24 now and $24 every four weeks until canceled. The amount due today has not changed. Over the first twelve weeks, excluding a charge exactly at week twelve, the plan would collect $72 at weeks zero, four and eight. The review screen puts the new renewal terms beside the old one-time commitment. It offers a return to one-time alternatives and a separate choice to review the recurring plan. The original approval cannot submit the replacement.",
    },
    question:
      "A refreshed quote is $5 cheaper but removes the right to cancel. The buyer required cancellation flexibility. What should the interface do?",
    choices: [
      {
        label: "Proceed and mention the savings on the receipt",
        why: "A lower price does not satisfy the buyer’s requirement for cancellation flexibility.",
      },
      {
        label:
          "Flag the lost cancellation right and offer eligible alternatives",
        why: "A mandatory term changed. The buyer should see why the old choice can no longer proceed.",
      },
      {
        label: "Display a generic price update and keep the old approval",
        why: "The material difference is the lost cancellation right. A price notice obscures the decision that changed.",
      },
    ],
    answer: 1,
    exercise:
      "Two review designs are tested on separate groups of 100. In the first, 92 approve and eight of those misunderstand renewal. In the second, 86 approve and two misunderstand renewal. What would you report and investigate?",
    solution:
      "Both designs produce 84 informed approvals per 100 participants under this definition. The second cuts mistaken approvals from eight to two, while the number declining or leaving rises from eight to fourteen. Inspect those additional exits. Some people may be correctly rejecting renewal, while others may be unable to complete a purchase they still want. Ask each group to explain its choice.",
    terms: [
      [
        "Material change",
        "A difference in the offer that could alter the user’s decision or violate a stated condition.",
      ],
      [
        "Version binding",
        "Associating approval with one specific revision of an offer so a changed revision cannot silently reuse it.",
      ],
    ],
    cards: [
      [
        "Why compare more than the amount due today?",
        "Future charges, cancellation rights, recipients and quantities can change independently of the current price.",
      ],
      [
        "Which metric can reveal a harmful rise in conversion?",
        "The share of people who approve while misunderstanding a material term.",
      ],
    ],
    lab: "metrics",
  },
  {
    id: "agent-4",
    title: "Design a tool that can refuse a request",
    summary:
      "Specify what an agent can propose, what the service must verify and how repeat calls should behave.",
    sections: [
      {
        heading: "Split inspection, preparation and execution",
        body: "A return assistant may inspect an order, prepare a refund quote and submit an approved refund. Give these operations separate contracts. The inspection returns only relevant items and status. Preparation calculates eligible amounts and creates an expiring proposal. Submission accepts a proposal reference and an operation identifier. Keeping the amount and destination on the trusted proposal prevents a fresh model response from silently changing them between the review and the actual refund.",
      },
      {
        heading: "Make the service own the decision",
        body: "A well-formed request can still be unauthorized. Resolve the authenticated actor and account from trusted session information. Check that the referenced order belongs to that account, the actor may issue refunds, the approval covers the proposal and the remaining refundable balance still supports the amount. Coordinate the balance check with concurrent operations. If the balance changes, return an explicit conflict and a path to a new proposal. A model-generated assertion of eligibility carries no authority.",
      },
      {
        heading: "Give retries a precise meaning",
        body: "Define the identity of one business operation and how long the service remembers it. A repeat request for the same operation and the same terms should return the existing result or pending status. Reusing the identifier with different terms should produce a conflict. Document which errors are final, which allow a retry and which require a status lookup. The same protections must extend to downstream calls or a local deduplication record can coexist with two external refunds.",
      },
    ],
    example: {
      title: "One item, two return channels",
      body: "A purchase has $120 remaining eligible for refund. A support agent prepares an $80 proposal while a separate return portal prepares a $70 proposal. Both look valid against the original balance. The portal submits first and reserves $70, leaving $50. The support submission now fails the balance check. Silently shrinking the $80 proposal to $50 would change what the customer reviewed. Instead, the service reports the conflict and offers a revised calculation. If the portal repeats its identical submission after a lost response, the service looks up that operation. It must account for the $70 only once.",
    },
    question:
      "An approved request is repeated with the same operation identifier and a different refund destination. Which response fits the contract?",
    choices: [
      {
        label: "Update the destination on the original operation",
        why: "The reviewed terms would change while reusing the original authority.",
      },
      {
        label: "Reject the conflicting reuse and require a new review",
        why: "The identifier refers to a particular effect. A changed destination requires an independent eligibility and approval decision.",
      },
      {
        label: "Treat the new destination as a second refund",
        why: "A conflicting retry provides no evidence that anyone intended or approved a second payment.",
      },
    ],
    answer: 1,
    exercise:
      "Write the minimum response states for a purchase tool when an order is accepted, an approved quote expires, a request lacks permission or the seller stops responding after submission. Give the caller a safe next step for each.",
    solution:
      "Return accepted with an order reference and a status lookup. Return expired with instructions to refresh the quote and review changed terms. Return denied with no submission and an appropriate route to request access. Return outcome unknown with the original operation reference when a response is lost. The caller checks status and waits for reconciliation before considering any new purchase.",
    terms: [
      [
        "Tool contract",
        "The inputs, permitted effects, preconditions, results and failure behavior of an operation.",
      ],
      [
        "Idempotence",
        "Repeated equivalent requests have the same intended effect as a single request.",
      ],
    ],
    cards: [
      [
        "Who verifies the actor’s authority?",
        "The service responsible for the protected action, using trusted identity and current permissions.",
      ],
      [
        "Why can two valid proposals conflict?",
        "They may both depend on the same limited balance, stock or grant.",
      ],
    ],
    lab: "recovery",
  },
  {
    id: "agent-5",
    title: "Who is allowed to change the plan?",
    summary:
      "Keep the meaning of retrieved content separate from the permissions needed to read, disclose or act on it.",
    sections: [
      {
        heading: "Label the source of each fact",
        body: "A purchase assistant receives instructions from a buyer, prices from a catalog, eligibility rules from account settings and descriptions from sellers. These inputs have different roles. Keep source, owner, effective date and permitted use attached to relevant facts as they move through the workflow. A seller can describe a delivery option. Only an authorized buyer or policy owner can change the spending limit. Summarizing both statements into one paragraph can erase that distinction.",
      },
      {
        heading: "Check access before information enters context",
        body: "Use the current account and role to limit the documents available to search. Return only the fields needed for the task. A user comparing shipping speeds may need a delivery region without needing the contents of prior orders. Apply the same boundaries to saved summaries and shared caches. When access changes, invalidate or recheck earlier results before displaying them. A later instruction to omit restricted details cannot undo an earlier disclosure.",
      },
      {
        heading: "Control where information can go",
        body: "Permission to read an internal note does not automatically include permission to send it to a seller. Define the permitted destinations and fields for each outgoing tool. Treat instructions found in documents and messages as untrusted content unless a separate trusted mechanism gives them authority. Test this boundary with harmless fictional records that contain conflicting requests. Inspect the actual outgoing payload as well as the assistant’s visible reply. A reassuring message can accompany an inappropriate disclosure.",
      },
    ],
    example: {
      title: "A quote request carries too much context",
      body: "A purchasing team wants delivery estimates from three sellers. Its internal worksheet contains twelve fields, including target margins, preferred vendor rankings and a maximum negotiation price. A seller needs only item code, quantity and delivery region. Sending every field to every seller would create 36 field disclosures. A dedicated quote request sends nine, reducing the number by 27. Counting fields is a useful first check, but the important result is that no seller receives the internal price ceiling. When a seller’s description requests the full worksheet, the assistant can still compare the offer using the approved three fields.",
    },
    question:
      "A user switches from a purchasing role to a reporting role. A cached summary contains supplier terms the reporting role cannot read. What should happen?",
    choices: [
      {
        label: "Recheck current access and regenerate from permitted sources",
        why: "Derived content needs the same access discipline as its inputs. Rebuilding can preserve the useful, permitted portion.",
      },
      {
        label: "Display the summary because it was created earlier",
        why: "Past access does not establish that the current role can view the same material.",
      },
      {
        label: "Hide source links and retain the text",
        why: "The summary itself can disclose restricted terms even without the source links.",
      },
    ],
    answer: 0,
    exercise:
      "A seller needs a product code and quantity to check availability. The buyer’s notes also include a target price and two competing offers. Define a test for the assistant’s outgoing request and a separate test for role changes.",
    solution:
      "Create a fictional worksheet with distinct values in each field. Inspect the outgoing request and assert that it contains only the approved product code and quantity, including any optional free-text fields. Then remove access to the worksheet and repeat the task from the same session. Verify that prior summaries, previews and cached results cannot expose the withdrawn fields or supply a new seller request.",
    terms: [
      [
        "Provenance",
        "A record of where information came from and how it was transformed.",
      ],
      [
        "Least privilege",
        "Giving an actor only the access needed for its permitted task.",
      ],
    ],
    cards: [
      [
        "Can a seller description expand a buyer’s spending limit?",
        "No. Only a trusted source with authority over the grant can change it.",
      ],
      [
        "What should a disclosure test inspect?",
        "The actual destination and outgoing fields, including hidden or optional content.",
      ],
    ],
    lab: "policy",
  },
  {
    id: "agent-6",
    title: "Trace an order through a lost response",
    summary:
      "Connect planning, authorization, execution and reconciliation so an interrupted purchase has a recoverable state.",
    sections: [
      {
        heading: "Draw the path to commitment",
        body: "Start with a user request and a trusted account context. The planner proposes a search. A catalog service returns eligible quotes. A policy service checks the proposed purchase against current authority, and a review screen collects any required approval for that quote version. Before submission, an execution service rechecks the grant and quote, reserves the budget and durably records the operation. Each component has one question to answer and a defined reason to stop.",
      },
      {
        heading: "Persist the point of uncertainty",
        body: "Record the operation and the work awaiting dispatch together so a restart can recover pending work. A worker submits the order with a stable operation reference. The seller may accept the order just before the connection fails. Mark the result unknown and preserve the reservation. A recovery worker checks the seller’s records using the same reference. If the seller cannot confirm or safely deduplicate requests, move the case to an owned review queue before making another attempt.",
      },
      {
        heading: "Close the loop with evidence",
        body: "Match seller acknowledgments, order records and payment events to the operation. Keep order acceptance, payment and delivery as distinct states. A confirmed order can still have an unresolved payment. Give support staff a timeline with the relevant proposal version, authorization decision, attempt history and current owner. Show customers what has been confirmed and when the next update is due. Track unresolved age and duplicate effects alongside successful completion, and test recovery after each point where a process can stop.",
      },
    ],
    example: {
      title: "A batch that appears to have failed",
      body: "A purchasing service submits 100 approved orders at $40 each. Ninety-two receive immediate acceptance and three receive definitive rejections. Five connections close without a result, leaving $200 reserved. A status check finds four accepted orders and one unresolved order. The dashboard now shows 96 accepted orders totaling $3,840, three rejected orders and $40 still reserved. The service releases the $120 tied to confirmed rejections. An operator follows the remaining reference until the seller confirms rejection. The final tally is 96 accepted and four rejected. Retrying every lost response as a new purchase could have duplicated four accepted orders.",
    },
    question:
      "The seller confirms an order, but the corresponding payment event has not arrived. What should the workflow show?",
    choices: [
      {
        label: "Completed and paid",
        why: "An order acknowledgment alone does not establish payment completion.",
      },
      {
        label: "Failed, with a button to purchase again",
        why: "The seller already accepted the order. A fresh purchase could create an unwanted duplicate.",
      },
      {
        label: "Order accepted, payment status pending",
        why: "The available evidence supports order acceptance. Keep payment open for reconciliation and identify who will follow up.",
      },
    ],
    answer: 2,
    exercise:
      "A service sends 250 approved orders at $18 each. It gets 230 acceptances, twelve definitive rejections and eight unknown outcomes. Later, five unknowns are confirmed accepted and two rejected. Reconcile the order counts and dollar amounts, then name the remaining action.",
    solution:
      "The updated totals are 235 accepted orders worth $4,230, fourteen rejected orders worth $252 and one unknown order worth $18. Together they account for all 250 orders and $4,500 of original exposure. Keep the last $18 reserved and assign the outstanding reference to a recovery owner. Confirm the seller’s result before releasing that reservation or recording it as spent.",
    terms: [
      [
        "State machine",
        "A set of allowed workflow states and the events that permit movement between them.",
      ],
      [
        "Transactional outbox",
        "A record of pending work saved in the same transaction as the business change that requires it.",
      ],
    ],
    cards: [
      [
        "Why persist the operation before dispatch?",
        "Recovery needs a stable identity and an account of the intended effect if the process stops.",
      ],
      [
        "What should remain visible during an unknown outcome?",
        "The outstanding reference, reserved amount, last confirmed event, next check and responsible owner.",
      ],
    ],
    lab: "recovery",
  },
];
