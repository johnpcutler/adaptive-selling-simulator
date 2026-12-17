# Model Review Export — V9.1
Generated: 2026-12-17T04:37:34.487Z

- 19 dimensions in 7 categories
- 7 motions
- 85 interpretation rules
- 53 scenarios

## Tactic Coverage
- 62 total (4 require-only, 6 guidance, 52 standard)
- 36 unique tags

## Referential Integrity
- Effect tags without matching tactics: none ✅

## Aggregate Statistics

| Metric | Value |
| --- | --- |
| Total selected tactics | 809 |
| Total immediate actions | 255 |
| Total guidance items | 147 |
| Avg actions per scenario | 4.8 |
| Min / max actions | 0 / 5 |
| Scenarios with transaction | 6 / 53 |
| Required coverage | 35 / 35 distinct requirements |

### Posture distribution

- **evaluate**: 30
- **develop**: 13
- **facilitate**: 6
- **explore**: 2
- **disengage**: 2

---
## Aspirational buyer
*ID: aspirational*
> Wants to become data-informed but has little idea what that involves yet.

**Engagement posture:** develop

### Dimensions
- **Objective clarity**: 25
- **Objective soundness**: 50
- **Relevant experience**: 15
- **Problem clarity**: 20
- **Diagnostic accuracy**: 30
- **Solution awareness**: 15
- **Solution evaluation capability**: 15
- **Conviction about the solution**: 20
- **Independent execution capability**: 15
- **Implementation experience**: 10
- **Newness of the purchase**: 50
- **Stakes and risk**: 50
- **Buying group alignment**: 50
- **Fear of getting it wrong**: 50
- **Trust in the seller's information**: 50
- **Build vs. buy**: 50 → *open*
- **Vendor selection**: 20 → *unknown*
- **Solution fit**: 10 → *unverified*
- **Selected alternative**: 50 → *unknown*

### Motion scores

| Motion | Score | Rank |
| --- | --- | --- |
| Education | 100 | 1 |
| Discovery & diagnosis | 80 | 2 |
| De-risking | 38 | 3 |
| Alignment | 30 | 4 |
| Reframing | 25 | 5 |
| Solution validation | 12 | 6 |
| Differentiation | 0 | 7 |

### Tactic effects
- **Emphasized:** solution_space

### Immediate actions
1. **Landscape walkthrough** (Education) `solution_space`
2. **Peer examples** (Education) `outcome` `domain`
3. **Shared vocabulary and criteria** (Education) `evaluation`
4. **Working session** (Education) `implementation` `evaluation`
5. **Staged path** (Education) `implementation` `buying_process`

### Behavioral guidance
- Make documentation and access available (Solution validation)
- Don't force unnecessary comparisons (Differentiation)

### Tactic inventory

**Education** (100)
- Landscape walkthrough `solution_space`
- Peer examples `outcome` `domain`
- Shared vocabulary and criteria `evaluation`
- Working session `implementation` `evaluation`
- Staged path `implementation` `buying_process`

**Discovery & diagnosis** (80)
- Walk through their process or data `problem_investigation`
- Map stakeholders `decision_discovery`
- Review prior attempts `prior_attempt`
- Investigate together first `context_transfer` `problem_investigation`

**De-risking** (38)
- Assess trial and exit provisions `commitment_design`

**Alignment** (30)
- Check that others share the goal `shared_objective`
- Map the decision group `decision_rights`

**Reframing** (25)
- Ask questions that test assumptions `diagnostic` `objective`

**Solution validation** (12)
- Make documentation and access available [guidance] `meta`

**Differentiation** (0)
- Don't force unnecessary comparisons [guidance] `meta`

### Observations
- **emphasize** `emph_education_early` (priority 2, activation 1.00): This buyer is early in their thinking. Help them see what's possible and shape the question before you present anything specific. → emphasize: solution_space
- **avoid** `avoid_selling_to_unready` (priority 2, activation 1.00): Avoid pushing a solution pitch. With a vague objective and problem, a pitch answers a question the buyer hasn't asked yet.
- **assumption** `assume_vague_start` (priority 1.5, activation 1.00): Assume nothing about priorities. A vague objective may mean the buyer hasn't yet decided this matters enough to act on.
- **watchout** `watch_solutioneering` (priority 2, activation 1.00): Watch for jumping to solutions before the problem is understood; it feels productive but leaves the real obstacles untouched.
- **watchout** `watch_buyer_overwhelmed` (priority 1.5, activation 1.00): Too much information too early can overwhelm a buyer who has no framework yet for sorting it.
- **signal** `signal_discovery_shared_understanding` (priority 1.5, activation 1.00): Both parties can describe what they have learned, including where their previous understanding was incomplete.

---
## Experienced practitioner
*ID: experienced_practitioner*
> Has done this before, knows the landscape, and will evaluate you carefully.

**Engagement posture:** evaluate

### Dimensions
- **Objective clarity**: 85
- **Objective soundness**: 80
- **Relevant experience**: 85
- **Problem clarity**: 85
- **Diagnostic accuracy**: 80
- **Solution awareness**: 80
- **Solution evaluation capability**: 80
- **Conviction about the solution**: 70
- **Independent execution capability**: 60
- **Implementation experience**: 75
- **Newness of the purchase**: 50
- **Stakes and risk**: 50
- **Buying group alignment**: 50
- **Fear of getting it wrong**: 50
- **Trust in the seller's information**: 50
- **Build vs. buy**: 70 → *leaning buy*
- **Vendor selection**: 50 → *exploring*
- **Solution fit**: 40 → *partially verified*
- **Selected alternative**: 50 → *unknown*

### Motion scores

| Motion | Score | Rank |
| --- | --- | --- |
| Differentiation | 65 | 1 |
| Solution validation | 61 | 2 |
| Alignment | 30 | 3 |
| De-risking | 25 | 4 |
| Discovery & diagnosis | 3 | 5 |
| Education | 0 | 6 |
| Reframing | 0 | 7 |

### Tactic effects
- **Emphasized:** technical, independent, diagnostic, build_vs_buy
- **Conditional:** build_vs_buy
- **Condition test:** build_vs_buy_test

### Immediate actions
1. **Check whether building is a live option** (Differentiation) `build_vs_buy` `diagnostic` `build_vs_buy_test`
2. **Map capabilities to their outcomes** (Differentiation) `vendor_comparison` `outcome`
3. **Compare on their criteria** (Differentiation) `vendor_comparison`
4. **Detailed head-to-head** (Differentiation) `vendor_comparison`
5. **Fit walkthrough** (Solution validation) `operational_fit` `technical`

### Behavioral guidance
- Skip redundant discovery (Discovery & diagnosis)
- Don't repeat what they know (Education)
- Answer on request (Education)

### Tactic inventory

**Differentiation** (65)
- Check whether building is a live option [testing hypothesis] `build_vs_buy` `diagnostic` `build_vs_buy_test`
- Map capabilities to their outcomes `vendor_comparison` `outcome`
- Compare on their criteria `vendor_comparison`
- Detailed head-to-head `vendor_comparison`

**Solution validation** (61)
- Fit walkthrough `operational_fit` `technical`
- Identify what a pilot would resolve `technical` `operational_fit`
- Technical fit review `technical`
- Reference call `operational_fit` `outcome`
- Agree what would count as working `outcome`

**Alignment** (30)
- Check that others share the goal `shared_objective`
- Map the decision group `decision_rights`

**De-risking** (25)
- Assess trial and exit provisions `commitment_design`

**Discovery & diagnosis** (3)
- Skip redundant discovery [guidance] `meta`
- Ask who decides and what constrains them `decision_discovery`

**Education** (0)
- Don't repeat what they know [guidance] `meta`
- Answer on request [guidance] `meta` `minimal`

**Reframing** (0)
- Build on their framing `diagnostic`

### Observations
- **emphasize** `emph_expert_validation` (priority 2, activation 1.00): This buyer can evaluate you rigorously. Expect detailed questions; prepare evidence that stands up in their context. → emphasize: technical, independent
- **emphasize** `emph_build_vs_buy` (priority 2.5, activation 0.67): Internal development may be an alternative. Investigate whether they are actively considering building before prescribing a build-versus-buy exercise. → emphasize: diagnostic; conditional: build_vs_buy; test: build_vs_buy_test
- **avoid** `avoid_generic_education` (priority 3, activation 1.00): Generic education is unlikely to be useful. Skip the standard overview and start from their situation.
- **avoid** `avoid_discovery_interrogation` (priority 2, activation 1.00): Avoid running basic discovery. Re-asking what they've already articulated clearly signals that you haven't listened.
- **avoid** `avoid_dismiss_their_solution` (priority 2, activation 1.00): Do not dismiss the solution they have in mind. Start from why they chose it, then test whether it fits.
- **assumption** `open_build_vs_buy` (priority 2, activation 1.00): The build-versus-buy decision is actively open. Understand what factors would settle it before prescribing an answer. → emphasize: build_vs_buy
- **assumption** `assume_build_estimate` (priority 2, activation 0.67): Test their estimate of what building and maintaining it themselves would really cost, including opportunity cost.
- **assumption** `hypothesis_already_differentiated` (priority 1.5, activation 0.67): The buyer may have already compared alternatives. Find out before prescribing a competitive analysis.
- **watchout** `watch_over_educating` (priority 3, activation 1.00): Over-educating an experienced buyer can read as condescension and shorten the conversation.
- **watchout** `watch_internal_champion` (priority 2, activation 0.67): A capable internal team may be quietly sceptical of buying. Make sure the person you are talking to can win that argument internally.

---
## Confident but misguided buyer
*ID: confident_misguided*
> Tells a crisp story about the problem, but it's the wrong story.

**Engagement posture:** develop

### Dimensions
- **Objective clarity**: 75
- **Objective soundness**: 45
- **Relevant experience**: 70
- **Problem clarity**: 80
- **Diagnostic accuracy**: 20
- **Solution awareness**: 50
- **Solution evaluation capability**: 50
- **Conviction about the solution**: 75
- **Independent execution capability**: 50
- **Implementation experience**: 50
- **Newness of the purchase**: 50
- **Stakes and risk**: 50
- **Buying group alignment**: 50
- **Fear of getting it wrong**: 50
- **Trust in the seller's information**: 50
- **Build vs. buy**: 70 → *leaning buy*
- **Vendor selection**: 40 → *exploring*
- **Solution fit**: 25 → *unverified*
- **Selected alternative**: 50 → *unknown*

### Motion scores

| Motion | Score | Rank |
| --- | --- | --- |
| Reframing | 100 | 1 |
| Discovery & diagnosis | 66 | 2 |
| Solution validation | 52 | 3 |
| Education | 35 | 4 |
| Differentiation | 31 | 5 |
| Alignment | 30 | 6 |
| De-risking | 30 | 7 |

### Tactic effects
- **Emphasized:** diagnostic, objective
- **Deferred:** operational_fit, technical

### Immediate actions
1. **Introduce evidence-backed insight** (Reframing) `diagnostic` `objective`
2. **Analogy from outside their field** (Reframing) `diagnostic` `objective`
3. **Question the goal itself** (Reframing) `objective`
4. **Restate their view first** (Reframing) `credibility`
5. **Jointly explore cost of action and inaction** (Reframing) `constraint`

### Behavioral guidance
- Answer on request (Education)

### Tactic inventory

**Reframing** (100)
- Introduce evidence-backed insight `diagnostic` `objective`
- Analogy from outside their field `diagnostic` `objective`
- Question the goal itself `objective`
- Restate their view first `credibility`
- Jointly explore cost of action and inaction `constraint`

**Discovery & diagnosis** (66)
- Define success `outcome` `evaluation`
- Current-state conversation `context_transfer` `problem_investigation`
- Walk through their process or data `problem_investigation`
- Map stakeholders `decision_discovery`
- Review prior attempts `prior_attempt`

**Solution validation** (52)
- Reference call [deferred] `operational_fit` `outcome`
- Fit walkthrough [deferred] `operational_fit` `technical`

**Education** (35)
- Answer on request [guidance] `meta` `minimal`
- Short note for a specific gap `solution_space`
- Targeted concept briefing `solution_space`

**Differentiation** (31)
- One-line why-us `vendor_comparison` `minimal`

**Alignment** (30)
- Check that others share the goal `shared_objective`
- Map the decision group `decision_rights`

**De-risking** (30)
- Assess trial and exit provisions `commitment_design`

### Observations
- **emphasize** `emph_misguided_experience` (priority 3, activation 1.00): This buyer has considerable relevant experience but may have misdiagnosed what's standing in their way. Focus on testing the diagnosis without dismissing their experience. → emphasize: diagnostic
- **emphasize** `emph_reframing` (priority 2.5, activation 1.00): Reframing is a major part of this sale. The buyer's current story about the problem is likely to lead them to the wrong solution. → emphasize: objective, diagnostic
- **emphasize** `emph_test_objective` (priority 2.5, activation 0.67): The goal is stated clearly, but it may be a proxy for what they actually need. Ask what achieving it would change for them before you work against it. → emphasize: objective
- **avoid** `avoid_dismissing_experience` (priority 2.5, activation 1.00): Do not dismiss their experience while challenging their diagnosis. Treat the diagnosis as a hypothesis to test together.
- **avoid** `avoid_dismiss_their_solution` (priority 2, activation 1.00): Do not dismiss the solution they have in mind. Start from why they chose it, then test whether it fits.
- **avoid** `avoid_generic_education` (priority 3, activation 0.67): Generic education is unlikely to be useful. Skip the standard overview and start from their situation.
- **avoid** `avoid_solutioning_to_stated_goal` (priority 2, activation 0.67): Do not start solutioning against the stated goal until you understand why it matters. A well-articulated goal is easy to mistake for a well-chosen one.
- **assumption** `assume_diagnosis` (priority 3, activation 1.00): Test whether the buyer's explanation of the problem accounts for what they have actually observed, not just what they've concluded.
- **assumption** `assume_conviction_source` (priority 2.5, activation 1.00): Establish what their conviction concerns: a category, an approach, an implementation, or a specific vendor. High conviction can mean different things.
- **assumption** `assume_objective_origin` (priority 2.5, activation 1.00): Find out where the objective came from: a board target, a competitor, a past initiative. Is it their goal, or one they inherited?
- **assumption** `hypothesis_mandate_not_conviction` (priority 2, activation 0.67): Investigate the source of their conviction. It may be an imposed mandate, an organizational assumption, or a genuinely held view.
- **watchout** `watch_confident_wrong` (priority 3, activation 1.00): Challenging a confident diagnosis too early can trigger defensiveness. Earn the right to reframe by showing you understand their view first.
- **watchout** `watch_buyer_overconfidence` (priority 2, activation 1.00): Fluent buyers can sound more certain than they are. Confidence is not evidence of competence here.
- **watchout** `watch_over_educating` (priority 3, activation 0.67): Over-educating an experienced buyer can read as condescension and shorten the conversation.
- **watchout** `watch_solutioneering` (priority 2, activation 1.00): Watch for jumping to solutions before the problem is understood; it feels productive but leaves the real obstacles untouched.
- **prerequisite** `prereq_diagnosis_before_solution` (priority 2, activation 1.00): Confirm the diagnosis before discussing solutions. A good solution to the wrong problem is still the wrong solution. → defer: operational_fit, technical
- **signal** `signal_buyer_questions_own_diagnosis` (priority 2, activation 1.00): Competing interpretations have been meaningfully investigated, and beliefs have been updated where warranted — on both sides.

---
## Clear objective, unclear problem
*ID: clear_objective_unclear_problem*
> Knows exactly the result they want, but not why they aren't getting it.

**Engagement posture:** develop

### Dimensions
- **Objective clarity**: 85
- **Objective soundness**: 60
- **Relevant experience**: 40
- **Problem clarity**: 20
- **Diagnostic accuracy**: 40
- **Solution awareness**: 35
- **Solution evaluation capability**: 35
- **Conviction about the solution**: 30
- **Independent execution capability**: 30
- **Implementation experience**: 30
- **Newness of the purchase**: 50
- **Stakes and risk**: 50
- **Buying group alignment**: 50
- **Fear of getting it wrong**: 50
- **Trust in the seller's information**: 50
- **Build vs. buy**: 50 → *open*
- **Vendor selection**: 20 → *unknown*
- **Solution fit**: 15 → *unverified*
- **Selected alternative**: 50 → *unknown*

### Motion scores

| Motion | Score | Rank |
| --- | --- | --- |
| Discovery & diagnosis | 69 | 1 |
| Education | 66 | 2 |
| De-risking | 34 | 3 |
| Alignment | 30 | 4 |
| Solution validation | 26 | 5 |
| Reframing | 22 | 6 |
| Differentiation | 14 | 7 |

### Tactic effects
- **Emphasized:** problem_investigation, solution_space

### Immediate actions
1. **Current-state conversation** (Discovery & diagnosis) `context_transfer` `problem_investigation`
2. **Walk through their process or data** (Discovery & diagnosis) `problem_investigation`
3. **Define success** (Discovery & diagnosis) `outcome` `evaluation`
4. **Map stakeholders** (Discovery & diagnosis) `decision_discovery`
5. **Review prior attempts** (Discovery & diagnosis) `prior_attempt`

### Behavioral guidance
- Don't force unnecessary comparisons (Differentiation)

### Tactic inventory

**Discovery & diagnosis** (69)
- Current-state conversation `context_transfer` `problem_investigation`
- Walk through their process or data `problem_investigation`
- Define success `outcome` `evaluation`
- Map stakeholders `decision_discovery`
- Review prior attempts `prior_attempt`

**Education** (66)
- Landscape walkthrough `solution_space`
- Peer examples `outcome` `domain`
- Shared vocabulary and criteria `evaluation`
- Working session `implementation` `evaluation`

**De-risking** (34)
- Assess trial and exit provisions `commitment_design`

**Alignment** (30)
- Check that others share the goal `shared_objective`
- Map the decision group `decision_rights`

**Solution validation** (26)
- Offer case studies and references `outcome`
- Reference call `operational_fit` `outcome`

**Reframing** (22)
- Ask questions that test assumptions `diagnostic` `objective`

**Differentiation** (14)
- Don't force unnecessary comparisons [guidance] `meta`

### Observations
- **emphasize** `emph_discovery_clear_objective` (priority 2.5, activation 1.00): The destination is clear but the obstacles are not. Spend your time helping the buyer work out what is actually standing in the way. → emphasize: problem_investigation
- **emphasize** `emph_education_early` (priority 2, activation 1.00): This buyer is early in their thinking. Help them see what's possible and shape the question before you present anything specific. → emphasize: solution_space
- **assumption** `assume_objective_right` (priority 2, activation 1.00): A clearly stated objective is not necessarily the right one. Check what achieving it would change for the buyer.
- **watchout** `watch_solutioneering` (priority 2, activation 1.00): Watch for jumping to solutions before the problem is understood; it feels productive but leaves the real obstacles untouched.
- **watchout** `watch_buyer_overwhelmed` (priority 1.5, activation 0.67): Too much information too early can overwhelm a buyer who has no framework yet for sorting it.
- **signal** `signal_discovery_shared_understanding` (priority 1.5, activation 1.00): Both parties can describe what they have learned, including where their previous understanding was incomplete.

---
## Experienced buyer in an unfamiliar context
*ID: experienced_unfamiliar_context*
> A seasoned operator whose experience came from a very different kind of organization.

**Engagement posture:** evaluate

### Dimensions
- **Objective clarity**: 70
- **Objective soundness**: 55
- **Relevant experience**: 80
- **Problem clarity**: 50
- **Diagnostic accuracy**: 45
- **Solution awareness**: 55
- **Solution evaluation capability**: 55
- **Conviction about the solution**: 55
- **Independent execution capability**: 45
- **Implementation experience**: 25
- **Newness of the purchase**: 50
- **Stakes and risk**: 50
- **Buying group alignment**: 50
- **Fear of getting it wrong**: 50
- **Trust in the seller's information**: 50
- **Build vs. buy**: 60 → *open*
- **Vendor selection**: 30 → *exploring*
- **Solution fit**: 20 → *unverified*
- **Selected alternative**: 50 → *unknown*

### Motion scores

| Motion | Score | Rank |
| --- | --- | --- |
| Solution validation | 63 | 1 |
| Discovery & diagnosis | 59 | 2 |
| Differentiation | 38 | 3 |
| Education | 37 | 4 |
| De-risking | 35 | 5 |
| Reframing | 32 | 6 |
| Alignment | 30 | 7 |

### Tactic effects
- **Required:** implementation
- **Emphasized:** context_transfer, implementation

### Immediate actions
Required coverage: 1/1 distinct requirements

1. **Working session** (Education) ★ `implementation` `evaluation`
2. **Reference call** (Solution validation) `operational_fit` `outcome`
3. **Fit walkthrough** (Solution validation) `operational_fit` `technical`
4. **Agree what would count as working** (Solution validation) `outcome`
5. **Identify what a pilot would resolve** (Solution validation) `technical` `operational_fit`

### Behavioral guidance
- Answer on request (Education)

### Tactic inventory

**Solution validation** (63)
- Reference call `operational_fit` `outcome`
- Fit walkthrough `operational_fit` `technical`
- Agree what would count as working `outcome`
- Identify what a pilot would resolve `technical` `operational_fit`
- Technical fit review `technical`

**Discovery & diagnosis** (59)
- Current-state conversation `context_transfer` `problem_investigation`
- Define success `outcome` `evaluation`

**Differentiation** (38)
- One-line why-us `vendor_comparison` `minimal`

**Education** (37)
- Working session `implementation` `evaluation`
- Staged path `implementation` `buying_process`
- Answer on request [guidance] `meta` `minimal`
- Short note for a specific gap `solution_space`
- Targeted concept briefing `solution_space`

**De-risking** (35)
- Assess trial and exit provisions `commitment_design`

**Reframing** (32)
- Ask questions that test assumptions `diagnostic` `objective`

**Alignment** (30)
- Check that others share the goal `shared_objective`
- Map the decision group `decision_rights`

### Observations
- **emphasize** `emph_context_discovery` (priority 2.5, activation 1.00): Their experience may come from a different context. Find out which parts of what they know carry over and which do not. → emphasize: context_transfer
- **emphasize** `emph_implementation_education` (priority 1.5, activation 0.67): Education here means implementation insight: what successful deployment involves, what typically goes wrong, and what organizational readiness looks like. → require: implementation; emphasize: implementation
- **avoid** `avoid_dismissing_experience` (priority 2.5, activation 0.67): Do not dismiss their experience while challenging their diagnosis. Treat the diagnosis as a hypothesis to test together.
- **avoid** `avoid_generic_education` (priority 3, activation 0.51): Generic education is unlikely to be useful. Skip the standard overview and start from their situation.
- **assumption** `assume_context_transfer` (priority 2.5, activation 1.00): Their relevant experience may come from a different context. Investigate which of their previous experiences are transferable before assuming they apply.
- **watchout** `watch_over_educating` (priority 3, activation 1.00): Over-educating an experienced buyer can read as condescension and shorten the conversation.
- **watchout** `watch_solutioneering` (priority 2, activation 0.91): Watch for jumping to solutions before the problem is understood; it feels productive but leaves the real obstacles untouched.

---
## Buyer capable of building internally
*ID: can_build_internally*
> A strong engineering team that could build this; you are competing with their roadmap.

**Engagement posture:** evaluate

### Dimensions
- **Objective clarity**: 70
- **Objective soundness**: 75
- **Relevant experience**: 75
- **Problem clarity**: 70
- **Diagnostic accuracy**: 70
- **Solution awareness**: 70
- **Solution evaluation capability**: 65
- **Conviction about the solution**: 70
- **Independent execution capability**: 90
- **Implementation experience**: 85
- **Newness of the purchase**: 50
- **Stakes and risk**: 50
- **Buying group alignment**: 50
- **Fear of getting it wrong**: 50
- **Trust in the seller's information**: 50
- **Build vs. buy**: 40 → *open*
- **Vendor selection**: 20 → *unknown*
- **Solution fit**: 15 → *unverified*
- **Selected alternative**: 50 → *unknown*

### Motion scores

| Motion | Score | Rank |
| --- | --- | --- |
| Differentiation | 87 | 1 |
| Solution validation | 51 | 2 |
| Alignment | 30 | 3 |
| De-risking | 23 | 4 |
| Discovery & diagnosis | 17 | 5 |
| Reframing | 4 | 6 |
| Education | 0 | 7 |

### Tactic effects
- **Emphasized:** diagnostic, technical, independent, build_vs_buy
- **Conditional:** build_vs_buy
- **Condition test:** build_vs_buy_test

### Immediate actions
1. **Check whether building is a live option** (Differentiation) `build_vs_buy` `diagnostic` `build_vs_buy_test`
2. **Detailed head-to-head** (Differentiation) `vendor_comparison`
3. **Fit walkthrough** (Solution validation) `operational_fit` `technical`
4. **Reference call** (Solution validation) `operational_fit` `outcome`
5. **Check that others share the goal** (Alignment) `shared_objective`

### Behavioral guidance
- Skip redundant discovery (Discovery & diagnosis)
- Don't repeat what they know (Education)
- Answer on request (Education)

### Tactic inventory

**Differentiation** (87)
- Check whether building is a live option [testing hypothesis] `build_vs_buy` `diagnostic` `build_vs_buy_test`
- Total risk and time to value [conditional] `vendor_comparison` `build_vs_buy` `action_vs_inaction`
- Detailed head-to-head `vendor_comparison`

**Solution validation** (51)
- Fit walkthrough `operational_fit` `technical`
- Reference call `operational_fit` `outcome`

**Alignment** (30)
- Check that others share the goal `shared_objective`
- Map the decision group `decision_rights`

**De-risking** (23)
- Assess trial and exit provisions `commitment_design`

**Discovery & diagnosis** (17)
- Skip redundant discovery [guidance] `meta`
- Ask who decides and what constrains them `decision_discovery`

**Reframing** (4)
- Build on their framing `diagnostic`

**Education** (0)
- Don't repeat what they know [guidance] `meta`
- Answer on request [guidance] `meta` `minimal`

### Observations
- **emphasize** `emph_build_vs_buy` (priority 2.5, activation 1.00): Internal development may be an alternative. Investigate whether they are actively considering building before prescribing a build-versus-buy exercise. → emphasize: diagnostic; conditional: build_vs_buy; test: build_vs_buy_test
- **emphasize** `emph_expert_validation` (priority 2, activation 1.00): This buyer can evaluate you rigorously. Expect detailed questions; prepare evidence that stands up in their context. → emphasize: technical, independent
- **avoid** `avoid_generic_education` (priority 3, activation 1.00): Generic education is unlikely to be useful. Skip the standard overview and start from their situation.
- **avoid** `avoid_discovery_interrogation` (priority 2, activation 1.00): Avoid running basic discovery. Re-asking what they've already articulated clearly signals that you haven't listened.
- **avoid** `avoid_dismiss_their_solution` (priority 2, activation 1.00): Do not dismiss the solution they have in mind. Start from why they chose it, then test whether it fits.
- **avoid** `avoid_feature_comparison_builders` (priority 1.5, activation 1.00): A capable builder may be considering internal development. Feature-by-feature competitor comparisons may miss the alternative they are actually weighing.
- **assumption** `assume_build_estimate` (priority 2, activation 1.00): Test their estimate of what building and maintaining it themselves would really cost, including opportunity cost.
- **assumption** `open_build_vs_buy` (priority 2, activation 1.00): The build-versus-buy decision is actively open. Understand what factors would settle it before prescribing an answer. → emphasize: build_vs_buy
- **watchout** `watch_over_educating` (priority 3, activation 1.00): Over-educating an experienced buyer can read as condescension and shorten the conversation.
- **watchout** `watch_internal_champion` (priority 2, activation 1.00): A capable internal team may be quietly sceptical of buying. Make sure the person you are talking to can win that argument internally.

---
## Aware of solutions but unable to evaluate them
*ID: aware_cannot_evaluate*
> Has seen all the vendor decks and can't tell them apart.

**Engagement posture:** evaluate

### Dimensions
- **Objective clarity**: 60
- **Objective soundness**: 55
- **Relevant experience**: 50
- **Problem clarity**: 55
- **Diagnostic accuracy**: 50
- **Solution awareness**: 85
- **Solution evaluation capability**: 15
- **Conviction about the solution**: 40
- **Independent execution capability**: 35
- **Implementation experience**: 40
- **Newness of the purchase**: 50
- **Stakes and risk**: 50
- **Buying group alignment**: 50
- **Fear of getting it wrong**: 50
- **Trust in the seller's information**: 50
- **Build vs. buy**: 70 → *leaning buy*
- **Vendor selection**: 30 → *exploring*
- **Solution fit**: 20 → *unverified*
- **Selected alternative**: 50 → *unknown*

### Motion scores

| Motion | Score | Rank |
| --- | --- | --- |
| Solution validation | 52 | 1 |
| Education | 47 | 2 |
| Discovery & diagnosis | 35 | 3 |
| De-risking | 32 | 4 |
| Alignment | 30 | 5 |
| Reframing | 24 | 6 |
| Differentiation | 13 | 7 |

### Tactic effects
- **Required:** evaluation
- **Emphasized:** evaluation, operational_fit

### Immediate actions
Required coverage: 1/1 distinct requirements

1. **Shared vocabulary and criteria** (Education) ★ `evaluation`
2. **Reference call** (Solution validation) `operational_fit` `outcome`
3. **Fit walkthrough** (Solution validation) `operational_fit` `technical`
4. **Working session** (Education) ★ `implementation` `evaluation`
5. **Targeted concept briefing** (Education) `solution_space`

### Behavioral guidance
- Don't force unnecessary comparisons (Differentiation)

### Tactic inventory

**Solution validation** (52)
- Reference call `operational_fit` `outcome`
- Fit walkthrough `operational_fit` `technical`

**Education** (47)
- Shared vocabulary and criteria `evaluation`
- Working session `implementation` `evaluation`
- Targeted concept briefing `solution_space`
- Peer examples `outcome` `domain`

**Discovery & diagnosis** (35)
- Define success `outcome` `evaluation`
- Ask who decides and what constrains them `decision_discovery`

**De-risking** (32)
- Assess trial and exit provisions `commitment_design`

**Alignment** (30)
- Check that others share the goal `shared_objective`
- Map the decision group `decision_rights`

**Reframing** (24)
- Ask questions that test assumptions `diagnostic` `objective`

**Differentiation** (13)
- Don't force unnecessary comparisons [guidance] `meta`

### Observations
- **emphasize** `emph_guided_validation` (priority 2.5, activation 1.00): They know the options exist but cannot judge them. Offer a structured way to evaluate fit and trade-offs, in their context. → emphasize: evaluation, operational_fit
- **emphasize** `emph_evaluation_education` (priority 2, activation 1.00): Education here means evaluation capability: help them develop criteria and the ability to judge alternatives independently. → require: evaluation; emphasize: evaluation
- **avoid** `avoid_feature_dumping` (priority 2, activation 1.00): Avoid walking through features. Without a basis for evaluating them they will not land, and the buyer may default to price or familiarity.
- **avoid** `avoid_discovery_interrogation` (priority 2, activation 0.67): Avoid running basic discovery. Re-asking what they've already articulated clearly signals that you haven't listened.
- **assumption** `assume_awareness_depth` (priority 2, activation 1.00): Check how deep their awareness goes. Knowing the names of approaches is not the same as understanding how they work.
- **signal** `signal_buyer_articulates_tradeoffs` (priority 1.5, activation 1.00): The buyer can make more meaningful distinctions between approaches and ask better questions. The seller has also learned what matters most to the buyer.

