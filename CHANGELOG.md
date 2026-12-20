# Fintech AI Native PM Guide changelog

## 2026-12-20

- **Start with one customer.** Replaced the opening score chart with a single message and a choice of teams. Added a [five-decision introduction](https://amit-dommeti.github.io/fintech-ai-native-pm-guide/#start), 17 PM essentials, plain-language definitions, and introductions to every lesson, case and lab. Opening a shared answer no longer awards completion. Reading plans now remember the selected pace and lesson path. [Open demo](https://amit-dommeti.github.io/fintech-ai-native-pm-guide/)
- **Interactive field guide.** Published 36 lessons, six labs, 12 decision cases, spaced review and a brief builder with Markdown export. [`7438a2c6`](https://github.com/amit-dommeti/fintech-ai-native-pm-guide/commit/7438a2c689c88ab1a6ebfbc8d9c74360265d58c0)
- **Compare routing failures.** Added a comparison against the original sample. Solving the base exercise stays visible when a newly labeled mistake changes the rollout decision. [`08335e89`](https://github.com/amit-dommeti/fintech-ai-native-pm-guide/commit/08335e894db2428f1d84c688b847d9fe5d14de3c)
- **Consistent updates.** Versioned the static modules together so a returning reader loads matching parts of the guide. [`18f9bd46`](https://github.com/amit-dommeti/fintech-ai-native-pm-guide/commit/18f9bd46bf3ee48cc91600fa12af13ccbbbab158)

## How the routing exercise evolved

**Start with a score.** At a cutoff of 80, 76 of 80 automatic routes are correct. That leaves four misroutes, including a customer reporting an unfamiliar withdrawal.

**Add a capacity limit.** In the [routing lab](https://amit-dommeti.github.io/fintech-ai-native-pm-guide/#lab/eval), cutoffs of 92 and 99 both avoid every automatic error on the original sample. Reviewers would need 88 minutes at the first setting and 116 at the second. Only the first fits the 90-minute budget.

**Change one label.** Treating a score-99 prediction as a serious mistake removes every passing cutoff. The next decision is whether to change the workflow. The exercise uses synthetic messages and a fixed review time, so a passing score alone cannot justify a live rollout.

[See the calculations and the next test](docs/decisions.md)
