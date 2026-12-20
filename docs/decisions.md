# When a perfect score is too expensive

[Run the experiment](https://amit-dommeti.github.io/fintech-ai-native-pm-guide/#lab/eval) · [Back to the guide](../README.md)

A product manager reviewing a support model sees 95% accuracy. A reviewer sees four messages in the wrong queues. A staffing lead sees 40 minutes of work. All three are looking at the same batch.

I wanted a reader to reconcile those views before making a launch recommendation. The guide now starts with the customer’s words. The numbers come next.

## What changed after the first version

The first version opened with a slider and 100 messages. It assumed readers already knew what routing meant. Someone could find the winning setting without understanding whose problem they had solved.

I changed the first interaction to a single withdrawal report. Readers can agree with the suggested team or redirect the message. The [full exercise](https://amit-dommeti.github.io/fintech-ai-native-pm-guide/#lab/eval) then follows that same report as the reader changes the cutoff. The moment it moves to human review is visible.

The same principle shaped the curriculum. Each lesson starts with the topic in plain language, the consequence for a customer and a decision a product manager can make. A [five-decision introduction](https://amit-dommeti.github.io/fintech-ai-native-pm-guide/#start) gives a first-time reader a place to start. The shorter essentials track keeps technical depth available through the full collection.

I would judge this change by asking a reader to explain why the withdrawal went to the wrong team and what they would change for the next customer. Finding the right setting alone would tell me very little.

## Which decisions count toward accuracy?

The rule sends messages with scores at or above the cutoff to the predicted team. A person reviews each remaining message in two minutes. The sample contains 100 messages, so a 90-minute review budget covers 45 of them.

| Cutoff | Correct automatic routes | Misroutes | Manual checks | Review minutes | Accuracy of automatic routes |
| ---: | ---: | ---: | ---: | ---: | ---: |
| 80 | 76 | 4 | 20 | 40 | 95% |
| 91 | 57 | 1 | 42 | 84 | 98.3% |
| 92 | 56 | 0 | 44 | 88 | 100% |
| 93 | 54 | 0 | 46 | 92 | 100% |
| 99 | 42 | 0 | 58 | 116 | 100% |
| 100 | 0 | 0 | 100 | 200 | Undefined |

The score-91 withdrawal report explains why a one-point change matters. At 91 it goes to the cash access team. At 92 a person reviews it. Raising the cutoff once more costs another four minutes and misses the staffing target.

The [routing engine](../app/core/eval.mjs) keeps reviewed messages out of the accuracy denominator. At 100, no automatic decisions remain to score. The interface shows a dash. Calling that 100% would reward turning the feature off.

[![The lab pairs the routing outcome with the minutes required for manual review](images/lab.jpg)](https://amit-dommeti.github.io/fintech-ai-native-pm-guide/#lab/eval/92)

## Change one label and ask again

A slider alone rewards finding a number. I added a second move to test whether the reader knows when to stop tuning. Reclassify a single score-99 prediction as a serious miss. Every remaining cutoff either routes that message incorrectly or exceeds the review budget.

A defensible recommendation is to hold the rollout. Test a separate escalation path for unauthorized activity against fresh, independently labeled requests. Measure missed urgent cases, unnecessary escalations and actual review time. An escalation rule can miss indirect language or flood a queue. Those failure modes belong in the next test.

The exercise deliberately uses a small, fixed distribution. Forty-two examples score 99. Its scores rank predictions and carry no calibrated probability. The time estimate excludes queueing, differences in case complexity and reviewer mistakes. A pass is evidence about this exercise only.

## Test the action separately from the prediction

In the [order lab](https://amit-dommeti.github.io/fintech-ai-native-pm-guide/#lab/policy), the buyer has approved one order up to $50 at a saved delivery point. Each rule changes the outcome of the same 15 examples.

| Change | Expected behavior | Why it matters |
| --- | --- | --- |
| Total reaches $50.01 | Confirm again | The amount exceeds the approved cap by one cent. |
| Buyer withdraws approval and the price increases | Block | A price confirmation alone cannot restore withdrawn permission. |
| An identical completed request arrives after expiry | Replay the prior result | The buyer needs a receipt. No new purchase occurs. |
| A spent approval accompanies a different amount | Block | The earlier result belongs to a different instruction. |

The [policy function](../app/core/policy.mjs) returns a decision and a reason. The exercise has no payment connection. It gives a product team a way to agree on expected behavior before specifying an implementation.

## Let the evidence change mid-decision

The [refund case](https://amit-dommeti.github.io/fintech-ai-native-pm-guide/#case/refund-preview) starts with a $45 request and $85 remaining on the order. An additional $50 refund reduces the available balance to $35 after review. The model read the original amount correctly. The system still needs a new decision.

A worked example can make the answer look obvious in hindsight. In the [cases](../app/content/cases.mjs), the reader commits to a choice before the next constraint appears. The consequences are authored examples, so they show a possible sequence without predicting business outcomes.

## Keep practice portable

The [review scheduler](../app/core/desk.mjs) brings back cards from completed lessons. A recalled card returns after one, three, seven and then 21 days. A missed card becomes due again immediately. Keeping the record in the browser lets someone start in seconds. Moving to another device requires exporting and restoring progress. The [brief builder](https://amit-dommeti.github.io/fintech-ai-native-pm-guide/#brief) gives a team a separate document to discuss.

## What I’d test next

Give two small groups the same support problem. One starts with the accuracy figure and a written explanation. The other starts with the interactive lab. Then give both groups a different batch with an urgent, high-scoring mistake and a tighter staffing limit.

Ask each person to recommend a rollout, name the evidence that would reverse their decision and calculate the required review time. The strongest signal is whether they recognize when **no cutoff can work** on the new batch. Track time to an answer as well. If readers simply reuse 92, the guide taught the example and missed the skill.