---
## Certain of the wrong solution
*ID: certain_of_wrong_solution*
> Has decided what they need, and cannot test that decision. Belief outruns ability.

**Engagement posture:** evaluate

### Dimensions
- **Objective clarity**: 70
- **Objective soundness**: 50
- **Relevant experience**: 50
- **Problem clarity**: 60
- **Diagnostic accuracy**: 45
- **Solution awareness**: 45
- **Solution evaluation capability**: 25
- **Conviction about the solution**: 90
- **Independent execution capability**: 40
- **Implementation experience**: 40
- **Newness of the purchase**: 50
- **Stakes and risk**: 50
- **Buying group alignment**: 50
- **Fear of getting it wrong**: 50
- **Trust in the seller's information**: 50
- **Build vs. buy**: 80 → *leaning buy*
- **Vendor selection**: 60 → *leaning*
- **Solution fit**: 40 → *partially verified*
- **Selected alternative**: 50 → *unknown*

### Motion scores

| Motion | Score | Rank |
| --- | --- | --- |
| Reframing | 67 | 1 |
| Solution validation | 56 | 2 |
| Discovery & diagnosis | 43 | 3 |
| Education | 36 | 4 |
| De-risking | 32 | 5 |
| Alignment | 30 | 6 |
| Differentiation | 0 | 7 |

### Tactic effects
- **Excluded:** build_vs_buy
- **Emphasized:** objective, diagnostic
- **Deferred:** operational_fit, technical

### Immediate actions
1. **Offer another view as a hypothesis** (Reframing) `diagnostic`
2. **Introduce evidence-backed insight** (Reframing) `diagnostic` `objective`
3. **Analogy from outside their field** (Reframing) `diagnostic` `objective`
4. **Restate their view first** (Reframing) `credibility`
5. **Jointly explore cost of action and inaction** (Reframing) `constraint`

### Behavioral guidance
- Answer on request (Education)
- Don't force unnecessary comparisons (Differentiation)

### Tactic inventory

**Reframing** (67)
- Offer another view as a hypothesis `diagnostic`
- Introduce evidence-backed insight `diagnostic` `objective`
- Analogy from outside their field `diagnostic` `objective`
- Restate their view first `credibility`
- Jointly explore cost of action and inaction `constraint`

**Solution validation** (56)
- Reference call [deferred] `operational_fit` `outcome`
- Fit walkthrough [deferred] `operational_fit` `technical`

**Discovery & diagnosis** (43)
- Define success `outcome` `evaluation`
- Current-state conversation `context_transfer` `problem_investigation`

**Education** (36)
- Answer on request [guidance] `meta` `minimal`
- Short note for a specific gap `solution_space`
- Targeted concept briefing `solution_space`

**De-risking** (32)
- Assess trial and exit provisions `commitment_design`

**Alignment** (30)
- Check that others share the goal `shared_objective`
- Map the decision group `decision_rights`

**Differentiation** (0)
- Don't force unnecessary comparisons [guidance] `meta`

### Observations
- **emphasize** `emph_reframing` (priority 2.5, activation 1.00): Reframing is a major part of this sale. The buyer's current story about the problem is likely to lead them to the wrong solution. → emphasize: objective, diagnostic
- **emphasize** `emph_test_chosen_solution` (priority 2.5, activation 1.00): They are sure what they need but have no good way to test it. Treat their chosen solution as a hypothesis and help them evaluate it against the alternatives before you present anything.
- **emphasize** `emph_remaining_questions` (priority 2, activation 1.00): The buyer has specific remaining questions about fit. Address those directly without reopening broader topics.
- **avoid** `settled_buy_externally` (priority 4, activation 0.67): The buyer has decided to buy externally. Focus on vendor selection and fit rather than the build-versus-buy question. → exclude: build_vs_buy
- **avoid** `avoid_dismiss_their_solution` (priority 2, activation 1.00): Do not dismiss the solution they have in mind. Start from why they chose it, then test whether it fits.
- **avoid** `avoid_feature_dumping` (priority 2, activation 0.67): Avoid walking through features. Without a basis for evaluating them they will not land, and the buyer may default to price or familiarity.
- **assumption** `assume_conviction_source` (priority 2.5, activation 1.00): Establish what their conviction concerns: a category, an approach, an implementation, or a specific vendor. High conviction can mean different things.
- **assumption** `assume_diagnosis` (priority 3, activation 0.67): Test whether the buyer's explanation of the problem accounts for what they have actually observed, not just what they've concluded.
- **assumption** `assume_objective_origin` (priority 2.5, activation 0.67): Find out where the objective came from: a board target, a competitor, a past initiative. Is it their goal, or one they inherited?
- **assumption** `hypothesis_mandate_not_conviction` (priority 2, activation 0.67): Investigate the source of their conviction. It may be an imposed mandate, an organizational assumption, or a genuinely held view.
- **watchout** `watch_confident_wrong` (priority 3, activation 1.00): Challenging a confident diagnosis too early can trigger defensiveness. Earn the right to reframe by showing you understand their view first.
- **watchout** `watch_buyer_overconfidence` (priority 2, activation 0.67): Fluent buyers can sound more certain than they are. Confidence is not evidence of competence here.
- **prerequisite** `prereq_diagnosis_before_solution` (priority 2, activation 0.67): Confirm the diagnosis before discussing solutions. A good solution to the wrong problem is still the wrong solution. → defer: operational_fit, technical
- **signal** `signal_buyer_questions_own_diagnosis` (priority 2, activation 0.67): Competing interpretations have been meaningfully investigated, and beliefs have been updated where warranted — on both sides.

---
## Clear on the wrong goal
*ID: clear_on_wrong_goal*
> Can state exactly what they want, but the goal is a proxy for what they need.

**Engagement posture:** develop

### Dimensions
- **Objective clarity**: 85
- **Objective soundness**: 20
- **Relevant experience**: 45
- **Problem clarity**: 55
- **Diagnostic accuracy**: 55
- **Solution awareness**: 45
- **Solution evaluation capability**: 45
- **Conviction about the solution**: 50
- **Independent execution capability**: 45
- **Implementation experience**: 45
- **Newness of the purchase**: 50
- **Stakes and risk**: 50
- **Buying group alignment**: 50
- **Fear of getting it wrong**: 50
- **Trust in the seller's information**: 50
- **Build vs. buy**: 60 → *open*
- **Vendor selection**: 30 → *exploring*
- **Solution fit**: 15 → *unverified*
- **Selected alternative**: 50 → *unknown*

### Motion scores

| Motion | Score | Rank |
| --- | --- | --- |
| Reframing | 56 | 1 |
| Discovery & diagnosis | 55 | 2 |
| Education | 39 | 3 |
| Solution validation | 37 | 4 |
| De-risking | 31 | 5 |
| Alignment | 30 | 6 |
| Differentiation | 25 | 7 |

### Tactic effects
- **Emphasized:** objective, diagnostic
- **Deferred:** vendor_comparison, operational_fit, technical

### Immediate actions
1. **Ask questions that test assumptions** (Reframing) `diagnostic` `objective`
2. **Offer another view as a hypothesis** (Reframing) `diagnostic`
3. **Define success** (Discovery & diagnosis) `outcome` `evaluation`
4. **Current-state conversation** (Discovery & diagnosis) `context_transfer` `problem_investigation`
5. **Short note for a specific gap** (Education) `solution_space`

### Behavioral guidance
- Answer on request (Education)

### Tactic inventory

**Reframing** (56)
- Ask questions that test assumptions `diagnostic` `objective`
- Offer another view as a hypothesis `diagnostic`

**Discovery & diagnosis** (55)
- Define success `outcome` `evaluation`
- Current-state conversation `context_transfer` `problem_investigation`

**Education** (39)
- Answer on request [guidance] `meta` `minimal`
- Short note for a specific gap `solution_space`
- Targeted concept briefing `solution_space`

**Solution validation** (37)
- Offer case studies and references `outcome`
- Reference call [deferred] `operational_fit` `outcome`

**De-risking** (31)
- Assess trial and exit provisions `commitment_design`

**Alignment** (30)
- Check that others share the goal `shared_objective`
- Map the decision group `decision_rights`

**Differentiation** (25)
- One-line why-us [deferred] `vendor_comparison` `minimal`

### Observations
- **emphasize** `emph_test_objective` (priority 2.5, activation 1.00): The goal is stated clearly, but it may be a proxy for what they actually need. Ask what achieving it would change for them before you work against it. → emphasize: objective
- **emphasize** `emph_reframing` (priority 2.5, activation 0.70): Reframing is a major part of this sale. The buyer's current story about the problem is likely to lead them to the wrong solution. → emphasize: objective, diagnostic
- **avoid** `avoid_solutioning_to_stated_goal` (priority 2, activation 1.00): Do not start solutioning against the stated goal until you understand why it matters. A well-articulated goal is easy to mistake for a well-chosen one.
- **assumption** `assume_objective_origin` (priority 2.5, activation 1.00): Find out where the objective came from: a board target, a competitor, a past initiative. Is it their goal, or one they inherited?
- **assumption** `assume_objective_right` (priority 2, activation 0.67): A clearly stated objective is not necessarily the right one. Check what achieving it would change for the buyer.
- **watchout** `watch_confident_wrong` (priority 3, activation 0.70): Challenging a confident diagnosis too early can trigger defensiveness. Earn the right to reframe by showing you understand their view first.
- **watchout** `watch_solutioneering` (priority 2, activation 0.63): Watch for jumping to solutions before the problem is understood; it feels productive but leaves the real obstacles untouched.
- **prerequisite** `prereq_sound_objective` (priority 3, activation 1.00): The objective itself may need revisiting. Avoid optimizing solutions against an objective that hasn't been validated. → defer: vendor_comparison, operational_fit, technical

---
## Understands the problem, afraid to choose
*ID: afraid_to_decide*
> A clear and accurate view of the problem, a high-stakes decision, and a lot of worry about being blamed if it goes wrong.

**Engagement posture:** evaluate

### Dimensions
- **Objective clarity**: 75
- **Objective soundness**: 70
- **Relevant experience**: 50
- **Problem clarity**: 75
- **Diagnostic accuracy**: 75
- **Solution awareness**: 65
- **Solution evaluation capability**: 60
- **Conviction about the solution**: 50
- **Independent execution capability**: 50
- **Implementation experience**: 50
- **Newness of the purchase**: 50
- **Stakes and risk**: 85
- **Buying group alignment**: 60
- **Fear of getting it wrong**: 85
- **Trust in the seller's information**: 50
- **Build vs. buy**: 60 → *open*
- **Vendor selection**: 40 → *exploring*
- **Solution fit**: 30 → *partially verified*
- **Selected alternative**: 50 → *unknown*

### Motion scores

| Motion | Score | Rank |
| --- | --- | --- |
| De-risking | 99 | 1 |
| Solution validation | 89 | 2 |
| Differentiation | 33 | 3 |
| Alignment | 29 | 4 |
| Discovery & diagnosis | 25 | 5 |
| Education | 15 | 6 |
| Reframing | 0 | 7 |

### Tactic effects
- **Required:** personal_risk, commitment_design
- **Emphasized:** decision_simplification, technical, independent

### Immediate actions
Required coverage: 2/2 distinct requirements

1. **Start small** (De-risking) ★ `commitment_design` `uncertainty_reduction`
2. **Give them a decision they can defend** (De-risking) ★ `personal_risk`
3. **Make a proportionate recommendation** (De-risking) `decision_simplification`
4. **Name the risks and the plan for each** (De-risking) `risk_awareness` `objective_risk`
5. **Define the way out** (De-risking) ★ `commitment_design`

### Behavioral guidance
- Don't repeat what they know (Education)
- Answer on request (Education)

### Tactic inventory

**De-risking** (99)
- Make a proportionate recommendation `decision_simplification`
- Start small `commitment_design` `uncertainty_reduction`
- Name the risks and the plan for each `risk_awareness` `objective_risk`
- Define the way out `commitment_design`
- Give them a decision they can defend `personal_risk`
- Show what happens after yes `uncertainty_reduction` `objective_risk`
- Share the risk `commitment_design` `objective_risk`
- Assess trial and exit provisions `commitment_design`

**Solution validation** (89)
- Identify what a pilot would resolve `technical` `operational_fit`
- Technical fit review `technical`
- Independent verification `independent`
- Agree what would count as working `outcome`

**Differentiation** (33)
- One-line why-us `vendor_comparison` `minimal`

**Alignment** (29)
- Check that others share the goal `shared_objective`
- Map the decision group `decision_rights`

**Discovery & diagnosis** (25)
- Ask who decides and what constrains them `decision_discovery`
- Define success `outcome` `evaluation`

**Education** (15)
- Don't repeat what they know [guidance] `meta`
- Answer on request [guidance] `meta` `minimal`

**Reframing** (0)
- Build on their framing `diagnostic`

### Observations
- **emphasize** `emph_take_risk_off_table` (priority 2.5, activation 1.00): The obstacle may be fear of choosing wrong, not disagreement about the problem. Take risk out: make a clear recommendation, narrow the options, and offer a way to start small or to reverse the decision. → require: personal_risk, commitment_design; emphasize: decision_simplification
- **emphasize** `emph_trust_at_high_stakes` (priority 1.5, activation 1.00): At high stakes, trust and demonstrated fit count for more than feature detail. Get to a real conversation about their situation and show you understand it.
- **emphasize** `emph_expert_validation` (priority 2, activation 0.67): This buyer can evaluate you rigorously. Expect detailed questions; prepare evidence that stands up in their context. → emphasize: technical, independent
- **avoid** `avoid_pressure_on_afraid_buyer` (priority 2.5, activation 1.00): Don't escalate the case against the status quo or add urgency. With a buyer who is afraid of getting it wrong, that tends to backfire.
- **avoid** `avoid_discovery_interrogation` (priority 2, activation 1.00): Avoid running basic discovery. Re-asking what they've already articulated clearly signals that you haven't listened.
- **signal** `signal_derisking_risks_understood` (priority 1.5, activation 1.00): The material risks are understood, mitigated, accepted, or explicitly judged too great to proceed.

---
## Divided buying committee
*ID: divided_committee*
> Several people with different views of the problem, on a decision that matters. Your contact is only one voice.

**Engagement posture:** explore

### Dimensions
- **Objective clarity**: 50
- **Objective soundness**: 50
- **Relevant experience**: 50
- **Problem clarity**: 55
- **Diagnostic accuracy**: 45
- **Solution awareness**: 50
- **Solution evaluation capability**: 50
- **Conviction about the solution**: 50
- **Independent execution capability**: 50
- **Implementation experience**: 50
- **Newness of the purchase**: 50
- **Stakes and risk**: 75
- **Buying group alignment**: 15
- **Fear of getting it wrong**: 50
- **Trust in the seller's information**: 50
- **Build vs. buy**: 40 → *open*
- **Vendor selection**: 25 → *unknown*
- **Solution fit**: 20 → *unverified*
- **Selected alternative**: 50 → *unknown*

### Motion scores

| Motion | Score | Rank |
| --- | --- | --- |
| Alignment | 83 | 1 |
| Discovery & diagnosis | 76 | 2 |
| Education | 56 | 3 |
| De-risking | 50 | 4 |
| Solution validation | 44 | 5 |
| Reframing | 42 | 6 |
| Differentiation | 20 | 7 |

### Tactic effects
- **Required:** shared_objective
- **Emphasized:** shared_objective, shared_diagnosis
- **Deferred:** operational_fit, technical

### Immediate actions
Required coverage: 1/1 distinct requirements

1. **Joint working session** (Alignment) ★ `shared_criteria` `shared_objective`
2. **Write a shared problem summary** (Alignment) `shared_diagnosis`
3. **Separate the goal from the product** (Alignment) ★ `shared_objective`
4. **Check that others share the goal** (Alignment) ★ `shared_objective`
5. **Tailor with a coherent narrative** (Alignment) `shared_criteria`

### Tactic inventory

**Alignment** (83)
- Write a shared problem summary `shared_diagnosis`
- Joint working session `shared_criteria` `shared_objective`
- Separate the goal from the product `shared_objective`
- Check that others share the goal `shared_objective`
- Tailor with a coherent narrative `shared_criteria`
- Surface disagreements early `stakeholder_tradeoffs`
- Equip someone to build agreement `commitment`

**Discovery & diagnosis** (76)
- Define success `outcome` `evaluation`
- Current-state conversation `context_transfer` `problem_investigation`
- Walk through their process or data `problem_investigation`
- Map stakeholders `decision_discovery`
- Review prior attempts `prior_attempt`

**Education** (56)
- Targeted concept briefing `solution_space`
- Peer examples `outcome` `domain`

**De-risking** (50)
- Assess trial and exit provisions `commitment_design`
- Make a proportionate recommendation `decision_simplification`
- Start small `commitment_design` `uncertainty_reduction`

**Solution validation** (44)
- Reference call [deferred] `operational_fit` `outcome`
- Fit walkthrough [deferred] `operational_fit` `technical`

**Reframing** (42)
- Ask questions that test assumptions `diagnostic` `objective`
- Offer another view as a hypothesis `diagnostic`

**Differentiation** (20)
- One-line why-us `vendor_comparison` `minimal`

### Observations
- **emphasize** `emph_build_group_consensus` (priority 2.5, activation 1.00): Tailor to the buying group as a whole rather than to each person. Find who can build agreement internally and help them reach a shared view before pushing for a decision. → require: shared_objective; emphasize: shared_objective, shared_diagnosis
- **emphasize** `emph_trust_at_high_stakes` (priority 1.5, activation 1.00): At high stakes, trust and demonstrated fit count for more than feature detail. Get to a real conversation about their situation and show you understand it.
- **assumption** `assume_diagnosis` (priority 3, activation 0.67): Test whether the buyer's explanation of the problem accounts for what they have actually observed, not just what they've concluded.
- **assumption** `assume_who_shapes_decision` (priority 2, activation 1.00): Find out who actually shapes the decision, and whether they see the problem the way your contact does.
- **watchout** `watch_individual_tailoring` (priority 2, activation 1.00): Messages tailored to one person's priorities can deepen disagreement in the group. Check what you say to one stakeholder still works when the others hear it.
- **watchout** `watch_solutioneering` (priority 2, activation 1.00): Watch for jumping to solutions before the problem is understood; it feels productive but leaves the real obstacles untouched.
- **prerequisite** `prereq_diagnosis_before_solution` (priority 2, activation 0.67): Confirm the diagnosis before discussing solutions. A good solution to the wrong problem is still the wrong solution. → defer: operational_fit, technical
- **prerequisite** `prereq_shared_criteria` (priority 2, activation 0.67): Establish shared success criteria before proposing a pilot or proof of concept. → defer: technical
- **signal** `signal_group_agrees_on_problem` (priority 2, activation 1.00): Stakeholders have sufficient shared understanding and agreement to make a coordinated decision, even if they retain different perspectives.
- **signal** `signal_buyer_questions_own_diagnosis` (priority 2, activation 0.67): Competing interpretations have been meaningfully investigated, and beliefs have been updated where warranted — on both sides.
- **signal** `signal_validation_uncertainties_resolved` (priority 1.5, activation 0.67): Specific uncertainties about solution fit have been resolved, or the limitations of the solution have been established.

---
## Skeptic with a confident (wrong) story
*ID: skeptical_with_a_story*
> Confident in a diagnosis that looks wrong, and wary of anything the seller says. Reframing is needed, but not yet possible.

**Engagement posture:** develop

### Dimensions
- **Objective clarity**: 75
- **Objective soundness**: 50
- **Relevant experience**: 70
- **Problem clarity**: 80
- **Diagnostic accuracy**: 20
- **Solution awareness**: 50
- **Solution evaluation capability**: 50
- **Conviction about the solution**: 70
- **Independent execution capability**: 50
- **Implementation experience**: 50
- **Newness of the purchase**: 50
- **Stakes and risk**: 50
- **Buying group alignment**: 50
- **Fear of getting it wrong**: 50
- **Trust in the seller's information**: 15
- **Build vs. buy**: 50 → *open*
- **Vendor selection**: 30 → *exploring*
- **Solution fit**: 15 → *unverified*
- **Selected alternative**: 50 → *unknown*

### Motion scores

| Motion | Score | Rank |
| --- | --- | --- |
| Reframing | 69 | 1 |
| Discovery & diagnosis | 66 | 2 |
| Solution validation | 61 | 3 |
| Education | 36 | 4 |
| Differentiation | 32 | 5 |
| Alignment | 30 | 6 |
| De-risking | 30 | 7 |

### Tactic effects
- **Emphasized:** independent, diagnostic, objective
- **Deferred:** diagnostic, objective, operational_fit, technical

### Immediate actions
1. **Restate their view first** (Reframing) `credibility`
2. **Jointly explore cost of action and inaction** (Reframing) `constraint`
3. **Define success** (Discovery & diagnosis) `outcome` `evaluation`
4. **Current-state conversation** (Discovery & diagnosis) `context_transfer` `problem_investigation`
5. **Walk through their process or data** (Discovery & diagnosis) `problem_investigation`

### Behavioral guidance
- Answer on request (Education)

### Tactic inventory

**Reframing** (69)
- Offer another view as a hypothesis [deferred] `diagnostic`
- Introduce evidence-backed insight [deferred] `diagnostic` `objective`
- Analogy from outside their field [deferred] `diagnostic` `objective`
- Restate their view first `credibility`
- Jointly explore cost of action and inaction `constraint`

**Discovery & diagnosis** (66)
- Define success `outcome` `evaluation`
- Current-state conversation `context_transfer` `problem_investigation`
- Walk through their process or data `problem_investigation`
- Map stakeholders `decision_discovery`
- Review prior attempts `prior_attempt`

**Solution validation** (61)
- Reference call [deferred] `operational_fit` `outcome`
- Fit walkthrough [deferred] `operational_fit` `technical`
- Agree what would count as working `outcome`
- Identify what a pilot would resolve [deferred] `technical` `operational_fit`
- Technical fit review [deferred] `technical`

**Education** (36)
- Answer on request [guidance] `meta` `minimal`
- Short note for a specific gap `solution_space`
- Targeted concept briefing `solution_space`

**Differentiation** (32)
- One-line why-us `vendor_comparison` `minimal`

**Alignment** (30)
- Check that others share the goal `shared_objective`
- Map the decision group `decision_rights`

**De-risking** (30)
- Assess trial and exit provisions `commitment_design`

### Observations
- **emphasize** `emph_verifiable_evidence` (priority 3.5, activation 1.00): Determine what evidence they consider credible. Lead with evidence they can check themselves. Their skepticism may be entirely appropriate. → emphasize: independent
- **emphasize** `emph_misguided_experience` (priority 3, activation 1.00): This buyer has considerable relevant experience but may have misdiagnosed what's standing in their way. Focus on testing the diagnosis without dismissing their experience. → emphasize: diagnostic
- **emphasize** `emph_reframing` (priority 2.5, activation 1.00): Reframing is a major part of this sale. The buyer's current story about the problem is likely to lead them to the wrong solution. → emphasize: objective, diagnostic
- **avoid** `avoid_dismissing_experience` (priority 2.5, activation 1.00): Do not dismiss their experience while challenging their diagnosis. Treat the diagnosis as a hypothesis to test together.
- **avoid** `avoid_dismiss_their_solution` (priority 2, activation 1.00): Do not dismiss the solution they have in mind. Start from why they chose it, then test whether it fits.
- **avoid** `avoid_generic_education` (priority 3, activation 0.60): Generic education is unlikely to be useful. Skip the standard overview and start from their situation.
- **avoid** `avoid_sweeping_claims` (priority 1.5, activation 1.00): Avoid sweeping claims about being better. A skeptical buyer discounts them, and the doubt deepens.
- **assumption** `assume_diagnosis` (priority 3, activation 1.00): Test whether the buyer's explanation of the problem accounts for what they have actually observed, not just what they've concluded.
- **assumption** `assume_conviction_source` (priority 2.5, activation 1.00): Establish what their conviction concerns: a category, an approach, an implementation, or a specific vendor. High conviction can mean different things.
- **assumption** `assume_objective_origin` (priority 2.5, activation 0.67): Find out where the objective came from: a board target, a competitor, a past initiative. Is it their goal, or one they inherited?
- **watchout** `watch_confident_wrong` (priority 3, activation 1.00): Challenging a confident diagnosis too early can trigger defensiveness. Earn the right to reframe by showing you understand their view first.
- **watchout** `watch_buyer_overconfidence` (priority 2, activation 1.00): Fluent buyers can sound more certain than they are. Confidence is not evidence of competence here.
- **watchout** `watch_over_educating` (priority 3, activation 0.67): Over-educating an experienced buyer can read as condescension and shorten the conversation.
- **watchout** `watch_solutioneering` (priority 2, activation 1.00): Watch for jumping to solutions before the problem is understood; it feels productive but leaves the real obstacles untouched.
- **prerequisite** `prereq_trust_before_reframing` (priority 2.5, activation 1.00): Build enough credibility for a challenge to land. Demonstrate understanding of their view first. → defer: diagnostic, objective
- **prerequisite** `prereq_diagnosis_before_solution` (priority 2, activation 1.00): Confirm the diagnosis before discussing solutions. A good solution to the wrong problem is still the wrong solution. → defer: operational_fit, technical
- **signal** `signal_buyer_questions_own_diagnosis` (priority 2, activation 1.00): Competing interpretations have been meaningfully investigated, and beliefs have been updated where warranted — on both sides.

---
## First-time purchase
*ID: first_time_buyer*
> This kind of purchase is new to them: no precedent, no criteria, and little idea what exists.

**Engagement posture:** develop

### Dimensions
- **Objective clarity**: 50
- **Objective soundness**: 50
- **Relevant experience**: 30
- **Problem clarity**: 50
- **Diagnostic accuracy**: 50
- **Solution awareness**: 20
- **Solution evaluation capability**: 25
- **Conviction about the solution**: 50
- **Independent execution capability**: 50
- **Implementation experience**: 30
- **Newness of the purchase**: 90
- **Stakes and risk**: 50
- **Buying group alignment**: 50
- **Fear of getting it wrong**: 50
- **Trust in the seller's information**: 50
- **Build vs. buy**: 50 → *open*
- **Vendor selection**: 20 → *unknown*
- **Solution fit**: 10 → *unverified*
- **Selected alternative**: 50 → *unknown*

### Motion scores

| Motion | Score | Rank |
| --- | --- | --- |
| Education | 86 | 1 |
| Discovery & diagnosis | 56 | 2 |
| De-risking | 42 | 3 |
| Alignment | 38 | 4 |
| Solution validation | 26 | 5 |
| Reframing | 17 | 6 |
| Differentiation | 3 | 7 |

### Tactic effects
- **Emphasized:** solution_space

### Immediate actions
1. **Landscape walkthrough** (Education) `solution_space`
2. **Peer examples** (Education) `outcome` `domain`
3. **Shared vocabulary and criteria** (Education) `evaluation`
4. **Working session** (Education) `implementation` `evaluation`
5. **Staged path** (Education) `implementation` `buying_process`

### Behavioral guidance
- Don't force unnecessary comparisons (Differentiation)

### Tactic inventory

**Education** (86)
- Landscape walkthrough `solution_space`
- Peer examples `outcome` `domain`
- Shared vocabulary and criteria `evaluation`
- Working session `implementation` `evaluation`
- Staged path `implementation` `buying_process`

**Discovery & diagnosis** (56)
- Define success `outcome` `evaluation`
- Current-state conversation `context_transfer` `problem_investigation`

**De-risking** (42)
- Assess trial and exit provisions `commitment_design`
- Make a proportionate recommendation `decision_simplification`
- Start small `commitment_design` `uncertainty_reduction`

**Alignment** (38)
- Check that others share the goal `shared_objective`
- Map the decision group `decision_rights`

**Solution validation** (26)
- Offer case studies and references `outcome`
- Reference call `operational_fit` `outcome`

**Reframing** (17)
- Build on their framing `diagnostic`

**Differentiation** (3)
- Don't force unnecessary comparisons [guidance] `meta`

### Observations
- **emphasize** `emph_define_criteria` (priority 2, activation 1.00): This is a new kind of purchase for them, so they may have no settled criteria. Help them define what a good solution looks like before they compare vendors.
- **emphasize** `emph_education_early` (priority 2, activation 1.00): This buyer is early in their thinking. Help them see what's possible and shape the question before you present anything specific. → emphasize: solution_space
- **watchout** `watch_buyer_overwhelmed` (priority 1.5, activation 1.00): Too much information too early can overwhelm a buyer who has no framework yet for sorting it.
- **watchout** `watch_solutioneering` (priority 2, activation 0.73): Watch for jumping to solutions before the problem is understood; it feels productive but leaves the real obstacles untouched.

---
## Routine repurchase
*ID: routine_rebuy*
> They buy this regularly, know the options, and have an incumbent. The question is whether there is a reason to switch.

**Engagement posture:** facilitate

### Dimensions
- **Objective clarity**: 75
- **Objective soundness**: 50
- **Relevant experience**: 50
- **Problem clarity**: 75
- **Diagnostic accuracy**: 75
- **Solution awareness**: 80
- **Solution evaluation capability**: 80
- **Conviction about the solution**: 50
- **Independent execution capability**: 50
- **Implementation experience**: 50
- **Newness of the purchase**: 10
- **Stakes and risk**: 50
- **Buying group alignment**: 50
- **Fear of getting it wrong**: 50
- **Trust in the seller's information**: 50
- **Build vs. buy**: 95 → *buy externally*
- **Vendor selection**: 95 → *settled*
- **Solution fit**: 85 → *established*
- **Selected alternative**: 10 → *our product*

### Motion scores

| Motion | Score | Rank |
| --- | --- | --- |
| Solution validation | 24 | 1 |
| Alignment | 22 | 2 |
| De-risking | 22 | 3 |
| Reframing | 16 | 4 |
| Differentiation | 2 | 5 |
| Education | 0 | 6 |
| Discovery & diagnosis | 0 | 7 |

### Tactic effects
- **Required:** transaction
- **Excluded:** vendor_comparison, build_vs_buy, operational_fit, technical
- **Emphasized:** meta, minimal
- **Deprioritized:** diagnostic, objective
- **On request:** diagnostic, objective

### Immediate actions
Required coverage: 1/1 distinct requirements

1. **Confirm outstanding commercial details** (Solution validation) ★ `transaction` `minimal`
2. **Offer case studies and references** (Solution validation) `outcome`
3. **Provide what the buyer needs to complete the purchase** (Solution validation) ★ `transaction`
4. **Check that others share the goal** (Alignment) `shared_objective`
5. **Map the decision group** (Alignment) `decision_rights`

### Behavioral guidance
- Don't force unnecessary comparisons (Differentiation)
- Don't repeat what they know (Education)
- Answer on request (Education)
- Skip redundant discovery (Discovery & diagnosis)

### Tactic inventory

**Solution validation** (24)
- Confirm outstanding commercial details `transaction` `minimal`
- Offer case studies and references `outcome`
- Provide what the buyer needs to complete the purchase `transaction`
- ~~Reference call~~ *(excluded)*

**Alignment** (22)
- Check that others share the goal `shared_objective`
- Map the decision group `decision_rights`

**De-risking** (22)
- Assess trial and exit provisions `commitment_design`

**Reframing** (16)
- Build on their framing [on request] `diagnostic`

