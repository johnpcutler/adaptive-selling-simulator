# How the model works

The model is a set of **provisional hypotheses** about how a buyer's characteristics shape the appropriate selling
motion. It is not empirically validated and it is not a prescriptive methodology. The goal is to make the assumptions
behind different selling approaches explicit, explorable and debatable.

Everything below is defined in JSON under [`/config`](../config) and evaluated by
[`packages/model-engine`](../packages/model-engine). Nothing about the theory is hard-coded in the interfaces.

## Buyer dimensions (0–100)

| Category | Dimension | Low | High |
|---|---|---|---|
| Objective | Objective clarity *(belief)* | Vague aspiration | Clearly articulated desired outcome |
| Objective | **Objective soundness** *(reality)* | Chasing a proxy or the wrong outcome | Objective squarely matches what they need |
| Objective | Relevant experience | Little experience pursuing this objective | Extensive firsthand experience in comparable contexts |
| Problem | Problem clarity *(belief)* | Unable to articulate obstacles | Clearly articulated understanding of obstacles |
| Problem | Diagnostic accuracy *(reality)* | Misguided or inaccurate diagnosis | Accurate understanding of what's in the way |
| Solution | Solution awareness | Unaware of available approaches | Extensive knowledge of the solution space |
| Solution | Solution evaluation capability | Unable to assess alternatives | Highly capable of evaluating suitability and trade-offs |
| Solution | **Conviction about the solution** *(belief)* | Open-minded, no solution in mind | Certain which solution they need |
| Execution | Independent execution capability | Highly dependent on external help | Can solve the problem independently |
| Execution | Implementation experience | Little firsthand experience | Extensive experience in comparable contexts |
| Situation | Purchase novelty | Routine repurchase, settled criteria | First-time purchase, no precedent |
| Situation | Stakes | Low stakes, easy to reverse | High stakes, hard to reverse |
| Decision | Group alignment | Conflicting priorities, no shared view | Aligned on the goal and the approach |
| Decision | Fear of getting it wrong | Comfortable deciding | Afraid of choosing wrong |
| Decision | Trust in the seller's information | Skeptical of what the seller says | Trusts the seller's information |

Distinctions the model tries to respect:

- **Clarity is not accuracy.** A buyer can describe the problem crisply and be wrong.
- **Awareness is not capability.** Knowing the options is not the same as being able to judge them.
- **Pursuing an objective is not implementing a solution.**
- **Experience may not transfer** to the current context.
- **Confidence is not competence.** See below.
- **Understanding is not commitment.** A buyer can understand the problem and the options and still not decide, because
  the decision is risky, the group disagrees, or they don't trust what they've been told. The Situation and Decision
  categories exist for this.

### Belief versus reality

Several dimensions describe what the buyer *believes*, and others describe what is *actually the case* (as the seller
assesses it). The model gets interesting where the two diverge.

| Stage | What the buyer believes | What's actually the case |
|---|---|---|
| Objective | Objective clarity | Objective soundness |
| Problem | Problem clarity (how firmly they hold a diagnosis) | Diagnostic accuracy |
| Solution | Conviction about the solution | Solution awareness, solution evaluation capability |

