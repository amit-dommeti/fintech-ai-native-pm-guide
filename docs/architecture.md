# Fintech AI Native PM Guide architecture

[Open the routing lab](https://amit-dommeti.github.io/fintech-ai-native-pm-guide/#lab/eval/92) · [Design decisions](decisions.md) · [Guide](../README.md)

**The lesson and the experiment share the same example.** The withdrawal report a reader sees on the first screen is one of the 100 fictional messages in the routing lab. Changing the cutoff lets the reader follow that report through a different decision.

## What runs where

GitHub Pages serves static files. The browser renders the curriculum, computes every simulated outcome and keeps the reader’s progress. There is no model endpoint, customer queue or payment connection.

```mermaid
flowchart TD
    site["GitHub Pages"] -->|Static release| app["Route and session state"]
    content["Lessons and cases"] --> app
    app -->|Page selection| view["Interactive views"]
    view <-->|Inputs and results| rules["Simulation rules"]
    view -->|Memo or brief| file["Markdown download"]
    view -->|Completion and recall| progress["Progress and review schedule"]
    progress <-->|Save and validate on load| browser[("Local storage")]
    progress <-->|Export and restore| backup["JSON backup"]
    classDef input fill:#f8eddd,stroke:#ad7435,color:#442913
    classDef logic fill:#dff4ee,stroke:#357b6e,color:#123e35
    classDef output fill:#e5eefb,stroke:#547baa,color:#1a385b
    class site,content input
    class app,view,rules,progress logic
    class browser,backup,file output
```

## Follow one cutoff change

1. [The router](../app/app.mjs) reads `#lab/eval/92`, selects the routing view and passes in a starting cutoff of 92. A missing or invalid cutoff defaults to 80.
2. [The lab](../app/views/labs.mjs) passes the cutoff and labeled rows to [the evaluator](../app/core/eval.mjs). Scores at or above 92 route automatically. The score-91 withdrawal report goes to a person. Across the sample, 56 messages route correctly and 44 reviews take 88 minutes.
3. The stress test changes one score-99 label in a copy. Review time stays fixed while one automatic route becomes wrong. The reader can download the result. [The brief builder](../app/views/brief.mjs) computes its own examples with the same rules, so an experiment cannot overwrite a draft.

## What survives a refresh

[The progress module](../app/core/desk.mjs) keeps recognized lesson, lab, case and card IDs, bookmarks, study settings and review dates. A backup import previews the validated counts and asks before replacing progress. Draft text stays outside the backup. If storage is unavailable, the guide warns the reader and keeps working in memory.

[The build](../scripts/build.mjs) checks the public file list and gives the modules and stylesheets one release identifier. This keeps a newly deployed view paired with the scoring rules it expects.

Run `npm test` from the repository root with Node.js 22 or newer. The [routing and restore tests](../tests/learning.test.mjs) check every cutoff and malformed progress data. The [intro tests](../tests/basics.test.mjs) check the handoff from 91 to 92.