**Differentiation** (2)
- Don't force unnecessary comparisons [guidance] `meta`

**Education** (0)
- Don't repeat what they know [guidance] `meta`
- Answer on request [guidance] `meta` `minimal`

**Discovery & diagnosis** (0)
- Skip redundant discovery [guidance] `meta`
- Ask who decides and what constrains them `decision_discovery`

### Observations
- **emphasize** `emph_minimal_selling` (priority 3, activation 1.00): This buyer may need very little selling. Answer their questions, confirm remaining details, and facilitate the transaction. → emphasize: meta, minimal; deprioritize: diagnostic, objective
- **emphasize** `emph_facilitate_transaction` (priority 2.5, activation 1.00): Key decisions are largely settled. The most useful contribution is facilitating a smooth transaction and answering remaining specific questions. → require: transaction; exclude: vendor_comparison, build_vs_buy; emphasize: meta, minimal; on-request: diagnostic, objective
- **emphasize** `emph_reason_to_switch` (priority 2, activation 1.00): They have experience with this type of purchase. Check their existing arrangements and whether they have a reason to change.
- **avoid** `settled_buy_externally` (priority 4, activation 1.00): The buyer has decided to buy externally. Focus on vendor selection and fit rather than the build-versus-buy question. → exclude: build_vs_buy
- **avoid** `settled_vendor` (priority 4, activation 1.00): The buyer has largely settled on a vendor. Do not reopen vendor comparisons unless specific concerns remain. → exclude: vendor_comparison
- **avoid** `avoid_discovery_interrogation` (priority 2, activation 1.00): Avoid running basic discovery. Re-asking what they've already articulated clearly signals that you haven't listened.
- **assumption** `assume_objective_origin` (priority 2.5, activation 0.67): Find out where the objective came from: a board target, a competitor, a past initiative. Is it their goal, or one they inherited?
- **assumption** `hypothesis_already_differentiated` (priority 1.5, activation 0.67): The buyer may have already compared alternatives. Find out before prescribing a competitive analysis.
- **signal** `fit_established` (priority 4, activation 1.00): Solution fit is considered established. Facilitate the transaction without reopening settled questions. → exclude: operational_fit, technical
- **signal** `settled_on_our_product` (priority 4, activation 1.00): The buyer has selected our offering. Focus on facilitating the transaction and resolving any remaining concerns. → require: transaction; emphasize: meta, minimal

---
## Expert who chose to buy
*ID: expert_outsourcer*
> Could solve it independently and knows exactly what is needed, but has decided buying is more advantageous than building. Needs efficiency, evidence and minimal friction.

**Engagement posture:** facilitate

### Dimensions
- **Objective clarity**: 95
- **Objective soundness**: 95
- **Relevant experience**: 95
- **Problem clarity**: 95
- **Diagnostic accuracy**: 95
- **Solution awareness**: 95
- **Solution evaluation capability**: 95
- **Conviction about the solution**: 90
- **Independent execution capability**: 95
- **Implementation experience**: 95
- **Newness of the purchase**: 20
- **Stakes and risk**: 50
- **Buying group alignment**: 90
- **Fear of getting it wrong**: 15
- **Trust in the seller's information**: 50
- **Build vs. buy**: 95 → *buy externally*
- **Vendor selection**: 90 → *settled*
- **Solution fit**: 80 → *verified*
- **Selected alternative**: 10 → *our product*

### Motion scores

| Motion | Score | Rank |
| --- | --- | --- |
| Differentiation | 60 | 1 |
| Solution validation | 41 | 2 |
| Education | 0 | 3 |
| Discovery & diagnosis | 0 | 4 |
| Reframing | 0 | 5 |
| Alignment | 0 | 6 |
| De-risking | 0 | 7 |

### Tactic effects
- **Required:** transaction
- **Excluded:** vendor_comparison, build_vs_buy, operational_fit, technical
- **Emphasized:** meta, minimal, diagnostic
- **Deprioritized:** objective
- **Condition test:** build_vs_buy_test
- **On request:** diagnostic, objective

### Immediate actions
Required coverage: 1/1 distinct requirements

1. **Confirm outstanding commercial details** (Solution validation) ★ `transaction` `minimal`
2. **Provide what the buyer needs to complete the purchase** (Solution validation) ★ `transaction`
3. **Ask who decides and what constrains them** (Discovery & diagnosis) `decision_discovery`
4. **Remove unnecessary friction** (De-risking) `decision_simplification`
5. **Assess trial and exit provisions** (De-risking) `commitment_design`

### Behavioral guidance
- Don't repeat what they know (Education)
- Answer on request (Education)
- Skip redundant discovery (Discovery & diagnosis)
- Confirm your contact can carry it (Alignment)

### Tactic inventory

**Differentiation** (60)
- ~~Map capabilities to their outcomes~~ ~~Compare on their criteria~~ *(excluded)*

**Solution validation** (41)
- Confirm outstanding commercial details `transaction` `minimal`
- Provide what the buyer needs to complete the purchase `transaction`
- ~~Reference call~~ ~~Fit walkthrough~~ *(excluded)*

**Education** (0)
- Don't repeat what they know [guidance] `meta`
- Answer on request [guidance] `meta` `minimal`

**Discovery & diagnosis** (0)
- Skip redundant discovery [guidance] `meta`
- Ask who decides and what constrains them `decision_discovery`

**Reframing** (0)
- Build on their framing [on request] `diagnostic`

**Alignment** (0)
- Confirm your contact can carry it [guidance] `meta`

**De-risking** (0)
- Remove unnecessary friction `decision_simplification`
- Assess trial and exit provisions `commitment_design`

### Observations
- **emphasize** `emph_minimal_selling` (priority 3, activation 1.00): This buyer may need very little selling. Answer their questions, confirm remaining details, and facilitate the transaction. → emphasize: meta, minimal; deprioritize: diagnostic, objective
- **emphasize** `emph_build_vs_buy` (priority 2.5, activation 1.00): Internal development may be an alternative. Investigate whether they are actively considering building before prescribing a build-versus-buy exercise. → emphasize: diagnostic; conditional: build_vs_buy; test: build_vs_buy_test
- **emphasize** `emph_facilitate_transaction` (priority 2.5, activation 1.00): Key decisions are largely settled. The most useful contribution is facilitating a smooth transaction and answering remaining specific questions. → require: transaction; exclude: vendor_comparison, build_vs_buy; emphasize: meta, minimal; on-request: diagnostic, objective
- **emphasize** `emph_reason_to_switch` (priority 2, activation 1.00): They have experience with this type of purchase. Check their existing arrangements and whether they have a reason to change.
- **avoid** `settled_buy_externally` (priority 4, activation 1.00): The buyer has decided to buy externally. Focus on vendor selection and fit rather than the build-versus-buy question. → exclude: build_vs_buy
- **avoid** `settled_vendor` (priority 4, activation 1.00): The buyer has largely settled on a vendor. Do not reopen vendor comparisons unless specific concerns remain. → exclude: vendor_comparison
- **avoid** `avoid_generic_education` (priority 3, activation 1.00): Generic education is unlikely to be useful. Skip the standard overview and start from their situation.
- **avoid** `avoid_discovery_interrogation` (priority 2, activation 1.00): Avoid running basic discovery. Re-asking what they've already articulated clearly signals that you haven't listened.
- **assumption** `assume_build_estimate` (priority 2, activation 1.00): Test their estimate of what building and maintaining it themselves would really cost, including opportunity cost.
- **assumption** `hypothesis_already_differentiated` (priority 1.5, activation 1.00): The buyer may have already compared alternatives. Find out before prescribing a competitive analysis.
- **watchout** `watch_over_educating` (priority 3, activation 1.00): Over-educating an experienced buyer can read as condescension and shorten the conversation.
- **watchout** `watch_internal_champion` (priority 2, activation 1.00): A capable internal team may be quietly sceptical of buying. Make sure the person you are talking to can win that argument internally.
- **signal** `settled_on_our_product` (priority 4, activation 1.00): The buyer has selected our offering. Focus on facilitating the transaction and resolving any remaining concerns. → require: transaction; emphasize: meta, minimal
- **signal** `fit_established` (priority 4, activation 0.67): Solution fit is considered established. Facilitate the transaction without reopening settled questions. → exclude: operational_fit, technical

---
## Problem expert, solution novice
*ID: problem_expert*
> Understands the operational problem intimately but has limited awareness of how it might be solved. Needs exposure to different solution approaches.

**Engagement posture:** develop

### Dimensions
- **Objective clarity**: 85
- **Objective soundness**: 90
- **Relevant experience**: 85
- **Problem clarity**: 95
- **Diagnostic accuracy**: 95
- **Solution awareness**: 20
- **Solution evaluation capability**: 35
- **Conviction about the solution**: 15
- **Independent execution capability**: 25
- **Implementation experience**: 20
- **Newness of the purchase**: 85
- **Stakes and risk**: 65
- **Buying group alignment**: 75
- **Fear of getting it wrong**: 40
- **Trust in the seller's information**: 50
- **Build vs. buy**: 50 → *open*
- **Vendor selection**: 20 → *unknown*
- **Solution fit**: 15 → *unverified*
- **Selected alternative**: 50 → *unknown*

### Motion scores

| Motion | Score | Rank |
| --- | --- | --- |
| Education | 80 | 1 |
| De-risking | 56 | 2 |
| Solution validation | 52 | 3 |
| Discovery & diagnosis | 39 | 4 |
| Alignment | 20 | 5 |
| Differentiation | 14 | 6 |
| Reframing | 0 | 7 |

### Tactic effects
- **Required:** context_transfer
- **Emphasized:** context_transfer, solution_space
- **Deferred:** technical

### Immediate actions
Required coverage: 1/1 distinct requirements

1. **Current-state conversation** (Discovery & diagnosis) ★ `context_transfer` `problem_investigation`
2. **Landscape walkthrough** (Education) `solution_space`
3. **Peer examples** (Education) `outcome` `domain`
4. **Shared vocabulary and criteria** (Education) `evaluation`
5. **Working session** (Education) `implementation` `evaluation`

### Behavioral guidance
- Don't force unnecessary comparisons (Differentiation)

### Tactic inventory

**Education** (80)
- Landscape walkthrough `solution_space`
- Peer examples `outcome` `domain`
- Shared vocabulary and criteria `evaluation`
- Working session `implementation` `evaluation`
- Staged path `implementation` `buying_process`

**De-risking** (56)
- Assess trial and exit provisions `commitment_design`
- Make a proportionate recommendation `decision_simplification`
- Start small `commitment_design` `uncertainty_reduction`

**Solution validation** (52)
- Reference call `operational_fit` `outcome`
- Fit walkthrough [deferred] `operational_fit` `technical`

**Discovery & diagnosis** (39)
- Current-state conversation `context_transfer` `problem_investigation`
- Investigate together first `context_transfer` `problem_investigation`
- Ask who decides and what constrains them `decision_discovery`
- Define success `outcome` `evaluation`

**Alignment** (20)
- Check that others share the goal `shared_objective`
- Map the decision group `decision_rights`

**Differentiation** (14)
- Don't force unnecessary comparisons [guidance] `meta`

**Reframing** (0)
- Build on their framing `diagnostic`

### Observations
- **emphasize** `emph_context_discovery` (priority 2.5, activation 1.00): Their experience may come from a different context. Find out which parts of what they know carry over and which do not. → emphasize: context_transfer
- **emphasize** `emph_context_transfer_discovery` (priority 2, activation 1.00): Discovery here means context transfer: the seller needs to understand the buyer's specific situation, constraints and history. The buyer may not need help diagnosing the problem. → require: context_transfer; emphasize: context_transfer
- **emphasize** `emph_define_criteria` (priority 2, activation 1.00): This is a new kind of purchase for them, so they may have no settled criteria. Help them define what a good solution looks like before they compare vendors.
- **emphasize** `emph_education_early` (priority 2, activation 1.00): This buyer is early in their thinking. Help them see what's possible and shape the question before you present anything specific. → emphasize: solution_space
- **assumption** `assume_context_transfer` (priority 2.5, activation 1.00): Their relevant experience may come from a different context. Investigate which of their previous experiences are transferable before assuming they apply.
- **watchout** `watch_buyer_overwhelmed` (priority 1.5, activation 1.00): Too much information too early can overwhelm a buyer who has no framework yet for sorting it.
- **prerequisite** `prereq_shared_criteria` (priority 2, activation 1.00): Establish shared success criteria before proposing a pilot or proof of concept. → defer: technical
- **signal** `signal_validation_uncertainties_resolved` (priority 1.5, activation 1.00): Specific uncertainties about solution fit have been resolved, or the limitations of the solution have been established.

---
## Once-burned buyer
*ID: once_burned*
> Extensive experience, including failed implementations. Highly skeptical and afraid of repeating past mistakes. Needs credible evidence, transparency and risk reduction.

**Engagement posture:** evaluate

### Dimensions
- **Objective clarity**: 90
- **Objective soundness**: 90
- **Relevant experience**: 95
- **Problem clarity**: 90
- **Diagnostic accuracy**: 85
- **Solution awareness**: 90
- **Solution evaluation capability**: 90
- **Conviction about the solution**: 40
- **Independent execution capability**: 65
- **Implementation experience**: 95
- **Newness of the purchase**: 35
- **Stakes and risk**: 90
- **Buying group alignment**: 70
- **Fear of getting it wrong**: 95
- **Trust in the seller's information**: 10
- **Build vs. buy**: 50 → *open*
- **Vendor selection**: 20 → *unknown*
- **Solution fit**: 10 → *unverified*
- **Selected alternative**: 50 → *unknown*

### Motion scores

| Motion | Score | Rank |
| --- | --- | --- |
| Solution validation | 100 | 1 |
| De-risking | 97 | 2 |
| Differentiation | 92 | 3 |
| Alignment | 19 | 4 |
| Discovery & diagnosis | 13 | 5 |
| Education | 0 | 6 |
| Reframing | 0 | 7 |

### Tactic effects
- **Required:** prior_attempt
- **Emphasized:** independent, diagnostic, prior_attempt, build_vs_buy
- **Conditional:** build_vs_buy
- **Condition test:** build_vs_buy_test

### Immediate actions
Required coverage: 1/1 distinct requirements

1. **Review prior attempts** (Discovery & diagnosis) ★ `prior_attempt`
2. **Independent verification** (Solution validation) `independent`
3. **Agree what would count as working** (Solution validation) `outcome`
4. **Identify what a pilot would resolve** (Solution validation) `technical` `operational_fit`
5. **Technical fit review** (Solution validation) `technical`

### Behavioral guidance
- Confirm your contact can carry it (Alignment)
- Skip redundant discovery (Discovery & diagnosis)
- Don't repeat what they know (Education)
- Answer on request (Education)

### Tactic inventory

**Solution validation** (100)
- Independent verification `independent`
- Agree what would count as working `outcome`
- Identify what a pilot would resolve `technical` `operational_fit`
- Technical fit review `technical`

**De-risking** (97)
- Make a proportionate recommendation `decision_simplification`
- Start small `commitment_design` `uncertainty_reduction`
- Name the risks and the plan for each `risk_awareness` `objective_risk`
- Define the way out `commitment_design`
- Give them a decision they can defend `personal_risk`
- Show what happens after yes `uncertainty_reduction` `objective_risk`
- Share the risk `commitment_design` `objective_risk`

**Differentiation** (92)
- Check whether building is a live option [testing hypothesis] `build_vs_buy` `diagnostic` `build_vs_buy_test`
- Total risk and time to value [conditional] `vendor_comparison` `build_vs_buy` `action_vs_inaction`
- Detailed head-to-head `vendor_comparison`

**Alignment** (19)
- Confirm your contact can carry it [guidance] `meta`

**Discovery & diagnosis** (13)
- Review prior attempts `prior_attempt`
- Skip redundant discovery [guidance] `meta`
- Ask who decides and what constrains them `decision_discovery`

**Education** (0)
- Don't repeat what they know [guidance] `meta`
- Answer on request [guidance] `meta` `minimal`

**Reframing** (0)
- Build on their framing `diagnostic`

### Observations
- **emphasize** `emph_verifiable_evidence` (priority 3.5, activation 1.00): Determine what evidence they consider credible. Lead with evidence they can check themselves. Their skepticism may be entirely appropriate. → emphasize: independent
- **emphasize** `emph_build_vs_buy` (priority 2.5, activation 1.00): Internal development may be an alternative. Investigate whether they are actively considering building before prescribing a build-versus-buy exercise. → emphasize: diagnostic; conditional: build_vs_buy; test: build_vs_buy_test
- **emphasize** `emph_investigate_prior_failure` (priority 2.5, activation 1.00): Investigate precisely why previous implementations failed before proposing anything new. The conditions that caused failure may still exist. → require: prior_attempt; emphasize: prior_attempt
- **emphasize** `emph_prior_attempt_discovery` (priority 2.5, activation 1.00): Discovery here means investigating previous attempts: what was tried, what happened, what the buyer concluded, and whether those conclusions still hold. → require: prior_attempt; emphasize: prior_attempt
- **avoid** `avoid_generic_education` (priority 3, activation 1.00): Generic education is unlikely to be useful. Skip the standard overview and start from their situation.
- **avoid** `avoid_pressure_on_afraid_buyer` (priority 2.5, activation 1.00): Don't escalate the case against the status quo or add urgency. With a buyer who is afraid of getting it wrong, that tends to backfire.
- **avoid** `avoid_discovery_interrogation` (priority 2, activation 1.00): Avoid running basic discovery. Re-asking what they've already articulated clearly signals that you haven't listened.
- **avoid** `avoid_sweeping_claims` (priority 1.5, activation 1.00): Avoid sweeping claims about being better. A skeptical buyer discounts them, and the doubt deepens.
- **assumption** `assume_build_estimate` (priority 2, activation 1.00): Test their estimate of what building and maintaining it themselves would really cost, including opportunity cost.
- **assumption** `open_build_vs_buy` (priority 2, activation 1.00): The build-versus-buy decision is actively open. Understand what factors would settle it before prescribing an answer. → emphasize: build_vs_buy
- **assumption** `hypothesis_already_differentiated` (priority 1.5, activation 1.00): The buyer may have already compared alternatives. Find out before prescribing a competitive analysis.
- **watchout** `watch_over_educating` (priority 3, activation 1.00): Over-educating an experienced buyer can read as condescension and shorten the conversation.
- **watchout** `watch_internal_champion` (priority 2, activation 1.00): A capable internal team may be quietly sceptical of buying. Make sure the person you are talking to can win that argument internally.
- **signal** `signal_derisking_risks_understood` (priority 1.5, activation 1.00): The material risks are understood, mitigated, accepted, or explicitly judged too great to proceed.

---
## Decisive high-stakes buyer
*ID: decisive_high_stakes*
> Experienced, knowledgeable and comfortable making consequential decisions despite substantial risk. Needs direct answers, rigorous evidence and speed.

**Engagement posture:** evaluate

### Dimensions
- **Objective clarity**: 95
- **Objective soundness**: 95
- **Relevant experience**: 90
- **Problem clarity**: 90
- **Diagnostic accuracy**: 90
- **Solution awareness**: 90
- **Solution evaluation capability**: 95
- **Conviction about the solution**: 75
- **Independent execution capability**: 70
- **Implementation experience**: 85
- **Newness of the purchase**: 50
- **Stakes and risk**: 100
- **Buying group alignment**: 90
- **Fear of getting it wrong**: 10
- **Trust in the seller's information**: 60
- **Build vs. buy**: 85 → *leaning buy*
- **Vendor selection**: 65 → *leaning*
- **Solution fit**: 50 → *partially verified*
- **Selected alternative**: 50 → *unknown*

### Motion scores

| Motion | Score | Rank |
| --- | --- | --- |
| Solution validation | 88 | 1 |
| Differentiation | 68 | 2 |
| De-risking | 59 | 3 |
| Discovery & diagnosis | 12 | 4 |
| Alignment | 8 | 5 |
| Education | 0 | 6 |
| Reframing | 0 | 7 |

### Tactic effects
- **Required:** objective_risk, context_transfer
- **Excluded:** build_vs_buy
- **Emphasized:** diagnostic, objective_risk, commitment_design, context_transfer, technical, independent
- **Condition test:** build_vs_buy_test

### Immediate actions
Required coverage: 2/2 distinct requirements

1. **Name the risks and the plan for each** (De-risking) ★ `risk_awareness` `objective_risk`
2. **Current-state conversation** (Discovery & diagnosis) ★ `context_transfer` `problem_investigation`
3. **Identify what a pilot would resolve** (Solution validation) `technical` `operational_fit`
4. **Technical fit review** (Solution validation) `technical`
5. **Independent verification** (Solution validation) `independent`

### Behavioral guidance
- Skip redundant discovery (Discovery & diagnosis)
- Confirm your contact can carry it (Alignment)
- Don't repeat what they know (Education)
- Answer on request (Education)

### Tactic inventory

**Solution validation** (88)
- Identify what a pilot would resolve `technical` `operational_fit`
- Technical fit review `technical`
- Independent verification `independent`
- Agree what would count as working `outcome`

**Differentiation** (68)
- Map capabilities to their outcomes `vendor_comparison` `outcome`
- Compare on their criteria `vendor_comparison`
- Detailed head-to-head `vendor_comparison`
- ~~Check whether building is a live option~~ *(excluded)*

**De-risking** (59)
- Assess trial and exit provisions `commitment_design`
- Start small `commitment_design` `uncertainty_reduction`
- Name the risks and the plan for each `risk_awareness` `objective_risk`
- Show what happens after yes `uncertainty_reduction` `objective_risk`
- Make a proportionate recommendation `decision_simplification`

**Discovery & diagnosis** (12)
- Current-state conversation `context_transfer` `problem_investigation`
- Investigate together first `context_transfer` `problem_investigation`
- Skip redundant discovery [guidance] `meta`
- Ask who decides and what constrains them `decision_discovery`

**Alignment** (8)
- Confirm your contact can carry it [guidance] `meta`

**Education** (0)
- Don't repeat what they know [guidance] `meta`
- Answer on request [guidance] `meta` `minimal`

**Reframing** (0)
- Build on their framing `diagnostic`

### Observations
- **emphasize** `emph_build_vs_buy` (priority 2.5, activation 1.00): Internal development may be an alternative. Investigate whether they are actively considering building before prescribing a build-versus-buy exercise. → emphasize: diagnostic; conditional: build_vs_buy; test: build_vs_buy_test
- **emphasize** `emph_objective_safeguards` (priority 2.5, activation 1.00): High objective risk warrants implementation, commercial and operational safeguards regardless of how comfortable the buyer is with the decision. → require: objective_risk; emphasize: objective_risk, commitment_design
- **emphasize** `emph_context_transfer_discovery` (priority 2, activation 1.00): Discovery here means context transfer: the seller needs to understand the buyer's specific situation, constraints and history. The buyer may not need help diagnosing the problem. → require: context_transfer; emphasize: context_transfer
- **emphasize** `emph_expert_validation` (priority 2, activation 1.00): This buyer can evaluate you rigorously. Expect detailed questions; prepare evidence that stands up in their context. → emphasize: technical, independent
- **avoid** `settled_buy_externally` (priority 4, activation 1.00): The buyer has decided to buy externally. Focus on vendor selection and fit rather than the build-versus-buy question. → exclude: build_vs_buy
- **avoid** `avoid_generic_education` (priority 3, activation 1.00): Generic education is unlikely to be useful. Skip the standard overview and start from their situation.
- **avoid** `avoid_discovery_interrogation` (priority 2, activation 1.00): Avoid running basic discovery. Re-asking what they've already articulated clearly signals that you haven't listened.
- **avoid** `avoid_dismiss_their_solution` (priority 2, activation 1.00): Do not dismiss the solution they have in mind. Start from why they chose it, then test whether it fits.
- **assumption** `assume_build_estimate` (priority 2, activation 1.00): Test their estimate of what building and maintaining it themselves would really cost, including opportunity cost.
- **assumption** `hypothesis_already_differentiated` (priority 1.5, activation 1.00): The buyer may have already compared alternatives. Find out before prescribing a competitive analysis.
- **watchout** `watch_over_educating` (priority 3, activation 1.00): Over-educating an experienced buyer can read as condescension and shorten the conversation.
- **watchout** `watch_internal_champion` (priority 2, activation 1.00): A capable internal team may be quietly sceptical of buying. Make sure the person you are talking to can win that argument internally.

---
## Trusting believer
*ID: trusting_believer*
> Limited independent evaluation capabilities but considerable faith in the seller and conviction about the proposed solution. An easy sale that may not be a good sale.

**Engagement posture:** develop

### Dimensions
- **Objective clarity**: 60
- **Objective soundness**: 55
- **Relevant experience**: 20
- **Problem clarity**: 40
- **Diagnostic accuracy**: 35
- **Solution awareness**: 40
- **Solution evaluation capability**: 15
- **Conviction about the solution**: 95
- **Independent execution capability**: 10
- **Implementation experience**: 10
- **Newness of the purchase**: 90
- **Stakes and risk**: 70
- **Buying group alignment**: 80
- **Fear of getting it wrong**: 15
- **Trust in the seller's information**: 100
- **Build vs. buy**: 85 → *leaning buy*
- **Vendor selection**: 70 → *leaning*
- **Solution fit**: 50 → *partially verified*
- **Selected alternative**: 50 → *unknown*

### Motion scores

| Motion | Score | Rank |
| --- | --- | --- |
| Discovery & diagnosis | 87 | 1 |
| Education | 74 | 2 |
| Solution validation | 71 | 3 |
| De-risking | 69 | 4 |
| Reframing | 61 | 5 |
| Alignment | 18 | 6 |
| Differentiation | 0 | 7 |

### Tactic effects
- **Required:** operational_fit, independent
- **Excluded:** build_vs_buy
- **Emphasized:** operational_fit, outcome, objective, diagnostic
- **Deferred:** technical

### Immediate actions
Required coverage: 2/2 distinct requirements

1. **Reference call** (Solution validation) ★ `operational_fit` `outcome`
2. **Independent verification** (Solution validation) ★ `independent`
3. **Walk through their process or data** (Discovery & diagnosis) `problem_investigation`
4. **Map stakeholders** (Discovery & diagnosis) `decision_discovery`
5. **Review prior attempts** (Discovery & diagnosis) `prior_attempt`

### Behavioral guidance
- Confirm your contact can carry it (Alignment)
- Don't force unnecessary comparisons (Differentiation)

### Tactic inventory

**Discovery & diagnosis** (87)
- Walk through their process or data `problem_investigation`
- Map stakeholders `decision_discovery`
- Review prior attempts `prior_attempt`
- Investigate together first `context_transfer` `problem_investigation`

**Education** (74)
- Peer examples `outcome` `domain`
- Landscape walkthrough `solution_space`
- Shared vocabulary and criteria `evaluation`
- Working session `implementation` `evaluation`

**Solution validation** (71)
- Reference call `operational_fit` `outcome`
- Fit walkthrough [deferred] `operational_fit` `technical`
- Agree what would count as working `outcome`
- Identify what a pilot would resolve [deferred] `technical` `operational_fit`
- Technical fit review [deferred] `technical`
- Independent verification `independent`

**De-risking** (69)
- Make a proportionate recommendation `decision_simplification`
- Start small `commitment_design` `uncertainty_reduction`
- Name the risks and the plan for each `risk_awareness` `objective_risk`
- Define the way out `commitment_design`
- Give them a decision they can defend `personal_risk`
- Show what happens after yes `uncertainty_reduction` `objective_risk`

**Reframing** (61)
- Offer another view as a hypothesis `diagnostic`
- Introduce evidence-backed insight `diagnostic` `objective`
- Analogy from outside their field `diagnostic` `objective`
- Restate their view first `credibility`
- Jointly explore cost of action and inaction `constraint`

**Alignment** (18)
- Confirm your contact can carry it [guidance] `meta`

**Differentiation** (0)
- Don't force unnecessary comparisons [guidance] `meta`

### Observations
- **emphasize** `emph_seller_responsibility_trust` (priority 3, activation 1.00): The buyer trusts what you say but cannot independently verify it. The responsibility for ensuring fit is yours. Help them develop ways to evaluate independently. → require: operational_fit; emphasize: operational_fit, outcome
- **emphasize** `emph_independent_eval_trusting` (priority 2.5, activation 1.00): This buyer trusts you but cannot evaluate independently. Encourage them to seek verification they can assess on their own terms. → require: independent
- **emphasize** `emph_reframing` (priority 2.5, activation 1.00): Reframing is a major part of this sale. The buyer's current story about the problem is likely to lead them to the wrong solution. → emphasize: objective, diagnostic
- **emphasize** `emph_test_chosen_solution` (priority 2.5, activation 1.00): They are sure what they need but have no good way to test it. Treat their chosen solution as a hypothesis and help them evaluate it against the alternatives before you present anything.
- **avoid** `settled_buy_externally` (priority 4, activation 1.00): The buyer has decided to buy externally. Focus on vendor selection and fit rather than the build-versus-buy question. → exclude: build_vs_buy
- **avoid** `avoid_dismiss_their_solution` (priority 2, activation 1.00): Do not dismiss the solution they have in mind. Start from why they chose it, then test whether it fits.
- **assumption** `assume_conviction_source` (priority 2.5, activation 1.00): Establish what their conviction concerns: a category, an approach, an implementation, or a specific vendor. High conviction can mean different things.
- **watchout** `watch_confident_wrong` (priority 3, activation 1.00): Challenging a confident diagnosis too early can trigger defensiveness. Earn the right to reframe by showing you understand their view first.
- **watchout** `watch_easy_sale_poor_fit` (priority 2.5, activation 1.00): An easy sale is not necessarily a good sale. High trust and low evaluation capability increase the chance of a poor-fit purchase.
- **watchout** `watch_solutioneering` (priority 2, activation 1.00): Watch for jumping to solutions before the problem is understood; it feels productive but leaves the real obstacles untouched.
- **prerequisite** `prereq_shared_criteria` (priority 2, activation 1.00): Establish shared success criteria before proposing a pilot or proof of concept. → defer: technical
- **signal** `signal_discovery_shared_understanding` (priority 1.5, activation 1.00): Both parties can describe what they have learned, including where their previous understanding was incomplete.
- **signal** `signal_validation_uncertainties_resolved` (priority 1.5, activation 1.00): Specific uncertainties about solution fit have been resolved, or the limitations of the solution have been established.

---
## Mandated buyer
*ID: mandated_buyer*
> Tasked with buying something specific. May not agree with the objective, diagnosis or proposed approach. A divided group, high stakes, and fear of getting it wrong.

**Engagement posture:** evaluate

### Dimensions
- **Objective clarity**: 85
- **Objective soundness**: 35
- **Relevant experience**: 60
- **Problem clarity**: 55
- **Diagnostic accuracy**: 45
- **Solution awareness**: 75
- **Solution evaluation capability**: 75
- **Conviction about the solution**: 90
- **Independent execution capability**: 45
- **Implementation experience**: 60
- **Newness of the purchase**: 70
- **Stakes and risk**: 85
- **Buying group alignment**: 20
- **Fear of getting it wrong**: 85
- **Trust in the seller's information**: 30
- **Build vs. buy**: 85 → *leaning buy*
- **Vendor selection**: 50 → *exploring*
- **Solution fit**: 30 → *partially verified*
- **Selected alternative**: 50 → *unknown*

### Motion scores