The gap, not the level of either side, drives the guidance. This is expressed with ordinary interactions ("high belief
and low reality"), so no special mechanism is needed:

- **Belief outruns reality** (overconfidence): reframing, validation and an honest conversation about cost. *Clear
  objective that may be the wrong one* and *certain of a solution they can't evaluate* are interactions, one per stage.
- **Reality outruns belief** (underconfidence): the buyer may not act on what is true. The model does not yet express
  this on the execution side; a buyer's confidence in building it themselves was removed as unnecessary.
- **Both high** (capable *and* convinced): the strongest case for differentiation. The buyer's own team is the competitor.
- **Both low**: education and discovery.

Direct influences of the belief dimensions are deliberately small or limited to one motion. They say what the belief
means taken at face value; interactions correct for it where reality disagrees.

Where a belief is **conditional on there being one**, the model uses a conditional influence (next section): diagnostic
accuracy only affects reframing if the buyer has a diagnosis, and objective soundness only if they have stated an objective.

A caution: "what's actually the case" is the *seller's assessment*, a hypothesis to test in discovery, not a fact. The tool
should not be used to justify "the buyer is simply wrong".

### Situation and decision dimensions

The first ten dimensions describe what the buyer understands. Research on buying behavior suggests that much of what
decides a sale is about the situation and the decision, so five more were added:

| Dimension | What it changes | Evidence the hypothesis draws on |
|---|---|---|
| Purchase novelty | New purchases need education and discovery; rebuys of known options need differentiation. | Robinson, Faris & Wind (1967) buy-grid; Porter, Wiener & Frankwick (2003): adaptive selling matters more in new-task and modified-rebuy purchases; Rackham's SPIN research: needs-development matters most in large, novel sales |
| Stakes | High stakes raise validation and discovery, and trust matters more than features. | Kraljic-based studies: high-risk purchases lean on personal selling and trust |
| Group alignment | A divided group shifts the work to discovery and shared understanding, and to tailoring for the group, not each person. | Gartner (2025): most buying groups report unhealthy conflict; consensus groups produce far more high-quality deals; group-level tailoring helped, individual-level tailoring hurt |
| Fear of getting it wrong | Calls for validation and risk reduction, and counts against reframing and added pressure. | Dixon & McKenna, *The JOLT Effect*: 40–60% of lost deals end in no decision, largely from fear of error; doubling down on the case against the status quo often backfired |
| Trust in the seller's information | Skeptical buyers discount claims; credibility has to be earned before a challenge lands. | Gartner sense-making research; Weitz (1981) contingency framework; Verbeke et al. (2011) meta-analysis on adaptive selling |

These are hypotheses, with the same status as the rest of the model. The citations show where the direction of each
effect comes from. The weights themselves are still judgment calls, and the cited studies disagree on size and context.
The effects are mostly mild direct influences, plus three interactions (fear and high stakes; a divided group and high
stakes; distrust and a challenge-worthy diagnosis) and eleven interpretation rules. Group alignment drives the Alignment
motion and fear of getting it wrong drives De-risking.

## Selling motions

Each motion gets an independent intensity from 0 to 100. They are not shares of a whole and need not sum to 100.

| Motion | Purpose |
|---|---|
| Education | Expand the buyer's understanding of what's possible. |
| Discovery & diagnosis | Jointly understand the objective, context, and obstacles. |
| Reframing | Challenge or expand the buyer's existing understanding. |
| Solution validation | Establish whether a solution will work in the buyer's particular context. |
| Differentiation | Establish why a solution is preferable to alternatives, including solving it internally. |
| Alignment | Build a shared view of the problem, the goal and the approach across the people involved in the decision. |
| De-risking | Make it safe to commit by reducing the cost of being wrong and the effort of deciding. |

The first five motions work on what the buyer understands. Alignment and De-risking work on the decision itself, and
were added because the research on buying behavior points to the group and to fear of error as common reasons that a
well-understood sale still stalls. Each has its own pool of tactics, like the others.

## Scoring

```
motion score = baseline + Σ direct influences + Σ interaction effects      (bounded to 0–100)
```

**Baseline.** The score for a neutral buyer (every dimension at 50).

**Direct influences** (`influences.json`). Each influence has a `weight` and an optional `curve`. The dimension value is
turned into a signal by the curve and multiplied by the weight:

| Curve | Signal | Use |
|---|---|---|
| `linear` (default) | `(value − 50) / 50`, from −1 to +1 | A steady push in either direction. At 50, no effect. |
| `power` | Linear signal raised to `exponent`, keeping its sign | Effects that accelerate toward the extremes. |
| `threshold` | 0 until `at`, then ramps to 1 (`direction`: above/below) | Effects that only matter past a point. |

So `weight: -25` for *Objective clarity → Discovery* means: at clarity 100 discovery drops 25 points, at clarity 0 it
rises 25.

New curve types can be registered in code with `registerCurve` and then used from configuration.

**Conditional influences.** An influence can carry a `when` list of conditions on other dimensions, in the same fuzzy form
as interactions. It then applies in proportion to how fully they hold (fuzzy AND). Example: *diagnostic accuracy → reframing*
has `when: problem_clarity ≥ 50`. A buyer with no diagnosis has nothing to be accurate about, so their accuracy slider should
not move the result. Without this, a vague buyer with low "accuracy" would wrongly be told to expect lots of reframing.
Unconditional influences are unaffected, and each breakdown row records its activation.

**Interaction effects** (`interactions.json`). A weighted average cannot say "high problem clarity *combined with* low
diagnostic accuracy needs reframing". An interaction has a list of conditions (`gte` / `lte` on a dimension) and a list of
effects. Conditions are *fuzzy*: each is fully satisfied at its threshold and fades linearly to 0 over `ramp` points
(default 15). The interaction's activation is the minimum across its conditions, and each effect adds
`points × activation`. This avoids cliffs where a one-point slider move changes the answer.

**Explainability.** Every score is returned with its breakdown: baseline, each direct contribution, each interaction
contribution and any clamping. The simulator shows this under *Why these scores?*.

## Interpretation rules

`interpretations.json` holds rules that turn a profile into observations of four kinds: **emphasize**, **avoid**,
**assumption** and **watchout**. A rule has conditions (on dimensions *or* on the computed motion scores), a message, a
priority and an optional minimum activation (default 0.5). At most `maxPerKind` observations of each kind are shown,
ordered by `priority × activation`. There is no LLM involved: the same profile always yields the same text.

## Scenarios

[`/scenarios/scenarios.json`](../scenarios/scenarios.json) holds named buyer profiles. They serve as examples in the UI
and as fixtures: each lists the motions that should rank in the top three, and `npm test` fails if a change to the model
breaks that.

**Model correctness and model plausibility are separate questions.** The automated tests show that the engine does what
the configuration says. The scenarios, and feedback from practitioners, are how you judge whether the configuration itself
makes sense. Passing scenarios is necessary, not sufficient.

## Tactics

Each motion has a pool of **tactics**: concrete things a seller does. Every tactic belongs to one motion and is tagged
with the score buckets where it applies. Buckets are 20 points wide (0–19, 20–39, 40–59, 60–79, 80–100), and a tactic can
be tagged for several of them. In the simulator, expanding a motion lists the tactics tagged for the bucket its score
falls in. Tactics are guidance only; they never change a score. They live in `config/motions.json` and can be edited on the
workbench's Model tab.

## Ranges and confidence

The simulator has an optional **Range mode** (toggle in the toolbar) where each dimension becomes a min–max slider
instead of a single point. This represents uncertainty: you are unsure where the buyer actually sits, so you give a
range.

The radar chart shows each motion's **guaranteed score bounds**: the lowest and highest score it could take for any
buyer profile inside your ranges. This is computed with interval arithmetic, not by evaluating two profiles. The
bounds can be slightly wider than what is actually attainable, because the interval method cannot perfectly track
correlations when the same dimension pulls a motion in opposite directions through different terms (for example a
positive direct influence and a negative interaction). The ranked list, tactics and observations use the **midpoint**
of each range.

## Known limitations

- Weights, thresholds and rules are informed guesses.
- A single buyer. A buying group is represented only by one dimension (group alignment), not by individual stakeholders with different roles. There are no organizations or time.
- Alignment and De-risking overlap with other motions (Validation and Discovery in particular). The overlap is deliberate but the boundaries are fuzzy.
- "What's actually the case" is always the seller's assessment. Objective soundness in particular is hard to judge before discovery. Experience is not yet split into general vs. context-specific.
- Conviction describes how strongly a belief is held, not how open the buyer is to being challenged. A strongly held wrong belief probably calls for a different posture, not just more reframing.
- Scores saturate at 0 and 100, so very strong buyers lose some resolution at the extremes.
