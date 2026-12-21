# Fintech AI Native PM Guide

**What does a product manager do when AI is part of the product?** Pick a customer problem, decide what the software can do on its own and test what happens when it gets something wrong.

**[Start with five decisions](https://amit-dommeti.github.io/fintech-ai-native-pm-guide/#start)** · [Browse PM essentials](https://amit-dommeti.github.io/fintech-ai-native-pm-guide/#lessons/core) · [Try the support lab](https://amit-dommeti.github.io/fintech-ai-native-pm-guide/#lab/eval) · [See the design decisions](docs/decisions.md) · [Architecture](docs/architecture.md) · [Changelog](CHANGELOG.md)

[![A customer reports a withdrawal. You choose which team should help.](docs/images/guide.jpg)](https://amit-dommeti.github.io/fintech-ai-native-pm-guide/)

## Start with one message

A customer writes, “My card works, but that cash withdrawal isn’t mine.” AI suggests the team that helps people get cash from an ATM. Which team would you pick?

Choosing a team is called **routing**. A mistake could delay help for someone reporting theft. The [opening exercise](https://amit-dommeti.github.io/fintech-ai-native-pm-guide/) lets you make the call before you see a score or a chart.

| What you want to do | Where to begin |
| --- | --- |
| Understand the PM’s role | [Five guided decisions](https://amit-dommeti.github.io/fintech-ai-native-pm-guide/#start) follow one support team from choosing a problem to deciding whether to launch. |
| Learn the basics | [17 PM essentials](https://amit-dommeti.github.io/fintech-ai-native-pm-guide/#lessons/core) explain the idea, why it matters and a decision you own. |
| Explore a specific topic | [All 36 lessons](https://amit-dommeti.github.io/fintech-ai-native-pm-guide/#lessons) include 19 optional deep dives with worked examples and practice questions. |
| Practice a decision | [Six interactive labs](https://amit-dommeti.github.io/fintech-ai-native-pm-guide/#labs) and [12 cases](https://amit-dommeti.github.io/fintech-ai-native-pm-guide/#cases) let you change assumptions and see the consequences. |

[![The first guided decision on choosing a job for AI](docs/images/start.jpg)](https://amit-dommeti.github.io/fintech-ai-native-pm-guide/#start)

The examples use fictional data and run in your browser. No sign-in, AI service or payment account required.

## Try a launch decision in two minutes

Now try the same task with 100 messages. AI gives each team suggestion a score. The cutoff is the minimum score for sending a message automatically. A person checks anything below it.

1. [Open the lab at the default cutoff of 80](https://amit-dommeti.github.io/fintech-ai-native-pm-guide/#lab/eval). AI sends four messages to the wrong team. Find the withdrawal report and follow it as you move the slider.
2. Try **99**. The mistakes disappear from the automatic routes. How much work did that shift to people?
3. Find a cutoff that leaves **zero misroutes** and uses **at most 90 minutes** of review. Each manual check takes two minutes.
4. Choose **Test a score-99 mistake**. Decide whether to keep adjusting the cutoff. Download the decision memo to compare your call with the simulated results.

<details>
<summary>See the worked answer and what changes it</summary>

At **92**, the model routes 56 messages correctly. People review the other 44 in 88 minutes. At **99**, the team needs 116 minutes. Both cutoffs give the automatic routes a perfect score on the original sample.

After the extra miss, every cutoff through 99 lets that mistake through. At 100, reviewing all 100 messages takes 200 minutes. The team needs a different approach. One option to test is a separate escalation path for reports of unauthorized activity.

[![Cutoff 92 meets both targets in the original 100-message sample](docs/images/lab.jpg)](https://amit-dommeti.github.io/fintech-ai-native-pm-guide/#lab/eval/92)

The score ranks predictions. It does not estimate a probability. This exercise tests a rule on a fixed sample and cannot establish how a live model will perform.

</details>

## Pick a question

| If you’re asking… | Start here |
| --- | --- |
| What happens between card approval and a deposit? | [Lessons](https://amit-dommeti.github.io/fintech-ai-native-pm-guide/#lessons) trace the money, then cover model behavior, agent permissions, reliability, measurement and rollout. |
| What can an agent do after a buyer approves an order? | [Test 15 orders](https://amit-dommeti.github.io/fintech-ai-native-pm-guide/#lab/policy). Compare the exact spending cap with one cent over it. Inspect what happens when the request repeats. |
| Could a model read the amount correctly and still issue the wrong refund? | [Open the cases](https://amit-dommeti.github.io/fintech-ai-native-pm-guide/#cases) and choose **The refund that changed twice**. Review a prototype, a competing refund and a lost response. |
| How would I explain a launch decision to my team? | [Build a brief](https://amit-dommeti.github.io/fintech-ai-native-pm-guide/#brief) and export it as Markdown. |
| How can I revisit a concept? | Each completed lesson unlocks two [review cards](https://amit-dommeti.github.io/fintech-ai-native-pm-guide/#review) on a spaced schedule. Look up terms and further reading in [Glossary & sources](https://amit-dommeti.github.io/fintech-ai-native-pm-guide/#reference). |

| [Learn a concept](https://amit-dommeti.github.io/fintech-ai-native-pm-guide/#lessons) | [Make a decision](https://amit-dommeti.github.io/fintech-ai-native-pm-guide/#cases) |
| --- | --- |
| [![A lesson from the field guide](docs/images/lesson.jpg)](docs/images/lesson.jpg) | [![A product case with evidence and alternative decisions](docs/images/case.jpg)](docs/images/case.jpg) |

## Take your progress with you

The guide stores progress in this browser. Use [Progress](https://amit-dommeti.github.io/fintech-ai-native-pm-guide/#progress) to export a backup before switching devices or clearing site data. Restore the file in the other browser. Save any decision memo or brief you want to keep separately.

For practice, use invented examples. Leave out customer records, credentials and confidential project details. The simulations cannot place an order, issue a refund or authorize a payment.

## Run locally

With Node.js, npm and Python 3 available, run these commands from the repository root.

```sh
npm test
npm run build
npm start
```

Open [the local guide](http://127.0.0.1:8080/). The development server serves `app/` directly. For static hosting, publish the contents of `dist/` after building. The build adds a release identifier to module and stylesheet URLs so returning readers get consistent versions of the labs and their calculations.

- [Content](app/content/) holds the lessons, case prompts and reading list.
- [Core](app/core/) contains the scoring rules, order checks, simulations and review schedule.
- [Views](app/views/) turn those rules into interactive exercises.
- [Tests](tests/) exercise the underlying calculations and edge cases.