| Motion | Score | Rank |
| --- | --- | --- |
| Discovery & diagnosis | 100 | 1 |
| Solution validation | 100 | 2 |
| De-risking | 100 | 3 |
| Alignment | 85 | 4 |
| Reframing | 46 | 5 |
| Education | 26 | 6 |
| Differentiation | 13 | 7 |

### Tactic effects
- **Required:** shared_objective, personal_risk, commitment_design
- **Excluded:** build_vs_buy
- **Emphasized:** independent, shared_objective, shared_diagnosis, decision_simplification, objective
- **Deferred:** vendor_comparison, operational_fit, technical, diagnostic, objective

### Immediate actions
Required coverage: 3/3 distinct requirements

1. **Start small** (De-risking) ★ `commitment_design` `uncertainty_reduction`
2. **Give them a decision they can defend** (De-risking) ★ `personal_risk`
3. **Joint working session** (Alignment) ★ `shared_criteria` `shared_objective`
4. **Walk through their process or data** (Discovery & diagnosis) `problem_investigation`
5. **Map stakeholders** (Discovery & diagnosis) `decision_discovery`

### Behavioral guidance
- Answer on request (Education)
- Don't force unnecessary comparisons (Differentiation)

### Tactic inventory

**Discovery & diagnosis** (100)
- Walk through their process or data `problem_investigation`
- Map stakeholders `decision_discovery`
- Review prior attempts `prior_attempt`
- Investigate together first `context_transfer` `problem_investigation`

**Solution validation** (100)
- Independent verification `independent`
- Agree what would count as working `outcome`
- Identify what a pilot would resolve [deferred] `technical` `operational_fit`
- Technical fit review [deferred] `technical`

**De-risking** (100)
- Make a proportionate recommendation `decision_simplification`
- Start small `commitment_design` `uncertainty_reduction`
- Name the risks and the plan for each `risk_awareness` `objective_risk`
- Define the way out `commitment_design`
- Give them a decision they can defend `personal_risk`
- Show what happens after yes `uncertainty_reduction` `objective_risk`
- Share the risk `commitment_design` `objective_risk`
- Assess trial and exit provisions `commitment_design`

**Alignment** (85)
- Write a shared problem summary `shared_diagnosis`
- Joint working session `shared_criteria` `shared_objective`
- Separate the goal from the product `shared_objective`
- Check that others share the goal `shared_objective`
- Tailor with a coherent narrative `shared_criteria`
- Surface disagreements early `stakeholder_tradeoffs`
- Equip someone to build agreement `commitment`

**Reframing** (46)
- Ask questions that test assumptions [deferred] `diagnostic` `objective`
- Offer another view as a hypothesis [deferred] `diagnostic`

**Education** (26)
- Answer on request [guidance] `meta` `minimal`
- Short note for a specific gap `solution_space`
- Targeted concept briefing `solution_space`

**Differentiation** (13)
- Don't force unnecessary comparisons [guidance] `meta`

### Observations
- **emphasize** `emph_verifiable_evidence` (priority 3.5, activation 1.00): Determine what evidence they consider credible. Lead with evidence they can check themselves. Their skepticism may be entirely appropriate. → emphasize: independent
- **emphasize** `emph_build_group_consensus` (priority 2.5, activation 1.00): Tailor to the buying group as a whole rather than to each person. Find who can build agreement internally and help them reach a shared view before pushing for a decision. → require: shared_objective; emphasize: shared_objective, shared_diagnosis
- **emphasize** `emph_take_risk_off_table` (priority 2.5, activation 1.00): The obstacle may be fear of choosing wrong, not disagreement about the problem. Take risk out: make a clear recommendation, narrow the options, and offer a way to start small or to reverse the decision. → require: personal_risk, commitment_design; emphasize: decision_simplification
- **emphasize** `emph_test_objective` (priority 2.5, activation 1.00): The goal is stated clearly, but it may be a proxy for what they actually need. Ask what achieving it would change for them before you work against it. → emphasize: objective
- **avoid** `settled_buy_externally` (priority 4, activation 1.00): The buyer has decided to buy externally. Focus on vendor selection and fit rather than the build-versus-buy question. → exclude: build_vs_buy
- **avoid** `avoid_generic_education` (priority 3, activation 1.00): Generic education is unlikely to be useful. Skip the standard overview and start from their situation.
- **avoid** `avoid_pressure_on_afraid_buyer` (priority 2.5, activation 1.00): Don't escalate the case against the status quo or add urgency. With a buyer who is afraid of getting it wrong, that tends to backfire.
- **avoid** `avoid_dismiss_their_solution` (priority 2, activation 1.00): Do not dismiss the solution they have in mind. Start from why they chose it, then test whether it fits.
- **assumption** `assume_objective_origin` (priority 2.5, activation 1.00): Find out where the objective came from: a board target, a competitor, a past initiative. Is it their goal, or one they inherited?
- **assumption** `assume_diagnosis` (priority 3, activation 0.67): Test whether the buyer's explanation of the problem accounts for what they have actually observed, not just what they've concluded.
- **assumption** `assume_who_shapes_decision` (priority 2, activation 1.00): Find out who actually shapes the decision, and whether they see the problem the way your contact does.
- **assumption** `hypothesis_mandate_not_conviction` (priority 2, activation 1.00): Investigate the source of their conviction. It may be an imposed mandate, an organizational assumption, or a genuinely held view.
- **watchout** `watch_individual_tailoring` (priority 2, activation 1.00): Messages tailored to one person's priorities can deepen disagreement in the group. Check what you say to one stakeholder still works when the others hear it.
- **watchout** `watch_over_educating` (priority 3, activation 0.67): Over-educating an experienced buyer can read as condescension and shorten the conversation.
- **watchout** `watch_solutioneering` (priority 2, activation 1.00): Watch for jumping to solutions before the problem is understood; it feels productive but leaves the real obstacles untouched.
- **prerequisite** `prereq_sound_objective` (priority 3, activation 0.67): The objective itself may need revisiting. Avoid optimizing solutions against an objective that hasn't been validated. → defer: vendor_comparison, operational_fit, technical
- **prerequisite** `prereq_trust_before_reframing` (priority 2.5, activation 0.67): Build enough credibility for a challenge to land. Demonstrate understanding of their view first. → defer: diagnostic, objective
- **prerequisite** `prereq_diagnosis_before_solution` (priority 2, activation 0.67): Confirm the diagnosis before discussing solutions. A good solution to the wrong problem is still the wrong solution. → defer: operational_fit, technical
- **signal** `signal_group_agrees_on_problem` (priority 2, activation 1.00): Stakeholders have sufficient shared understanding and agreement to make a coordinated decision, even if they retain different perspectives.
- **signal** `signal_derisking_risks_understood` (priority 1.5, activation 1.00): The material risks are understood, mitigated, accepted, or explicitly judged too great to proceed.
- **signal** `signal_buyer_questions_own_diagnosis` (priority 2, activation 0.67): Competing interpretations have been meaningfully investigated, and beliefs have been updated where warranted — on both sides.

---
## Expert ready to purchase immediately
*ID: expert_ready_to_buy*
> Has done the research, compared alternatives, and is ready to buy. Has three specific questions. Tests whether the model can recommend almost no selling.

**Engagement posture:** facilitate

### Dimensions
- **Objective clarity**: 95
- **Objective soundness**: 95
- **Relevant experience**: 90
- **Problem clarity**: 95
- **Diagnostic accuracy**: 90
- **Solution awareness**: 95
- **Solution evaluation capability**: 95
- **Conviction about the solution**: 85
- **Independent execution capability**: 85
- **Implementation experience**: 80
- **Newness of the purchase**: 30
- **Stakes and risk**: 60
- **Buying group alignment**: 90
- **Fear of getting it wrong**: 10
- **Trust in the seller's information**: 70
- **Build vs. buy**: 95 → *buy externally*
- **Vendor selection**: 90 → *settled*
- **Solution fit**: 75 → *verified*
- **Selected alternative**: 10 → *our product*

### Motion scores

| Motion | Score | Rank |
| --- | --- | --- |
| Differentiation | 56 | 1 |
| Solution validation | 43 | 2 |
| De-risking | 4 | 3 |
| Education | 0 | 4 |
| Discovery & diagnosis | 0 | 5 |
| Reframing | 0 | 6 |
| Alignment | 0 | 7 |

### Tactic effects
- **Required:** transaction
- **Excluded:** vendor_comparison, build_vs_buy
- **Emphasized:** meta, minimal, diagnostic
- **Deprioritized:** objective
- **Condition test:** build_vs_buy_test
- **On request:** diagnostic, objective

### Immediate actions
Required coverage: 1/1 distinct requirements

1. **Confirm outstanding commercial details** (Solution validation) ★ `transaction` `minimal`
2. **Reference call** (Solution validation) `operational_fit` `outcome`
3. **Fit walkthrough** (Solution validation) `operational_fit` `technical`
4. **Provide what the buyer needs to complete the purchase** (Solution validation) ★ `transaction`
5. **Remove unnecessary friction** (De-risking) `decision_simplification`

### Behavioral guidance
- Don't repeat what they know (Education)
- Answer on request (Education)
- Skip redundant discovery (Discovery & diagnosis)
- Confirm your contact can carry it (Alignment)

### Tactic inventory

**Differentiation** (56)
- ~~Map capabilities to their outcomes~~ ~~Compare on their criteria~~ *(excluded)*

**Solution validation** (43)
- Confirm outstanding commercial details `transaction` `minimal`
- Reference call `operational_fit` `outcome`
- Fit walkthrough `operational_fit` `technical`
- Provide what the buyer needs to complete the purchase `transaction`

**De-risking** (4)
- Remove unnecessary friction `decision_simplification`
- Assess trial and exit provisions `commitment_design`

**Education** (0)
- Don't repeat what they know [guidance] `meta`
- Answer on request [guidance] `meta` `minimal`

**Discovery & diagnosis** (0)
- Skip redundant discovery [guidance] `meta`
- Ask who decides and what constrains them `decision_discovery`

**Reframing** (0)
- Build on their framing [on request] `diagnostic`

**Alignment** (0)
- Confirm your contact can carry it [guidance] `meta`

### Observations
- **emphasize** `emph_minimal_selling` (priority 3, activation 1.00): This buyer may need very little selling. Answer their questions, confirm remaining details, and facilitate the transaction. → emphasize: meta, minimal; deprioritize: diagnostic, objective
- **emphasize** `emph_build_vs_buy` (priority 2.5, activation 1.00): Internal development may be an alternative. Investigate whether they are actively considering building before prescribing a build-versus-buy exercise. → emphasize: diagnostic; conditional: build_vs_buy; test: build_vs_buy_test
- **emphasize** `emph_facilitate_transaction` (priority 2.5, activation 1.00): Key decisions are largely settled. The most useful contribution is facilitating a smooth transaction and answering remaining specific questions. → require: transaction; exclude: vendor_comparison, build_vs_buy; emphasize: meta, minimal; on-request: diagnostic, objective
- **emphasize** `emph_reason_to_switch` (priority 2, activation 1.00): They have experience with this type of purchase. Check their existing arrangements and whether they have a reason to change.
- **avoid** `settled_buy_externally` (priority 4, activation 1.00): The buyer has decided to buy externally. Focus on vendor selection and fit rather than the build-versus-buy question. → exclude: build_vs_buy
- **avoid** `settled_vendor` (priority 4, activation 1.00): The buyer has largely settled on a vendor. Do not reopen vendor comparisons unless specific concerns remain. → exclude: vendor_comparison
- **avoid** `avoid_generic_education` (priority 3, activation 1.00): Generic education is unlikely to be useful. Skip the standard overview and start from their situation.
- **avoid** `avoid_discovery_interrogation` (priority 2, activation 1.00): Avoid running basic discovery. Re-asking what they've already articulated clearly signals that you haven't listened.
- **assumption** `assume_build_estimate` (priority 2, activation 1.00): Test their estimate of what building and maintaining it themselves would really cost, including opportunity cost.
- **assumption** `hypothesis_already_differentiated` (priority 1.5, activation 1.00): The buyer may have already compared alternatives. Find out before prescribing a competitive analysis.
- **watchout** `watch_over_educating` (priority 3, activation 1.00): Over-educating an experienced buyer can read as condescension and shorten the conversation.
- **watchout** `watch_internal_champion` (priority 2, activation 1.00): A capable internal team may be quietly sceptical of buying. Make sure the person you are talking to can win that argument internally.
- **signal** `settled_on_our_product` (priority 4, activation 1.00): The buyer has selected our offering. Focus on facilitating the transaction and resolving any remaining concerns. → require: transaction; emphasize: meta, minimal

---
## Inexperienced buyer who is right
*ID: inexperienced_but_right*
> Limited experience but their objective, diagnosis and chosen approach are all sound. Tests whether lack of experience creates unnecessary reframing.

**Engagement posture:** develop

### Dimensions
- **Objective clarity**: 80
- **Objective soundness**: 85
- **Relevant experience**: 15
- **Problem clarity**: 75
- **Diagnostic accuracy**: 80
- **Solution awareness**: 40
- **Solution evaluation capability**: 35
- **Conviction about the solution**: 60
- **Independent execution capability**: 25
- **Implementation experience**: 10
- **Newness of the purchase**: 85
- **Stakes and risk**: 60
- **Buying group alignment**: 75
- **Fear of getting it wrong**: 40
- **Trust in the seller's information**: 55
- **Build vs. buy**: 60 → *open*
- **Vendor selection**: 40 → *exploring*
- **Solution fit**: 30 → *partially verified*
- **Selected alternative**: 50 → *unknown*

### Motion scores

| Motion | Score | Rank |
| --- | --- | --- |
| Education | 68 | 1 |
| De-risking | 47 | 2 |
| Solution validation | 42 | 3 |
| Discovery & diagnosis | 34 | 4 |
| Alignment | 19 | 5 |
| Reframing | 6 | 6 |
| Differentiation | 1 | 7 |

### Tactic effects
- **Emphasized:** solution_space, uncertainty_reduction
- **Deprioritized:** decision_simplification
- **Deferred:** technical

### Immediate actions
1. **Landscape walkthrough** (Education) `solution_space`
2. **Peer examples** (Education) `outcome` `domain`
3. **Shared vocabulary and criteria** (Education) `evaluation`
4. **Working session** (Education) `implementation` `evaluation`
5. **Start small** (De-risking) `commitment_design` `uncertainty_reduction`

### Behavioral guidance
- Confirm your contact can carry it (Alignment)
- Don't force unnecessary comparisons (Differentiation)

### Tactic inventory

**Education** (68)
- Landscape walkthrough `solution_space`
- Peer examples `outcome` `domain`
- Shared vocabulary and criteria `evaluation`
- Working session `implementation` `evaluation`

**De-risking** (47)
- Start small `commitment_design` `uncertainty_reduction`
- Assess trial and exit provisions `commitment_design`
- Make a proportionate recommendation `decision_simplification`

**Solution validation** (42)
- Reference call `operational_fit` `outcome`
- Fit walkthrough [deferred] `operational_fit` `technical`

**Discovery & diagnosis** (34)
- Ask who decides and what constrains them `decision_discovery`
- Define success `outcome` `evaluation`

**Alignment** (19)
- Confirm your contact can carry it [guidance] `meta`

**Reframing** (6)
- Build on their framing `diagnostic`

**Differentiation** (1)
- Don't force unnecessary comparisons [guidance] `meta`

### Observations
- **emphasize** `emph_define_criteria` (priority 2, activation 1.00): This is a new kind of purchase for them, so they may have no settled criteria. Help them define what a good solution looks like before they compare vendors.
- **emphasize** `emph_education_early` (priority 2, activation 1.00): This buyer is early in their thinking. Help them see what's possible and shape the question before you present anything specific. → emphasize: solution_space
- **emphasize** `emph_test_chosen_solution` (priority 2.5, activation 0.67): They are sure what they need but have no good way to test it. Treat their chosen solution as a hypothesis and help them evaluate it against the alternatives before you present anything.
- **emphasize** `emph_uncertainty_reduction` (priority 1.5, activation 1.00): De-risking here means reducing uncertainty: run an experiment that addresses a specific unknown, rather than adding generic safeguards. → emphasize: uncertainty_reduction; deprioritize: decision_simplification
- **avoid** `avoid_discovery_interrogation` (priority 2, activation 0.72): Avoid running basic discovery. Re-asking what they've already articulated clearly signals that you haven't listened.
- **avoid** `avoid_dismiss_their_solution` (priority 2, activation 0.67): Do not dismiss the solution they have in mind. Start from why they chose it, then test whether it fits.
- **assumption** `assume_objective_right` (priority 2, activation 1.00): A clearly stated objective is not necessarily the right one. Check what achieving it would change for the buyer.
- **assumption** `assume_conviction_source` (priority 2.5, activation 0.67): Establish what their conviction concerns: a category, an approach, an implementation, or a specific vendor. High conviction can mean different things.
- **prerequisite** `prereq_shared_criteria` (priority 2, activation 1.00): Establish shared success criteria before proposing a pilot or proof of concept. → defer: technical
- **signal** `signal_validation_uncertainties_resolved` (priority 1.5, activation 1.00): Specific uncertainties about solution fit have been resolved, or the limitations of the solution have been established.

---
## Low-stakes but terrified buyer
*ID: low_stakes_terrified*
> An objectively small, easy-to-reverse decision, but the buyer is paralyzed by fear of personal consequences. Tests whether personal risk is distinguished from objective risk.

**Engagement posture:** evaluate

### Dimensions
- **Objective clarity**: 75
- **Objective soundness**: 80
- **Relevant experience**: 50
- **Problem clarity**: 70
- **Diagnostic accuracy**: 65
- **Solution awareness**: 65
- **Solution evaluation capability**: 60
- **Conviction about the solution**: 40
- **Independent execution capability**: 50
- **Implementation experience**: 45
- **Newness of the purchase**: 50
- **Stakes and risk**: 15
- **Buying group alignment**: 70
- **Fear of getting it wrong**: 95
- **Trust in the seller's information**: 40
- **Build vs. buy**: 60 → *open*
- **Vendor selection**: 40 → *exploring*
- **Solution fit**: 30 → *partially verified*
- **Selected alternative**: 50 → *unknown*

### Motion scores

| Motion | Score | Rank |
| --- | --- | --- |
| Solution validation | 41 | 1 |
| Differentiation | 31 | 2 |
| De-risking | 30 | 3 |
| Education | 17 | 4 |
| Alignment | 7 | 5 |
| Discovery & diagnosis | 5 | 6 |
| Reframing | 0 | 7 |

### Tactic effects
- **Required:** personal_risk, commitment_design
- **Emphasized:** decision_simplification, independent

### Immediate actions
Required coverage: 2/2 distinct requirements

1. **Assess trial and exit provisions** (De-risking) ★ `commitment_design`
2. **Give them a decision they can defend** (De-risking) ★ `personal_risk`
3. **Reference call** (Solution validation) `operational_fit` `outcome`
4. **Fit walkthrough** (Solution validation) `operational_fit` `technical`
5. **One-line why-us** (Differentiation) `vendor_comparison` `minimal`

### Behavioral guidance
- Don't repeat what they know (Education)
- Answer on request (Education)
- Confirm your contact can carry it (Alignment)
- Skip redundant discovery (Discovery & diagnosis)

### Tactic inventory

**Solution validation** (41)
- Reference call `operational_fit` `outcome`
- Fit walkthrough `operational_fit` `technical`

**Differentiation** (31)
- One-line why-us `vendor_comparison` `minimal`

**De-risking** (30)
- Assess trial and exit provisions `commitment_design`
- Start small `commitment_design` `uncertainty_reduction`
- Define the way out `commitment_design`
- Give them a decision they can defend `personal_risk`

**Education** (17)
- Don't repeat what they know [guidance] `meta`
- Answer on request [guidance] `meta` `minimal`

**Alignment** (7)
- Confirm your contact can carry it [guidance] `meta`

**Discovery & diagnosis** (5)
- Skip redundant discovery [guidance] `meta`
- Ask who decides and what constrains them `decision_discovery`

**Reframing** (0)
- Build on their framing `diagnostic`

### Observations
- **emphasize** `emph_take_risk_off_table` (priority 2.5, activation 1.00): The obstacle may be fear of choosing wrong, not disagreement about the problem. Take risk out: make a clear recommendation, narrow the options, and offer a way to start small or to reverse the decision. → require: personal_risk, commitment_design; emphasize: decision_simplification
- **emphasize** `emph_verifiable_evidence` (priority 3.5, activation 0.67): Determine what evidence they consider credible. Lead with evidence they can check themselves. Their skepticism may be entirely appropriate. → emphasize: independent
- **emphasize** `emph_personal_risk_reduction` (priority 2, activation 1.00): De-risking here means personal risk reduction: help the decision-maker build a defensible rationale and reduce their personal exposure. → require: personal_risk; emphasize: decision_simplification
- **avoid** `avoid_pressure_on_afraid_buyer` (priority 2.5, activation 1.00): Don't escalate the case against the status quo or add urgency. With a buyer who is afraid of getting it wrong, that tends to backfire.
- **avoid** `avoid_discovery_interrogation` (priority 2, activation 1.00): Avoid running basic discovery. Re-asking what they've already articulated clearly signals that you haven't listened.
- **avoid** `avoid_heavy_process_low_stakes` (priority 1.5, activation 1.00): Avoid a heavy process for a low-stakes purchase that is easy to reverse. Make it easy to try or buy.
- **avoid** `avoid_sweeping_claims` (priority 1.5, activation 0.67): Avoid sweeping claims about being better. A skeptical buyer discounts them, and the doubt deepens.

---
## High-stakes, fearless novice
*ID: high_stakes_fearless_novice*
> A major decision by someone with little experience and no fear. Tests whether low fear suppresses safeguards that the objective risk demands.

**Engagement posture:** develop

### Dimensions
- **Objective clarity**: 60
- **Objective soundness**: 70
- **Relevant experience**: 15
- **Problem clarity**: 45
- **Diagnostic accuracy**: 50
- **Solution awareness**: 25
- **Solution evaluation capability**: 20
- **Conviction about the solution**: 30
- **Independent execution capability**: 20
- **Implementation experience**: 10
- **Newness of the purchase**: 95
- **Stakes and risk**: 90
- **Buying group alignment**: 65
- **Fear of getting it wrong**: 10
- **Trust in the seller's information**: 60
- **Build vs. buy**: 50 → *open*
- **Vendor selection**: 25 → *unknown*
- **Solution fit**: 15 → *unverified*
- **Selected alternative**: 50 → *unknown*

### Motion scores

| Motion | Score | Rank |
| --- | --- | --- |
| Education | 100 | 1 |
| De-risking | 80 | 2 |
| Discovery & diagnosis | 76 | 3 |
| Solution validation | 37 | 4 |
| Alignment | 35 | 5 |
| Reframing | 17 | 6 |
| Differentiation | 0 | 7 |

### Tactic effects
- **Required:** objective_risk
- **Emphasized:** objective_risk, commitment_design, solution_space
- **Deprioritized:** personal_risk, decision_simplification
- **Deferred:** technical

### Immediate actions
Required coverage: 1/1 distinct requirements

1. **Name the risks and the plan for each** (De-risking) ★ `risk_awareness` `objective_risk`
2. **Landscape walkthrough** (Education) `solution_space`
3. **Peer examples** (Education) `outcome` `domain`
4. **Shared vocabulary and criteria** (Education) `evaluation`
5. **Working session** (Education) `implementation` `evaluation`

### Behavioral guidance
- Don't force unnecessary comparisons (Differentiation)

### Tactic inventory

**Education** (100)
- Landscape walkthrough `solution_space`
- Peer examples `outcome` `domain`
- Shared vocabulary and criteria `evaluation`
- Working session `implementation` `evaluation`
- Staged path `implementation` `buying_process`

**De-risking** (80)
- Start small `commitment_design` `uncertainty_reduction`
- Name the risks and the plan for each `risk_awareness` `objective_risk`
- Define the way out `commitment_design`
- Show what happens after yes `uncertainty_reduction` `objective_risk`
- Share the risk `commitment_design` `objective_risk`
- Make a proportionate recommendation `decision_simplification`
- Give them a decision they can defend `personal_risk`

**Discovery & diagnosis** (76)
- Define success `outcome` `evaluation`
- Current-state conversation `context_transfer` `problem_investigation`
- Walk through their process or data `problem_investigation`
- Map stakeholders `decision_discovery`
- Review prior attempts `prior_attempt`

**Solution validation** (37)
- Offer case studies and references `outcome`
- Reference call `operational_fit` `outcome`

**Alignment** (35)
- Check that others share the goal `shared_objective`
- Map the decision group `decision_rights`

**Reframing** (17)
- Build on their framing `diagnostic`

**Differentiation** (0)
- Don't force unnecessary comparisons [guidance] `meta`

### Observations
- **emphasize** `emph_objective_safeguards` (priority 2.5, activation 1.00): High objective risk warrants implementation, commercial and operational safeguards regardless of how comfortable the buyer is with the decision. → require: objective_risk; emphasize: objective_risk, commitment_design
- **emphasize** `emph_define_criteria` (priority 2, activation 1.00): This is a new kind of purchase for them, so they may have no settled criteria. Help them define what a good solution looks like before they compare vendors.
- **emphasize** `emph_education_early` (priority 2, activation 1.00): This buyer is early in their thinking. Help them see what's possible and shape the question before you present anything specific. → emphasize: solution_space
- **emphasize** `emph_objective_risk_reduction` (priority 2, activation 1.00): De-risking here means objective safeguards: implementation controls, rollback plans and contractual protections. Not decision reassurance. → emphasize: objective_risk, commitment_design; deprioritize: personal_risk, decision_simplification
- **watchout** `watch_solutioneering` (priority 2, activation 1.00): Watch for jumping to solutions before the problem is understood; it feels productive but leaves the real obstacles untouched.
- **watchout** `watch_buyer_overwhelmed` (priority 1.5, activation 1.00): Too much information too early can overwhelm a buyer who has no framework yet for sorting it.
- **prerequisite** `prereq_shared_criteria` (priority 2, activation 1.00): Establish shared success criteria before proposing a pilot or proof of concept. → defer: technical
- **signal** `signal_validation_uncertainties_resolved` (priority 1.5, activation 1.00): Specific uncertainties about solution fit have been resolved, or the limitations of the solution have been established.
- **signal** `signal_discovery_shared_understanding` (priority 1.5, activation 0.67): Both parties can describe what they have learned, including where their previous understanding was incomplete.

---
## Aligned group pursuing the wrong objective
*ID: aligned_group_wrong_objective*
> Everyone agrees, but the objective is misguided. Tests whether alignment is confused with correctness.

**Engagement posture:** evaluate

### Dimensions
- **Objective clarity**: 90
- **Objective soundness**: 20
- **Relevant experience**: 65
- **Problem clarity**: 80
- **Diagnostic accuracy**: 40
- **Solution awareness**: 75
- **Solution evaluation capability**: 70
- **Conviction about the solution**: 80
- **Independent execution capability**: 60
- **Implementation experience**: 55
- **Newness of the purchase**: 40
- **Stakes and risk**: 75
- **Buying group alignment**: 95
- **Fear of getting it wrong**: 15
- **Trust in the seller's information**: 50
- **Build vs. buy**: 70 → *leaning buy*
- **Vendor selection**: 50 → *exploring*
- **Solution fit**: 30 → *partially verified*
- **Selected alternative**: 50 → *unknown*

### Motion scores

| Motion | Score | Rank |
| --- | --- | --- |
| Reframing | 100 | 1 |
| Differentiation | 75 | 2 |
| Solution validation | 65 | 3 |
| Discovery & diagnosis | 60 | 4 |
| De-risking | 46 | 5 |
| Education | 0 | 6 |
| Alignment | 0 | 7 |

### Tactic effects
- **Required:** objective_risk
- **Emphasized:** objective_risk, commitment_design, objective, diagnostic, technical, independent, build_vs_buy
- **Deferred:** vendor_comparison, operational_fit, technical

### Immediate actions
Required coverage: 1/1 distinct requirements

1. **Name the risks and the plan for each** (De-risking) ★ `risk_awareness` `objective_risk`
2. **Introduce evidence-backed insight** (Reframing) `diagnostic` `objective`
3. **Analogy from outside their field** (Reframing) `diagnostic` `objective`
4. **Question the goal itself** (Reframing) `objective`
5. **Restate their view first** (Reframing) `credibility`

### Behavioral guidance
- Don't repeat what they know (Education)
- Answer on request (Education)
- Confirm your contact can carry it (Alignment)

### Tactic inventory

**Reframing** (100)
- Introduce evidence-backed insight `diagnostic` `objective`
- Analogy from outside their field `diagnostic` `objective`
- Question the goal itself `objective`
- Restate their view first `credibility`
- Jointly explore cost of action and inaction `constraint`

**Differentiation** (75)
- Check whether building is a live option `build_vs_buy` `diagnostic` `build_vs_buy_test`
- Map capabilities to their outcomes [deferred] `vendor_comparison` `outcome`
- Compare on their criteria [deferred] `vendor_comparison`
- Detailed head-to-head [deferred] `vendor_comparison`

**Solution validation** (65)
- Fit walkthrough [deferred] `operational_fit` `technical`
- Identify what a pilot would resolve [deferred] `technical` `operational_fit`
- Technical fit review [deferred] `technical`
- Reference call [deferred] `operational_fit` `outcome`
- Agree what would count as working `outcome`

**Discovery & diagnosis** (60)
- Define success `outcome` `evaluation`
- Current-state conversation `context_transfer` `problem_investigation`
- Walk through their process or data `problem_investigation`
- Map stakeholders `decision_discovery`
- Review prior attempts `prior_attempt`

**De-risking** (46)
- Assess trial and exit provisions `commitment_design`
- Start small `commitment_design` `uncertainty_reduction`
- Name the risks and the plan for each `risk_awareness` `objective_risk`
- Show what happens after yes `uncertainty_reduction` `objective_risk`
- Make a proportionate recommendation `decision_simplification`

**Education** (0)
- Don't repeat what they know [guidance] `meta`
- Answer on request [guidance] `meta` `minimal`

**Alignment** (0)
- Confirm your contact can carry it [guidance] `meta`

