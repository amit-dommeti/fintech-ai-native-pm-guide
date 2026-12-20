export const launchTraces = {
  "measure-1": {
    title: "Follow the same 1,000 checkouts through a retry",
    steps: [
      [
        "Eligible",
        "1,000",
        "Keep the 100 checkouts that never submit in the count. A shopper can leave before the first payment attempt.",
      ],
      [
        "First try",
        "810 paid",
        "Of 900 submissions, 90 fail. Counting only submissions gives 90% success while the full checkout population gives 81%.",
      ],
      [
        "Second try",
        "30 recovered",
        "Sixty shoppers retry once. Match each retry to its original checkout and check that the 30 successes represent distinct purchases.",
      ],
      [
        "Two rates",
        "84% vs 87.5%",
        "The revised flow produces 840 paid checkouts from 1,000 starts and 960 attempts. Checkout conversion rises three points while attempt success falls 2.5 points.",
      ],
    ],
  },
  "measure-2": {
    title: "Rebuild this week using last week’s traffic",
    steps: [
      [
        "Old mix",
        "88% complete",
        "Replacement setups account for 800 of 1,000 starts. Their 760 completions combine with 120 first setups to give the baseline.",
      ],
      [
        "New mix",
        "71.2% complete",
        "First setups now contribute 520 completions from 800 starts, while replacements add 192 from 200. Both paths have improved individually.",
      ],
      [
        "Fixed mix",
        "89.8% complete",
        "Apply 96% to the original 800 replacements and 65% to the original 200 first setups. The resulting 898 completions beat the baseline by 18.",
      ],
      [
        "Next action",
        "280 misses",
        "First setups account for 280 of the 288 current misses. Inspect their incomplete steps before reversing a change that coincided with a shift in traffic.",
      ],
    ],
  },
  "measure-3": {
    title: "See how a little more review consumes the margin",
    steps: [
      [
        "Manual work",
        "$24,000",
        "At 12,000 payments a month, four minutes each consumes 48,000 minutes. Value those minutes at $0.50 each.",
      ],
      [
        "Assisted work",
        "$12,840",
        "Add $960 for model calls, $9,000 for 3,600 reviews and $2,880 for 240 corrections. Each component uses a different count.",
      ],
      [
        "Maintenance",
        "$1,860 left",
        "The difference is $11,160. Subtract $9,300 in recurring maintenance to find the monthly benefit before integration costs.",
      ],
      [
        "More review",
        "$1,140 loss",
        "A rise from 30% to 40% review adds 1,200 cases at $2.50 each. That extra $3,000 turns the projected benefit into a loss.",
      ],
    ],
  },
  "measure-4": {
    title: "Watch the difference shrink as invoices mature",
    steps: [
      [
        "Assignment",
        "5,000 per arm",
        "Keep each account in its original reminder group. Follow its oldest eligible invoice through both observation dates.",
      ],
      [
        "Day seven",
        "200 ahead",
        "The revised reminder has 3,100 paid accounts against 2,900 in control. That early lead equals four percentage points.",
      ],
      [
        "Days 8–30",
        "185 caught up",
        "Control adds 1,100 paid accounts while treatment adds 915. The gap closes by 185, even though both groups improve.",
      ],
      [
        "Day thirty",
        "15 ahead",
        "The remaining difference is 0.3 percentage points. The uncertainty interval includes zero, so investigate payment timing before claiming more month-end collections.",
      ],
    ],
  },
  "measure-5": {
    title: "Wait until every employer has a run due",
    steps: [
      [
        "Activate",
        "120 employers",
        "Record the scheduled frequency for each employer. Sixty run weekly and 60 monthly, so their next deadlines differ.",
      ],
      [
        "Day fourteen",
        "54 returned",
        "The apparent repeat rate is 45%. Half the cohort still needs time to reach its first follow-up deadline.",
      ],
      [
        "Weekly group",
        "90% on time",
        "Only the 60 weekly employers have a closed window. Count the six missed runs and keep all 60 in the denominator.",
      ],
      [
        "Full cohort",
        "85% on time",
        "Another 48 employers meet the monthly deadline. Across both schedules, 102 of 120 return on time and 18 miss their next run.",
      ],
    ],
  },
  "measure-6": {
    title: "Find the price at which the screening choice flips",
    steps: [
      [
        "Extra catches",
        "15 duplicates",
        "Policy B catches 95 duplicates compared with 80 under A. At $100 per missed duplicate, that avoids $1,500 in loss.",
      ],
      [
        "Extra reviews",
        "$1,200",
        "The queue expands from 200 to 500 flags. Processing the additional 300 flags at $4 each consumes most of the avoided loss.",
      ],
      [
        "Extra delays",
        "$855",
        "The 285 additional legitimate claims held for review incur $3 each. Including those delays makes B $555 more expensive overall.",
      ],
      [
        "Break-even",
        "$137 per miss",
        "Divide the $2,055 in added review and delay costs by 15 avoided misses. Above that price, check staffing before choosing B.",
      ],
    ],
  },
  "build-1": {
    title: "Test each word of a transfer update against its evidence",
    steps: [
      [
        "At noon",
        "Accepted",
        "The service recorded an instruction. A specialist can confirm acceptance while keeping the next state open.",
      ],
      [
        "Five minutes",
        "Requested",
        "The system requested dispatch. Look for a separate receipt event before saying the recipient has the funds.",
      ],
      [
        "Trial drafts",
        "9 of 40",
        "Nine drafts claim receipt without that event. Mark the unsupported claim in each draft so a reviewer can reproduce the defect.",
      ],
      [
        "Release check",
        "Withhold claim",
        "Require confirmation before displaying receipt language. Replay the nine failures, then test unfamiliar histories to see whether the rule generalizes.",
      ],
    ],
  },
  "build-2": {
    title: "Make the wrong invoice win, then prevent it",
    steps: [
      [
        "Amount search",
        "12,500 cents",
        "All three invoices match the numeric amount. Reversing the list changes the shortcut’s choice from A to C, exposing its dependence on row order.",
      ],
      [
        "Eligibility",
        "B only",
        "Remove A for the currency mismatch and C because it is closed. B is the only open candidate in the right currency.",
      ],
      [
        "Score check",
        "0.96 for B",
        "Confirm that the score belongs to invoice B and clears the cutoff. Save its current version with the preview.",
      ],
      [
        "Confirmation",
        "Refresh",
        "A partial payment changes the balance before confirmation. Reject the stale preview, leave the accounting records untouched and retrieve the latest version.",
      ],
    ],
  },
  "build-3": {
    title: "Turn a weak challenge result into a targeted test",
    steps: [
      [
        "Typical cases",
        "480 of 500",
        "The representative sample gives 96% correct routing. Inspect the 20 errors and retain this estimate for the observed traffic mix.",
      ],
      [
        "Hard cases",
        "74 of 100",
        "The challenge set produces 26 errors. Combining the sets would give difficult cases an arbitrary one-sixth share of the total.",
      ],
      [
        "Failure review",
        "18 of 26",
        "Nearly seven in ten challenge errors combine a fee with an unfamiliar transaction. Ask which intent should take priority when both appear.",
      ],
      [
        "Retest",
        "Fresh cases",
        "Save the original failures for regression checks. Test the revised priority rule on new mixed requests and ordinary fee questions to detect overcorrection.",
      ],
    ],
  },
  "build-4": {
    title: "Check capacity and uncertainty before approving automation",
    steps: [
      [
        "Cutoff 0.97",
        "460 reviews",
        "Only 540 of 1,000 items qualify for automation. The resulting queue exceeds the daily limit by 110 reviews.",
      ],
      [
        "Cutoff 0.92",
        "300 reviews",
        "Automating 700 items leaves 50 spare review slots. Freeze this candidate before examining fresh evidence about serious errors.",
      ],
      [
        "Early sample",
        "1.49% bound",
        "Zero serious errors in 200 decisions still gives a one-sided 95% upper bound above the 0.5% limit. Plan an independent fixed test.",
      ],
      [
        "Planned test",
        "0.498% bound",
        "Zero serious errors in 600 independent automatic decisions would narrowly meet the limit. Verify that coverage and review capacity also hold on the eligible stream.",
      ],
    ],
  },
  "build-5": {
    title: "Walk through the first minute beyond the stop rule",
    steps: [
      [
        "Shadow order",
        "9 urgent cases",
        "Nine urgent cases fall outside the first 50 positions in the proposed queue. Fix the priority override and repeat the silent comparison.",
      ],
      [
        "Live limit",
        "100 moves",
        "Restrict reordering to one isolated queue. Give the operator authority to stop as soon as an urgent case exceeds 15 minutes.",
      ],
      [
        "Breach",
        "16 minutes",
        "An urgent case waits too long. Disable further reordering and restore the prior priority rules while investigating the missed refresh.",
      ],
      [
        "Reconcile",
        "82 plus 18",
        "Match 82 waiting cases and 18 handled cases against the original 100 IDs. Check for overlaps and test a priority change arriving after the initial sort.",
      ],
    ],
  },
  "build-6": {
    title: "Protect existing work during a model change",
    steps: [
      [
        "Paired review",
        "65 errors",
        "The replacement resolves 45 of 90 existing mistakes and creates 20 new ones. Inspect those new mistakes before accepting the higher accuracy.",
      ],
      [
        "Report impact",
        "12 regressions",
        "Twelve new errors affect one reimbursement category. Keep that category on the prior rule while testing the replacement elsewhere.",
      ],
      [
        "Draft preview",
        "212 eligible",
        "Start with 300 drafts. Protect 70 human edits and set aside 18 additional ambiguous mappings, leaving 212 candidates for a separate batch.",
      ],
      [
        "Restart",
        "82 remaining",
        "After 130 committed updates, skip those recorded versions on restart. Recheck the remaining 82 drafts for edits before writing and reconcile the final batch.",
      ],
    ],
  },
};