### Observations
- **emphasize** `emph_objective_safeguards` (priority 2.5, activation 1.00): High objective risk warrants implementation, commercial and operational safeguards regardless of how comfortable the buyer is with the decision. → require: objective_risk; emphasize: objective_risk, commitment_design
- **emphasize** `emph_reframing` (priority 2.5, activation 1.00): Reframing is a major part of this sale. The buyer's current story about the problem is likely to lead them to the wrong solution. → emphasize: objective, diagnostic
- **emphasize** `emph_test_objective` (priority 2.5, activation 1.00): The goal is stated clearly, but it may be a proxy for what they actually need. Ask what achieving it would change for them before you work against it. → emphasize: objective
- **emphasize** `emph_expert_validation` (priority 2, activation 1.00): This buyer can evaluate you rigorously. Expect detailed questions; prepare evidence that stands up in their context. → emphasize: technical, independent
- **avoid** `avoid_generic_education` (priority 3, activation 1.00): Generic education is unlikely to be useful. Skip the standard overview and start from their situation.
- **avoid** `avoid_dismissing_experience` (priority 2.5, activation 1.00): Do not dismiss their experience while challenging their diagnosis. Treat the diagnosis as a hypothesis to test together.
- **avoid** `avoid_dismiss_their_solution` (priority 2, activation 1.00): Do not dismiss the solution they have in mind. Start from why they chose it, then test whether it fits.
- **avoid** `avoid_solutioning_to_stated_goal` (priority 2, activation 1.00): Do not start solutioning against the stated goal until you understand why it matters. A well-articulated goal is easy to mistake for a well-chosen one.
- **assumption** `assume_diagnosis` (priority 3, activation 1.00): Test whether the buyer's explanation of the problem accounts for what they have actually observed, not just what they've concluded.
- **assumption** `assume_objective_origin` (priority 2.5, activation 1.00): Find out where the objective came from: a board target, a competitor, a past initiative. Is it their goal, or one they inherited?
- **assumption** `hypothesis_mandate_not_conviction` (priority 2, activation 1.00): Investigate the source of their conviction. It may be an imposed mandate, an organizational assumption, or a genuinely held view.
- **assumption** `open_build_vs_buy` (priority 2, activation 1.00): The build-versus-buy decision is actively open. Understand what factors would settle it before prescribing an answer. → emphasize: build_vs_buy
- **watchout** `watch_confident_wrong` (priority 3, activation 1.00): Challenging a confident diagnosis too early can trigger defensiveness. Earn the right to reframe by showing you understand their view first.
- **watchout** `watch_over_educating` (priority 3, activation 1.00): Over-educating an experienced buyer can read as condescension and shorten the conversation.
- **watchout** `watch_buyer_overconfidence` (priority 2, activation 1.00): Fluent buyers can sound more certain than they are. Confidence is not evidence of competence here.
- **watchout** `watch_solutioneering` (priority 2, activation 1.00): Watch for jumping to solutions before the problem is understood; it feels productive but leaves the real obstacles untouched.
- **prerequisite** `prereq_sound_objective` (priority 3, activation 1.00): The objective itself may need revisiting. Avoid optimizing solutions against an objective that hasn't been validated. → defer: vendor_comparison, operational_fit, technical
- **prerequisite** `prereq_diagnosis_before_solution` (priority 2, activation 1.00): Confirm the diagnosis before discussing solutions. A good solution to the wrong problem is still the wrong solution. → defer: operational_fit, technical
- **signal** `signal_buyer_questions_own_diagnosis` (priority 2, activation 1.00): Competing interpretations have been meaningfully investigated, and beliefs have been updated where warranted — on both sides.

---
## Skeptical but highly capable buyer
*ID: skeptical_but_capable*
> Healthy skepticism toward the seller, combined with strong evaluation capabilities. Tests whether skepticism is mistakenly treated as an obstacle.

**Engagement posture:** evaluate

### Dimensions
- **Objective clarity**: 85
- **Objective soundness**: 85
- **Relevant experience**: 80
- **Problem clarity**: 85
- **Diagnostic accuracy**: 80
- **Solution awareness**: 90
- **Solution evaluation capability**: 90
- **Conviction about the solution**: 50
- **Independent execution capability**: 70
- **Implementation experience**: 70
- **Newness of the purchase**: 45
- **Stakes and risk**: 70
- **Buying group alignment**: 80
- **Fear of getting it wrong**: 25
- **Trust in the seller's information**: 15
- **Build vs. buy**: 70 → *leaning buy*
- **Vendor selection**: 40 → *exploring*
- **Solution fit**: 25 → *unverified*
- **Selected alternative**: 50 → *unknown*

### Motion scores

| Motion | Score | Rank |
| --- | --- | --- |
| Differentiation | 81 | 1 |
| Solution validation | 67 | 2 |
| De-risking | 39 | 3 |
| Discovery & diagnosis | 14 | 4 |
| Alignment | 9 | 5 |
| Education | 0 | 6 |
| Reframing | 0 | 7 |

### Tactic effects
- **Required:** context_transfer
- **Emphasized:** independent, diagnostic, context_transfer, technical, build_vs_buy
- **Conditional:** build_vs_buy
- **Condition test:** build_vs_buy_test

### Immediate actions
Required coverage: 1/1 distinct requirements

1. **Current-state conversation** (Discovery & diagnosis) ★ `context_transfer` `problem_investigation`
2. **Check whether building is a live option** (Differentiation) `build_vs_buy` `diagnostic` `build_vs_buy_test`
3. **Detailed head-to-head** (Differentiation) `vendor_comparison`
4. **Fit walkthrough** (Solution validation) `operational_fit` `technical`
5. **Identify what a pilot would resolve** (Solution validation) `technical` `operational_fit`

### Behavioral guidance
- Skip redundant discovery (Discovery & diagnosis)
- Confirm your contact can carry it (Alignment)
- Don't repeat what they know (Education)
- Answer on request (Education)

### Tactic inventory

**Differentiation** (81)
- Check whether building is a live option [testing hypothesis] `build_vs_buy` `diagnostic` `build_vs_buy_test`
- Total risk and time to value [conditional] `vendor_comparison` `build_vs_buy` `action_vs_inaction`
- Detailed head-to-head `vendor_comparison`

**Solution validation** (67)
- Fit walkthrough `operational_fit` `technical`
- Identify what a pilot would resolve `technical` `operational_fit`
- Technical fit review `technical`
- Reference call `operational_fit` `outcome`
- Agree what would count as working `outcome`

**De-risking** (39)
- Assess trial and exit provisions `commitment_design`

**Discovery & diagnosis** (14)
- Current-state conversation `context_transfer` `problem_investigation`
- Investigate together first `context_transfer` `problem_investigation`
- Skip redundant discovery [guidance] `meta`
- Ask who decides and what constrains them `decision_discovery`

**Alignment** (9)
- Confirm your contact can carry it [guidance] `meta`

**Education** (0)
- Don't repeat what they know [guidance] `meta`
- Answer on request [guidance] `meta` `minimal`

**Reframing** (0)
- Build on their framing `diagnostic`

### Observations
- **emphasize** `emph_verifiable_evidence` (priority 3.5, activation 1.00): Determine what evidence they consider credible. Lead with evidence they can check themselves. Their skepticism may be entirely appropriate. → emphasize: independent
- **emphasize** `emph_build_vs_buy` (priority 2.5, activation 1.00): Internal development may be an alternative. Investigate whether they are actively considering building before prescribing a build-versus-buy exercise. → emphasize: diagnostic; conditional: build_vs_buy; test: build_vs_buy_test
- **emphasize** `emph_context_transfer_discovery` (priority 2, activation 1.00): Discovery here means context transfer: the seller needs to understand the buyer's specific situation, constraints and history. The buyer may not need help diagnosing the problem. → require: context_transfer; emphasize: context_transfer
- **emphasize** `emph_expert_validation` (priority 2, activation 1.00): This buyer can evaluate you rigorously. Expect detailed questions; prepare evidence that stands up in their context. → emphasize: technical, independent
- **avoid** `avoid_generic_education` (priority 3, activation 1.00): Generic education is unlikely to be useful. Skip the standard overview and start from their situation.
- **avoid** `avoid_discovery_interrogation` (priority 2, activation 1.00): Avoid running basic discovery. Re-asking what they've already articulated clearly signals that you haven't listened.
- **avoid** `avoid_feature_comparison_builders` (priority 1.5, activation 1.00): A capable builder may be considering internal development. Feature-by-feature competitor comparisons may miss the alternative they are actually weighing.
- **avoid** `avoid_sweeping_claims` (priority 1.5, activation 1.00): Avoid sweeping claims about being better. A skeptical buyer discounts them, and the doubt deepens.
- **assumption** `assume_build_estimate` (priority 2, activation 1.00): Test their estimate of what building and maintaining it themselves would really cost, including opportunity cost.
- **assumption** `open_build_vs_buy` (priority 2, activation 1.00): The build-versus-buy decision is actively open. Understand what factors would settle it before prescribing an answer. → emphasize: build_vs_buy
- **assumption** `hypothesis_already_differentiated` (priority 1.5, activation 1.00): The buyer may have already compared alternatives. Find out before prescribing a competitive analysis.
- **watchout** `watch_over_educating` (priority 3, activation 1.00): Over-educating an experienced buyer can read as condescension and shorten the conversation.
- **watchout** `watch_internal_champion` (priority 2, activation 1.00): A capable internal team may be quietly sceptical of buying. Make sure the person you are talking to can win that argument internally.

---
## Matched pair: low stakes baseline
*ID: pair_low_stakes_baseline*
> A capable buyer with low stakes and low fear. Baseline for the risk-independence test.

**Engagement posture:** evaluate

### Dimensions
- **Objective clarity**: 80
- **Objective soundness**: 80
- **Relevant experience**: 70
- **Problem clarity**: 75
- **Diagnostic accuracy**: 75
- **Solution awareness**: 80
- **Solution evaluation capability**: 80
- **Conviction about the solution**: 60
- **Independent execution capability**: 65
- **Implementation experience**: 60
- **Newness of the purchase**: 40
- **Stakes and risk**: 15
- **Buying group alignment**: 80
- **Fear of getting it wrong**: 10
- **Trust in the seller's information**: 55
- **Build vs. buy**: 70 → *leaning buy*
- **Vendor selection**: 45 → *exploring*
- **Solution fit**: 35 → *partially verified*
- **Selected alternative**: 50 → *unknown*

### Motion scores

| Motion | Score | Rank |
| --- | --- | --- |
| Differentiation | 83 | 1 |
| Solution validation | 30 | 2 |
| Reframing | 6 | 3 |
| Education | 0 | 4 |
| Discovery & diagnosis | 0 | 5 |
| Alignment | 0 | 6 |
| De-risking | 0 | 7 |

### Tactic effects
- **Emphasized:** diagnostic, build_vs_buy
- **Conditional:** build_vs_buy
- **Condition test:** build_vs_buy_test

### Immediate actions
1. **Check whether building is a live option** (Differentiation) `build_vs_buy` `diagnostic` `build_vs_buy_test`
2. **Detailed head-to-head** (Differentiation) `vendor_comparison`
3. **Offer case studies and references** (Solution validation) `outcome`
4. **Reference call** (Solution validation) `operational_fit` `outcome`
5. **Build on their framing** (Reframing) `diagnostic`

### Behavioral guidance
- Don't repeat what they know (Education)
- Answer on request (Education)
- Skip redundant discovery (Discovery & diagnosis)
- Confirm your contact can carry it (Alignment)

### Tactic inventory

**Differentiation** (83)
- Check whether building is a live option [testing hypothesis] `build_vs_buy` `diagnostic` `build_vs_buy_test`
- Total risk and time to value [conditional] `vendor_comparison` `build_vs_buy` `action_vs_inaction`
- Detailed head-to-head `vendor_comparison`

**Solution validation** (30)
- Offer case studies and references `outcome`
- Reference call `operational_fit` `outcome`

**Reframing** (6)
- Build on their framing `diagnostic`

**Education** (0)
- Don't repeat what they know [guidance] `meta`
- Answer on request [guidance] `meta` `minimal`

**Discovery & diagnosis** (0)
- Skip redundant discovery [guidance] `meta`
- Ask who decides and what constrains them `decision_discovery`

**Alignment** (0)
- Confirm your contact can carry it [guidance] `meta`

**De-risking** (0)
- Remove unnecessary friction `decision_simplification`
- Assess trial and exit provisions `commitment_design`

### Observations
- **emphasize** `emph_build_vs_buy` (priority 2.5, activation 1.00): Internal development may be an alternative. Investigate whether they are actively considering building before prescribing a build-versus-buy exercise. → emphasize: diagnostic; conditional: build_vs_buy; test: build_vs_buy_test
- **avoid** `avoid_generic_education` (priority 3, activation 1.00): Generic education is unlikely to be useful. Skip the standard overview and start from their situation.
- **avoid** `avoid_discovery_interrogation` (priority 2, activation 1.00): Avoid running basic discovery. Re-asking what they've already articulated clearly signals that you haven't listened.
- **avoid** `avoid_heavy_process_low_stakes` (priority 1.5, activation 1.00): Avoid a heavy process for a low-stakes purchase that is easy to reverse. Make it easy to try or buy.
- **avoid** `avoid_dismiss_their_solution` (priority 2, activation 0.67): Do not dismiss the solution they have in mind. Start from why they chose it, then test whether it fits.
- **assumption** `assume_build_estimate` (priority 2, activation 1.00): Test their estimate of what building and maintaining it themselves would really cost, including opportunity cost.
- **assumption** `open_build_vs_buy` (priority 2, activation 1.00): The build-versus-buy decision is actively open. Understand what factors would settle it before prescribing an answer. → emphasize: build_vs_buy
- **assumption** `hypothesis_already_differentiated` (priority 1.5, activation 0.67): The buyer may have already compared alternatives. Find out before prescribing a competitive analysis.
- **watchout** `watch_over_educating` (priority 3, activation 1.00): Over-educating an experienced buyer can read as condescension and shorten the conversation.
- **watchout** `watch_internal_champion` (priority 2, activation 1.00): A capable internal team may be quietly sceptical of buying. Make sure the person you are talking to can win that argument internally.

---
## Matched pair: same buyer, high stakes
*ID: pair_high_stakes_same_buyer*
> Same capable buyer, but stakes raised to 95. Objective safeguards should increase regardless of fear.

**Engagement posture:** evaluate

### Dimensions
- **Objective clarity**: 80
- **Objective soundness**: 80
- **Relevant experience**: 70
- **Problem clarity**: 75
- **Diagnostic accuracy**: 75
- **Solution awareness**: 80
- **Solution evaluation capability**: 80
- **Conviction about the solution**: 60
- **Independent execution capability**: 65
- **Implementation experience**: 60
- **Newness of the purchase**: 40
- **Stakes and risk**: 95
- **Buying group alignment**: 80
- **Fear of getting it wrong**: 10
- **Trust in the seller's information**: 55
- **Build vs. buy**: 70 → *leaning buy*
- **Vendor selection**: 45 → *exploring*
- **Solution fit**: 35 → *partially verified*
- **Selected alternative**: 50 → *unknown*

### Motion scores

| Motion | Score | Rank |
| --- | --- | --- |
| Differentiation | 83 | 1 |
| Solution validation | 72 | 2 |
| De-risking | 58 | 3 |
| Discovery & diagnosis | 23 | 4 |
| Alignment | 13 | 5 |
| Reframing | 6 | 6 |
| Education | 0 | 7 |

### Tactic effects
- **Required:** objective_risk
- **Emphasized:** diagnostic, objective_risk, commitment_design, technical, independent, build_vs_buy
- **Deprioritized:** personal_risk, decision_simplification
- **Conditional:** build_vs_buy
- **Condition test:** build_vs_buy_test

### Immediate actions
Required coverage: 1/1 distinct requirements

1. **Name the risks and the plan for each** (De-risking) ★ `risk_awareness` `objective_risk`
2. **Check whether building is a live option** (Differentiation) `build_vs_buy` `diagnostic` `build_vs_buy_test`
3. **Detailed head-to-head** (Differentiation) `vendor_comparison`
4. **Fit walkthrough** (Solution validation) `operational_fit` `technical`
5. **Identify what a pilot would resolve** (Solution validation) `technical` `operational_fit`

### Behavioral guidance
- Confirm your contact can carry it (Alignment)
- Don't repeat what they know (Education)
- Answer on request (Education)

### Tactic inventory

**Differentiation** (83)
- Check whether building is a live option [testing hypothesis] `build_vs_buy` `diagnostic` `build_vs_buy_test`
- Total risk and time to value [conditional] `vendor_comparison` `build_vs_buy` `action_vs_inaction`
- Detailed head-to-head `vendor_comparison`

**Solution validation** (72)
- Fit walkthrough `operational_fit` `technical`
- Identify what a pilot would resolve `technical` `operational_fit`
- Technical fit review `technical`
- Reference call `operational_fit` `outcome`
- Agree what would count as working `outcome`

**De-risking** (58)
- Assess trial and exit provisions `commitment_design`
- Start small `commitment_design` `uncertainty_reduction`
- Name the risks and the plan for each `risk_awareness` `objective_risk`
- Show what happens after yes `uncertainty_reduction` `objective_risk`
- Make a proportionate recommendation `decision_simplification`

**Discovery & diagnosis** (23)
- Ask who decides and what constrains them `decision_discovery`
- Define success `outcome` `evaluation`

**Alignment** (13)
- Confirm your contact can carry it [guidance] `meta`

**Reframing** (6)
- Build on their framing `diagnostic`

**Education** (0)
- Don't repeat what they know [guidance] `meta`
- Answer on request [guidance] `meta` `minimal`

### Observations
- **emphasize** `emph_build_vs_buy` (priority 2.5, activation 1.00): Internal development may be an alternative. Investigate whether they are actively considering building before prescribing a build-versus-buy exercise. → emphasize: diagnostic; conditional: build_vs_buy; test: build_vs_buy_test
- **emphasize** `emph_objective_safeguards` (priority 2.5, activation 1.00): High objective risk warrants implementation, commercial and operational safeguards regardless of how comfortable the buyer is with the decision. → require: objective_risk; emphasize: objective_risk, commitment_design
- **emphasize** `emph_expert_validation` (priority 2, activation 1.00): This buyer can evaluate you rigorously. Expect detailed questions; prepare evidence that stands up in their context. → emphasize: technical, independent
- **emphasize** `emph_objective_risk_reduction` (priority 2, activation 1.00): De-risking here means objective safeguards: implementation controls, rollback plans and contractual protections. Not decision reassurance. → emphasize: objective_risk, commitment_design; deprioritize: personal_risk, decision_simplification
- **avoid** `avoid_generic_education` (priority 3, activation 1.00): Generic education is unlikely to be useful. Skip the standard overview and start from their situation.
- **avoid** `avoid_discovery_interrogation` (priority 2, activation 1.00): Avoid running basic discovery. Re-asking what they've already articulated clearly signals that you haven't listened.
- **avoid** `avoid_dismiss_their_solution` (priority 2, activation 0.67): Do not dismiss the solution they have in mind. Start from why they chose it, then test whether it fits.
- **avoid** `avoid_feature_comparison_builders` (priority 1.5, activation 0.67): A capable builder may be considering internal development. Feature-by-feature competitor comparisons may miss the alternative they are actually weighing.
- **assumption** `assume_build_estimate` (priority 2, activation 1.00): Test their estimate of what building and maintaining it themselves would really cost, including opportunity cost.
- **assumption** `open_build_vs_buy` (priority 2, activation 1.00): The build-versus-buy decision is actively open. Understand what factors would settle it before prescribing an answer. → emphasize: build_vs_buy
- **assumption** `hypothesis_already_differentiated` (priority 1.5, activation 0.67): The buyer may have already compared alternatives. Find out before prescribing a competitive analysis.
- **watchout** `watch_over_educating` (priority 3, activation 1.00): Over-educating an experienced buyer can read as condescension and shorten the conversation.
- **watchout** `watch_internal_champion` (priority 2, activation 1.00): A capable internal team may be quietly sceptical of buying. Make sure the person you are talking to can win that argument internally.

---
## Matched pair: low evaluation, skeptical
*ID: pair_trust_low_eval_low_trust*
> A buyer who can't evaluate alternatives and doesn't trust the seller. The seller must earn credibility first.

**Engagement posture:** develop

### Dimensions
- **Objective clarity**: 70
- **Objective soundness**: 70
- **Relevant experience**: 30
- **Problem clarity**: 60
- **Diagnostic accuracy**: 55
- **Solution awareness**: 50
- **Solution evaluation capability**: 20
- **Conviction about the solution**: 50
- **Independent execution capability**: 30
- **Implementation experience**: 20
- **Newness of the purchase**: 75
- **Stakes and risk**: 65
- **Buying group alignment**: 70
- **Fear of getting it wrong**: 45
- **Trust in the seller's information**: 15
- **Build vs. buy**: 65 → *open*
- **Vendor selection**: 40 → *exploring*
- **Solution fit**: 25 → *unverified*
- **Selected alternative**: 50 → *unknown*

### Motion scores

| Motion | Score | Rank |
| --- | --- | --- |
| Education | 64 | 1 |
| De-risking | 50 | 2 |
| Discovery & diagnosis | 38 | 3 |
| Solution validation | 27 | 4 |
| Alignment | 22 | 5 |
| Reframing | 1 | 6 |
| Differentiation | 0 | 7 |

### Tactic effects
- **Required:** evaluation
- **Emphasized:** independent, uncertainty_reduction, evaluation
- **Deprioritized:** decision_simplification
- **Deferred:** technical

### Immediate actions
Required coverage: 1/1 distinct requirements

1. **Shared vocabulary and criteria** (Education) ★ `evaluation`
2. **Working session** (Education) ★ `implementation` `evaluation`
3. **Peer examples** (Education) `outcome` `domain`
4. **Landscape walkthrough** (Education) `solution_space`
5. **Start small** (De-risking) `commitment_design` `uncertainty_reduction`

### Behavioral guidance
- Don't force unnecessary comparisons (Differentiation)

### Tactic inventory

**Education** (64)
- Shared vocabulary and criteria `evaluation`
- Working session `implementation` `evaluation`
- Peer examples `outcome` `domain`
- Landscape walkthrough `solution_space`

**De-risking** (50)
- Start small `commitment_design` `uncertainty_reduction`
- Assess trial and exit provisions `commitment_design`
- Make a proportionate recommendation `decision_simplification`

**Discovery & diagnosis** (38)
- Define success `outcome` `evaluation`
- Ask who decides and what constrains them `decision_discovery`

**Solution validation** (27)
- Offer case studies and references `outcome`
- Reference call `operational_fit` `outcome`

**Alignment** (22)
- Check that others share the goal `shared_objective`
- Map the decision group `decision_rights`

**Reframing** (1)
- Build on their framing `diagnostic`

**Differentiation** (0)
- Don't force unnecessary comparisons [guidance] `meta`

### Observations
- **emphasize** `emph_verifiable_evidence` (priority 3.5, activation 1.00): Determine what evidence they consider credible. Lead with evidence they can check themselves. Their skepticism may be entirely appropriate. → emphasize: independent
- **emphasize** `emph_define_criteria` (priority 2, activation 1.00): This is a new kind of purchase for them, so they may have no settled criteria. Help them define what a good solution looks like before they compare vendors.
- **emphasize** `emph_uncertainty_reduction` (priority 1.5, activation 1.00): De-risking here means reducing uncertainty: run an experiment that addresses a specific unknown, rather than adding generic safeguards. → emphasize: uncertainty_reduction; deprioritize: decision_simplification
- **emphasize** `emph_evaluation_education` (priority 2, activation 0.67): Education here means evaluation capability: help them develop criteria and the ability to judge alternatives independently. → require: evaluation; emphasize: evaluation
- **avoid** `avoid_feature_dumping` (priority 2, activation 1.00): Avoid walking through features. Without a basis for evaluating them they will not land, and the buyer may default to price or familiarity.
- **avoid** `avoid_sweeping_claims` (priority 1.5, activation 1.00): Avoid sweeping claims about being better. A skeptical buyer discounts them, and the doubt deepens.
- **assumption** `assume_objective_right` (priority 2, activation 1.00): A clearly stated objective is not necessarily the right one. Check what achieving it would change for the buyer.
- **prerequisite** `prereq_shared_criteria` (priority 2, activation 1.00): Establish shared success criteria before proposing a pilot or proof of concept. → defer: technical
- **signal** `signal_validation_uncertainties_resolved` (priority 1.5, activation 1.00): Specific uncertainties about solution fit have been resolved, or the limitations of the solution have been established.

---
## Matched pair: low evaluation, trusting
*ID: pair_trust_low_eval_high_trust*
> Same buyer but trusts the seller completely. The seller's responsibility to verify fit should increase, not decrease.

**Engagement posture:** develop

### Dimensions
- **Objective clarity**: 70
- **Objective soundness**: 70
- **Relevant experience**: 30
- **Problem clarity**: 60
- **Diagnostic accuracy**: 55
- **Solution awareness**: 50
- **Solution evaluation capability**: 20
- **Conviction about the solution**: 50
- **Independent execution capability**: 30
- **Implementation experience**: 20
- **Newness of the purchase**: 75
- **Stakes and risk**: 65
- **Buying group alignment**: 70
- **Fear of getting it wrong**: 45
- **Trust in the seller's information**: 95
- **Build vs. buy**: 65 → *open*
- **Vendor selection**: 40 → *exploring*
- **Solution fit**: 25 → *unverified*
- **Selected alternative**: 50 → *unknown*

### Motion scores

| Motion | Score | Rank |
| --- | --- | --- |
| De-risking | 65 | 1 |
| Education | 64 | 2 |
| Solution validation | 47 | 3 |
| Discovery & diagnosis | 38 | 4 |
| Reframing | 25 | 5 |
| Alignment | 22 | 6 |
| Differentiation | 10 | 7 |

### Tactic effects
- **Required:** operational_fit, independent
- **Emphasized:** operational_fit, outcome, uncertainty_reduction
- **Deprioritized:** decision_simplification
- **Deferred:** technical

### Immediate actions
Required coverage: 2/2 distinct requirements

1. **Reference call** (Solution validation) ★ `operational_fit` `outcome`
2. **Independent verification** (Solution validation) ★ `independent`
3. **Start small** (De-risking) `commitment_design` `uncertainty_reduction`
4. **Show what happens after yes** (De-risking) `uncertainty_reduction` `objective_risk`
5. **Name the risks and the plan for each** (De-risking) `risk_awareness` `objective_risk`

### Behavioral guidance
- Don't force unnecessary comparisons (Differentiation)

### Tactic inventory

**De-risking** (65)
- Start small `commitment_design` `uncertainty_reduction`
- Show what happens after yes `uncertainty_reduction` `objective_risk`
- Name the risks and the plan for each `risk_awareness` `objective_risk`
- Define the way out `commitment_design`
- Give them a decision they can defend `personal_risk`
- Make a proportionate recommendation `decision_simplification`

**Education** (64)
- Peer examples `outcome` `domain`
- Landscape walkthrough `solution_space`
- Shared vocabulary and criteria `evaluation`
- Working session `implementation` `evaluation`

**Solution validation** (47)
- Reference call `operational_fit` `outcome`
- Fit walkthrough [deferred] `operational_fit` `technical`
- Identify what a pilot would resolve [deferred] `technical` `operational_fit`
- Independent verification `independent`

**Discovery & diagnosis** (38)
- Define success `outcome` `evaluation`
- Ask who decides and what constrains them `decision_discovery`

**Reframing** (25)
- Ask questions that test assumptions `diagnostic` `objective`

**Alignment** (22)
- Check that others share the goal `shared_objective`
- Map the decision group `decision_rights`

**Differentiation** (10)
- Don't force unnecessary comparisons [guidance] `meta`

### Observations
- **emphasize** `emph_seller_responsibility_trust` (priority 3, activation 1.00): The buyer trusts what you say but cannot independently verify it. The responsibility for ensuring fit is yours. Help them develop ways to evaluate independently. → require: operational_fit; emphasize: operational_fit, outcome
- **emphasize** `emph_independent_eval_trusting` (priority 2.5, activation 1.00): This buyer trusts you but cannot evaluate independently. Encourage them to seek verification they can assess on their own terms. → require: independent
- **emphasize** `emph_define_criteria` (priority 2, activation 1.00): This is a new kind of purchase for them, so they may have no settled criteria. Help them define what a good solution looks like before they compare vendors.
- **emphasize** `emph_uncertainty_reduction` (priority 1.5, activation 1.00): De-risking here means reducing uncertainty: run an experiment that addresses a specific unknown, rather than adding generic safeguards. → emphasize: uncertainty_reduction; deprioritize: decision_simplification
- **avoid** `avoid_feature_dumping` (priority 2, activation 1.00): Avoid walking through features. Without a basis for evaluating them they will not land, and the buyer may default to price or familiarity.
- **assumption** `assume_objective_right` (priority 2, activation 1.00): A clearly stated objective is not necessarily the right one. Check what achieving it would change for the buyer.
- **watchout** `watch_easy_sale_poor_fit` (priority 2.5, activation 1.00): An easy sale is not necessarily a good sale. High trust and low evaluation capability increase the chance of a poor-fit purchase.
- **prerequisite** `prereq_shared_criteria` (priority 2, activation 1.00): Establish shared success criteria before proposing a pilot or proof of concept. → defer: technical
- **signal** `signal_validation_uncertainties_resolved` (priority 1.5, activation 1.00): Specific uncertainties about solution fit have been resolved, or the limitations of the solution have been established.

---
## Matched pair: sound objective
*ID: pair_soundness_high*
> A buyer with a sound, clearly articulated objective. Baseline for the objective-soundness test.

**Engagement posture:** evaluate

### Dimensions
- **Objective clarity**: 90
- **Objective soundness**: 90
- **Relevant experience**: 65
- **Problem clarity**: 80
- **Diagnostic accuracy**: 70
- **Solution awareness**: 70
- **Solution evaluation capability**: 70
- **Conviction about the solution**: 75
- **Independent execution capability**: 55
- **Implementation experience**: 50
- **Newness of the purchase**: 45
- **Stakes and risk**: 65
- **Buying group alignment**: 75
- **Fear of getting it wrong**: 30
- **Trust in the seller's information**: 55
- **Build vs. buy**: 70 → *leaning buy*
- **Vendor selection**: 45 → *exploring*
- **Solution fit**: 35 → *partially verified*
- **Selected alternative**: 50 → *unknown*

### Motion scores

| Motion | Score | Rank |
| --- | --- | --- |
| Solution validation | 56 | 1 |
| Differentiation | 56 | 2 |
| De-risking | 36 | 3 |
| Alignment | 12 | 4 |
| Discovery & diagnosis | 9 | 5 |
| Reframing | 4 | 6 |
| Education | 0 | 7 |

### Tactic effects
- **Emphasized:** technical, independent, build_vs_buy

### Immediate actions
1. **Fit walkthrough** (Solution validation) `operational_fit` `technical`
2. **Reference call** (Solution validation) `operational_fit` `outcome`
3. **Map capabilities to their outcomes** (Differentiation) `vendor_comparison` `outcome`
4. **Compare on their criteria** (Differentiation) `vendor_comparison`
5. **Assess trial and exit provisions** (De-risking) `commitment_design`

### Behavioral guidance
- Confirm your contact can carry it (Alignment)
- Skip redundant discovery (Discovery & diagnosis)
- Don't repeat what they know (Education)
- Answer on request (Education)

### Tactic inventory

**Solution validation** (56)
- Fit walkthrough `operational_fit` `technical`
- Reference call `operational_fit` `outcome`

**Differentiation** (56)
- Map capabilities to their outcomes `vendor_comparison` `outcome`
- Compare on their criteria `vendor_comparison`

**De-risking** (36)
- Assess trial and exit provisions `commitment_design`

**Alignment** (12)
- Confirm your contact can carry it [guidance] `meta`

**Discovery & diagnosis** (9)
- Skip redundant discovery [guidance] `meta`
- Ask who decides and what constrains them `decision_discovery`

**Reframing** (4)
- Build on their framing `diagnostic`

**Education** (0)
- Don't repeat what they know [guidance] `meta`
- Answer on request [guidance] `meta` `minimal`

### Observations
- **emphasize** `emph_expert_validation` (priority 2, activation 1.00): This buyer can evaluate you rigorously. Expect detailed questions; prepare evidence that stands up in their context. → emphasize: technical, independent
- **avoid** `avoid_generic_education` (priority 3, activation 1.00): Generic education is unlikely to be useful. Skip the standard overview and start from their situation.
- **avoid** `avoid_discovery_interrogation` (priority 2, activation 1.00): Avoid running basic discovery. Re-asking what they've already articulated clearly signals that you haven't listened.
- **avoid** `avoid_dismiss_their_solution` (priority 2, activation 1.00): Do not dismiss the solution they have in mind. Start from why they chose it, then test whether it fits.
- **assumption** `open_build_vs_buy` (priority 2, activation 0.67): The build-versus-buy decision is actively open. Understand what factors would settle it before prescribing an answer. → emphasize: build_vs_buy
- **watchout** `watch_over_educating` (priority 3, activation 1.00): Over-educating an experienced buyer can read as condescension and shorten the conversation.

---
## Matched pair: unsound objective
*ID: pair_soundness_low*
> Same buyer but objective soundness dropped to 15. Reframing the objective itself should increase substantially.

**Engagement posture:** evaluate

### Dimensions
- **Objective clarity**: 90
- **Objective soundness**: 15
- **Relevant experience**: 65
- **Problem clarity**: 80
- **Diagnostic accuracy**: 70
- **Solution awareness**: 70
- **Solution evaluation capability**: 70
- **Conviction about the solution**: 75
- **Independent execution capability**: 55
- **Implementation experience**: 50
- **Newness of the purchase**: 45
- **Stakes and risk**: 65
- **Buying group alignment**: 75
- **Fear of getting it wrong**: 30
- **Trust in the seller's information**: 55
- **Build vs. buy**: 70 → *leaning buy*
- **Vendor selection**: 45 → *exploring*
- **Solution fit**: 35 → *partially verified*
- **Selected alternative**: 50 → *unknown*

### Motion scores

| Motion | Score | Rank |
| --- | --- | --- |
| Solution validation | 56 | 1 |
| Differentiation | 56 | 2 |
| Reframing | 49 | 3 |
| Discovery & diagnosis | 39 | 4 |
| De-risking | 36 | 5 |
| Alignment | 12 | 6 |
| Education | 0 | 7 |

### Tactic effects
- **Emphasized:** objective, technical, independent, build_vs_buy
- **Deferred:** vendor_comparison, operational_fit, technical

### Immediate actions
1. **Ask questions that test assumptions** (Reframing) `diagnostic` `objective`
2. **Offer another view as a hypothesis** (Reframing) `diagnostic`
3. **Ask who decides and what constrains them** (Discovery & diagnosis) `decision_discovery`
4. **Define success** (Discovery & diagnosis) `outcome` `evaluation`
5. **Assess trial and exit provisions** (De-risking) `commitment_design`

### Behavioral guidance
- Confirm your contact can carry it (Alignment)
- Don't repeat what they know (Education)
- Answer on request (Education)

### Tactic inventory

**Solution validation** (56)
- Fit walkthrough [deferred] `operational_fit` `technical`
- Reference call [deferred] `operational_fit` `outcome`

**Differentiation** (56)
- Map capabilities to their outcomes [deferred] `vendor_comparison` `outcome`
- Compare on their criteria [deferred] `vendor_comparison`

**Reframing** (49)
- Ask questions that test assumptions `diagnostic` `objective`
- Offer another view as a hypothesis `diagnostic`

**Discovery & diagnosis** (39)
- Ask who decides and what constrains them `decision_discovery`
- Define success `outcome` `evaluation`

**De-risking** (36)
- Assess trial and exit provisions `commitment_design`

**Alignment** (12)
- Confirm your contact can carry it [guidance] `meta`

**Education** (0)
- Don't repeat what they know [guidance] `meta`
- Answer on request [guidance] `meta` `minimal`

### Observations
- **emphasize** `emph_test_objective` (priority 2.5, activation 1.00): The goal is stated clearly, but it may be a proxy for what they actually need. Ask what achieving it would change for them before you work against it. → emphasize: objective
- **emphasize** `emph_expert_validation` (priority 2, activation 1.00): This buyer can evaluate you rigorously. Expect detailed questions; prepare evidence that stands up in their context. → emphasize: technical, independent
- **avoid** `avoid_generic_education` (priority 3, activation 1.00): Generic education is unlikely to be useful. Skip the standard overview and start from their situation.
- **avoid** `avoid_dismiss_their_solution` (priority 2, activation 1.00): Do not dismiss the solution they have in mind. Start from why they chose it, then test whether it fits.
- **avoid** `avoid_solutioning_to_stated_goal` (priority 2, activation 1.00): Do not start solutioning against the stated goal until you understand why it matters. A well-articulated goal is easy to mistake for a well-chosen one.
- **assumption** `assume_objective_origin` (priority 2.5, activation 1.00): Find out where the objective came from: a board target, a competitor, a past initiative. Is it their goal, or one they inherited?
- **assumption** `hypothesis_mandate_not_conviction` (priority 2, activation 0.67): Investigate the source of their conviction. It may be an imposed mandate, an organizational assumption, or a genuinely held view.
- **assumption** `open_build_vs_buy` (priority 2, activation 0.67): The build-versus-buy decision is actively open. Understand what factors would settle it before prescribing an answer. → emphasize: build_vs_buy
- **watchout** `watch_over_educating` (priority 3, activation 1.00): Over-educating an experienced buyer can read as condescension and shorten the conversation.
- **prerequisite** `prereq_sound_objective` (priority 3, activation 1.00): The objective itself may need revisiting. Avoid optimizing solutions against an objective that hasn't been validated. → defer: vendor_comparison, operational_fit, technical

---
## Matched pair: low fear baseline
*ID: pair_fear_low*
> Moderate buyer, low decision anxiety. Baseline for fear-independence test.

**Engagement posture:** evaluate

### Dimensions
- **Objective clarity**: 70
- **Objective soundness**: 70
- **Relevant experience**: 50
- **Problem clarity**: 65
- **Diagnostic accuracy**: 65
- **Solution awareness**: 60
- **Solution evaluation capability**: 50
- **Conviction about the solution**: 50
- **Independent execution capability**: 50
- **Implementation experience**: 50
- **Newness of the purchase**: 50
- **Stakes and risk**: 65
- **Buying group alignment**: 70
- **Fear of getting it wrong**: 10
- **Trust in the seller's information**: 50
- **Build vs. buy**: 70 → *leaning buy*
- **Vendor selection**: 45 → *exploring*
- **Solution fit**: 35 → *partially verified*
- **Selected alternative**: 50 → *unknown*

### Motion scores

| Motion | Score | Rank |
| --- | --- | --- |
| Differentiation | 41 | 1 |
| Solution validation | 37 | 2 |
| Education | 28 | 3 |
| De-risking | 25 | 4 |
| Discovery & diagnosis | 23 | 5 |
| Alignment | 17 | 6 |
| Reframing | 13 | 7 |

### Tactic effects
- **Deferred:** technical

### Immediate actions
1. **Map capabilities to their outcomes** (Differentiation) `vendor_comparison` `outcome`
2. **Compare on their criteria** (Differentiation) `vendor_comparison`
3. **Offer case studies and references** (Solution validation) `outcome`
4. **Reference call** (Solution validation) `operational_fit` `outcome`
5. **Short note for a specific gap** (Education) `solution_space`

### Behavioral guidance
- Answer on request (Education)
- Confirm your contact can carry it (Alignment)

### Tactic inventory

**Differentiation** (41)
- Map capabilities to their outcomes `vendor_comparison` `outcome`
- Compare on their criteria `vendor_comparison`

**Solution validation** (37)
- Offer case studies and references `outcome`
- Reference call `operational_fit` `outcome`

**Education** (28)
- Answer on request [guidance] `meta` `minimal`
- Short note for a specific gap `solution_space`
- Targeted concept briefing `solution_space`

**De-risking** (25)
- Assess trial and exit provisions `commitment_design`

**Discovery & diagnosis** (23)
- Ask who decides and what constrains them `decision_discovery`
- Define success `outcome` `evaluation`

**Alignment** (17)
- Confirm your contact can carry it [guidance] `meta`

**Reframing** (13)
- Build on their framing `diagnostic`

### Observations
- **avoid** `avoid_discovery_interrogation` (priority 2, activation 1.00): Avoid running basic discovery. Re-asking what they've already articulated clearly signals that you haven't listened.
- **assumption** `assume_awareness_depth` (priority 2, activation 0.67): Check how deep their awareness goes. Knowing the names of approaches is not the same as understanding how they work.
- **prerequisite** `prereq_shared_criteria` (priority 2, activation 0.67): Establish shared success criteria before proposing a pilot or proof of concept. → defer: technical
- **signal** `signal_validation_uncertainties_resolved` (priority 1.5, activation 0.67): Specific uncertainties about solution fit have been resolved, or the limitations of the solution have been established.

---
## Matched pair: same buyer, high fear
*ID: pair_fear_high*
> Same buyer, fear raised to 95. Personal-risk tactics should increase; objective safeguards remain constant.

**Engagement posture:** evaluate

### Dimensions
- **Objective clarity**: 70
- **Objective soundness**: 70
- **Relevant experience**: 50
- **Problem clarity**: 65
- **Diagnostic accuracy**: 65
- **Solution awareness**: 60
- **Solution evaluation capability**: 50
- **Conviction about the solution**: 50
- **Independent execution capability**: 50
- **Implementation experience**: 50
- **Newness of the purchase**: 50
- **Stakes and risk**: 65
- **Buying group alignment**: 70
- **Fear of getting it wrong**: 95
- **Trust in the seller's information**: 50
- **Build vs. buy**: 70 → *leaning buy*
- **Vendor selection**: 45 → *exploring*
- **Solution fit**: 35 → *partially verified*
- **Selected alternative**: 50 → *unknown*

### Motion scores

| Motion | Score | Rank |
| --- | --- | --- |
| De-risking | 89 | 1 |
| Solution validation | 80 | 2 |
| Differentiation | 24 | 3 |
| Discovery & diagnosis | 23 | 4 |
| Education | 20 | 5 |
| Alignment | 17 | 6 |
| Reframing | 4 | 7 |

### Tactic effects
- **Required:** personal_risk, commitment_design
- **Emphasized:** decision_simplification
- **Deferred:** technical

### Immediate actions
Required coverage: 2/2 distinct requirements

1. **Start small** (De-risking) ★ `commitment_design` `uncertainty_reduction`
2. **Give them a decision they can defend** (De-risking) ★ `personal_risk`
3. **Make a proportionate recommendation** (De-risking) `decision_simplification`
4. **Name the risks and the plan for each** (De-risking) `risk_awareness` `objective_risk`
5. **Define the way out** (De-risking) ★ `commitment_design`

### Behavioral guidance
- Don't repeat what they know (Education)
- Answer on request (Education)
- Confirm your contact can carry it (Alignment)

### Tactic inventory

**De-risking** (89)
- Make a proportionate recommendation `decision_simplification`
- Start small `commitment_design` `uncertainty_reduction`
- Name the risks and the plan for each `risk_awareness` `objective_risk`
- Define the way out `commitment_design`
- Give them a decision they can defend `personal_risk`
- Show what happens after yes `uncertainty_reduction` `objective_risk`
- Share the risk `commitment_design` `objective_risk`
- Assess trial and exit provisions `commitment_design`

**Solution validation** (80)
- Reference call `operational_fit` `outcome`
- Fit walkthrough [deferred] `operational_fit` `technical`
- Agree what would count as working `outcome`
- Identify what a pilot would resolve [deferred] `technical` `operational_fit`
- Technical fit review [deferred] `technical`

**Differentiation** (24)
- One-line why-us `vendor_comparison` `minimal`

**Discovery & diagnosis** (23)
- Ask who decides and what constrains them `decision_discovery`
- Define success `outcome` `evaluation`

**Education** (20)
- Don't repeat what they know [guidance] `meta`
- Answer on request [guidance] `meta` `minimal`

**Alignment** (17)
- Confirm your contact can carry it [guidance] `meta`

**Reframing** (4)
- Build on their framing `diagnostic`

### Observations
- **emphasize** `emph_take_risk_off_table` (priority 2.5, activation 1.00): The obstacle may be fear of choosing wrong, not disagreement about the problem. Take risk out: make a clear recommendation, narrow the options, and offer a way to start small or to reverse the decision. → require: personal_risk, commitment_design; emphasize: decision_simplification
- **avoid** `avoid_pressure_on_afraid_buyer` (priority 2.5, activation 1.00): Don't escalate the case against the status quo or add urgency. With a buyer who is afraid of getting it wrong, that tends to backfire.
- **avoid** `avoid_discovery_interrogation` (priority 2, activation 1.00): Avoid running basic discovery. Re-asking what they've already articulated clearly signals that you haven't listened.
- **assumption** `assume_awareness_depth` (priority 2, activation 0.67): Check how deep their awareness goes. Knowing the names of approaches is not the same as understanding how they work.
- **prerequisite** `prereq_shared_criteria` (priority 2, activation 0.67): Establish shared success criteria before proposing a pilot or proof of concept. → defer: technical
- **signal** `signal_validation_uncertainties_resolved` (priority 1.5, activation 0.67): Specific uncertainties about solution fit have been resolved, or the limitations of the solution have been established.

---
## Matched pair: low experience
*ID: pair_experience_low*
> A buyer with no relevant experience. Domain education should be high.

**Engagement posture:** evaluate

### Dimensions
- **Objective clarity**: 70
- **Objective soundness**: 70
- **Relevant experience**: 10
- **Problem clarity**: 65
- **Diagnostic accuracy**: 65
- **Solution awareness**: 60
- **Solution evaluation capability**: 50
- **Conviction about the solution**: 50
- **Independent execution capability**: 50
- **Implementation experience**: 50
- **Newness of the purchase**: 50
- **Stakes and risk**: 50
- **Buying group alignment**: 70
- **Fear of getting it wrong**: 50
- **Trust in the seller's information**: 50
- **Build vs. buy**: 60 → *open*
- **Vendor selection**: 35 → *exploring*
- **Solution fit**: 25 → *unverified*
- **Selected alternative**: 50 → *unknown*

### Motion scores

| Motion | Score | Rank |
| --- | --- | --- |
| Solution validation | 40 | 1 |
| Education | 32 | 2 |
| De-risking | 30 | 3 |
| Differentiation | 29 | 4 |
| Discovery & diagnosis | 27 | 5 |
| Alignment | 14 | 6 |
| Reframing | 9 | 7 |

### Tactic effects

### Immediate actions
1. **Reference call** (Solution validation) `operational_fit` `outcome`
2. **Fit walkthrough** (Solution validation) `operational_fit` `technical`
3. **Short note for a specific gap** (Education) `solution_space`
4. **Targeted concept briefing** (Education) `solution_space`
5. **Assess trial and exit provisions** (De-risking) `commitment_design`

### Behavioral guidance
- Answer on request (Education)
- Confirm your contact can carry it (Alignment)

### Tactic inventory

**Solution validation** (40)
- Reference call `operational_fit` `outcome`
- Fit walkthrough `operational_fit` `technical`

**Education** (32)
- Answer on request [guidance] `meta` `minimal`
- Short note for a specific gap `solution_space`
- Targeted concept briefing `solution_space`

**De-risking** (30)
- Assess trial and exit provisions `commitment_design`

**Differentiation** (29)
- One-line why-us `vendor_comparison` `minimal`

**Discovery & diagnosis** (27)
- Ask who decides and what constrains them `decision_discovery`
- Define success `outcome` `evaluation`

**Alignment** (14)
- Confirm your contact can carry it [guidance] `meta`

**Reframing** (9)
- Build on their framing `diagnostic`

### Observations
- **avoid** `avoid_discovery_interrogation` (priority 2, activation 1.00): Avoid running basic discovery. Re-asking what they've already articulated clearly signals that you haven't listened.
- **assumption** `assume_objective_right` (priority 2, activation 1.00): A clearly stated objective is not necessarily the right one. Check what achieving it would change for the buyer.
- **assumption** `assume_awareness_depth` (priority 2, activation 0.67): Check how deep their awareness goes. Knowing the names of approaches is not the same as understanding how they work.

---
## Matched pair: high experience
*ID: pair_experience_high*
> Same buyer, highly experienced. Domain education should drop without necessarily reducing solution-space education.

**Engagement posture:** evaluate

### Dimensions
- **Objective clarity**: 70
- **Objective soundness**: 70
- **Relevant experience**: 95
- **Problem clarity**: 65
- **Diagnostic accuracy**: 65
- **Solution awareness**: 60
- **Solution evaluation capability**: 50
- **Conviction about the solution**: 50
- **Independent execution capability**: 50
- **Implementation experience**: 50
- **Newness of the purchase**: 50
- **Stakes and risk**: 50
- **Buying group alignment**: 70
- **Fear of getting it wrong**: 50
- **Trust in the seller's information**: 50
- **Build vs. buy**: 60 → *open*
- **Vendor selection**: 35 → *exploring*
- **Solution fit**: 25 → *unverified*
- **Selected alternative**: 50 → *unknown*

### Motion scores

| Motion | Score | Rank |
| --- | --- | --- |
| Differentiation | 46 | 1 |
| Solution validation | 40 | 2 |
| De-risking | 30 | 3 |
| Education | 15 | 4 |
| Alignment | 14 | 5 |
| Discovery & diagnosis | 10 | 6 |
| Reframing | 9 | 7 |

### Tactic effects

### Immediate actions
1. **Map capabilities to their outcomes** (Differentiation) `vendor_comparison` `outcome`
2. **Compare on their criteria** (Differentiation) `vendor_comparison`
3. **Reference call** (Solution validation) `operational_fit` `outcome`
4. **Fit walkthrough** (Solution validation) `operational_fit` `technical`
5. **Assess trial and exit provisions** (De-risking) `commitment_design`

### Behavioral guidance
- Don't repeat what they know (Education)
- Answer on request (Education)
- Confirm your contact can carry it (Alignment)
- Skip redundant discovery (Discovery & diagnosis)

### Tactic inventory

**Differentiation** (46)
- Map capabilities to their outcomes `vendor_comparison` `outcome`
- Compare on their criteria `vendor_comparison`

**Solution validation** (40)
- Reference call `operational_fit` `outcome`
- Fit walkthrough `operational_fit` `technical`

**De-risking** (30)
- Assess trial and exit provisions `commitment_design`

**Education** (15)
- Don't repeat what they know [guidance] `meta`
- Answer on request [guidance] `meta` `minimal`

**Alignment** (14)
- Confirm your contact can carry it [guidance] `meta`

**Discovery & diagnosis** (10)
- Skip redundant discovery [guidance] `meta`
- Ask who decides and what constrains them `decision_discovery`

**Reframing** (9)
- Build on their framing `diagnostic`

### Observations
- **avoid** `avoid_generic_education` (priority 3, activation 1.00): Generic education is unlikely to be useful. Skip the standard overview and start from their situation.
- **avoid** `avoid_discovery_interrogation` (priority 2, activation 1.00): Avoid running basic discovery. Re-asking what they've already articulated clearly signals that you haven't listened.
- **assumption** `assume_awareness_depth` (priority 2, activation 0.67): Check how deep their awareness goes. Knowing the names of approaches is not the same as understanding how they work.
- **watchout** `watch_over_educating` (priority 3, activation 1.00): Over-educating an experienced buyer can read as condescension and shorten the conversation.

---
## Matched pair: accurate diagnosis
*ID: pair_diagnosis_accurate*
> A buyer with an accurate diagnosis. Baseline for diagnostic-independence test.

**Engagement posture:** evaluate

### Dimensions
- **Objective clarity**: 70
- **Objective soundness**: 70
- **Relevant experience**: 50
- **Problem clarity**: 80
- **Diagnostic accuracy**: 95
- **Solution awareness**: 60
- **Solution evaluation capability**: 50
- **Conviction about the solution**: 50
- **Independent execution capability**: 50
- **Implementation experience**: 50
- **Newness of the purchase**: 50
- **Stakes and risk**: 50
- **Buying group alignment**: 70
- **Fear of getting it wrong**: 50
- **Trust in the seller's information**: 50
- **Build vs. buy**: 70 → *leaning buy*
- **Vendor selection**: 45 → *exploring*
- **Solution fit**: 35 → *partially verified*
- **Selected alternative**: 50 → *unknown*

### Motion scores

| Motion | Score | Rank |
| --- | --- | --- |
| Solution validation | 40 | 1 |
| Differentiation | 33 | 2 |
| De-risking | 30 | 3 |
| Education | 21 | 4 |
| Alignment | 14 | 5 |
| Discovery & diagnosis | 8 | 6 |
| Reframing | 0 | 7 |

### Tactic effects

### Immediate actions
1. **Reference call** (Solution validation) `operational_fit` `outcome`
2. **Fit walkthrough** (Solution validation) `operational_fit` `technical`
3. **One-line why-us** (Differentiation) `vendor_comparison` `minimal`
4. **Assess trial and exit provisions** (De-risking) `commitment_design`
5. **Short note for a specific gap** (Education) `solution_space`

### Behavioral guidance
- Answer on request (Education)
- Confirm your contact can carry it (Alignment)
- Skip redundant discovery (Discovery & diagnosis)

### Tactic inventory

**Solution validation** (40)
- Reference call `operational_fit` `outcome`
- Fit walkthrough `operational_fit` `technical`

**Differentiation** (33)
- One-line why-us `vendor_comparison` `minimal`

**De-risking** (30)
- Assess trial and exit provisions `commitment_design`

**Education** (21)
- Answer on request [guidance] `meta` `minimal`
- Short note for a specific gap `solution_space`
- Targeted concept briefing `solution_space`

**Alignment** (14)
- Confirm your contact can carry it [guidance] `meta`

**Discovery & diagnosis** (8)
- Skip redundant discovery [guidance] `meta`
- Ask who decides and what constrains them `decision_discovery`

**Reframing** (0)
- Build on their framing `diagnostic`

### Observations
- **avoid** `avoid_discovery_interrogation` (priority 2, activation 1.00): Avoid running basic discovery. Re-asking what they've already articulated clearly signals that you haven't listened.
- **assumption** `assume_awareness_depth` (priority 2, activation 0.67): Check how deep their awareness goes. Knowing the names of approaches is not the same as understanding how they work.

---
## Matched pair: inaccurate diagnosis
*ID: pair_diagnosis_inaccurate*
> Same buyer, diagnosis inaccurate. Diagnostic investigation should increase without necessarily triggering objective reframing.

**Engagement posture:** evaluate

### Dimensions
- **Objective clarity**: 70
- **Objective soundness**: 70
- **Relevant experience**: 50
- **Problem clarity**: 80
- **Diagnostic accuracy**: 10
- **Solution awareness**: 60
- **Solution evaluation capability**: 50
- **Conviction about the solution**: 50
- **Independent execution capability**: 50
- **Implementation experience**: 50
- **Newness of the purchase**: 50
- **Stakes and risk**: 50
- **Buying group alignment**: 70
- **Fear of getting it wrong**: 50
- **Trust in the seller's information**: 50
- **Build vs. buy**: 70 → *leaning buy*
- **Vendor selection**: 45 → *exploring*
- **Solution fit**: 35 → *partially verified*
- **Selected alternative**: 50 → *unknown*

### Motion scores

| Motion | Score | Rank |
| --- | --- | --- |
| Reframing | 87 | 1 |
| Solution validation | 40 | 2 |
| Discovery & diagnosis | 35 | 3 |
| Differentiation | 33 | 4 |
| De-risking | 30 | 5 |
| Education | 21 | 6 |
| Alignment | 14 | 7 |

### Tactic effects
- **Emphasized:** objective, diagnostic
- **Deferred:** operational_fit, technical

### Immediate actions
1. **Introduce evidence-backed insight** (Reframing) `diagnostic` `objective`
2. **Analogy from outside their field** (Reframing) `diagnostic` `objective`
3. **Question the goal itself** (Reframing) `objective`
4. **Restate their view first** (Reframing) `credibility`
5. **Jointly explore cost of action and inaction** (Reframing) `constraint`

### Behavioral guidance
- Answer on request (Education)
- Confirm your contact can carry it (Alignment)

### Tactic inventory

**Reframing** (87)
- Introduce evidence-backed insight `diagnostic` `objective`
- Analogy from outside their field `diagnostic` `objective`
- Question the goal itself `objective`
- Restate their view first `credibility`
- Jointly explore cost of action and inaction `constraint`

**Solution validation** (40)
- Reference call [deferred] `operational_fit` `outcome`
- Fit walkthrough [deferred] `operational_fit` `technical`

**Discovery & diagnosis** (35)
- Ask who decides and what constrains them `decision_discovery`
- Define success `outcome` `evaluation`

**Differentiation** (33)
- One-line why-us `vendor_comparison` `minimal`

**De-risking** (30)
- Assess trial and exit provisions `commitment_design`

**Education** (21)
- Answer on request [guidance] `meta` `minimal`
- Short note for a specific gap `solution_space`
- Targeted concept briefing `solution_space`

**Alignment** (14)
- Confirm your contact can carry it [guidance] `meta`

### Observations
- **emphasize** `emph_reframing` (priority 2.5, activation 1.00): Reframing is a major part of this sale. The buyer's current story about the problem is likely to lead them to the wrong solution. → emphasize: objective, diagnostic
- **avoid** `avoid_discovery_interrogation` (priority 2, activation 0.67): Avoid running basic discovery. Re-asking what they've already articulated clearly signals that you haven't listened.
- **assumption** `assume_diagnosis` (priority 3, activation 1.00): Test whether the buyer's explanation of the problem accounts for what they have actually observed, not just what they've concluded.
- **assumption** `assume_awareness_depth` (priority 2, activation 0.67): Check how deep their awareness goes. Knowing the names of approaches is not the same as understanding how they work.
- **watchout** `watch_confident_wrong` (priority 3, activation 1.00): Challenging a confident diagnosis too early can trigger defensiveness. Earn the right to reframe by showing you understand their view first.
- **watchout** `watch_buyer_overconfidence` (priority 2, activation 1.00): Fluent buyers can sound more certain than they are. Confidence is not evidence of competence here.
- **prerequisite** `prereq_diagnosis_before_solution` (priority 2, activation 1.00): Confirm the diagnosis before discussing solutions. A good solution to the wrong problem is still the wrong solution. → defer: operational_fit, technical
- **signal** `signal_buyer_questions_own_diagnosis` (priority 2, activation 1.00): Competing interpretations have been meaningfully investigated, and beliefs have been updated where warranted — on both sides.

---
## Matched pair: aligned group
*ID: pair_aligned_group*
> A buying group that fully agrees. Alignment work should be minimal.

**Engagement posture:** evaluate

### Dimensions
- **Objective clarity**: 70
- **Objective soundness**: 70
- **Relevant experience**: 50
- **Problem clarity**: 65
- **Diagnostic accuracy**: 65
- **Solution awareness**: 60
- **Solution evaluation capability**: 50
- **Conviction about the solution**: 50
- **Independent execution capability**: 50
- **Implementation experience**: 50
- **Newness of the purchase**: 50
- **Stakes and risk**: 50
- **Buying group alignment**: 95
- **Fear of getting it wrong**: 50
- **Trust in the seller's information**: 50
- **Build vs. buy**: 70 → *leaning buy*
- **Vendor selection**: 45 → *exploring*
- **Solution fit**: 35 → *partially verified*
- **Selected alternative**: 50 → *unknown*

### Motion scores

| Motion | Score | Rank |
| --- | --- | --- |
| Solution validation | 40 | 1 |
| Differentiation | 38 | 2 |
| De-risking | 30 | 3 |
| Education | 19 | 4 |
| Discovery & diagnosis | 11 | 5 |
| Reframing | 9 | 6 |
| Alignment | 0 | 7 |

### Tactic effects

### Immediate actions
1. **Reference call** (Solution validation) `operational_fit` `outcome`
2. **Fit walkthrough** (Solution validation) `operational_fit` `technical`
3. **One-line why-us** (Differentiation) `vendor_comparison` `minimal`
4. **Assess trial and exit provisions** (De-risking) `commitment_design`
5. **Ask who decides and what constrains them** (Discovery & diagnosis) `decision_discovery`

### Behavioral guidance
- Don't repeat what they know (Education)
- Answer on request (Education)
- Skip redundant discovery (Discovery & diagnosis)
- Confirm your contact can carry it (Alignment)

### Tactic inventory

**Solution validation** (40)
- Reference call `operational_fit` `outcome`
- Fit walkthrough `operational_fit` `technical`

**Differentiation** (38)
- One-line why-us `vendor_comparison` `minimal`

**De-risking** (30)
- Assess trial and exit provisions `commitment_design`

**Education** (19)
- Don't repeat what they know [guidance] `meta`
- Answer on request [guidance] `meta` `minimal`

**Discovery & diagnosis** (11)
- Skip redundant discovery [guidance] `meta`
- Ask who decides and what constrains them `decision_discovery`

**Reframing** (9)
- Build on their framing `diagnostic`

**Alignment** (0)
- Confirm your contact can carry it [guidance] `meta`

### Observations
- **avoid** `avoid_discovery_interrogation` (priority 2, activation 1.00): Avoid running basic discovery. Re-asking what they've already articulated clearly signals that you haven't listened.
- **assumption** `assume_awareness_depth` (priority 2, activation 0.67): Check how deep their awareness goes. Knowing the names of approaches is not the same as understanding how they work.

---
## Matched pair: divided group
*ID: pair_divided_group*
> Same buyer, group deeply divided. Alignment should increase without assuming the objective is wrong.

**Engagement posture:** explore

### Dimensions
- **Objective clarity**: 70
- **Objective soundness**: 70
- **Relevant experience**: 50
- **Problem clarity**: 65
- **Diagnostic accuracy**: 65
- **Solution awareness**: 60
- **Solution evaluation capability**: 50
- **Conviction about the solution**: 50
- **Independent execution capability**: 50
- **Implementation experience**: 50
- **Newness of the purchase**: 50
- **Stakes and risk**: 50
- **Buying group alignment**: 10
- **Fear of getting it wrong**: 50
- **Trust in the seller's information**: 50
- **Build vs. buy**: 70 → *leaning buy*
- **Vendor selection**: 45 → *exploring*
- **Solution fit**: 35 → *partially verified*
- **Selected alternative**: 50 → *unknown*

### Motion scores

| Motion | Score | Rank |
| --- | --- | --- |
| Alignment | 69 | 1 |
| Discovery & diagnosis | 42 | 2 |
| Solution validation | 40 | 3 |
| Education | 39 | 4 |
| De-risking | 30 | 5 |
| Differentiation | 21 | 6 |
| Reframing | 9 | 7 |

### Tactic effects
- **Required:** shared_objective
- **Emphasized:** shared_objective, shared_diagnosis

### Immediate actions
Required coverage: 1/1 distinct requirements

1. **Check that others share the goal** (Alignment) ★ `shared_objective`
2. **Write a shared problem summary** (Alignment) `shared_diagnosis`
3. **Joint working session** (Alignment) ★ `shared_criteria` `shared_objective`
4. **Map the decision group** (Alignment) `decision_rights`
5. **Tailor with a coherent narrative** (Alignment) `shared_criteria`

### Behavioral guidance
- Answer on request (Education)

### Tactic inventory

**Alignment** (69)
- Write a shared problem summary `shared_diagnosis`
- Check that others share the goal `shared_objective`
- Joint working session `shared_criteria` `shared_objective`
- Map the decision group `decision_rights`
- Tailor with a coherent narrative `shared_criteria`
- Surface disagreements early `stakeholder_tradeoffs`
- Equip someone to build agreement `commitment`

**Discovery & diagnosis** (42)
- Define success `outcome` `evaluation`
- Current-state conversation `context_transfer` `problem_investigation`

**Solution validation** (40)
- Reference call `operational_fit` `outcome`
- Fit walkthrough `operational_fit` `technical`

**Education** (39)
- Answer on request [guidance] `meta` `minimal`
- Short note for a specific gap `solution_space`
- Targeted concept briefing `solution_space`

**De-risking** (30)
- Assess trial and exit provisions `commitment_design`

**Differentiation** (21)
- One-line why-us `vendor_comparison` `minimal`

**Reframing** (9)
- Build on their framing `diagnostic`

### Observations
- **emphasize** `emph_build_group_consensus` (priority 2.5, activation 1.00): Tailor to the buying group as a whole rather than to each person. Find who can build agreement internally and help them reach a shared view before pushing for a decision. → require: shared_objective; emphasize: shared_objective, shared_diagnosis
- **assumption** `assume_awareness_depth` (priority 2, activation 0.67): Check how deep their awareness goes. Knowing the names of approaches is not the same as understanding how they work.
- **watchout** `watch_individual_tailoring` (priority 2, activation 1.00): Messages tailored to one person's priorities can deepen disagreement in the group. Check what you say to one stakeholder still works when the others hear it.
- **signal** `signal_group_agrees_on_problem` (priority 2, activation 1.00): Stakeholders have sufficient shared understanding and agreement to make a coordinated decision, even if they retain different perspectives.

---
## Matched pair: low solution awareness
*ID: pair_awareness_low*
> A buyer who doesn't know what solutions exist. Landscape education should be high.

**Engagement posture:** evaluate

### Dimensions
- **Objective clarity**: 70
- **Objective soundness**: 70
- **Relevant experience**: 50
- **Problem clarity**: 65
- **Diagnostic accuracy**: 65
- **Solution awareness**: 10
- **Solution evaluation capability**: 30
- **Conviction about the solution**: 50
- **Independent execution capability**: 50
- **Implementation experience**: 50
- **Newness of the purchase**: 50
- **Stakes and risk**: 50
- **Buying group alignment**: 70
- **Fear of getting it wrong**: 50
- **Trust in the seller's information**: 50
- **Build vs. buy**: 55 → *open*
- **Vendor selection**: 30 → *exploring*
- **Solution fit**: 20 → *unverified*
- **Selected alternative**: 50 → *unknown*

### Motion scores

| Motion | Score | Rank |
| --- | --- | --- |
| Education | 53 | 1 |
| Solution validation | 32 | 2 |
| De-risking | 30 | 3 |
| Differentiation | 21 | 4 |
| Discovery & diagnosis | 19 | 5 |
| Alignment | 14 | 6 |
| Reframing | 9 | 7 |

### Tactic effects
- **Required:** solution_space
- **Emphasized:** solution_space

### Immediate actions
Required coverage: 1/1 distinct requirements

1. **Targeted concept briefing** (Education) ★ `solution_space`
2. **Short note for a specific gap** (Education) ★ `solution_space`
3. **Landscape walkthrough** (Education) ★ `solution_space`
4. **Peer examples** (Education) `outcome` `domain`
5. **Offer case studies and references** (Solution validation) `outcome`

### Behavioral guidance
- Skip redundant discovery (Discovery & diagnosis)
- Confirm your contact can carry it (Alignment)

### Tactic inventory

**Education** (53)
- Targeted concept briefing `solution_space`
- Short note for a specific gap `solution_space`
- Landscape walkthrough `solution_space`
- Peer examples `outcome` `domain`

**Solution validation** (32)
- Offer case studies and references `outcome`
- Reference call `operational_fit` `outcome`

**De-risking** (30)
- Assess trial and exit provisions `commitment_design`

**Differentiation** (21)
- One-line why-us `vendor_comparison` `minimal`

**Discovery & diagnosis** (19)
- Skip redundant discovery [guidance] `meta`
- Ask who decides and what constrains them `decision_discovery`

**Alignment** (14)
- Confirm your contact can carry it [guidance] `meta`

**Reframing** (9)
- Build on their framing `diagnostic`

### Observations
- **emphasize** `emph_solution_space_education` (priority 2, activation 1.00): Education here means solution-space exploration: what approaches exist, how they differ, and what trade-offs they involve. Not domain education. → require: solution_space; emphasize: solution_space
- **avoid** `avoid_discovery_interrogation` (priority 2, activation 1.00): Avoid running basic discovery. Re-asking what they've already articulated clearly signals that you haven't listened.
- **watchout** `watch_buyer_overwhelmed` (priority 1.5, activation 1.00): Too much information too early can overwhelm a buyer who has no framework yet for sorting it.

---
## Matched pair: high solution awareness
*ID: pair_awareness_high*
> Same buyer, highly aware. Education should drop without automatically assuming evaluation capability.

**Engagement posture:** evaluate

### Dimensions
- **Objective clarity**: 70
- **Objective soundness**: 70
- **Relevant experience**: 50
- **Problem clarity**: 65
- **Diagnostic accuracy**: 65
- **Solution awareness**: 95
- **Solution evaluation capability**: 30
- **Conviction about the solution**: 50
- **Independent execution capability**: 50
- **Implementation experience**: 50
- **Newness of the purchase**: 50
- **Stakes and risk**: 50
- **Buying group alignment**: 70
- **Fear of getting it wrong**: 50
- **Trust in the seller's information**: 50
- **Build vs. buy**: 55 → *open*
- **Vendor selection**: 30 → *exploring*
- **Solution fit**: 20 → *unverified*
- **Selected alternative**: 50 → *unknown*

### Motion scores

| Motion | Score | Rank |
| --- | --- | --- |
| Solution validation | 62 | 1 |
| Differentiation | 38 | 2 |
| De-risking | 30 | 3 |
| Education | 23 | 4 |
| Discovery & diagnosis | 19 | 5 |
| Alignment | 14 | 6 |
| Reframing | 9 | 7 |

### Tactic effects
- **Required:** evaluation
- **Emphasized:** evaluation, operational_fit

### Immediate actions
Required coverage: 1/1 distinct requirements

1. **Shared vocabulary and criteria** (Education) ★ `evaluation`
2. **Reference call** (Solution validation) `operational_fit` `outcome`
3. **Fit walkthrough** (Solution validation) `operational_fit` `technical`
4. **Identify what a pilot would resolve** (Solution validation) `technical` `operational_fit`
5. **Agree what would count as working** (Solution validation) `outcome`

### Behavioral guidance
- Answer on request (Education)
- Skip redundant discovery (Discovery & diagnosis)
- Confirm your contact can carry it (Alignment)

### Tactic inventory

**Solution validation** (62)
- Reference call `operational_fit` `outcome`
- Fit walkthrough `operational_fit` `technical`
- Identify what a pilot would resolve `technical` `operational_fit`
- Agree what would count as working `outcome`
- Technical fit review `technical`

**Differentiation** (38)
- One-line why-us `vendor_comparison` `minimal`

**De-risking** (30)
- Assess trial and exit provisions `commitment_design`

**Education** (23)
- Shared vocabulary and criteria `evaluation`
- Working session `implementation` `evaluation`
- Answer on request [guidance] `meta` `minimal`
- Short note for a specific gap `solution_space`
- Targeted concept briefing `solution_space`

**Discovery & diagnosis** (19)
- Define success `outcome` `evaluation`
- Skip redundant discovery [guidance] `meta`
- Ask who decides and what constrains them `decision_discovery`

**Alignment** (14)
- Confirm your contact can carry it [guidance] `meta`

**Reframing** (9)
- Build on their framing `diagnostic`

### Observations
- **emphasize** `emph_guided_validation` (priority 2.5, activation 1.00): They know the options exist but cannot judge them. Offer a structured way to evaluate fit and trade-offs, in their context. → emphasize: evaluation, operational_fit
- **emphasize** `emph_evaluation_education` (priority 2, activation 1.00): Education here means evaluation capability: help them develop criteria and the ability to judge alternatives independently. → require: evaluation; emphasize: evaluation
- **avoid** `avoid_discovery_interrogation` (priority 2, activation 1.00): Avoid running basic discovery. Re-asking what they've already articulated clearly signals that you haven't listened.
- **avoid** `avoid_feature_dumping` (priority 2, activation 1.00): Avoid walking through features. Without a basis for evaluating them they will not land, and the buyer may default to price or familiarity.
- **assumption** `assume_awareness_depth` (priority 2, activation 1.00): Check how deep their awareness goes. Knowing the names of approaches is not the same as understanding how they work.
- **signal** `signal_buyer_articulates_tradeoffs` (priority 1.5, activation 1.00): The buyer can make more meaningful distinctions between approaches and ask better questions. The seller has also learned what matters most to the buyer.

---
## Settled buyer with specific questions
*ID: settled_buyer_specific_questions*
> Has decided to buy externally, chosen a vendor, but has specific remaining questions about fit. Should facilitate, not reopen.

**Engagement posture:** evaluate

### Dimensions
- **Objective clarity**: 85
- **Objective soundness**: 80
- **Relevant experience**: 70
- **Problem clarity**: 80
- **Diagnostic accuracy**: 75
- **Solution awareness**: 90
- **Solution evaluation capability**: 80
- **Conviction about the solution**: 85
- **Independent execution capability**: 60
- **Implementation experience**: 55
- **Newness of the purchase**: 30
- **Stakes and risk**: 60
- **Buying group alignment**: 80
- **Fear of getting it wrong**: 25
- **Trust in the seller's information**: 70
- **Build vs. buy**: 90 → *buy externally*
- **Vendor selection**: 80 → *leaning*
- **Solution fit**: 45 → *partially verified*
- **Selected alternative**: 50 → *unknown*

### Motion scores

| Motion | Score | Rank |
| --- | --- | --- |
| Solution validation | 57 | 1 |
| Differentiation | 39 | 2 |
| De-risking | 18 | 3 |
| Reframing | 11 | 4 |
| Alignment | 4 | 5 |
| Discovery & diagnosis | 1 | 6 |
| Education | 0 | 7 |

### Tactic effects
- **Required:** context_transfer
- **Excluded:** build_vs_buy, vendor_comparison
- **Emphasized:** technical, independent, context_transfer

### Immediate actions
Required coverage: 1/1 distinct requirements

1. **Current-state conversation** (Discovery & diagnosis) ★ `context_transfer` `problem_investigation`
2. **Fit walkthrough** (Solution validation) `operational_fit` `technical`
3. **Reference call** (Solution validation) `operational_fit` `outcome`
4. **Remove unnecessary friction** (De-risking) `decision_simplification`
5. **Assess trial and exit provisions** (De-risking) `commitment_design`

### Behavioral guidance
- Confirm your contact can carry it (Alignment)
- Skip redundant discovery (Discovery & diagnosis)
- Don't repeat what they know (Education)
- Answer on request (Education)

### Tactic inventory

**Solution validation** (57)
- Fit walkthrough `operational_fit` `technical`
- Reference call `operational_fit` `outcome`

**Differentiation** (39)
- ~~One-line why-us~~ *(excluded)*

**De-risking** (18)
- Remove unnecessary friction `decision_simplification`
- Assess trial and exit provisions `commitment_design`

**Reframing** (11)
- Build on their framing `diagnostic`

**Alignment** (4)
- Confirm your contact can carry it [guidance] `meta`

**Discovery & diagnosis** (1)
- Current-state conversation `context_transfer` `problem_investigation`
- Investigate together first `context_transfer` `problem_investigation`
- Skip redundant discovery [guidance] `meta`
- Ask who decides and what constrains them `decision_discovery`

**Education** (0)
- Don't repeat what they know [guidance] `meta`
- Answer on request [guidance] `meta` `minimal`

### Observations
- **emphasize** `emph_expert_validation` (priority 2, activation 1.00): This buyer can evaluate you rigorously. Expect detailed questions; prepare evidence that stands up in their context. → emphasize: technical, independent
- **emphasize** `emph_reason_to_switch` (priority 2, activation 1.00): They have experience with this type of purchase. Check their existing arrangements and whether they have a reason to change.
- **emphasize** `emph_remaining_questions` (priority 2, activation 1.00): The buyer has specific remaining questions about fit. Address those directly without reopening broader topics.
- **emphasize** `emph_context_transfer_discovery` (priority 2, activation 0.67): Discovery here means context transfer: the seller needs to understand the buyer's specific situation, constraints and history. The buyer may not need help diagnosing the problem. → require: context_transfer; emphasize: context_transfer
- **avoid** `settled_buy_externally` (priority 4, activation 1.00): The buyer has decided to buy externally. Focus on vendor selection and fit rather than the build-versus-buy question. → exclude: build_vs_buy
- **avoid** `avoid_generic_education` (priority 3, activation 1.00): Generic education is unlikely to be useful. Skip the standard overview and start from their situation.
- **avoid** `settled_vendor` (priority 4, activation 0.67): The buyer has largely settled on a vendor. Do not reopen vendor comparisons unless specific concerns remain. → exclude: vendor_comparison
- **avoid** `avoid_discovery_interrogation` (priority 2, activation 1.00): Avoid running basic discovery. Re-asking what they've already articulated clearly signals that you haven't listened.
- **assumption** `assume_build_estimate` (priority 2, activation 0.67): Test their estimate of what building and maintaining it themselves would really cost, including opportunity cost.
- **assumption** `hypothesis_already_differentiated` (priority 1.5, activation 0.67): The buyer may have already compared alternatives. Find out before prescribing a competitive analysis.
- **watchout** `watch_over_educating` (priority 3, activation 1.00): Over-educating an experienced buyer can read as condescension and shorten the conversation.
- **watchout** `watch_internal_champion` (priority 2, activation 0.67): A capable internal team may be quietly sceptical of buying. Make sure the person you are talking to can win that argument internally.

---
## Fully settled buyer — facilitate transaction
*ID: fully_settled_facilitate*
> All key decisions settled. The model should recommend minimal selling and transaction facilitation.

**Engagement posture:** facilitate

### Dimensions
- **Objective clarity**: 90
- **Objective soundness**: 85
- **Relevant experience**: 80
- **Problem clarity**: 85
- **Diagnostic accuracy**: 80
- **Solution awareness**: 90
- **Solution evaluation capability**: 85
- **Conviction about the solution**: 90
- **Independent execution capability**: 65
- **Implementation experience**: 70
- **Newness of the purchase**: 20
- **Stakes and risk**: 55
- **Buying group alignment**: 85
- **Fear of getting it wrong**: 15
- **Trust in the seller's information**: 75
- **Build vs. buy**: 95 → *buy externally*
- **Vendor selection**: 95 → *settled*
- **Solution fit**: 90 → *established*
- **Selected alternative**: 10 → *our product*

### Motion scores

| Motion | Score | Rank |
| --- | --- | --- |
| Differentiation | 36 | 1 |
| Solution validation | 26 | 2 |
| Reframing | 11 | 3 |
| De-risking | 3 | 4 |
| Education | 0 | 5 |
| Discovery & diagnosis | 0 | 6 |
| Alignment | 0 | 7 |

### Tactic effects
- **Required:** transaction
- **Excluded:** vendor_comparison, build_vs_buy, operational_fit, technical
- **Emphasized:** meta, minimal
- **Deprioritized:** diagnostic, objective
- **On request:** diagnostic, objective

### Immediate actions
Required coverage: 1/1 distinct requirements

1. **Confirm outstanding commercial details** (Solution validation) ★ `transaction` `minimal`
2. **Offer case studies and references** (Solution validation) `outcome`
3. **Provide what the buyer needs to complete the purchase** (Solution validation) ★ `transaction`
4. **Remove unnecessary friction** (De-risking) `decision_simplification`
5. **Assess trial and exit provisions** (De-risking) `commitment_design`

### Behavioral guidance
- Don't repeat what they know (Education)
- Answer on request (Education)
- Skip redundant discovery (Discovery & diagnosis)
- Confirm your contact can carry it (Alignment)

### Tactic inventory

**Differentiation** (36)
- ~~One-line why-us~~ *(excluded)*

**Solution validation** (26)
- Confirm outstanding commercial details `transaction` `minimal`
- Offer case studies and references `outcome`
- Provide what the buyer needs to complete the purchase `transaction`
- ~~Reference call~~ *(excluded)*

**Reframing** (11)
- Build on their framing [on request] `diagnostic`

**De-risking** (3)
- Remove unnecessary friction `decision_simplification`
- Assess trial and exit provisions `commitment_design`

**Education** (0)
- Don't repeat what they know [guidance] `meta`
- Answer on request [guidance] `meta` `minimal`

**Discovery & diagnosis** (0)
- Skip redundant discovery [guidance] `meta`
- Ask who decides and what constrains them `decision_discovery`

**Alignment** (0)
- Confirm your contact can carry it [guidance] `meta`

### Observations
- **emphasize** `emph_minimal_selling` (priority 3, activation 1.00): This buyer may need very little selling. Answer their questions, confirm remaining details, and facilitate the transaction. → emphasize: meta, minimal; deprioritize: diagnostic, objective
- **emphasize** `emph_facilitate_transaction` (priority 2.5, activation 1.00): Key decisions are largely settled. The most useful contribution is facilitating a smooth transaction and answering remaining specific questions. → require: transaction; exclude: vendor_comparison, build_vs_buy; emphasize: meta, minimal; on-request: diagnostic, objective
- **emphasize** `emph_reason_to_switch` (priority 2, activation 1.00): They have experience with this type of purchase. Check their existing arrangements and whether they have a reason to change.
- **avoid** `settled_buy_externally` (priority 4, activation 1.00): The buyer has decided to buy externally. Focus on vendor selection and fit rather than the build-versus-buy question. → exclude: build_vs_buy
- **avoid** `settled_vendor` (priority 4, activation 1.00): The buyer has largely settled on a vendor. Do not reopen vendor comparisons unless specific concerns remain. → exclude: vendor_comparison
- **avoid** `avoid_generic_education` (priority 3, activation 1.00): Generic education is unlikely to be useful. Skip the standard overview and start from their situation.
- **avoid** `avoid_discovery_interrogation` (priority 2, activation 1.00): Avoid running basic discovery. Re-asking what they've already articulated clearly signals that you haven't listened.
- **assumption** `assume_build_estimate` (priority 2, activation 1.00): Test their estimate of what building and maintaining it themselves would really cost, including opportunity cost.
- **assumption** `hypothesis_already_differentiated` (priority 1.5, activation 1.00): The buyer may have already compared alternatives. Find out before prescribing a competitive analysis.
- **watchout** `watch_over_educating` (priority 3, activation 1.00): Over-educating an experienced buyer can read as condescension and shorten the conversation.
- **watchout** `watch_internal_champion` (priority 2, activation 1.00): A capable internal team may be quietly sceptical of buying. Make sure the person you are talking to can win that argument internally.
- **signal** `fit_established` (priority 4, activation 1.00): Solution fit is considered established. Facilitate the transaction without reopening settled questions. → exclude: operational_fit, technical
- **signal** `settled_on_our_product` (priority 4, activation 1.00): The buyer has selected our offering. Focus on facilitating the transaction and resolving any remaining concerns. → require: transaction; emphasize: meta, minimal

---
## Open build-vs-buy with capable team
*ID: open_build_vs_buy_capable*
> A capable internal team is actively considering whether to build. Build-vs-buy should be conditional, not forced.

**Engagement posture:** evaluate

### Dimensions
- **Objective clarity**: 80
- **Objective soundness**: 75
- **Relevant experience**: 65
- **Problem clarity**: 70
- **Diagnostic accuracy**: 70
- **Solution awareness**: 65
- **Solution evaluation capability**: 60
- **Conviction about the solution**: 50
- **Independent execution capability**: 85
- **Implementation experience**: 70
- **Newness of the purchase**: 40
- **Stakes and risk**: 65
- **Buying group alignment**: 70
- **Fear of getting it wrong**: 30
- **Trust in the seller's information**: 55
- **Build vs. buy**: 50 → *open*
- **Vendor selection**: 30 → *exploring*
- **Solution fit**: 30 → *partially verified*
- **Selected alternative**: 50 → *unknown*

### Motion scores

| Motion | Score | Rank |
| --- | --- | --- |
| Differentiation | 100 | 1 |
| Solution validation | 51 | 2 |
| De-risking | 31 | 3 |
| Discovery & diagnosis | 16 | 4 |
| Alignment | 15 | 5 |
| Reframing | 9 | 6 |
| Education | 0 | 7 |

### Tactic effects
- **Emphasized:** diagnostic, technical, independent, build_vs_buy
- **Conditional:** build_vs_buy
- **Condition test:** build_vs_buy_test

### Immediate actions
1. **Check whether building is a live option** (Differentiation) `build_vs_buy` `diagnostic` `build_vs_buy_test`
2. **Detailed head-to-head** (Differentiation) `vendor_comparison`
3. **Fit walkthrough** (Solution validation) `operational_fit` `technical`
4. **Reference call** (Solution validation) `operational_fit` `outcome`
5. **Assess trial and exit provisions** (De-risking) `commitment_design`

### Behavioral guidance
- Skip redundant discovery (Discovery & diagnosis)
- Confirm your contact can carry it (Alignment)
- Don't repeat what they know (Education)
- Answer on request (Education)

### Tactic inventory

**Differentiation** (100)
- Check whether building is a live option [testing hypothesis] `build_vs_buy` `diagnostic` `build_vs_buy_test`
- Total risk and time to value [conditional] `vendor_comparison` `build_vs_buy` `action_vs_inaction`
- Detailed head-to-head `vendor_comparison`

**Solution validation** (51)
- Fit walkthrough `operational_fit` `technical`
- Reference call `operational_fit` `outcome`

**De-risking** (31)
- Assess trial and exit provisions `commitment_design`

**Discovery & diagnosis** (16)
- Skip redundant discovery [guidance] `meta`
- Ask who decides and what constrains them `decision_discovery`

**Alignment** (15)
- Confirm your contact can carry it [guidance] `meta`

**Reframing** (9)
- Build on their framing `diagnostic`

**Education** (0)
- Don't repeat what they know [guidance] `meta`
- Answer on request [guidance] `meta` `minimal`

### Observations
- **emphasize** `emph_build_vs_buy` (priority 2.5, activation 1.00): Internal development may be an alternative. Investigate whether they are actively considering building before prescribing a build-versus-buy exercise. → emphasize: diagnostic; conditional: build_vs_buy; test: build_vs_buy_test
- **emphasize** `emph_expert_validation` (priority 2, activation 0.67): This buyer can evaluate you rigorously. Expect detailed questions; prepare evidence that stands up in their context. → emphasize: technical, independent
- **avoid** `avoid_generic_education` (priority 3, activation 1.00): Generic education is unlikely to be useful. Skip the standard overview and start from their situation.
- **avoid** `avoid_discovery_interrogation` (priority 2, activation 1.00): Avoid running basic discovery. Re-asking what they've already articulated clearly signals that you haven't listened.
- **avoid** `avoid_feature_comparison_builders` (priority 1.5, activation 1.00): A capable builder may be considering internal development. Feature-by-feature competitor comparisons may miss the alternative they are actually weighing.
- **assumption** `assume_build_estimate` (priority 2, activation 1.00): Test their estimate of what building and maintaining it themselves would really cost, including opportunity cost.
- **assumption** `open_build_vs_buy` (priority 2, activation 1.00): The build-versus-buy decision is actively open. Understand what factors would settle it before prescribing an answer. → emphasize: build_vs_buy
- **watchout** `watch_over_educating` (priority 3, activation 1.00): Over-educating an experienced buyer can read as condescension and shorten the conversation.
- **watchout** `watch_internal_champion` (priority 2, activation 1.00): A capable internal team may be quietly sceptical of buying. Make sure the person you are talking to can win that argument internally.

---
## Settled on building internally
*ID: ds_settled_build_internally*
> The buyer has soundly decided to build the solution themselves. The seller should respect this decision, offer complementary help or disengage gracefully.

**Engagement posture:** disengage

### Dimensions
- **Objective clarity**: 80
- **Objective soundness**: 75
- **Relevant experience**: 65
- **Problem clarity**: 75
- **Diagnostic accuracy**: 70
- **Solution awareness**: 75
- **Solution evaluation capability**: 65
- **Conviction about the solution**: 70
- **Independent execution capability**: 85
- **Implementation experience**: 80
- **Newness of the purchase**: 30
- **Stakes and risk**: 60
- **Buying group alignment**: 70
- **Fear of getting it wrong**: 25
- **Trust in the seller's information**: 65
- **Build vs. buy**: 10 → *build internally*
- **Vendor selection**: 10 → *unknown*
- **Solution fit**: 50 → *partially verified*
- **Selected alternative**: 30 → *unknown*

### Motion scores

| Motion | Score | Rank |
| --- | --- | --- |
| Differentiation | 78 | 1 |
| Solution validation | 29 | 2 |
| Reframing | 15 | 3 |
| De-risking | 13 | 4 |
| Alignment | 12 | 5 |
| Discovery & diagnosis | 10 | 6 |
| Education | 0 | 7 |

### Tactic effects
- **Excluded:** build_vs_buy, vendor_comparison, transaction, operational_fit, technical, outcome, diagnostic, objective, credibility, constraint, decision_simplification, commitment_design, decision_discovery, context_transfer, problem_investigation, prior_attempt, evaluation
- **Condition test:** build_vs_buy_test

### Immediate actions
*No proactive selling actions recommended.*

### Behavioral guidance
- Confirm your contact can carry it (Alignment)
- Skip redundant discovery (Discovery & diagnosis)
- Don't repeat what they know (Education)
- Answer on request (Education)

### Tactic inventory

**Differentiation** (78)
- ~~Map capabilities to their outcomes~~ ~~Compare on their criteria~~ ~~Detailed head-to-head~~ ~~Check whether building is a live option~~ *(excluded)*

**Solution validation** (29)
- ~~Offer case studies and references~~ ~~Reference call~~ *(excluded)*

**Reframing** (15)
- ~~Build on their framing~~ *(excluded)*

**De-risking** (13)
- ~~Remove unnecessary friction~~ ~~Assess trial and exit provisions~~ *(excluded)*

**Alignment** (12)
- Confirm your contact can carry it [guidance] `meta`

**Discovery & diagnosis** (10)
- Skip redundant discovery [guidance] `meta`
- ~~Ask who decides and what constrains them~~ *(excluded)*

**Education** (0)
- Don't repeat what they know [guidance] `meta`
- Answer on request [guidance] `meta` `minimal`

### Observations
- **emphasize** `emph_build_vs_buy` (priority 2.5, activation 1.00): Internal development may be an alternative. Investigate whether they are actively considering building before prescribing a build-versus-buy exercise. → emphasize: diagnostic; conditional: build_vs_buy; test: build_vs_buy_test
- **avoid** `settled_build_internally` (priority 4, activation 1.00): The buyer has decided to build internally. Do not reopen the build-versus-buy question unless new information warrants it. → exclude: build_vs_buy, vendor_comparison, transaction, operational_fit, technical, outcome, diagnostic, objective, credibility, constraint, decision_simplification, commitment_design, decision_discovery, context_transfer, problem_investigation, prior_attempt, evaluation
- **avoid** `avoid_generic_education` (priority 3, activation 1.00): Generic education is unlikely to be useful. Skip the standard overview and start from their situation.
- **avoid** `avoid_discovery_interrogation` (priority 2, activation 1.00): Avoid running basic discovery. Re-asking what they've already articulated clearly signals that you haven't listened.
- **avoid** `avoid_dismiss_their_solution` (priority 2, activation 1.00): Do not dismiss the solution they have in mind. Start from why they chose it, then test whether it fits.
- **assumption** `assume_build_estimate` (priority 2, activation 1.00): Test their estimate of what building and maintaining it themselves would really cost, including opportunity cost.
- **watchout** `watch_over_educating` (priority 3, activation 1.00): Over-educating an experienced buyer can read as condescension and shorten the conversation.
- **watchout** `watch_internal_champion` (priority 2, activation 1.00): A capable internal team may be quietly sceptical of buying. Make sure the person you are talking to can win that argument internally.
- **signal** `signal_disengage` (priority 4, activation 1.00): The buyer may not need or want further selling engagement. Consider whether continuing adds value.

---
## Settled on our product
*ID: ds_settled_our_product*
> The buyer has chosen to buy externally, selected our product, and is ready to proceed. Facilitate the transaction.

**Engagement posture:** facilitate

### Dimensions
- **Objective clarity**: 80
- **Objective soundness**: 75
- **Relevant experience**: 65
- **Problem clarity**: 75
- **Diagnostic accuracy**: 70
- **Solution awareness**: 75
- **Solution evaluation capability**: 65
- **Conviction about the solution**: 85
- **Independent execution capability**: 60
- **Implementation experience**: 55
- **Newness of the purchase**: 30
- **Stakes and risk**: 60
- **Buying group alignment**: 70
- **Fear of getting it wrong**: 25
- **Trust in the seller's information**: 65
- **Build vs. buy**: 95 → *buy externally*
- **Vendor selection**: 95 → *settled*
- **Solution fit**: 75 → *verified*
- **Selected alternative**: 10 → *our product*

### Motion scores

| Motion | Score | Rank |
| --- | --- | --- |
| Solution validation | 31 | 1 |
| De-risking | 18 | 2 |
| Reframing | 15 | 3 |
| Alignment | 12 | 4 |
| Differentiation | 9 | 5 |
| Education | 0 | 6 |
| Discovery & diagnosis | 0 | 7 |

### Tactic effects
- **Required:** transaction
- **Excluded:** vendor_comparison, build_vs_buy
- **Emphasized:** meta, minimal
- **Deprioritized:** diagnostic, objective
- **On request:** diagnostic, objective

### Immediate actions
Required coverage: 1/1 distinct requirements

1. **Confirm outstanding commercial details** (Solution validation) ★ `transaction` `minimal`
2. **Offer case studies and references** (Solution validation) `outcome`
3. **Reference call** (Solution validation) `operational_fit` `outcome`
4. **Provide what the buyer needs to complete the purchase** (Solution validation) ★ `transaction`
5. **Remove unnecessary friction** (De-risking) `decision_simplification`

### Behavioral guidance
- Confirm your contact can carry it (Alignment)
- Don't force unnecessary comparisons (Differentiation)
- Don't repeat what they know (Education)
- Answer on request (Education)
- Skip redundant discovery (Discovery & diagnosis)

### Tactic inventory

**Solution validation** (31)
- Confirm outstanding commercial details `transaction` `minimal`
- Offer case studies and references `outcome`
- Reference call `operational_fit` `outcome`
- Provide what the buyer needs to complete the purchase `transaction`

**De-risking** (18)
- Remove unnecessary friction `decision_simplification`
- Assess trial and exit provisions `commitment_design`

**Reframing** (15)
- Build on their framing [on request] `diagnostic`

**Alignment** (12)
- Confirm your contact can carry it [guidance] `meta`

**Differentiation** (9)
- Don't force unnecessary comparisons [guidance] `meta`

**Education** (0)
- Don't repeat what they know [guidance] `meta`
- Answer on request [guidance] `meta` `minimal`

**Discovery & diagnosis** (0)
- Skip redundant discovery [guidance] `meta`
- Ask who decides and what constrains them `decision_discovery`

### Observations
- **emphasize** `emph_facilitate_transaction` (priority 2.5, activation 1.00): Key decisions are largely settled. The most useful contribution is facilitating a smooth transaction and answering remaining specific questions. → require: transaction; exclude: vendor_comparison, build_vs_buy; emphasize: meta, minimal; on-request: diagnostic, objective
- **emphasize** `emph_minimal_selling` (priority 3, activation 0.67): This buyer may need very little selling. Answer their questions, confirm remaining details, and facilitate the transaction. → emphasize: meta, minimal; deprioritize: diagnostic, objective
- **emphasize** `emph_reason_to_switch` (priority 2, activation 1.00): They have experience with this type of purchase. Check their existing arrangements and whether they have a reason to change.
- **avoid** `settled_buy_externally` (priority 4, activation 1.00): The buyer has decided to buy externally. Focus on vendor selection and fit rather than the build-versus-buy question. → exclude: build_vs_buy
- **avoid** `settled_vendor` (priority 4, activation 1.00): The buyer has largely settled on a vendor. Do not reopen vendor comparisons unless specific concerns remain. → exclude: vendor_comparison
- **avoid** `avoid_generic_education` (priority 3, activation 1.00): Generic education is unlikely to be useful. Skip the standard overview and start from their situation.
- **avoid** `avoid_discovery_interrogation` (priority 2, activation 1.00): Avoid running basic discovery. Re-asking what they've already articulated clearly signals that you haven't listened.
- **assumption** `assume_build_estimate` (priority 2, activation 0.67): Test their estimate of what building and maintaining it themselves would really cost, including opportunity cost.
- **watchout** `watch_over_educating` (priority 3, activation 1.00): Over-educating an experienced buyer can read as condescension and shorten the conversation.
- **watchout** `watch_internal_champion` (priority 2, activation 0.67): A capable internal team may be quietly sceptical of buying. Make sure the person you are talking to can win that argument internally.
- **signal** `settled_on_our_product` (priority 4, activation 1.00): The buyer has selected our offering. Focus on facilitating the transaction and resolving any remaining concerns. → require: transaction; emphasize: meta, minimal

---
## Settled on a competitor
*ID: ds_settled_competitor*
> The buyer has chosen to buy externally and selected a competitor. Unless meaningful new evidence warrants revisiting, respect the decision.

**Engagement posture:** disengage

### Dimensions
- **Objective clarity**: 80
- **Objective soundness**: 75
- **Relevant experience**: 65
- **Problem clarity**: 75
- **Diagnostic accuracy**: 70
- **Solution awareness**: 75
- **Solution evaluation capability**: 65
- **Conviction about the solution**: 80
- **Independent execution capability**: 60
- **Implementation experience**: 55
- **Newness of the purchase**: 30
- **Stakes and risk**: 60
- **Buying group alignment**: 70
- **Fear of getting it wrong**: 25
- **Trust in the seller's information**: 65
- **Build vs. buy**: 95 → *buy externally*
- **Vendor selection**: 95 → *settled*
- **Solution fit**: 20 → *unverified*
- **Selected alternative**: 90 → *competitor or internal build*

### Motion scores

| Motion | Score | Rank |
| --- | --- | --- |
| Solution validation | 50 | 1 |
| De-risking | 18 | 2 |
| Reframing | 15 | 3 |
| Alignment | 12 | 4 |
| Discovery & diagnosis | 10 | 5 |
| Differentiation | 9 | 6 |
| Education | 0 | 7 |

### Tactic effects
- **Excluded:** build_vs_buy, transaction, vendor_comparison, operational_fit, technical, outcome, diagnostic, objective, credibility, constraint, decision_simplification, commitment_design, decision_discovery, context_transfer, problem_investigation, prior_attempt, evaluation

### Immediate actions
*No proactive selling actions recommended.*

### Behavioral guidance
- Confirm your contact can carry it (Alignment)
- Skip redundant discovery (Discovery & diagnosis)
- Don't force unnecessary comparisons (Differentiation)
- Don't repeat what they know (Education)
- Answer on request (Education)

### Tactic inventory

**Solution validation** (50)
- ~~Reference call~~ ~~Fit walkthrough~~ *(excluded)*

**De-risking** (18)
- ~~Remove unnecessary friction~~ ~~Assess trial and exit provisions~~ *(excluded)*

**Reframing** (15)
- ~~Build on their framing~~ *(excluded)*

**Alignment** (12)
- Confirm your contact can carry it [guidance] `meta`

**Discovery & diagnosis** (10)
- Skip redundant discovery [guidance] `meta`
- ~~Ask who decides and what constrains them~~ *(excluded)*

**Differentiation** (9)
- Don't force unnecessary comparisons [guidance] `meta`

**Education** (0)
- Don't repeat what they know [guidance] `meta`
- Answer on request [guidance] `meta` `minimal`

### Observations
- **avoid** `settled_buy_externally` (priority 4, activation 1.00): The buyer has decided to buy externally. Focus on vendor selection and fit rather than the build-versus-buy question. → exclude: build_vs_buy
- **avoid** `settled_on_competitor` (priority 4, activation 1.00): The buyer has settled on another vendor. Unless meaningful new evidence warrants revisiting this, respect the decision. → exclude: transaction, vendor_comparison, operational_fit, technical, outcome, diagnostic, objective, credibility, constraint, decision_simplification, commitment_design, decision_discovery, context_transfer, problem_investigation, prior_attempt, evaluation
- **avoid** `settled_vendor` (priority 4, activation 1.00): The buyer has largely settled on a vendor. Do not reopen vendor comparisons unless specific concerns remain. → exclude: vendor_comparison
- **avoid** `avoid_generic_education` (priority 3, activation 1.00): Generic education is unlikely to be useful. Skip the standard overview and start from their situation.
- **assumption** `assume_build_estimate` (priority 2, activation 0.67): Test their estimate of what building and maintaining it themselves would really cost, including opportunity cost.
- **watchout** `watch_over_educating` (priority 3, activation 1.00): Over-educating an experienced buyer can read as condescension and shorten the conversation.
- **watchout** `watch_internal_champion` (priority 2, activation 0.67): A capable internal team may be quietly sceptical of buying. Make sure the person you are talking to can win that argument internally.

---
## Settled on category, vendor still open
*ID: ds_category_settled_vendor_open*
> The buyer has decided to buy externally but hasn't chosen a vendor yet. Provide vendor-specific differentiation.

**Engagement posture:** evaluate

### Dimensions
- **Objective clarity**: 80
- **Objective soundness**: 75
- **Relevant experience**: 65
- **Problem clarity**: 75
- **Diagnostic accuracy**: 70
- **Solution awareness**: 75
- **Solution evaluation capability**: 65
- **Conviction about the solution**: 70
- **Independent execution capability**: 60
- **Implementation experience**: 55
- **Newness of the purchase**: 30
- **Stakes and risk**: 60
- **Buying group alignment**: 70
- **Fear of getting it wrong**: 25
- **Trust in the seller's information**: 65
- **Build vs. buy**: 90 → *buy externally*
- **Vendor selection**: 30 → *exploring*
- **Solution fit**: 20 → *unverified*
- **Selected alternative**: 50 → *unknown*

### Motion scores

| Motion | Score | Rank |
| --- | --- | --- |
| Differentiation | 56 | 1 |
| Solution validation | 48 | 2 |
| De-risking | 18 | 3 |
| Reframing | 15 | 4 |
| Alignment | 12 | 5 |
| Discovery & diagnosis | 10 | 6 |
| Education | 0 | 7 |

### Tactic effects
- **Excluded:** build_vs_buy
- **Emphasized:** technical, independent, diagnostic
- **Condition test:** build_vs_buy_test

### Immediate actions
1. **Map capabilities to their outcomes** (Differentiation) `vendor_comparison` `outcome`
2. **Compare on their criteria** (Differentiation) `vendor_comparison`
3. **Fit walkthrough** (Solution validation) `operational_fit` `technical`
4. **Reference call** (Solution validation) `operational_fit` `outcome`
5. **Remove unnecessary friction** (De-risking) `decision_simplification`

### Behavioral guidance
- Confirm your contact can carry it (Alignment)
- Skip redundant discovery (Discovery & diagnosis)
- Don't repeat what they know (Education)
- Answer on request (Education)

### Tactic inventory

**Differentiation** (56)
- Map capabilities to their outcomes `vendor_comparison` `outcome`
- Compare on their criteria `vendor_comparison`

**Solution validation** (48)
- Fit walkthrough `operational_fit` `technical`
- Reference call `operational_fit` `outcome`

**De-risking** (18)
- Remove unnecessary friction `decision_simplification`
- Assess trial and exit provisions `commitment_design`

**Reframing** (15)
- Build on their framing `diagnostic`

**Alignment** (12)
- Confirm your contact can carry it [guidance] `meta`

**Discovery & diagnosis** (10)
- Skip redundant discovery [guidance] `meta`
- Ask who decides and what constrains them `decision_discovery`

**Education** (0)
- Don't repeat what they know [guidance] `meta`
- Answer on request [guidance] `meta` `minimal`

### Observations
- **emphasize** `emph_reason_to_switch` (priority 2, activation 1.00): They have experience with this type of purchase. Check their existing arrangements and whether they have a reason to change.
- **emphasize** `emph_expert_validation` (priority 2, activation 0.83): This buyer can evaluate you rigorously. Expect detailed questions; prepare evidence that stands up in their context. → emphasize: technical, independent
- **emphasize** `emph_build_vs_buy` (priority 2.5, activation 0.67): Internal development may be an alternative. Investigate whether they are actively considering building before prescribing a build-versus-buy exercise. → emphasize: diagnostic; conditional: build_vs_buy; test: build_vs_buy_test
- **avoid** `settled_buy_externally` (priority 4, activation 1.00): The buyer has decided to buy externally. Focus on vendor selection and fit rather than the build-versus-buy question. → exclude: build_vs_buy
- **avoid** `avoid_generic_education` (priority 3, activation 1.00): Generic education is unlikely to be useful. Skip the standard overview and start from their situation.
- **avoid** `avoid_discovery_interrogation` (priority 2, activation 1.00): Avoid running basic discovery. Re-asking what they've already articulated clearly signals that you haven't listened.
- **avoid** `avoid_dismiss_their_solution` (priority 2, activation 1.00): Do not dismiss the solution they have in mind. Start from why they chose it, then test whether it fits.
- **assumption** `assume_build_estimate` (priority 2, activation 0.67): Test their estimate of what building and maintaining it themselves would really cost, including opportunity cost.
- **watchout** `watch_over_educating` (priority 3, activation 1.00): Over-educating an experienced buyer can read as condescension and shorten the conversation.
- **watchout** `watch_internal_champion` (priority 2, activation 0.67): A capable internal team may be quietly sceptical of buying. Make sure the person you are talking to can win that argument internally.

---
## Vendor chosen, fit not established
*ID: ds_vendor_chosen_fit_unclear*
> The buyer has chosen a vendor but hasn't validated whether the solution actually fits their needs. Focus on material fit uncertainties.

**Engagement posture:** evaluate

### Dimensions
- **Objective clarity**: 80
- **Objective soundness**: 75
- **Relevant experience**: 65
- **Problem clarity**: 75
- **Diagnostic accuracy**: 70
- **Solution awareness**: 75
- **Solution evaluation capability**: 65
- **Conviction about the solution**: 70
- **Independent execution capability**: 60
- **Implementation experience**: 55
- **Newness of the purchase**: 30
- **Stakes and risk**: 60
- **Buying group alignment**: 70
- **Fear of getting it wrong**: 25
- **Trust in the seller's information**: 65
- **Build vs. buy**: 90 → *buy externally*
- **Vendor selection**: 85 → *settled*
- **Solution fit**: 25 → *unverified*
- **Selected alternative**: 10 → *our product*

### Motion scores

| Motion | Score | Rank |
| --- | --- | --- |
| Solution validation | 48 | 1 |
| Differentiation | 21 | 2 |
| De-risking | 18 | 3 |
| Reframing | 15 | 4 |
| Alignment | 12 | 5 |
| Discovery & diagnosis | 10 | 6 |
| Education | 0 | 7 |

### Tactic effects
- **Excluded:** build_vs_buy, vendor_comparison
- **Emphasized:** technical, independent

### Immediate actions
1. **Fit walkthrough** (Solution validation) `operational_fit` `technical`
2. **Reference call** (Solution validation) `operational_fit` `outcome`
3. **Remove unnecessary friction** (De-risking) `decision_simplification`
4. **Assess trial and exit provisions** (De-risking) `commitment_design`
5. **Build on their framing** (Reframing) `diagnostic`

### Behavioral guidance
- Confirm your contact can carry it (Alignment)
- Skip redundant discovery (Discovery & diagnosis)
- Don't repeat what they know (Education)
- Answer on request (Education)

### Tactic inventory

**Solution validation** (48)
- Fit walkthrough `operational_fit` `technical`
- Reference call `operational_fit` `outcome`

**Differentiation** (21)
- ~~One-line why-us~~ *(excluded)*

**De-risking** (18)
- Remove unnecessary friction `decision_simplification`
- Assess trial and exit provisions `commitment_design`

**Reframing** (15)
- Build on their framing `diagnostic`

**Alignment** (12)
- Confirm your contact can carry it [guidance] `meta`

**Discovery & diagnosis** (10)
- Skip redundant discovery [guidance] `meta`
- Ask who decides and what constrains them `decision_discovery`

**Education** (0)
- Don't repeat what they know [guidance] `meta`
- Answer on request [guidance] `meta` `minimal`

### Observations
- **emphasize** `emph_reason_to_switch` (priority 2, activation 1.00): They have experience with this type of purchase. Check their existing arrangements and whether they have a reason to change.
- **emphasize** `emph_remaining_questions` (priority 2, activation 1.00): The buyer has specific remaining questions about fit. Address those directly without reopening broader topics.
- **emphasize** `emph_expert_validation` (priority 2, activation 0.83): This buyer can evaluate you rigorously. Expect detailed questions; prepare evidence that stands up in their context. → emphasize: technical, independent
- **avoid** `settled_buy_externally` (priority 4, activation 1.00): The buyer has decided to buy externally. Focus on vendor selection and fit rather than the build-versus-buy question. → exclude: build_vs_buy
- **avoid** `settled_vendor` (priority 4, activation 1.00): The buyer has largely settled on a vendor. Do not reopen vendor comparisons unless specific concerns remain. → exclude: vendor_comparison
- **avoid** `avoid_generic_education` (priority 3, activation 1.00): Generic education is unlikely to be useful. Skip the standard overview and start from their situation.
- **avoid** `avoid_discovery_interrogation` (priority 2, activation 1.00): Avoid running basic discovery. Re-asking what they've already articulated clearly signals that you haven't listened.
- **assumption** `assume_build_estimate` (priority 2, activation 0.67): Test their estimate of what building and maintaining it themselves would really cost, including opportunity cost.
- **watchout** `watch_over_educating` (priority 3, activation 1.00): Over-educating an experienced buyer can read as condescension and shorten the conversation.
- **watchout** `watch_internal_champion` (priority 2, activation 0.67): A capable internal team may be quietly sceptical of buying. Make sure the person you are talking to can win that argument internally.
- **signal** `selected_us_not_ready` (priority 3, activation 1.00): The buyer has indicated a preference for our offering, but material questions about fit or objective soundness remain unresolved before facilitating a transaction.

---
## Vendor chosen, fit established
*ID: ds_vendor_chosen_fit_established*
> The buyer has chosen a vendor and established fit. Avoid redundant validation; facilitate the transaction.

**Engagement posture:** facilitate

### Dimensions
- **Objective clarity**: 80
- **Objective soundness**: 75
- **Relevant experience**: 65
- **Problem clarity**: 75
- **Diagnostic accuracy**: 70
- **Solution awareness**: 75
- **Solution evaluation capability**: 65
- **Conviction about the solution**: 70
- **Independent execution capability**: 60
- **Implementation experience**: 55
- **Newness of the purchase**: 30
- **Stakes and risk**: 60
- **Buying group alignment**: 70
- **Fear of getting it wrong**: 25
- **Trust in the seller's information**: 65
- **Build vs. buy**: 90 → *buy externally*
- **Vendor selection**: 85 → *settled*
- **Solution fit**: 85 → *established*
- **Selected alternative**: 10 → *our product*

### Motion scores

| Motion | Score | Rank |
| --- | --- | --- |
| Differentiation | 21 | 1 |
| Solution validation | 20 | 2 |
| De-risking | 18 | 3 |
| Reframing | 15 | 4 |
| Alignment | 12 | 5 |
| Education | 0 | 6 |
| Discovery & diagnosis | 0 | 7 |

### Tactic effects
- **Required:** transaction
- **Excluded:** vendor_comparison, build_vs_buy, operational_fit, technical
- **Emphasized:** meta, minimal
- **Deprioritized:** diagnostic, objective
- **On request:** diagnostic, objective

### Immediate actions
Required coverage: 1/1 distinct requirements

1. **Confirm outstanding commercial details** (Solution validation) ★ `transaction` `minimal`
2. **Provide what the buyer needs to complete the purchase** (Solution validation) ★ `transaction`
3. **Remove unnecessary friction** (De-risking) `decision_simplification`
4. **Assess trial and exit provisions** (De-risking) `commitment_design`
5. **Ask who decides and what constrains them** (Discovery & diagnosis) `decision_discovery`

### Behavioral guidance
- Make documentation and access available (Solution validation)
- Confirm your contact can carry it (Alignment)
- Don't repeat what they know (Education)
- Answer on request (Education)
- Skip redundant discovery (Discovery & diagnosis)

### Tactic inventory

**Differentiation** (21)
- ~~One-line why-us~~ *(excluded)*

**Solution validation** (20)
- Make documentation and access available [guidance] `meta`
- Confirm outstanding commercial details `transaction` `minimal`
- Provide what the buyer needs to complete the purchase `transaction`

**De-risking** (18)
- Remove unnecessary friction `decision_simplification`
- Assess trial and exit provisions `commitment_design`

**Reframing** (15)
- Build on their framing [on request] `diagnostic`

**Alignment** (12)
- Confirm your contact can carry it [guidance] `meta`

**Education** (0)
- Don't repeat what they know [guidance] `meta`
- Answer on request [guidance] `meta` `minimal`

**Discovery & diagnosis** (0)
- Skip redundant discovery [guidance] `meta`
- Ask who decides and what constrains them `decision_discovery`

### Observations
- **emphasize** `emph_facilitate_transaction` (priority 2.5, activation 1.00): Key decisions are largely settled. The most useful contribution is facilitating a smooth transaction and answering remaining specific questions. → require: transaction; exclude: vendor_comparison, build_vs_buy; emphasize: meta, minimal; on-request: diagnostic, objective
- **emphasize** `emph_minimal_selling` (priority 3, activation 0.67): This buyer may need very little selling. Answer their questions, confirm remaining details, and facilitate the transaction. → emphasize: meta, minimal; deprioritize: diagnostic, objective
- **emphasize** `emph_reason_to_switch` (priority 2, activation 1.00): They have experience with this type of purchase. Check their existing arrangements and whether they have a reason to change.
- **avoid** `settled_buy_externally` (priority 4, activation 1.00): The buyer has decided to buy externally. Focus on vendor selection and fit rather than the build-versus-buy question. → exclude: build_vs_buy
- **avoid** `settled_vendor` (priority 4, activation 1.00): The buyer has largely settled on a vendor. Do not reopen vendor comparisons unless specific concerns remain. → exclude: vendor_comparison
- **avoid** `avoid_generic_education` (priority 3, activation 1.00): Generic education is unlikely to be useful. Skip the standard overview and start from their situation.
- **avoid** `avoid_discovery_interrogation` (priority 2, activation 1.00): Avoid running basic discovery. Re-asking what they've already articulated clearly signals that you haven't listened.
- **assumption** `assume_build_estimate` (priority 2, activation 0.67): Test their estimate of what building and maintaining it themselves would really cost, including opportunity cost.
- **watchout** `watch_over_educating` (priority 3, activation 1.00): Over-educating an experienced buyer can read as condescension and shorten the conversation.
- **watchout** `watch_internal_champion` (priority 2, activation 0.67): A capable internal team may be quietly sceptical of buying. Make sure the person you are talking to can win that argument internally.
- **signal** `fit_established` (priority 4, activation 1.00): Solution fit is considered established. Facilitate the transaction without reopening settled questions. → exclude: operational_fit, technical
- **signal** `settled_on_our_product` (priority 4, activation 1.00): The buyer has selected our offering. Focus on facilitating the transaction and resolving any remaining concerns. → require: transaction; emphasize: meta, minimal

---
## Settled decision invalidated by new evidence
*ID: ds_decision_invalidated*
> The buyer had settled on a vendor but new evidence (inaccurate diagnosis, low fit) warrants reopening only the affected decision.

**Engagement posture:** develop

### Dimensions
- **Objective clarity**: 80
- **Objective soundness**: 30
- **Relevant experience**: 65
- **Problem clarity**: 75
- **Diagnostic accuracy**: 20
- **Solution awareness**: 75
- **Solution evaluation capability**: 65
- **Conviction about the solution**: 70
- **Independent execution capability**: 60
- **Implementation experience**: 55
- **Newness of the purchase**: 30
- **Stakes and risk**: 60
- **Buying group alignment**: 70
- **Fear of getting it wrong**: 25
- **Trust in the seller's information**: 65
- **Build vs. buy**: 90 → *buy externally*
- **Vendor selection**: 90 → *settled*
- **Solution fit**: 10 → *unverified*
- **Selected alternative**: 10 → *our product*

### Motion scores

| Motion | Score | Rank |
| --- | --- | --- |
| Reframing | 100 | 1 |
| Discovery & diagnosis | 80 | 2 |
| Solution validation | 48 | 3 |
| De-risking | 18 | 4 |
| Differentiation | 16 | 5 |
| Alignment | 12 | 6 |
| Education | 0 | 7 |

### Tactic effects
- **Excluded:** build_vs_buy, vendor_comparison
- **Emphasized:** diagnostic, objective
- **Deferred:** operational_fit, technical

### Immediate actions
1. **Introduce evidence-backed insight** (Reframing) `diagnostic` `objective`
2. **Analogy from outside their field** (Reframing) `diagnostic` `objective`
3. **Question the goal itself** (Reframing) `objective`
4. **Restate their view first** (Reframing) `credibility`
5. **Jointly explore cost of action and inaction** (Reframing) `constraint`

### Behavioral guidance
- Don't force unnecessary comparisons (Differentiation)
- Confirm your contact can carry it (Alignment)
- Don't repeat what they know (Education)
- Answer on request (Education)

### Tactic inventory

**Reframing** (100)
- Introduce evidence-backed insight `diagnostic` `objective`
- Analogy from outside their field `diagnostic` `objective`
- Question the goal itself `objective`
- Restate their view first `credibility`
- Jointly explore cost of action and inaction `constraint`

**Discovery & diagnosis** (80)
- Define success `outcome` `evaluation`
- Current-state conversation `context_transfer` `problem_investigation`
- Walk through their process or data `problem_investigation`
- Map stakeholders `decision_discovery`
- Review prior attempts `prior_attempt`

**Solution validation** (48)
- Reference call [deferred] `operational_fit` `outcome`
- Fit walkthrough [deferred] `operational_fit` `technical`

**De-risking** (18)
- Remove unnecessary friction `decision_simplification`
- Assess trial and exit provisions `commitment_design`

**Differentiation** (16)
- Don't force unnecessary comparisons [guidance] `meta`

**Alignment** (12)
- Confirm your contact can carry it [guidance] `meta`

**Education** (0)
- Don't repeat what they know [guidance] `meta`
- Answer on request [guidance] `meta` `minimal`

### Observations
- **emphasize** `emph_misguided_experience` (priority 3, activation 1.00): This buyer has considerable relevant experience but may have misdiagnosed what's standing in their way. Focus on testing the diagnosis without dismissing their experience. → emphasize: diagnostic
- **emphasize** `emph_reframing` (priority 2.5, activation 1.00): Reframing is a major part of this sale. The buyer's current story about the problem is likely to lead them to the wrong solution. → emphasize: objective, diagnostic
- **emphasize** `emph_test_objective` (priority 2.5, activation 1.00): The goal is stated clearly, but it may be a proxy for what they actually need. Ask what achieving it would change for them before you work against it. → emphasize: objective
- **emphasize** `emph_reason_to_switch` (priority 2, activation 1.00): They have experience with this type of purchase. Check their existing arrangements and whether they have a reason to change.
- **avoid** `settled_buy_externally` (priority 4, activation 1.00): The buyer has decided to buy externally. Focus on vendor selection and fit rather than the build-versus-buy question. → exclude: build_vs_buy
- **avoid** `settled_vendor` (priority 4, activation 1.00): The buyer has largely settled on a vendor. Do not reopen vendor comparisons unless specific concerns remain. → exclude: vendor_comparison
- **avoid** `avoid_generic_education` (priority 3, activation 1.00): Generic education is unlikely to be useful. Skip the standard overview and start from their situation.
- **avoid** `avoid_dismissing_experience` (priority 2.5, activation 1.00): Do not dismiss their experience while challenging their diagnosis. Treat the diagnosis as a hypothesis to test together.
- **assumption** `assume_diagnosis` (priority 3, activation 1.00): Test whether the buyer's explanation of the problem accounts for what they have actually observed, not just what they've concluded.
- **assumption** `assume_objective_origin` (priority 2.5, activation 1.00): Find out where the objective came from: a board target, a competitor, a past initiative. Is it their goal, or one they inherited?
- **assumption** `assume_build_estimate` (priority 2, activation 0.67): Test their estimate of what building and maintaining it themselves would really cost, including opportunity cost.
- **watchout** `watch_confident_wrong` (priority 3, activation 1.00): Challenging a confident diagnosis too early can trigger defensiveness. Earn the right to reframe by showing you understand their view first.
- **watchout** `watch_over_educating` (priority 3, activation 1.00): Over-educating an experienced buyer can read as condescension and shorten the conversation.
- **watchout** `watch_buyer_overconfidence` (priority 2, activation 1.00): Fluent buyers can sound more certain than they are. Confidence is not evidence of competence here.
- **watchout** `watch_solutioneering` (priority 2, activation 1.00): Watch for jumping to solutions before the problem is understood; it feels productive but leaves the real obstacles untouched.
- **prerequisite** `prereq_sound_objective` (priority 3, activation 1.00): The objective itself may need revisiting. Avoid optimizing solutions against an objective that hasn't been validated. → defer: vendor_comparison, operational_fit, technical
- **prerequisite** `prereq_diagnosis_before_solution` (priority 2, activation 1.00): Confirm the diagnosis before discussing solutions. A good solution to the wrong problem is still the wrong solution. → defer: operational_fit, technical
- **signal** `selected_us_not_ready` (priority 3, activation 1.00): The buyer has indicated a preference for our offering, but material questions about fit or objective soundness remain unresolved before facilitating a transaction.
- **signal** `signal_buyer_questions_own_diagnosis` (priority 2, activation 1.00): Competing interpretations have been meaningfully investigated, and beliefs have been updated where warranted — on both sides.

---
## Decision state unknown — baseline
*ID: ds_unknown_vs_open*
> No decision state information is available. The seller should investigate rather than assume any decision has been made.

**Engagement posture:** evaluate

### Dimensions
- **Objective clarity**: 80
- **Objective soundness**: 75
- **Relevant experience**: 65
- **Problem clarity**: 75
- **Diagnostic accuracy**: 70
- **Solution awareness**: 75
- **Solution evaluation capability**: 65
- **Conviction about the solution**: 70
- **Independent execution capability**: 60
- **Implementation experience**: 55
- **Newness of the purchase**: 30
- **Stakes and risk**: 60
- **Buying group alignment**: 70
- **Fear of getting it wrong**: 25
- **Trust in the seller's information**: 65
- **Build vs. buy**: 50 → *open*
- **Vendor selection**: 50 → *exploring*
- **Solution fit**: 50 → *partially verified*
- **Selected alternative**: 50 → *unknown*

### Motion scores

| Motion | Score | Rank |
| --- | --- | --- |
| Differentiation | 80 | 1 |
| Solution validation | 48 | 2 |
| De-risking | 18 | 3 |
| Reframing | 15 | 4 |
| Alignment | 12 | 5 |
| Discovery & diagnosis | 10 | 6 |
| Education | 0 | 7 |

### Tactic effects
- **Emphasized:** technical, independent, diagnostic, build_vs_buy
- **Conditional:** build_vs_buy
- **Condition test:** build_vs_buy_test

### Immediate actions
1. **Check whether building is a live option** (Differentiation) `build_vs_buy` `diagnostic` `build_vs_buy_test`
2. **Detailed head-to-head** (Differentiation) `vendor_comparison`
3. **Fit walkthrough** (Solution validation) `operational_fit` `technical`
4. **Reference call** (Solution validation) `operational_fit` `outcome`
5. **Remove unnecessary friction** (De-risking) `decision_simplification`

### Behavioral guidance
- Confirm your contact can carry it (Alignment)
- Skip redundant discovery (Discovery & diagnosis)
- Don't repeat what they know (Education)
- Answer on request (Education)

### Tactic inventory

**Differentiation** (80)
- Check whether building is a live option [testing hypothesis] `build_vs_buy` `diagnostic` `build_vs_buy_test`
- Total risk and time to value [conditional] `vendor_comparison` `build_vs_buy` `action_vs_inaction`
- Detailed head-to-head `vendor_comparison`

**Solution validation** (48)
- Fit walkthrough `operational_fit` `technical`
- Reference call `operational_fit` `outcome`

**De-risking** (18)
- Remove unnecessary friction `decision_simplification`
- Assess trial and exit provisions `commitment_design`

**Reframing** (15)
- Build on their framing `diagnostic`

**Alignment** (12)
- Confirm your contact can carry it [guidance] `meta`

**Discovery & diagnosis** (10)
- Skip redundant discovery [guidance] `meta`
- Ask who decides and what constrains them `decision_discovery`

**Education** (0)
- Don't repeat what they know [guidance] `meta`
- Answer on request [guidance] `meta` `minimal`

### Observations
- **emphasize** `emph_reason_to_switch` (priority 2, activation 1.00): They have experience with this type of purchase. Check their existing arrangements and whether they have a reason to change.
- **emphasize** `emph_expert_validation` (priority 2, activation 0.83): This buyer can evaluate you rigorously. Expect detailed questions; prepare evidence that stands up in their context. → emphasize: technical, independent
- **emphasize** `emph_build_vs_buy` (priority 2.5, activation 0.67): Internal development may be an alternative. Investigate whether they are actively considering building before prescribing a build-versus-buy exercise. → emphasize: diagnostic; conditional: build_vs_buy; test: build_vs_buy_test
- **avoid** `avoid_generic_education` (priority 3, activation 1.00): Generic education is unlikely to be useful. Skip the standard overview and start from their situation.
- **avoid** `avoid_discovery_interrogation` (priority 2, activation 1.00): Avoid running basic discovery. Re-asking what they've already articulated clearly signals that you haven't listened.
- **avoid** `avoid_dismiss_their_solution` (priority 2, activation 1.00): Do not dismiss the solution they have in mind. Start from why they chose it, then test whether it fits.
- **assumption** `open_build_vs_buy` (priority 2, activation 1.00): The build-versus-buy decision is actively open. Understand what factors would settle it before prescribing an answer. → emphasize: build_vs_buy
- **assumption** `assume_build_estimate` (priority 2, activation 0.67): Test their estimate of what building and maintaining it themselves would really cost, including opportunity cost.
- **watchout** `watch_over_educating` (priority 3, activation 1.00): Over-educating an experienced buyer can read as condescension and shorten the conversation.
- **watchout** `watch_internal_champion` (priority 2, activation 0.67): A capable internal team may be quietly sceptical of buying. Make sure the person you are talking to can win that argument internally.
