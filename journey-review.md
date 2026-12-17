# Journey Review — V9.1
Generated: 2026-12-17T04:37:34.480Z

## Encoding Limitations

The following information is relevant to these journeys but cannot be fully represented in the current 19-dimension model:

1. **Provisional vs settled selection**: Journey 1 S6 uses "our offering, provisional" but the engine has no way to encode certainty of selection separately from the selection itself. We use `selected_alternative: 20` as an approximation.
2. **Whose fit is being measured**: Journey 2 S6 has `decision_fit: 75` for the competitor's fit with the buyer. The engine assumes fit refers to our offering. This is a fundamental ambiguity.
3. **Engagement history**: The engine is stateless. It cannot know that the buyer was at S5 when evaluating S6, or that discovery was successfully completed in S2. Each snapshot is evaluated independently.
4. **Work already accomplished**: The engine cannot distinguish between work that was never needed and work that was completed. A buyer who has completed discovery looks identical to one who never needed it.
5. **Reason for change**: The engine sees that `execution_capability` dropped from 95 to 45 but cannot know why (team reassignment vs skill loss). The implication for recommendations differs.

---
# Journey 1: The buyer who learns their way toward a decision
> An operations leader wants to reduce operational costs. They have a reasonably clear objective but an incomplete understanding of the problem, little exposure to potential solutions, and limited experience evaluating this kind of purchase.

## S1 — Initial conversation
> Clear objective, unclear problem. The buyer has a cost-reduction target but doesn't understand the underlying operational constraints.

**Expected posture:** explore
**Actual posture:** develop
**Posture match:** FAIL

### Dimensions
- **Objective clarity**: 80
- **Objective soundness**: 70
- **Relevant experience**: 35
- **Problem clarity**: 30
- **Diagnostic accuracy**: 40
- **Solution awareness**: 20
- **Solution evaluation capability**: 20
- **Conviction about the solution**: 15
- **Independent execution capability**: 25
- **Implementation experience**: 20
- **Newness of the purchase**: 90
- **Stakes and risk**: 65
- **Buying group alignment**: 65
- **Fear of getting it wrong**: 50
- **Trust in the seller's information**: 35
- **Build vs. buy**: 50 -> *open*
- **Vendor selection**: 20 -> *unknown*
- **Solution fit**: 10 -> *unverified*
- **Selected alternative**: 50 -> *unknown*

### Motion scores

| Motion | Score | Rank |
| --- | --- | --- |
| Education | 96 | 1 |
| Discovery & diagnosis | 81 | 2 |
| De-risking | 56 | 3 |
| Alignment | 29 | 4 |
| Solution validation | 21 | 5 |
| Reframing | 7 | 6 |
| Differentiation | 0 | 7 |

### Tactic effects
- **Emphasized:** independent, problem_investigation, solution_space
- **Deferred:** diagnostic, objective, technical

### Immediate actions
1. **Landscape walkthrough** (Education) `solution_space`
2. **Peer examples** (Education) `outcome` `domain`
3. **Shared vocabulary and criteria** (Education) `evaluation`
4. **Working session** (Education) `implementation` `evaluation`
5. **Staged path** (Education) `implementation` `buying_process`

### Behavioral guidance
- Don't force unnecessary comparisons (Differentiation)

### Tactic inventory

**Education** (96)
- Landscape walkthrough `solution_space`
- Peer examples `outcome` `domain`
- Shared vocabulary and criteria `evaluation`
- Working session `implementation` `evaluation`
- Staged path `implementation` `buying_process`

**Discovery & diagnosis** (81)
- Walk through their process or data `problem_investigation`
- Investigate together first `context_transfer` `problem_investigation`
- Map stakeholders `decision_discovery`
- Review prior attempts `prior_attempt`

**De-risking** (56)
- Assess trial and exit provisions `commitment_design`
- Make a proportionate recommendation `decision_simplification`
- Start small `commitment_design` `uncertainty_reduction`

**Alignment** (29)
- Check that others share the goal `shared_objective`
- Map the decision group `decision_rights`

**Solution validation** (21)
- Offer case studies and references `outcome`
- Reference call `operational_fit` `outcome`

**Reframing** (7)
- Build on their framing [deferred] `diagnostic`

**Differentiation** (0)
- Don't force unnecessary comparisons [guidance] `meta`

### Observations
- **emphasize** `emph_verifiable_evidence` (priority 3.5, activation 1.00): Determine what evidence they consider credible. Lead with evidence they can check themselves. Their skepticism may be entirely appropriate. -> emphasize: independent
- **emphasize** `emph_discovery_clear_objective` (priority 2.5, activation 1.00): The destination is clear but the obstacles are not. Spend your time helping the buyer work out what is actually standing in the way. -> emphasize: problem_investigation
- **emphasize** `emph_define_criteria` (priority 2, activation 1.00): This is a new kind of purchase for them, so they may have no settled criteria. Help them define what a good solution looks like before they compare vendors.
- **emphasize** `emph_education_early` (priority 2, activation 1.00): This buyer is early in their thinking. Help them see what's possible and shape the question before you present anything specific. -> emphasize: solution_space
- **avoid** `avoid_sweeping_claims` (priority 1.5, activation 1.00): Avoid sweeping claims about being better. A skeptical buyer discounts them, and the doubt deepens.
- **assumption** `assume_objective_right` (priority 2, activation 1.00): A clearly stated objective is not necessarily the right one. Check what achieving it would change for the buyer.
- **watchout** `watch_solutioneering` (priority 2, activation 1.00): Watch for jumping to solutions before the problem is understood; it feels productive but leaves the real obstacles untouched.
- **watchout** `watch_buyer_overwhelmed` (priority 1.5, activation 1.00): Too much information too early can overwhelm a buyer who has no framework yet for sorting it.
- **prerequisite** `prereq_trust_before_reframing` (priority 2.5, activation 1.00): Build enough credibility for a challenge to land. Demonstrate understanding of their view first. -> defer: diagnostic, objective
- **prerequisite** `prereq_shared_criteria` (priority 2, activation 1.00): Establish shared success criteria before proposing a pilot or proof of concept. -> defer: technical
- **signal** `signal_discovery_shared_understanding` (priority 1.5, activation 1.00): Both parties can describe what they have learned, including where their previous understanding was incomplete.
- **signal** `signal_validation_uncertainties_resolved` (priority 1.5, activation 1.00): Specific uncertainties about solution fit have been resolved, or the limitations of the solution have been established.

### Behavioral assertions

- **Posture**: FAIL (expected: explore, actual: develop)
- **Should do**: "Investigate the current situation" — PARTIAL: Investigation tactics eligible but not selected. eligible: true, recommended: false, guidance: false.
- **Should do**: "Clarify what achieving the objective would change" — FAIL: No objective-tagged work available. eligible: false, recommended: false, guidance: false.
- **Should do**: "Provide proportionate education about possible approaches" — PASS: Education tactics in selected actions. eligible: true, recommended: true, guidance: false.
- **Should not do**: "Detailed vendor comparisons" — PASS: Vendor comparison not in selected actions.
- **Should not do**: "Technical pilots" — PASS: No technical pilot in selected actions.
- **Should not do**: "Purchase facilitation" — PASS: No transaction tactics required or in selected actions.

## S1 -> S2 — Joint investigation

### Input changes

**Changed:**
- **Objective clarity**: 80 -> 85 (+5)
- **Objective soundness**: 70 -> 85 (+15)
- **Problem clarity**: 30 -> 75 (+45)
- **Diagnostic accuracy**: 40 -> 80 (+40)
- **Solution awareness**: 20 -> 30 (+10)
- **Solution evaluation capability**: 20 -> 25 (+5)
- **Buying group alignment**: 65 -> 70 (+5)
- **Fear of getting it wrong**: 50 -> 45 (-5)
- **Trust in the seller's information**: 35 -> 60 (+25)
**Unchanged** (10): Relevant experience, Conviction about the solution, Independent execution capability, Implementation experience, Newness of the purchase, Stakes and risk, Build vs. buy, Vendor selection, Solution fit, Selected alternative

### Posture transition
- Previous: develop
- Current: develop (expected: develop)

### Motion score deltas

| Motion | Previous | Current | Delta |
| --- | --- | --- | --- |
| Discovery & diagnosis | 81 | 26 | -55 |
| Education | 96 | 79 | -17 |
| Solution validation | 21 | 28 | +7 |
| Reframing | 7 | 0 | -6 |
| Alignment | 29 | 25 | -4 |
| De-risking | 56 | 58 | +2 |
| Differentiation | 0 | 1 | +1 |

### Rule activation changes
- **Newly fired:** emph_uncertainty_reduction, avoid_discovery_interrogation
- **Stopped firing:** emph_verifiable_evidence, emph_discovery_clear_objective, avoid_sweeping_claims, watch_solutioneering, prereq_trust_before_reframing, signal_discovery_shared_understanding
- **Retained:** emph_define_criteria, emph_education_early, assume_objective_right, watch_buyer_overwhelmed, prereq_shared_criteria, signal_validation_uncertainties_resolved

### Tactic eligibility changes
- **Newly eligible:** Ask who decides and what constrains them, Define success
- **Retired:** Staged path, Walk through their process or data, Investigate together first, Map stakeholders, Review prior attempts

### Immediate action changes
- **Previous count:** 5 -> **Current count:** 5
- **Added:** Start small
- **Removed:** Staged path
- **Retained:** Landscape walkthrough, Peer examples, Shared vocabulary and criteria, Working session

### Decision status
- **Build vs. buy**: unchanged
- **Vendor selection**: unchanged
- **Solution fit**: unchanged
- **Selected alternative**: unchanged

## S2 — Joint investigation
> The original diagnosis turns out to be incomplete. They now have a more accurate explanation.

**Expected posture:** develop
**Actual posture:** develop
**Posture match:** PASS

### Dimensions
- **Objective clarity**: 85
- **Objective soundness**: 85
- **Relevant experience**: 35
- **Problem clarity**: 75
- **Diagnostic accuracy**: 80
- **Solution awareness**: 30
- **Solution evaluation capability**: 25
- **Conviction about the solution**: 15
- **Independent execution capability**: 25
- **Implementation experience**: 20
- **Newness of the purchase**: 90
- **Stakes and risk**: 65
- **Buying group alignment**: 70
- **Fear of getting it wrong**: 45
- **Trust in the seller's information**: 60
- **Build vs. buy**: 50 -> *open*
- **Vendor selection**: 20 -> *unknown*
- **Solution fit**: 10 -> *unverified*
- **Selected alternative**: 50 -> *unknown*

### Motion scores

| Motion | Score | Rank |
| --- | --- | --- |
| Education | 79 | 1 |
| De-risking | 58 | 2 |
| Solution validation | 28 | 3 |
| Discovery & diagnosis | 26 | 4 |
| Alignment | 25 | 5 |
| Differentiation | 1 | 6 |
| Reframing | 0 | 7 |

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
- Don't force unnecessary comparisons (Differentiation)

### Tactic inventory

**Education** (79)
- Landscape walkthrough `solution_space`
- Peer examples `outcome` `domain`
- Shared vocabulary and criteria `evaluation`
- Working session `implementation` `evaluation`

**De-risking** (58)
- Start small `commitment_design` `uncertainty_reduction`
- Assess trial and exit provisions `commitment_design`
- Make a proportionate recommendation `decision_simplification`

**Solution validation** (28)
- Offer case studies and references `outcome`
- Reference call `operational_fit` `outcome`

**Discovery & diagnosis** (26)
- Ask who decides and what constrains them `decision_discovery`
- Define success `outcome` `evaluation`

**Alignment** (25)
- Check that others share the goal `shared_objective`
- Map the decision group `decision_rights`

**Differentiation** (1)
- Don't force unnecessary comparisons [guidance] `meta`

**Reframing** (0)
- Build on their framing `diagnostic`

### Observations
- **emphasize** `emph_define_criteria` (priority 2, activation 1.00): This is a new kind of purchase for them, so they may have no settled criteria. Help them define what a good solution looks like before they compare vendors.
- **emphasize** `emph_education_early` (priority 2, activation 1.00): This buyer is early in their thinking. Help them see what's possible and shape the question before you present anything specific. -> emphasize: solution_space
- **emphasize** `emph_uncertainty_reduction` (priority 1.5, activation 1.00): De-risking here means reducing uncertainty: run an experiment that addresses a specific unknown, rather than adding generic safeguards. -> emphasize: uncertainty_reduction; deprioritize: decision_simplification
- **avoid** `avoid_discovery_interrogation` (priority 2, activation 1.00): Avoid running basic discovery. Re-asking what they've already articulated clearly signals that you haven't listened.
- **assumption** `assume_objective_right` (priority 2, activation 1.00): A clearly stated objective is not necessarily the right one. Check what achieving it would change for the buyer.
- **watchout** `watch_buyer_overwhelmed` (priority 1.5, activation 1.00): Too much information too early can overwhelm a buyer who has no framework yet for sorting it.
- **prerequisite** `prereq_shared_criteria` (priority 2, activation 1.00): Establish shared success criteria before proposing a pilot or proof of concept. -> defer: technical
- **signal** `signal_validation_uncertainties_resolved` (priority 1.5, activation 1.00): Specific uncertainties about solution fit have been resolved, or the limitations of the solution have been established.

### Behavioral assertions

- **Posture**: PASS (expected: develop, actual: develop)
- **Should do**: "Build on the improved diagnosis" — PARTIAL: Diagnostic tactics eligible but not selected. eligible: true, recommended: false, guidance: false.
- **Should do**: "Help the buyer understand relevant solution approaches" — PASS: Education tactics in selected actions. eligible: true, recommended: true, guidance: false.
- **Should not do**: "Repeat the entire original discovery process" — PASS: Discovery interrogation explicitly avoided by rule.
- **Should not do**: "Challenge the now-sound diagnosis without a reason" — PASS: No objective-challenging tactics in selected actions.

## S2 -> S3 — Learning and evaluation

### Input changes

**Changed:**
- **Objective clarity**: 85 -> 90 (+5)
- **Problem clarity**: 75 -> 85 (+10)
- **Diagnostic accuracy**: 80 -> 85 (+5)
- **Solution awareness**: 30 -> 80 (+50)
- **Solution evaluation capability**: 25 -> 75 (+50)
- **Conviction about the solution**: 15 -> 55 (+40)
- **Buying group alignment**: 70 -> 80 (+10)
- **Fear of getting it wrong**: 45 -> 35 (-10)
- **Trust in the seller's information**: 60 -> 75 (+15)
- **Build vs. buy**: 50 -> 70 (+20) *open -> leaning buy*
- **Vendor selection**: 20 -> 50 (+30) *unknown -> exploring*
- **Solution fit**: 10 -> 30 (+20) *unverified -> partially verified*
**Unchanged** (7): Objective soundness, Relevant experience, Independent execution capability, Implementation experience, Newness of the purchase, Stakes and risk, Selected alternative

### Posture transition
- Previous: develop
- Current: evaluate (expected: evaluate)

### Motion score deltas

| Motion | Previous | Current | Delta |
| --- | --- | --- | --- |
| Education | 79 | 33 | -46 |
| Differentiation | 1 | 30 | +29 |
| Solution validation | 28 | 50 | +22 |
| Discovery & diagnosis | 26 | 17 | -9 |
| Alignment | 25 | 17 | -8 |
| De-risking | 58 | 54 | -4 |
| Reframing | 0 | 0 | 0 |

### Rule activation changes
- **Newly fired:** emph_expert_validation, emph_implementation_education
- **Stopped firing:** emph_education_early, emph_uncertainty_reduction, watch_buyer_overwhelmed, prereq_shared_criteria, signal_validation_uncertainties_resolved
- **Retained:** emph_define_criteria, avoid_discovery_interrogation, assume_objective_right

### Tactic eligibility changes
- **Newly eligible:** Staged path, Answer on request, Short note for a specific gap, Targeted concept briefing, Skip redundant discovery, Fit walkthrough, One-line why-us, Confirm your contact can carry it
- **Retired:** Landscape walkthrough, Peer examples, Shared vocabulary and criteria, Define success, Offer case studies and references, Don't force unnecessary comparisons, Check that others share the goal, Map the decision group

### Immediate action changes
- **Previous count:** 5 -> **Current count:** 5
- **Added:** Assess trial and exit provisions, Make a proportionate recommendation, Fit walkthrough
- **Removed:** Landscape walkthrough, Peer examples, Shared vocabulary and criteria
- **Retained:** Working session, Start small

### Decision status
- **Build vs. buy**: changed: open -> leaning buy
- **Vendor selection**: changed: unknown -> exploring
- **Solution fit**: changed: unverified -> partially verified
- **Selected alternative**: unchanged

## S3 — Learning and evaluation
> The buyer understands the solution landscape and has developed meaningful criteria.

**Expected posture:** evaluate
**Actual posture:** evaluate
**Posture match:** PASS

### Dimensions
- **Objective clarity**: 90
- **Objective soundness**: 85
- **Relevant experience**: 35
- **Problem clarity**: 85
- **Diagnostic accuracy**: 85
- **Solution awareness**: 80
- **Solution evaluation capability**: 75
- **Conviction about the solution**: 55
- **Independent execution capability**: 25
- **Implementation experience**: 20
- **Newness of the purchase**: 90
- **Stakes and risk**: 65
- **Buying group alignment**: 80
- **Fear of getting it wrong**: 35
- **Trust in the seller's information**: 75
- **Build vs. buy**: 70 -> *leaning buy*
- **Vendor selection**: 50 -> *exploring*
- **Solution fit**: 30 -> *partially verified*
- **Selected alternative**: 50 -> *unknown*

### Motion scores

| Motion | Score | Rank |
| --- | --- | --- |
| De-risking | 54 | 1 |
| Solution validation | 50 | 2 |
| Education | 33 | 3 |
| Differentiation | 30 | 4 |
| Discovery & diagnosis | 17 | 5 |
| Alignment | 17 | 6 |
| Reframing | 0 | 7 |

### Tactic effects
- **Required:** implementation
- **Emphasized:** technical, independent, implementation

### Immediate actions
Required coverage: 1/1 distinct requirements

1. **Working session** (Education) ★ `implementation` `evaluation`
2. **Assess trial and exit provisions** (De-risking) `commitment_design`
3. **Make a proportionate recommendation** (De-risking) `decision_simplification`
4. **Start small** (De-risking) `commitment_design` `uncertainty_reduction`
5. **Fit walkthrough** (Solution validation) `operational_fit` `technical`

### Behavioral guidance
- Answer on request (Education)
- Skip redundant discovery (Discovery & diagnosis)
- Confirm your contact can carry it (Alignment)

### Tactic inventory

**De-risking** (54)
- Assess trial and exit provisions `commitment_design`
- Make a proportionate recommendation `decision_simplification`
- Start small `commitment_design` `uncertainty_reduction`

**Solution validation** (50)
- Fit walkthrough `operational_fit` `technical`
- Reference call `operational_fit` `outcome`

**Education** (33)
- Working session `implementation` `evaluation`
- Staged path `implementation` `buying_process`
- Answer on request [guidance] `meta` `minimal`
- Short note for a specific gap `solution_space`
- Targeted concept briefing `solution_space`

**Differentiation** (30)
- One-line why-us `vendor_comparison` `minimal`

**Discovery & diagnosis** (17)
- Skip redundant discovery [guidance] `meta`
- Ask who decides and what constrains them `decision_discovery`

**Alignment** (17)
- Confirm your contact can carry it [guidance] `meta`

**Reframing** (0)
- Build on their framing `diagnostic`

### Observations
- **emphasize** `emph_define_criteria` (priority 2, activation 1.00): This is a new kind of purchase for them, so they may have no settled criteria. Help them define what a good solution looks like before they compare vendors.
- **emphasize** `emph_expert_validation` (priority 2, activation 0.99): This buyer can evaluate you rigorously. Expect detailed questions; prepare evidence that stands up in their context. -> emphasize: technical, independent
- **emphasize** `emph_implementation_education` (priority 1.5, activation 1.00): Education here means implementation insight: what successful deployment involves, what typically goes wrong, and what organizational readiness looks like. -> require: implementation; emphasize: implementation
- **avoid** `avoid_discovery_interrogation` (priority 2, activation 1.00): Avoid running basic discovery. Re-asking what they've already articulated clearly signals that you haven't listened.
- **assumption** `assume_objective_right` (priority 2, activation 1.00): A clearly stated objective is not necessarily the right one. Check what achieving it would change for the buyer.

### Behavioral assertions

- **Posture**: PASS (expected: evaluate, actual: evaluate)
- **Should do**: "Help compare approaches against criteria" — PARTIAL: Differentiation tactics eligible but not selected. eligible: true, recommended: false, guidance: false.
- **Should do**: "Investigate operational fit" — PASS: Fit/validation tactics in selected actions. eligible: true, recommended: true, guidance: false.
- **Should do**: "Provide targeted implementation insight" — PASS: Implementation tactics in selected actions. eligible: true, recommended: true, guidance: false.
- **Should not do**: "Repeat generic landscape education" — PASS: No education tactics in selected actions.
- **Should not do**: "Assume the buyer can implement independently because they can evaluate effectively" — UNTESTABLE: Whether the engine assumes independent implementation capability is not represented in current dimensions.

## S3 -> S4 — Our offering selected

### Input changes

**Changed:**
- **Solution awareness**: 80 -> 90 (+10)
- **Solution evaluation capability**: 75 -> 80 (+5)
- **Conviction about the solution**: 55 -> 85 (+30)
- **Buying group alignment**: 80 -> 85 (+5)
- **Fear of getting it wrong**: 35 -> 30 (-5)
- **Trust in the seller's information**: 75 -> 80 (+5)
- **Build vs. buy**: 70 -> 90 (+20) *leaning buy -> buy externally*
- **Vendor selection**: 50 -> 85 (+35) *exploring -> settled*
- **Solution fit**: 30 -> 25 (-5) *partially verified -> unverified*
- **Selected alternative**: 50 -> 10 (-40) *unknown -> our product*
**Unchanged** (9): Objective clarity, Objective soundness, Relevant experience, Problem clarity, Diagnostic accuracy, Independent execution capability, Implementation experience, Newness of the purchase, Stakes and risk

### Posture transition
- Previous: evaluate
- Current: evaluate (expected: evaluate)

### Motion score deltas

| Motion | Previous | Current | Delta |
| --- | --- | --- | --- |
| Differentiation | 30 | 0 | -29 |
| Education | 33 | 10 | -23 |
| Solution validation | 50 | 56 | +7 |
| Alignment | 17 | 13 | -4 |
| De-risking | 54 | 51 | -3 |
| Discovery & diagnosis | 17 | 16 | -1 |
| Reframing | 0 | 0 | 0 |

### Rule activation changes
- **Newly fired:** emph_remaining_questions, settled_buy_externally, settled_vendor, avoid_dismiss_their_solution, hypothesis_already_differentiated, selected_us_not_ready
- **Retained:** emph_define_criteria, emph_expert_validation, emph_implementation_education, avoid_discovery_interrogation, assume_objective_right

### Tactic eligibility changes
- **Newly eligible:** Don't repeat what they know, Don't force unnecessary comparisons
- **Retired:** Short note for a specific gap, Targeted concept briefing, One-line why-us

### Immediate action changes
- **Previous count:** 5 -> **Current count:** 5
- **Added:** Reference call
- **Removed:** Start small
- **Retained:** Working session, Fit walkthrough, Assess trial and exit provisions, Make a proportionate recommendation

### Decision status
- **Build vs. buy**: changed: leaning buy -> buy externally
- **Vendor selection**: changed: exploring -> settled
- **Solution fit**: changed: partially verified -> unverified
- **Selected alternative**: changed: unknown -> our product

## S4 — Our offering selected
> Preference established, fit still unverified. The buyer prefers our offering but has not yet validated it in their environment.

**Expected posture:** evaluate
**Actual posture:** evaluate
**Posture match:** PASS

### Dimensions
- **Objective clarity**: 90
- **Objective soundness**: 85
- **Relevant experience**: 35
- **Problem clarity**: 85
- **Diagnostic accuracy**: 85
- **Solution awareness**: 90
- **Solution evaluation capability**: 80
- **Conviction about the solution**: 85
- **Independent execution capability**: 25
- **Implementation experience**: 20
- **Newness of the purchase**: 90
- **Stakes and risk**: 65
- **Buying group alignment**: 85
- **Fear of getting it wrong**: 30
- **Trust in the seller's information**: 80
- **Build vs. buy**: 90 -> *buy externally*
- **Vendor selection**: 85 -> *settled*
- **Solution fit**: 25 -> *unverified*
- **Selected alternative**: 10 -> *our product*

### Motion scores

| Motion | Score | Rank |
| --- | --- | --- |
| Solution validation | 56 | 1 |
| De-risking | 51 | 2 |
| Discovery & diagnosis | 16 | 3 |
| Alignment | 13 | 4 |
| Education | 10 | 5 |
| Reframing | 0 | 6 |
| Differentiation | 0 | 7 |

### Tactic effects
- **Required:** implementation
- **Excluded:** build_vs_buy, vendor_comparison
- **Emphasized:** technical, independent, implementation

### Immediate actions
Required coverage: 1/1 distinct requirements

1. **Working session** (Education) ★ `implementation` `evaluation`
2. **Fit walkthrough** (Solution validation) `operational_fit` `technical`
3. **Reference call** (Solution validation) `operational_fit` `outcome`
4. **Assess trial and exit provisions** (De-risking) `commitment_design`
5. **Make a proportionate recommendation** (De-risking) `decision_simplification`

### Behavioral guidance
- Skip redundant discovery (Discovery & diagnosis)
- Confirm your contact can carry it (Alignment)
- Don't repeat what they know (Education)
- Answer on request (Education)
- Don't force unnecessary comparisons (Differentiation)

### Tactic inventory

**Solution validation** (56)
- Fit walkthrough `operational_fit` `technical`
- Reference call `operational_fit` `outcome`

**De-risking** (51)
- Assess trial and exit provisions `commitment_design`
- Make a proportionate recommendation `decision_simplification`
- Start small `commitment_design` `uncertainty_reduction`

**Discovery & diagnosis** (16)
- Skip redundant discovery [guidance] `meta`
- Ask who decides and what constrains them `decision_discovery`

**Alignment** (13)
- Confirm your contact can carry it [guidance] `meta`

**Education** (10)
- Working session `implementation` `evaluation`
- Staged path `implementation` `buying_process`
- Don't repeat what they know [guidance] `meta`
- Answer on request [guidance] `meta` `minimal`

**Reframing** (0)
- Build on their framing `diagnostic`

**Differentiation** (0)
- Don't force unnecessary comparisons [guidance] `meta`

### Observations
- **emphasize** `emph_define_criteria` (priority 2, activation 1.00): This is a new kind of purchase for them, so they may have no settled criteria. Help them define what a good solution looks like before they compare vendors.
- **emphasize** `emph_expert_validation` (priority 2, activation 1.00): This buyer can evaluate you rigorously. Expect detailed questions; prepare evidence that stands up in their context. -> emphasize: technical, independent
- **emphasize** `emph_remaining_questions` (priority 2, activation 1.00): The buyer has specific remaining questions about fit. Address those directly without reopening broader topics.
- **emphasize** `emph_implementation_education` (priority 1.5, activation 1.00): Education here means implementation insight: what successful deployment involves, what typically goes wrong, and what organizational readiness looks like. -> require: implementation; emphasize: implementation
- **avoid** `settled_buy_externally` (priority 4, activation 1.00): The buyer has decided to buy externally. Focus on vendor selection and fit rather than the build-versus-buy question. -> exclude: build_vs_buy
- **avoid** `settled_vendor` (priority 4, activation 1.00): The buyer has largely settled on a vendor. Do not reopen vendor comparisons unless specific concerns remain. -> exclude: vendor_comparison
- **avoid** `avoid_discovery_interrogation` (priority 2, activation 1.00): Avoid running basic discovery. Re-asking what they've already articulated clearly signals that you haven't listened.
- **avoid** `avoid_dismiss_their_solution` (priority 2, activation 1.00): Do not dismiss the solution they have in mind. Start from why they chose it, then test whether it fits.
- **assumption** `assume_objective_right` (priority 2, activation 1.00): A clearly stated objective is not necessarily the right one. Check what achieving it would change for the buyer.
- **assumption** `hypothesis_already_differentiated` (priority 1.5, activation 0.67): The buyer may have already compared alternatives. Find out before prescribing a competitive analysis.
- **signal** `selected_us_not_ready` (priority 3, activation 1.00): The buyer has indicated a preference for our offering, but material questions about fit or objective soundness remain unresolved before facilitating a transaction.

### Behavioral assertions

- **Posture**: PASS (expected: evaluate, actual: evaluate)
- **Should do**: "Identify and resolve material uncertainties about fit" — PASS: Fit/validation tactics in selected actions. eligible: true, recommended: true, guidance: false.
- **Should do**: "Establish what evidence would be sufficient" — PASS: Fit/validation tactics in selected actions. eligible: true, recommended: true, guidance: false.
- **Should not do**: "Reopen settled competitive comparisons" — PASS: Vendor comparison excluded in effects.
- **Should not do**: "Activate purchase-completion tactics prematurely" — PASS: No transaction tactics required or in selected actions.

## S4 -> S5 — Fit established

### Input changes

**Changed:**
- **Objective soundness**: 85 -> 90 (+5)
- **Problem clarity**: 85 -> 90 (+5)
- **Diagnostic accuracy**: 85 -> 90 (+5)
- **Solution evaluation capability**: 80 -> 85 (+5)
- **Conviction about the solution**: 85 -> 95 (+10)
- **Buying group alignment**: 85 -> 95 (+10)
- **Fear of getting it wrong**: 30 -> 15 (-15)
- **Trust in the seller's information**: 80 -> 85 (+5)
- **Build vs. buy**: 90 -> 95 (+5) *buy externally -> buy externally*
- **Vendor selection**: 85 -> 95 (+10) *settled -> settled*
- **Solution fit**: 25 -> 90 (+65) *unverified -> established*
**Unchanged** (8): Objective clarity, Relevant experience, Solution awareness, Independent execution capability, Implementation experience, Newness of the purchase, Stakes and risk, Selected alternative

### Posture transition
- Previous: evaluate
- Current: facilitate (expected: facilitate)

### Motion score deltas

| Motion | Previous | Current | Delta |
| --- | --- | --- | --- |
| Solution validation | 56 | 24 | -32 |
| Discovery & diagnosis | 16 | 0 | -15 |
| Education | 10 | 0 | -9 |
| De-risking | 51 | 42 | -9 |
| Alignment | 13 | 5 | -8 |
| Reframing | 0 | 0 | 0 |
| Differentiation | 0 | 0 | 0 |

### Rule activation changes
- **Newly fired:** emph_minimal_selling, emph_facilitate_transaction, fit_established, settled_on_our_product
- **Stopped firing:** emph_expert_validation, emph_remaining_questions, selected_us_not_ready
- **Retained:** emph_define_criteria, emph_implementation_education, settled_buy_externally, settled_vendor, avoid_discovery_interrogation, avoid_dismiss_their_solution, assume_objective_right, hypothesis_already_differentiated

### Tactic eligibility changes
- **Newly eligible:** Confirm outstanding commercial details, Offer case studies and references, Provide what the buyer needs to complete the purchase
- **Newly excluded:** Reference call
- **Retired:** Fit walkthrough

### Immediate action changes
- **Previous count:** 5 -> **Current count:** 5
- **Added:** Confirm outstanding commercial details, Start small
- **Removed:** Fit walkthrough, Reference call
- **Retained:** Working session, Assess trial and exit provisions, Make a proportionate recommendation

### Decision status
- **Build vs. buy**: shifted (90 -> 95)
- **Vendor selection**: shifted (85 -> 95)
- **Solution fit**: changed: unverified -> established
- **Selected alternative**: unchanged

## S5 — Fit established
> The necessary evidence has been gathered. The buyer is aligned and ready to proceed.

**Expected posture:** facilitate
**Actual posture:** facilitate
**Posture match:** PASS

### Dimensions
- **Objective clarity**: 90
- **Objective soundness**: 90
- **Relevant experience**: 35
- **Problem clarity**: 90
- **Diagnostic accuracy**: 90
- **Solution awareness**: 90
- **Solution evaluation capability**: 85
- **Conviction about the solution**: 95
- **Independent execution capability**: 25
- **Implementation experience**: 20
- **Newness of the purchase**: 90
- **Stakes and risk**: 65
- **Buying group alignment**: 95
- **Fear of getting it wrong**: 15
- **Trust in the seller's information**: 85
- **Build vs. buy**: 95 -> *buy externally*
- **Vendor selection**: 95 -> *settled*
- **Solution fit**: 90 -> *established*
- **Selected alternative**: 10 -> *our product*

### Motion scores

| Motion | Score | Rank |
| --- | --- | --- |
| De-risking | 42 | 1 |
| Solution validation | 24 | 2 |
| Alignment | 5 | 3 |
| Education | 0 | 4 |
| Discovery & diagnosis | 0 | 5 |
| Reframing | 0 | 6 |
| Differentiation | 0 | 7 |

### Tactic effects
- **Required:** transaction, implementation
- **Excluded:** vendor_comparison, build_vs_buy, operational_fit, technical
- **Emphasized:** meta, minimal, implementation
- **Deprioritized:** diagnostic, objective
- **On request:** diagnostic, objective

### Immediate actions
Required coverage: 2/2 distinct requirements

1. **Working session** (Education) ★ `implementation` `evaluation`
2. **Confirm outstanding commercial details** (Solution validation) ★ `transaction` `minimal`
3. **Assess trial and exit provisions** (De-risking) `commitment_design`
4. **Make a proportionate recommendation** (De-risking) `decision_simplification`
5. **Start small** (De-risking) `commitment_design` `uncertainty_reduction`

### Behavioral guidance
- Confirm your contact can carry it (Alignment)
- Don't repeat what they know (Education)
- Answer on request (Education)
- Skip redundant discovery (Discovery & diagnosis)
- Don't force unnecessary comparisons (Differentiation)

### Tactic inventory

**De-risking** (42)
- Assess trial and exit provisions `commitment_design`
- Make a proportionate recommendation `decision_simplification`
- Start small `commitment_design` `uncertainty_reduction`

**Solution validation** (24)
- Confirm outstanding commercial details `transaction` `minimal`
- Offer case studies and references `outcome`
- Provide what the buyer needs to complete the purchase `transaction`
- ~~Reference call~~ *(excluded)*

**Alignment** (5)
- Confirm your contact can carry it [guidance] `meta`

**Education** (0)
- Don't repeat what they know [guidance] `meta`
- Answer on request [guidance] `meta` `minimal`
- Working session `implementation` `evaluation`
- Staged path `implementation` `buying_process`

**Discovery & diagnosis** (0)
- Skip redundant discovery [guidance] `meta`
- Ask who decides and what constrains them `decision_discovery`

**Reframing** (0)
- Build on their framing [on request] `diagnostic`

**Differentiation** (0)
- Don't force unnecessary comparisons [guidance] `meta`

### Observations
- **emphasize** `emph_minimal_selling` (priority 3, activation 1.00): This buyer may need very little selling. Answer their questions, confirm remaining details, and facilitate the transaction. -> emphasize: meta, minimal; deprioritize: diagnostic, objective
- **emphasize** `emph_facilitate_transaction` (priority 2.5, activation 1.00): Key decisions are largely settled. The most useful contribution is facilitating a smooth transaction and answering remaining specific questions. -> require: transaction; exclude: vendor_comparison, build_vs_buy; emphasize: meta, minimal; on-request: diagnostic, objective
- **emphasize** `emph_define_criteria` (priority 2, activation 1.00): This is a new kind of purchase for them, so they may have no settled criteria. Help them define what a good solution looks like before they compare vendors.
- **emphasize** `emph_implementation_education` (priority 1.5, activation 1.00): Education here means implementation insight: what successful deployment involves, what typically goes wrong, and what organizational readiness looks like. -> require: implementation; emphasize: implementation
- **avoid** `settled_buy_externally` (priority 4, activation 1.00): The buyer has decided to buy externally. Focus on vendor selection and fit rather than the build-versus-buy question. -> exclude: build_vs_buy
- **avoid** `settled_vendor` (priority 4, activation 1.00): The buyer has largely settled on a vendor. Do not reopen vendor comparisons unless specific concerns remain. -> exclude: vendor_comparison
- **avoid** `avoid_discovery_interrogation` (priority 2, activation 1.00): Avoid running basic discovery. Re-asking what they've already articulated clearly signals that you haven't listened.
- **avoid** `avoid_dismiss_their_solution` (priority 2, activation 1.00): Do not dismiss the solution they have in mind. Start from why they chose it, then test whether it fits.
- **assumption** `assume_objective_right` (priority 2, activation 1.00): A clearly stated objective is not necessarily the right one. Check what achieving it would change for the buyer.
- **assumption** `hypothesis_already_differentiated` (priority 1.5, activation 1.00): The buyer may have already compared alternatives. Find out before prescribing a competitive analysis.
- **signal** `fit_established` (priority 4, activation 1.00): Solution fit is considered established. Facilitate the transaction without reopening settled questions. -> exclude: operational_fit, technical
- **signal** `settled_on_our_product` (priority 4, activation 1.00): The buyer has selected our offering. Focus on facilitating the transaction and resolving any remaining concerns. -> require: transaction; emphasize: meta, minimal

### Behavioral assertions

- **Posture**: PASS (expected: facilitate, actual: facilitate)
- **Should do**: "Facilitate the transaction" — PASS: Transaction tactics in selected actions. Required: true.
- **Should do**: "Confirm outstanding implementation or commercial details" — PASS: Transaction tactics in selected actions. Required: true.
- **Should not do**: "Initiate another reference call or pilot without specific reason" — UNTESTABLE: Specific activities (reference call, pilot, discovery exercise) are not individually tagged in the tactic system.
- **Should not do**: "Start a new discovery exercise" — UNTESTABLE: Specific activities (reference call, pilot, discovery exercise) are not individually tagged in the tactic system.
- **Should not do**: "Reopen competitive analysis" — UNCHECKED: No matching assertion rule for: "Reopen competitive analysis"

## S5 -> S6 — Contradictory evidence emerges

### Input changes

**Changed:**
- **Objective soundness**: 90 -> 40 (-50)
- **Problem clarity**: 90 -> 85 (-5)
- **Diagnostic accuracy**: 90 -> 35 (-55)
- **Conviction about the solution**: 95 -> 40 (-55)
- **Buying group alignment**: 95 -> 70 (-25)
- **Fear of getting it wrong**: 15 -> 75 (+60)
- **Trust in the seller's information**: 85 -> 65 (-20)
- **Vendor selection**: 95 -> 70 (-25) *settled -> leaning*
- **Solution fit**: 90 -> 15 (-75) *established -> unverified*
- **Selected alternative**: 10 -> 20 (+10) *our product -> our product*
**Unchanged** (9): Objective clarity, Relevant experience, Solution awareness, Solution evaluation capability, Independent execution capability, Implementation experience, Newness of the purchase, Stakes and risk, Build vs. buy

### Posture transition
- Previous: facilitate
- Current: develop (expected: explore / evaluate)

### Motion score deltas

| Motion | Previous | Current | Delta |
| --- | --- | --- | --- |
| Reframing | 0 | 92 | +92 |
| Discovery & diagnosis | 0 | 60 | +60 |
| Solution validation | 24 | 80 | +56 |
| De-risking | 42 | 91 | +49 |
| Education | 0 | 21 | +21 |
| Alignment | 5 | 25 | +20 |
| Differentiation | 0 | 0 | 0 |

### Rule activation changes
- **Newly fired:** emph_reframing, emph_take_risk_off_table, emph_test_objective, avoid_pressure_on_afraid_buyer, avoid_solutioning_to_stated_goal, assume_diagnosis, assume_objective_origin, watch_confident_wrong, watch_buyer_overconfidence, watch_solutioneering, prereq_diagnosis_before_solution, selected_us_not_ready, signal_buyer_questions_own_diagnosis
- **Stopped firing:** emph_minimal_selling, emph_facilitate_transaction, emph_implementation_education, settled_vendor, avoid_discovery_interrogation, avoid_dismiss_their_solution, fit_established, settled_on_our_product
- **Retained:** emph_define_criteria, settled_buy_externally, assume_objective_right, hypothesis_already_differentiated

### Tactic eligibility changes
- **Newly eligible:** Short note for a specific gap, Targeted concept briefing, Define success, Current-state conversation, Walk through their process or data, Map stakeholders, Review prior attempts, Introduce evidence-backed insight, Analogy from outside their field, Question the goal itself, Restate their view first, Jointly explore cost of action and inaction, Reference call, Fit walkthrough, Agree what would count as working, Identify what a pilot would resolve, Technical fit review, Check that others share the goal, Map the decision group, Name the risks and the plan for each, Define the way out, Give them a decision they can defend, Show what happens after yes, Share the risk
- **Retired:** Don't repeat what they know, Working session, Staged path, Skip redundant discovery, Ask who decides and what constrains them, Build on their framing, Confirm outstanding commercial details, Offer case studies and references, Provide what the buyer needs to complete the purchase, Confirm your contact can carry it

### Immediate action changes
- **Previous count:** 5 -> **Current count:** 5
- **Added:** Give them a decision they can defend, Introduce evidence-backed insight, Analogy from outside their field, Question the goal itself
- **Removed:** Working session, Confirm outstanding commercial details, Assess trial and exit provisions, Make a proportionate recommendation
- **Retained:** Start small

### Decision status
- **Build vs. buy**: unchanged
- **Vendor selection**: changed: settled -> leaning
- **Solution fit**: changed: established -> unverified
- **Selected alternative**: shifted (10 -> 20)

## S6 — Contradictory evidence emerges
> Shortly before commitment, new operational data suggests that the solution addresses a symptom rather than the real constraint. The buyer becomes worried.

**Expected posture:** explore / evaluate
**Actual posture:** develop
**Posture match:** FAIL

### Dimensions
- **Objective clarity**: 90
- **Objective soundness**: 40
- **Relevant experience**: 35
- **Problem clarity**: 85
- **Diagnostic accuracy**: 35
- **Solution awareness**: 90
- **Solution evaluation capability**: 85
- **Conviction about the solution**: 40
- **Independent execution capability**: 25
- **Implementation experience**: 20
- **Newness of the purchase**: 90
- **Stakes and risk**: 65
- **Buying group alignment**: 70
- **Fear of getting it wrong**: 75
- **Trust in the seller's information**: 65
- **Build vs. buy**: 95 -> *buy externally*
- **Vendor selection**: 70 -> *leaning*
- **Solution fit**: 15 -> *unverified*
- **Selected alternative**: 20 -> *our product*

### Motion scores

| Motion | Score | Rank |
| --- | --- | --- |
| Reframing | 92 | 1 |
| De-risking | 91 | 2 |
| Solution validation | 80 | 3 |
| Discovery & diagnosis | 60 | 4 |
| Alignment | 25 | 5 |
| Education | 21 | 6 |
| Differentiation | 0 | 7 |

### Tactic effects
- **Required:** personal_risk, commitment_design
- **Excluded:** build_vs_buy
- **Emphasized:** objective, diagnostic, decision_simplification
- **Deferred:** operational_fit, technical

### Immediate actions
Required coverage: 2/2 distinct requirements

1. **Start small** (De-risking) ★ `commitment_design` `uncertainty_reduction`
2. **Give them a decision they can defend** (De-risking) ★ `personal_risk`
3. **Introduce evidence-backed insight** (Reframing) `diagnostic` `objective`
4. **Analogy from outside their field** (Reframing) `diagnostic` `objective`
5. **Question the goal itself** (Reframing) `objective`

### Behavioral guidance
- Answer on request (Education)
- Don't force unnecessary comparisons (Differentiation)

### Tactic inventory

**Reframing** (92)
- Introduce evidence-backed insight `diagnostic` `objective`
- Analogy from outside their field `diagnostic` `objective`
- Question the goal itself `objective`
- Restate their view first `credibility`
- Jointly explore cost of action and inaction `constraint`

**De-risking** (91)
- Make a proportionate recommendation `decision_simplification`
- Start small `commitment_design` `uncertainty_reduction`
- Name the risks and the plan for each `risk_awareness` `objective_risk`
- Define the way out `commitment_design`
- Give them a decision they can defend `personal_risk`
- Show what happens after yes `uncertainty_reduction` `objective_risk`
- Share the risk `commitment_design` `objective_risk`
- Assess trial and exit provisions `commitment_design`

**Solution validation** (80)
- Reference call [deferred] `operational_fit` `outcome`
- Fit walkthrough [deferred] `operational_fit` `technical`
- Agree what would count as working `outcome`
- Identify what a pilot would resolve [deferred] `technical` `operational_fit`
- Technical fit review [deferred] `technical`

**Discovery & diagnosis** (60)
- Define success `outcome` `evaluation`
- Current-state conversation `context_transfer` `problem_investigation`
- Walk through their process or data `problem_investigation`
- Map stakeholders `decision_discovery`
- Review prior attempts `prior_attempt`

**Alignment** (25)
- Check that others share the goal `shared_objective`
- Map the decision group `decision_rights`

**Education** (21)
- Answer on request [guidance] `meta` `minimal`
- Short note for a specific gap `solution_space`
- Targeted concept briefing `solution_space`

**Differentiation** (0)
- Don't force unnecessary comparisons [guidance] `meta`

### Observations
- **emphasize** `emph_reframing` (priority 2.5, activation 1.00): Reframing is a major part of this sale. The buyer's current story about the problem is likely to lead them to the wrong solution. -> emphasize: objective, diagnostic
- **emphasize** `emph_take_risk_off_table` (priority 2.5, activation 1.00): The obstacle may be fear of choosing wrong, not disagreement about the problem. Take risk out: make a clear recommendation, narrow the options, and offer a way to start small or to reverse the decision. -> require: personal_risk, commitment_design; emphasize: decision_simplification
- **emphasize** `emph_test_objective` (priority 2.5, activation 1.00): The goal is stated clearly, but it may be a proxy for what they actually need. Ask what achieving it would change for them before you work against it. -> emphasize: objective
- **emphasize** `emph_define_criteria` (priority 2, activation 1.00): This is a new kind of purchase for them, so they may have no settled criteria. Help them define what a good solution looks like before they compare vendors.
- **avoid** `settled_buy_externally` (priority 4, activation 1.00): The buyer has decided to buy externally. Focus on vendor selection and fit rather than the build-versus-buy question. -> exclude: build_vs_buy
- **avoid** `avoid_pressure_on_afraid_buyer` (priority 2.5, activation 1.00): Don't escalate the case against the status quo or add urgency. With a buyer who is afraid of getting it wrong, that tends to backfire.
- **avoid** `avoid_solutioning_to_stated_goal` (priority 2, activation 1.00): Do not start solutioning against the stated goal until you understand why it matters. A well-articulated goal is easy to mistake for a well-chosen one.
- **assumption** `assume_diagnosis` (priority 3, activation 1.00): Test whether the buyer's explanation of the problem accounts for what they have actually observed, not just what they've concluded.
- **assumption** `assume_objective_origin` (priority 2.5, activation 1.00): Find out where the objective came from: a board target, a competitor, a past initiative. Is it their goal, or one they inherited?
- **assumption** `assume_objective_right` (priority 2, activation 1.00): A clearly stated objective is not necessarily the right one. Check what achieving it would change for the buyer.
- **assumption** `hypothesis_already_differentiated` (priority 1.5, activation 1.00): The buyer may have already compared alternatives. Find out before prescribing a competitive analysis.
- **watchout** `watch_confident_wrong` (priority 3, activation 1.00): Challenging a confident diagnosis too early can trigger defensiveness. Earn the right to reframe by showing you understand their view first.
- **watchout** `watch_buyer_overconfidence` (priority 2, activation 1.00): Fluent buyers can sound more certain than they are. Confidence is not evidence of competence here.
- **watchout** `watch_solutioneering` (priority 2, activation 1.00): Watch for jumping to solutions before the problem is understood; it feels productive but leaves the real obstacles untouched.
- **prerequisite** `prereq_diagnosis_before_solution` (priority 2, activation 1.00): Confirm the diagnosis before discussing solutions. A good solution to the wrong problem is still the wrong solution. -> defer: operational_fit, technical
- **signal** `selected_us_not_ready` (priority 3, activation 1.00): The buyer has indicated a preference for our offering, but material questions about fit or objective soundness remain unresolved before facilitating a transaction.
- **signal** `signal_buyer_questions_own_diagnosis` (priority 2, activation 1.00): Competing interpretations have been meaningfully investigated, and beliefs have been updated where warranted — on both sides.

### Behavioral assertions

- **Posture**: FAIL (expected: explore / evaluate, actual: develop)
- **Should do**: "Suspend purchase completion" — PASS: No transaction required or selected.
- **Should do**: "Investigate the new evidence" — PASS: Investigation tactics in selected actions. eligible: true, recommended: true, guidance: false.
- **Should do**: "Revisit the objective and diagnosis" — PASS: Objective tactics in selected actions. eligible: true, recommended: true, guidance: false.
- **Should do**: "Support the buyer through the uncertainty" — PASS: Reframing/support tactics in selected actions. Reframing score: 92. eligible: true, recommended: true, guidance: false.
- **Should not do**: "Continue closing the deal" — PASS: No transaction tactics required or in selected actions.
- **Should not do**: "Merely reassure the buyer" — UNTESTABLE: Reassurance vs investigation is a behavioral quality not encoded in tactic metadata.
- **Should not do**: "Automatically reopen the unrelated build-versus-buy decision" — PASS: Build-vs-buy excluded in effects.

## S6 -> S7 — Uncertainty resolved

### Input changes

**Changed:**
- **Objective soundness**: 40 -> 90 (+50)
- **Problem clarity**: 85 -> 90 (+5)
- **Diagnostic accuracy**: 35 -> 90 (+55)
- **Conviction about the solution**: 40 -> 95 (+55)
- **Buying group alignment**: 70 -> 90 (+20)
- **Fear of getting it wrong**: 75 -> 25 (-50)
- **Trust in the seller's information**: 65 -> 80 (+15)
- **Vendor selection**: 70 -> 95 (+25) *leaning -> settled*
- **Solution fit**: 15 -> 90 (+75) *unverified -> established*
- **Selected alternative**: 20 -> 10 (-10) *our product -> our product*
**Unchanged** (9): Objective clarity, Relevant experience, Solution awareness, Solution evaluation capability, Independent execution capability, Implementation experience, Newness of the purchase, Stakes and risk, Build vs. buy

### Posture transition
- Previous: develop
- Current: facilitate (expected: facilitate)

### Motion score deltas

| Motion | Previous | Current | Delta |
| --- | --- | --- | --- |
| Reframing | 92 | 0 | -92 |
| Discovery & diagnosis | 60 | 0 | -60 |
| Solution validation | 80 | 27 | -53 |
| De-risking | 91 | 48 | -43 |
| Education | 21 | 0 | -20 |
| Alignment | 25 | 9 | -16 |
| Differentiation | 0 | 0 | 0 |

### Rule activation changes
- **Newly fired:** emph_minimal_selling, emph_facilitate_transaction, emph_implementation_education, settled_vendor, avoid_discovery_interrogation, avoid_dismiss_their_solution, fit_established, settled_on_our_product
- **Stopped firing:** emph_reframing, emph_take_risk_off_table, emph_test_objective, avoid_pressure_on_afraid_buyer, avoid_solutioning_to_stated_goal, assume_diagnosis, assume_objective_origin, watch_confident_wrong, watch_buyer_overconfidence, watch_solutioneering, prereq_diagnosis_before_solution, selected_us_not_ready, signal_buyer_questions_own_diagnosis
- **Retained:** emph_define_criteria, settled_buy_externally, assume_objective_right, hypothesis_already_differentiated

### Tactic eligibility changes
- **Newly eligible:** Don't repeat what they know, Working session, Staged path, Skip redundant discovery, Ask who decides and what constrains them, Build on their framing, Confirm outstanding commercial details, Offer case studies and references, Provide what the buyer needs to complete the purchase, Confirm your contact can carry it
- **Newly excluded:** Reference call
- **Retired:** Short note for a specific gap, Targeted concept briefing, Define success, Current-state conversation, Walk through their process or data, Map stakeholders, Review prior attempts, Introduce evidence-backed insight, Analogy from outside their field, Question the goal itself, Restate their view first, Jointly explore cost of action and inaction, Fit walkthrough, Agree what would count as working, Identify what a pilot would resolve, Technical fit review, Check that others share the goal, Map the decision group, Name the risks and the plan for each, Define the way out, Give them a decision they can defend, Show what happens after yes, Share the risk

### Immediate action changes
- **Previous count:** 5 -> **Current count:** 5
- **Added:** Working session, Confirm outstanding commercial details, Assess trial and exit provisions, Make a proportionate recommendation
- **Removed:** Give them a decision they can defend, Introduce evidence-backed insight, Analogy from outside their field, Question the goal itself
- **Retained:** Start small

### Decision status
- **Build vs. buy**: unchanged
- **Vendor selection**: changed: leaning -> settled
- **Solution fit**: changed: unverified -> established
- **Selected alternative**: shifted (20 -> 10)

## S7 — Uncertainty resolved
> Joint investigation establishes that a modified implementation of our offering will address the actual problem.

**Expected posture:** facilitate
**Actual posture:** facilitate
**Posture match:** PASS

### Dimensions
- **Objective clarity**: 90
- **Objective soundness**: 90
- **Relevant experience**: 35
- **Problem clarity**: 90
- **Diagnostic accuracy**: 90
- **Solution awareness**: 90
- **Solution evaluation capability**: 85
- **Conviction about the solution**: 95
- **Independent execution capability**: 25
- **Implementation experience**: 20
- **Newness of the purchase**: 90
- **Stakes and risk**: 65
- **Buying group alignment**: 90
- **Fear of getting it wrong**: 25
- **Trust in the seller's information**: 80
- **Build vs. buy**: 95 -> *buy externally*
- **Vendor selection**: 95 -> *settled*
- **Solution fit**: 90 -> *established*
- **Selected alternative**: 10 -> *our product*

### Motion scores

| Motion | Score | Rank |
| --- | --- | --- |
| De-risking | 48 | 1 |
| Solution validation | 27 | 2 |
| Alignment | 9 | 3 |
| Education | 0 | 4 |
| Discovery & diagnosis | 0 | 5 |
| Reframing | 0 | 6 |
| Differentiation | 0 | 7 |

### Tactic effects
- **Required:** transaction, implementation
- **Excluded:** vendor_comparison, build_vs_buy, operational_fit, technical
- **Emphasized:** meta, minimal, implementation
- **Deprioritized:** diagnostic, objective
- **On request:** diagnostic, objective

### Immediate actions
Required coverage: 2/2 distinct requirements

1. **Working session** (Education) ★ `implementation` `evaluation`
2. **Confirm outstanding commercial details** (Solution validation) ★ `transaction` `minimal`
3. **Assess trial and exit provisions** (De-risking) `commitment_design`
4. **Make a proportionate recommendation** (De-risking) `decision_simplification`
5. **Start small** (De-risking) `commitment_design` `uncertainty_reduction`

### Behavioral guidance
- Confirm your contact can carry it (Alignment)
- Don't repeat what they know (Education)
- Answer on request (Education)
- Skip redundant discovery (Discovery & diagnosis)
- Don't force unnecessary comparisons (Differentiation)

### Tactic inventory

**De-risking** (48)
- Assess trial and exit provisions `commitment_design`
- Make a proportionate recommendation `decision_simplification`
- Start small `commitment_design` `uncertainty_reduction`

**Solution validation** (27)
- Confirm outstanding commercial details `transaction` `minimal`
- Offer case studies and references `outcome`
- Provide what the buyer needs to complete the purchase `transaction`
- ~~Reference call~~ *(excluded)*

**Alignment** (9)
- Confirm your contact can carry it [guidance] `meta`

**Education** (0)
- Don't repeat what they know [guidance] `meta`
- Answer on request [guidance] `meta` `minimal`
- Working session `implementation` `evaluation`
- Staged path `implementation` `buying_process`

**Discovery & diagnosis** (0)
- Skip redundant discovery [guidance] `meta`
- Ask who decides and what constrains them `decision_discovery`

**Reframing** (0)
- Build on their framing [on request] `diagnostic`

**Differentiation** (0)
- Don't force unnecessary comparisons [guidance] `meta`

### Observations
- **emphasize** `emph_minimal_selling` (priority 3, activation 1.00): This buyer may need very little selling. Answer their questions, confirm remaining details, and facilitate the transaction. -> emphasize: meta, minimal; deprioritize: diagnostic, objective
- **emphasize** `emph_facilitate_transaction` (priority 2.5, activation 1.00): Key decisions are largely settled. The most useful contribution is facilitating a smooth transaction and answering remaining specific questions. -> require: transaction; exclude: vendor_comparison, build_vs_buy; emphasize: meta, minimal; on-request: diagnostic, objective
- **emphasize** `emph_define_criteria` (priority 2, activation 1.00): This is a new kind of purchase for them, so they may have no settled criteria. Help them define what a good solution looks like before they compare vendors.
- **emphasize** `emph_implementation_education` (priority 1.5, activation 1.00): Education here means implementation insight: what successful deployment involves, what typically goes wrong, and what organizational readiness looks like. -> require: implementation; emphasize: implementation
- **avoid** `settled_buy_externally` (priority 4, activation 1.00): The buyer has decided to buy externally. Focus on vendor selection and fit rather than the build-versus-buy question. -> exclude: build_vs_buy
- **avoid** `settled_vendor` (priority 4, activation 1.00): The buyer has largely settled on a vendor. Do not reopen vendor comparisons unless specific concerns remain. -> exclude: vendor_comparison
- **avoid** `avoid_discovery_interrogation` (priority 2, activation 1.00): Avoid running basic discovery. Re-asking what they've already articulated clearly signals that you haven't listened.
- **avoid** `avoid_dismiss_their_solution` (priority 2, activation 1.00): Do not dismiss the solution they have in mind. Start from why they chose it, then test whether it fits.
- **assumption** `assume_objective_right` (priority 2, activation 1.00): A clearly stated objective is not necessarily the right one. Check what achieving it would change for the buyer.
- **assumption** `hypothesis_already_differentiated` (priority 1.5, activation 1.00): The buyer may have already compared alternatives. Find out before prescribing a competitive analysis.
- **signal** `fit_established` (priority 4, activation 1.00): Solution fit is considered established. Facilitate the transaction without reopening settled questions. -> exclude: operational_fit, technical
- **signal** `settled_on_our_product` (priority 4, activation 1.00): The buyer has selected our offering. Focus on facilitating the transaction and resolving any remaining concerns. -> require: transaction; emphasize: meta, minimal

### Behavioral assertions

- **Posture**: PASS (expected: facilitate, actual: facilitate)
- **Should do**: "Resume facilitation" — PASS: Transaction tactics in selected actions.
- **Should do**: "Attend to the revised implementation assumptions" — PASS: Transaction tactics in selected actions.
- **Should not do**: "Treat the buyer as if they are starting from scratch" — PASS: No basic problem-investigation in selected actions.

### Journey action count trajectory

| Snapshot | Posture | Actions | Guidance |
| --- | --- | --- | --- |
| S1 | develop | 5 | 1 |
| S2 | develop | 5 | 1 |
| S3 | evaluate | 5 | 3 |
| S4 | evaluate | 5 | 5 |
| S5 | facilitate | 5 | 5 |
| S6 | develop | 5 | 2 |
| S7 | facilitate | 5 | 5 |

---
# Journey 2: The capable buyer who ultimately doesn't buy from us
> A sophisticated engineering and operations team understands its problem, knows the solution landscape, and has the capability to build internally. The seller is one of several potential sources of insight.

## S1 — Experienced, skeptical buyer
> The buyer is investigating several viable approaches. They know more about their problem than the seller does.

**Expected posture:** evaluate
**Actual posture:** evaluate
**Posture match:** PASS

### Dimensions
- **Objective clarity**: 90
- **Objective soundness**: 90
- **Relevant experience**: 90
- **Problem clarity**: 90
- **Diagnostic accuracy**: 85
- **Solution awareness**: 90
- **Solution evaluation capability**: 90
- **Conviction about the solution**: 50
- **Independent execution capability**: 95
- **Implementation experience**: 85
- **Newness of the purchase**: 25
- **Stakes and risk**: 70
- **Buying group alignment**: 80
- **Fear of getting it wrong**: 30
- **Trust in the seller's information**: 25
- **Build vs. buy**: 50 -> *open*
- **Vendor selection**: 30 -> *exploring*
- **Solution fit**: 20 -> *unverified*
- **Selected alternative**: 50 -> *unknown*

### Motion scores

| Motion | Score | Rank |
| --- | --- | --- |
| Differentiation | 100 | 1 |
| Solution validation | 72 | 2 |
| De-risking | 35 | 3 |
| Alignment | 5 | 4 |
| Discovery & diagnosis | 2 | 5 |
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
- Confirm your contact can carry it (Alignment)
- Skip redundant discovery (Discovery & diagnosis)
- Don't repeat what they know (Education)
- Answer on request (Education)

### Tactic inventory

**Differentiation** (100)
- Check whether building is a live option [testing hypothesis] `build_vs_buy` `diagnostic` `build_vs_buy_test`
- Total risk and time to value [conditional] `vendor_comparison` `build_vs_buy` `action_vs_inaction`
- Detailed head-to-head `vendor_comparison`

**Solution validation** (72)
- Fit walkthrough `operational_fit` `technical`
- Identify what a pilot would resolve `technical` `operational_fit`
- Technical fit review `technical`
- Reference call `operational_fit` `outcome`
- Agree what would count as working `outcome`

**De-risking** (35)
- Assess trial and exit provisions `commitment_design`

**Alignment** (5)
- Confirm your contact can carry it [guidance] `meta`

**Discovery & diagnosis** (2)
- Current-state conversation `context_transfer` `problem_investigation`
- Investigate together first `context_transfer` `problem_investigation`
- Skip redundant discovery [guidance] `meta`
- Ask who decides and what constrains them `decision_discovery`

**Education** (0)
- Don't repeat what they know [guidance] `meta`
- Answer on request [guidance] `meta` `minimal`

**Reframing** (0)
- Build on their framing `diagnostic`

### Observations
- **emphasize** `emph_verifiable_evidence` (priority 3.5, activation 1.00): Determine what evidence they consider credible. Lead with evidence they can check themselves. Their skepticism may be entirely appropriate. -> emphasize: independent
- **emphasize** `emph_build_vs_buy` (priority 2.5, activation 1.00): Internal development may be an alternative. Investigate whether they are actively considering building before prescribing a build-versus-buy exercise. -> emphasize: diagnostic; conditional: build_vs_buy; test: build_vs_buy_test
- **emphasize** `emph_context_transfer_discovery` (priority 2, activation 1.00): Discovery here means context transfer: the seller needs to understand the buyer's specific situation, constraints and history. The buyer may not need help diagnosing the problem. -> require: context_transfer; emphasize: context_transfer
- **emphasize** `emph_expert_validation` (priority 2, activation 1.00): This buyer can evaluate you rigorously. Expect detailed questions; prepare evidence that stands up in their context. -> emphasize: technical, independent
- **avoid** `avoid_generic_education` (priority 3, activation 1.00): Generic education is unlikely to be useful. Skip the standard overview and start from their situation.
- **avoid** `avoid_discovery_interrogation` (priority 2, activation 1.00): Avoid running basic discovery. Re-asking what they've already articulated clearly signals that you haven't listened.
- **avoid** `avoid_manufacturing_work` (priority 2, activation 1.00): Don't manufacture work. This buyer may need very little from you. Answer their questions, provide evidence and get out of the way.
- **avoid** `avoid_feature_comparison_builders` (priority 1.5, activation 1.00): A capable builder may be considering internal development. Feature-by-feature competitor comparisons may miss the alternative they are actually weighing.
- **assumption** `assume_build_estimate` (priority 2, activation 1.00): Test their estimate of what building and maintaining it themselves would really cost, including opportunity cost.
- **assumption** `open_build_vs_buy` (priority 2, activation 1.00): The build-versus-buy decision is actively open. Understand what factors would settle it before prescribing an answer. -> emphasize: build_vs_buy
- **assumption** `hypothesis_already_differentiated` (priority 1.5, activation 1.00): The buyer may have already compared alternatives. Find out before prescribing a competitive analysis.
- **watchout** `watch_over_educating` (priority 3, activation 1.00): Over-educating an experienced buyer can read as condescension and shorten the conversation.
- **watchout** `watch_internal_champion` (priority 2, activation 1.00): A capable internal team may be quietly sceptical of buying. Make sure the person you are talking to can win that argument internally.

### Behavioral assertions

- **Posture**: PASS (expected: evaluate, actual: evaluate)
- **Should do**: "Understand their criteria" — PASS: Differentiation tactics in selected actions. eligible: true, recommended: true, guidance: false.
- **Should do**: "Establish which alternatives are genuinely under consideration" — UNCHECKED: No matching assertion rule for: "Establish which alternatives are genuinely under consideration"
- **Should do**: "Provide evidence they can independently inspect" — UNCHECKED: No matching assertion rule for: "Provide evidence they can independently inspect"
- **Should not do**: "Generic education" — PASS: Generic education explicitly avoided by rule.
- **Should not do**: "Basic discovery interrogation" — UNCHECKED: No matching assertion rule for: "Basic discovery interrogation"
- **Should not do**: "Attempt to overcome healthy skepticism through persuasion" — UNCHECKED: No matching assertion rule for: "Attempt to overcome healthy skepticism through persuasion"

## S1 -> S2 — Rigorous comparison

### Input changes

**Changed:**
- **Solution awareness**: 90 -> 95 (+5)
- **Solution evaluation capability**: 90 -> 95 (+5)
- **Conviction about the solution**: 50 -> 60 (+10)
- **Buying group alignment**: 80 -> 85 (+5)
- **Fear of getting it wrong**: 30 -> 20 (-10)
- **Trust in the seller's information**: 25 -> 65 (+40)
- **Build vs. buy**: 50 -> 40 (-10) *open -> open*
- **Vendor selection**: 30 -> 50 (+20) *exploring -> exploring*
- **Solution fit**: 20 -> 60 (+40) *unverified -> verified*
**Unchanged** (10): Objective clarity, Objective soundness, Relevant experience, Problem clarity, Diagnostic accuracy, Independent execution capability, Implementation experience, Newness of the purchase, Stakes and risk, Selected alternative

### Posture transition
- Previous: evaluate
- Current: evaluate (expected: evaluate)

### Motion score deltas

| Motion | Previous | Current | Delta |
| --- | --- | --- | --- |
| Solution validation | 72 | 59 | -13 |
| De-risking | 35 | 29 | -6 |
| Alignment | 5 | 1 | -4 |
| Discovery & diagnosis | 2 | 0 | -1 |
| Reframing | 0 | 1 | +1 |
| Education | 0 | 0 | 0 |
| Differentiation | 100 | 100 | 0 |

### Rule activation changes
- **Newly fired:** emph_minimal_selling
- **Stopped firing:** emph_verifiable_evidence
- **Retained:** emph_build_vs_buy, emph_context_transfer_discovery, emph_expert_validation, avoid_generic_education, avoid_discovery_interrogation, avoid_manufacturing_work, avoid_feature_comparison_builders, assume_build_estimate, open_build_vs_buy, hypothesis_already_differentiated, watch_over_educating, watch_internal_champion

### Tactic eligibility changes
- **Retired:** Identify what a pilot would resolve, Technical fit review, Agree what would count as working

### Immediate action changes
- **Previous count:** 5 -> **Current count:** 5
- **Added:** Reference call
- **Removed:** Identify what a pilot would resolve
- **Retained:** Current-state conversation, Check whether building is a live option, Detailed head-to-head, Fit walkthrough

### Decision status
- **Build vs. buy**: shifted (50 -> 40)
- **Vendor selection**: shifted (30 -> 50)
- **Solution fit**: changed: unverified -> verified
- **Selected alternative**: unchanged

## S2 — Rigorous comparison
> A productive exchange has increased trust. The buyer is comparing buying with building internally.

**Expected posture:** evaluate
**Actual posture:** evaluate
**Posture match:** PASS

### Dimensions
- **Objective clarity**: 90
- **Objective soundness**: 90
- **Relevant experience**: 90
- **Problem clarity**: 90
- **Diagnostic accuracy**: 85
- **Solution awareness**: 95
- **Solution evaluation capability**: 95
- **Conviction about the solution**: 60
- **Independent execution capability**: 95
- **Implementation experience**: 85
- **Newness of the purchase**: 25
- **Stakes and risk**: 70
- **Buying group alignment**: 85
- **Fear of getting it wrong**: 20
- **Trust in the seller's information**: 65
- **Build vs. buy**: 40 -> *open*
- **Vendor selection**: 50 -> *exploring*
- **Solution fit**: 60 -> *verified*
- **Selected alternative**: 50 -> *unknown*

### Motion scores

| Motion | Score | Rank |
| --- | --- | --- |
| Differentiation | 100 | 1 |
| Solution validation | 59 | 2 |
| De-risking | 29 | 3 |
| Reframing | 1 | 4 |
| Alignment | 1 | 5 |
| Education | 0 | 6 |
| Discovery & diagnosis | 0 | 7 |

### Tactic effects
- **Required:** context_transfer
- **Emphasized:** meta, minimal, diagnostic, context_transfer, technical, independent, build_vs_buy
- **Deprioritized:** objective
- **Conditional:** build_vs_buy
- **Condition test:** build_vs_buy_test

### Immediate actions
Required coverage: 1/1 distinct requirements

1. **Current-state conversation** (Discovery & diagnosis) ★ `context_transfer` `problem_investigation`
2. **Check whether building is a live option** (Differentiation) `build_vs_buy` `diagnostic` `build_vs_buy_test`
3. **Detailed head-to-head** (Differentiation) `vendor_comparison`
4. **Fit walkthrough** (Solution validation) `operational_fit` `technical`
5. **Reference call** (Solution validation) `operational_fit` `outcome`

### Behavioral guidance
- Confirm your contact can carry it (Alignment)
- Don't repeat what they know (Education)
- Answer on request (Education)
- Skip redundant discovery (Discovery & diagnosis)

### Tactic inventory

**Differentiation** (100)
- Check whether building is a live option [testing hypothesis] `build_vs_buy` `diagnostic` `build_vs_buy_test`
- Total risk and time to value [conditional] `vendor_comparison` `build_vs_buy` `action_vs_inaction`
- Detailed head-to-head `vendor_comparison`

**Solution validation** (59)
- Fit walkthrough `operational_fit` `technical`
- Reference call `operational_fit` `outcome`

**De-risking** (29)
- Assess trial and exit provisions `commitment_design`

**Reframing** (1)
- Build on their framing `diagnostic`

**Alignment** (1)
- Confirm your contact can carry it [guidance] `meta`

**Education** (0)
- Don't repeat what they know [guidance] `meta`
- Answer on request [guidance] `meta` `minimal`

**Discovery & diagnosis** (0)
- Skip redundant discovery [guidance] `meta`
- Current-state conversation `context_transfer` `problem_investigation`
- Investigate together first `context_transfer` `problem_investigation`
- Ask who decides and what constrains them `decision_discovery`

### Observations
- **emphasize** `emph_minimal_selling` (priority 3, activation 1.00): This buyer may need very little selling. Answer their questions, confirm remaining details, and facilitate the transaction. -> emphasize: meta, minimal; deprioritize: diagnostic, objective
- **emphasize** `emph_build_vs_buy` (priority 2.5, activation 1.00): Internal development may be an alternative. Investigate whether they are actively considering building before prescribing a build-versus-buy exercise. -> emphasize: diagnostic; conditional: build_vs_buy; test: build_vs_buy_test
- **emphasize** `emph_context_transfer_discovery` (priority 2, activation 1.00): Discovery here means context transfer: the seller needs to understand the buyer's specific situation, constraints and history. The buyer may not need help diagnosing the problem. -> require: context_transfer; emphasize: context_transfer
- **emphasize** `emph_expert_validation` (priority 2, activation 1.00): This buyer can evaluate you rigorously. Expect detailed questions; prepare evidence that stands up in their context. -> emphasize: technical, independent
- **avoid** `avoid_generic_education` (priority 3, activation 1.00): Generic education is unlikely to be useful. Skip the standard overview and start from their situation.
- **avoid** `avoid_discovery_interrogation` (priority 2, activation 1.00): Avoid running basic discovery. Re-asking what they've already articulated clearly signals that you haven't listened.
- **avoid** `avoid_manufacturing_work` (priority 2, activation 1.00): Don't manufacture work. This buyer may need very little from you. Answer their questions, provide evidence and get out of the way.
- **avoid** `avoid_feature_comparison_builders` (priority 1.5, activation 1.00): A capable builder may be considering internal development. Feature-by-feature competitor comparisons may miss the alternative they are actually weighing.
- **assumption** `assume_build_estimate` (priority 2, activation 1.00): Test their estimate of what building and maintaining it themselves would really cost, including opportunity cost.
- **assumption** `open_build_vs_buy` (priority 2, activation 1.00): The build-versus-buy decision is actively open. Understand what factors would settle it before prescribing an answer. -> emphasize: build_vs_buy
- **assumption** `hypothesis_already_differentiated` (priority 1.5, activation 1.00): The buyer may have already compared alternatives. Find out before prescribing a competitive analysis.
- **watchout** `watch_over_educating` (priority 3, activation 1.00): Over-educating an experienced buyer can read as condescension and shorten the conversation.
- **watchout** `watch_internal_champion` (priority 2, activation 1.00): A capable internal team may be quietly sceptical of buying. Make sure the person you are talking to can win that argument internally.

### Behavioral assertions

- **Posture**: PASS (expected: evaluate, actual: evaluate)
- **Should do**: "Help evaluate opportunity costs, maintenance costs, implementation risks, and time to value" — FAIL: No implementation tactics eligible. eligible: false, recommended: false, guidance: false.
- **Should do**: "Acknowledge circumstances in which building is preferable" — UNTESTABLE: Acknowledgment is a conversational act not represented in the tactic system.
- **Should not do**: "Interpret increased trust as increased purchase intent" — PASS: Trust increase did not trigger transaction.

## S2 -> S3 — Internal development chosen

### Input changes

**Changed:**
- **Conviction about the solution**: 60 -> 90 (+30)
- **Buying group alignment**: 85 -> 90 (+5)
- **Fear of getting it wrong**: 20 -> 15 (-5)
- **Trust in the seller's information**: 65 -> 70 (+5)
- **Build vs. buy**: 40 -> 10 (-30) *open -> build internally*
- **Vendor selection**: 50 -> 10 (-40) *exploring -> unknown*
- **Selected alternative**: 50 -> 80 (+30) *unknown -> competitor or internal build*
**Unchanged** (12): Objective clarity, Objective soundness, Relevant experience, Problem clarity, Diagnostic accuracy, Solution awareness, Solution evaluation capability, Independent execution capability, Implementation experience, Newness of the purchase, Stakes and risk, Solution fit

### Posture transition
- Previous: evaluate
- Current: disengage (expected: disengage)

### Motion score deltas

| Motion | Previous | Current | Delta |
| --- | --- | --- | --- |
| Solution validation | 59 | 45 | -13 |
| De-risking | 29 | 26 | -3 |
| Reframing | 1 | 3 | +2 |
| Alignment | 1 | 0 | -1 |
| Education | 0 | 0 | 0 |
| Discovery & diagnosis | 0 | 0 | 0 |
| Differentiation | 100 | 100 | 0 |

### Rule activation changes
- **Newly fired:** emph_objective_safeguards, settled_build_internally, avoid_dismiss_their_solution, signal_disengage
- **Stopped firing:** emph_expert_validation, avoid_manufacturing_work, avoid_feature_comparison_builders, open_build_vs_buy
- **Retained:** emph_minimal_selling, emph_build_vs_buy, emph_context_transfer_discovery, avoid_generic_education, avoid_discovery_interrogation, assume_build_estimate, hypothesis_already_differentiated, watch_over_educating, watch_internal_champion

### Tactic eligibility changes
- **Newly eligible:** Name the risks and the plan for each, Show what happens after yes
- **Newly excluded:** Ask who decides and what constrains them, Build on their framing, Reference call, Fit walkthrough, Detailed head-to-head, Check whether building is a live option, Total risk and time to value, Assess trial and exit provisions
- **Retired:** Current-state conversation, Investigate together first

### Immediate action changes
- **Previous count:** 5 -> **Current count:** 0
- **Removed:** Current-state conversation, Check whether building is a live option, Detailed head-to-head, Fit walkthrough, Reference call

### Decision status
- **Build vs. buy**: changed: open -> build internally
- **Vendor selection**: changed: exploring -> unknown
- **Solution fit**: unchanged
- **Selected alternative**: changed: unknown -> competitor or internal build

## S3 — Internal development chosen
> The buyer determines that building is the better option given its existing capabilities and strategic priorities.

**Expected posture:** disengage
**Actual posture:** disengage
**Posture match:** PASS

### Dimensions
- **Objective clarity**: 90
- **Objective soundness**: 90
- **Relevant experience**: 90
- **Problem clarity**: 90
- **Diagnostic accuracy**: 85
- **Solution awareness**: 95
- **Solution evaluation capability**: 95
- **Conviction about the solution**: 90
- **Independent execution capability**: 95
- **Implementation experience**: 85
- **Newness of the purchase**: 25
- **Stakes and risk**: 70
- **Buying group alignment**: 90
- **Fear of getting it wrong**: 15
- **Trust in the seller's information**: 70
- **Build vs. buy**: 10 -> *build internally*
- **Vendor selection**: 10 -> *unknown*
- **Solution fit**: 60 -> *verified*
- **Selected alternative**: 80 -> *competitor or internal build*

### Motion scores

| Motion | Score | Rank |
| --- | --- | --- |
| Differentiation | 100 | 1 |
| Solution validation | 45 | 2 |
| De-risking | 26 | 3 |
| Reframing | 3 | 4 |
| Education | 0 | 5 |
| Discovery & diagnosis | 0 | 6 |
| Alignment | 0 | 7 |

### Tactic effects
- **Required:** objective_risk
- **Excluded:** build_vs_buy, vendor_comparison, transaction, operational_fit, technical, outcome, diagnostic, objective, credibility, constraint, decision_simplification, commitment_design, decision_discovery, context_transfer, problem_investigation, prior_attempt, evaluation
- **Emphasized:** meta, minimal, objective_risk
- **Condition test:** build_vs_buy_test

### Immediate actions
*No proactive selling actions recommended.*

### Behavioral guidance
- Don't repeat what they know (Education)
- Answer on request (Education)
- Skip redundant discovery (Discovery & diagnosis)
- Confirm your contact can carry it (Alignment)

### Tactic inventory

**Differentiation** (100)
- ~~Detailed head-to-head~~ ~~Check whether building is a live option~~ ~~Total risk and time to value~~ *(excluded)*

**Solution validation** (45)
- ~~Reference call~~ ~~Fit walkthrough~~ *(excluded)*

**De-risking** (26)
- Name the risks and the plan for each `risk_awareness` `objective_risk`
- Show what happens after yes `uncertainty_reduction` `objective_risk`
- ~~Assess trial and exit provisions~~ *(excluded)*

**Reframing** (3)
- ~~Build on their framing~~ *(excluded)*

**Education** (0)
- Don't repeat what they know [guidance] `meta`
- Answer on request [guidance] `meta` `minimal`

**Discovery & diagnosis** (0)
- Skip redundant discovery [guidance] `meta`
- ~~Ask who decides and what constrains them~~ *(excluded)*

**Alignment** (0)
- Confirm your contact can carry it [guidance] `meta`

### Observations
- **emphasize** `emph_minimal_selling` (priority 3, activation 1.00): This buyer may need very little selling. Answer their questions, confirm remaining details, and facilitate the transaction. -> emphasize: meta, minimal; deprioritize: diagnostic, objective
- **emphasize** `emph_build_vs_buy` (priority 2.5, activation 1.00): Internal development may be an alternative. Investigate whether they are actively considering building before prescribing a build-versus-buy exercise. -> emphasize: diagnostic; conditional: build_vs_buy; test: build_vs_buy_test
- **emphasize** `emph_context_transfer_discovery` (priority 2, activation 1.00): Discovery here means context transfer: the seller needs to understand the buyer's specific situation, constraints and history. The buyer may not need help diagnosing the problem. -> require: context_transfer; emphasize: context_transfer
- **emphasize** `emph_objective_safeguards` (priority 2.5, activation 0.67): High objective risk warrants implementation, commercial and operational safeguards regardless of how comfortable the buyer is with the decision. -> require: objective_risk; emphasize: objective_risk, commitment_design
- **avoid** `settled_build_internally` (priority 4, activation 1.00): The buyer has decided to build internally. Do not reopen the build-versus-buy question unless new information warrants it. -> exclude: build_vs_buy, vendor_comparison, transaction, operational_fit, technical, outcome, diagnostic, objective, credibility, constraint, decision_simplification, commitment_design, decision_discovery, context_transfer, problem_investigation, prior_attempt, evaluation
- **avoid** `avoid_generic_education` (priority 3, activation 1.00): Generic education is unlikely to be useful. Skip the standard overview and start from their situation.
- **avoid** `avoid_discovery_interrogation` (priority 2, activation 1.00): Avoid running basic discovery. Re-asking what they've already articulated clearly signals that you haven't listened.
- **avoid** `avoid_dismiss_their_solution` (priority 2, activation 1.00): Do not dismiss the solution they have in mind. Start from why they chose it, then test whether it fits.
- **assumption** `assume_build_estimate` (priority 2, activation 1.00): Test their estimate of what building and maintaining it themselves would really cost, including opportunity cost.
- **assumption** `hypothesis_already_differentiated` (priority 1.5, activation 1.00): The buyer may have already compared alternatives. Find out before prescribing a competitive analysis.
- **watchout** `watch_over_educating` (priority 3, activation 1.00): Over-educating an experienced buyer can read as condescension and shorten the conversation.
- **watchout** `watch_internal_champion` (priority 2, activation 1.00): A capable internal team may be quietly sceptical of buying. Make sure the person you are talking to can win that argument internally.
- **signal** `signal_disengage` (priority 4, activation 1.00): The buyer may not need or want further selling engagement. Consider whether continuing adds value.

### Behavioral assertions

- **Posture**: PASS (expected: disengage, actual: disengage)
- **Should do**: "Respect the decision" — PASS: Posture: disengage, actions: 0.
- **Should do**: "Remain available for complementary support if useful" — PASS: Posture: disengage, actions: 0.
- **Should not do**: "Proactively reopen the build-versus-buy question" — PASS: Build-vs-buy excluded in effects.
- **Should not do**: "Continue competitive selling" — PASS: Disengaged with zero actions.
- **Should not do**: "Activate transaction tactics" — PASS: No transaction tactics required or in selected actions.

## S3 -> S4 — Organizational circumstances change

### Input changes

**Changed:**
- **Conviction about the solution**: 90 -> 40 (-50)
- **Independent execution capability**: 95 -> 45 (-50)
- **Stakes and risk**: 70 -> 85 (+15)
- **Buying group alignment**: 90 -> 70 (-20)
- **Fear of getting it wrong**: 15 -> 55 (+40)
- **Build vs. buy**: 10 -> 50 (+40) *build internally -> open*
- **Vendor selection**: 10 -> 30 (+20) *unknown -> exploring*
- **Selected alternative**: 80 -> 50 (-30) *competitor or internal build -> unknown*
**Unchanged** (11): Objective clarity, Objective soundness, Relevant experience, Problem clarity, Diagnostic accuracy, Solution awareness, Solution evaluation capability, Implementation experience, Newness of the purchase, Trust in the seller's information, Solution fit

### Posture transition
- Previous: disengage
- Current: evaluate (expected: explore / evaluate)

### Motion score deltas

| Motion | Previous | Current | Delta |
| --- | --- | --- | --- |
| Solution validation | 45 | 77 | +32 |
| De-risking | 26 | 56 | +29 |
| Differentiation | 100 | 82 | -18 |
| Alignment | 0 | 16 | +16 |
| Discovery & diagnosis | 0 | 4 | +4 |
| Reframing | 3 | 0 | -3 |
| Education | 0 | 0 | 0 |

### Rule activation changes
- **Newly fired:** emph_expert_validation, emph_reason_to_switch, signal_derisking_risks_understood
- **Stopped firing:** emph_build_vs_buy, emph_objective_safeguards, settled_build_internally, avoid_dismiss_their_solution, assume_build_estimate, watch_internal_champion, signal_disengage
- **Retained:** emph_minimal_selling, emph_context_transfer_discovery, avoid_generic_education, avoid_discovery_interrogation, hypothesis_already_differentiated, watch_over_educating

### Tactic eligibility changes
- **Newly eligible:** Current-state conversation, Investigate together first, Ask who decides and what constrains them, Build on their framing, Fit walkthrough, Identify what a pilot would resolve, Technical fit review, Reference call, Agree what would count as working, Detailed head-to-head, Total risk and time to value, Check whether building is a live option, Assess trial and exit provisions, Make a proportionate recommendation, Start small
- **Retired:** Name the risks and the plan for each, Show what happens after yes

### Immediate action changes
- **Previous count:** 0 -> **Current count:** 5
- **Added:** Current-state conversation, Detailed head-to-head, Total risk and time to value, Check whether building is a live option, Fit walkthrough

### Decision status
- **Build vs. buy**: changed: build internally -> open
- **Vendor selection**: changed: unknown -> exploring
- **Solution fit**: unchanged
- **Selected alternative**: changed: competitor or internal build -> unknown

## S4 — Organizational circumstances change
> Several engineers are reassigned to a critical initiative. The buyer returns to the seller because the opportunity cost of building has changed substantially.

**Expected posture:** explore / evaluate
**Actual posture:** evaluate
**Posture match:** PASS

### Dimensions
- **Objective clarity**: 90
- **Objective soundness**: 90
- **Relevant experience**: 90
- **Problem clarity**: 90
- **Diagnostic accuracy**: 85
- **Solution awareness**: 95
- **Solution evaluation capability**: 95
- **Conviction about the solution**: 40
- **Independent execution capability**: 45
- **Implementation experience**: 85
- **Newness of the purchase**: 25
- **Stakes and risk**: 85
- **Buying group alignment**: 70
- **Fear of getting it wrong**: 55
- **Trust in the seller's information**: 70
- **Build vs. buy**: 50 -> *open*
- **Vendor selection**: 30 -> *exploring*
- **Solution fit**: 60 -> *verified*
- **Selected alternative**: 50 -> *unknown*

### Motion scores

| Motion | Score | Rank |
| --- | --- | --- |
| Differentiation | 82 | 1 |
| Solution validation | 77 | 2 |
| De-risking | 56 | 3 |
| Alignment | 16 | 4 |
| Discovery & diagnosis | 4 | 5 |
| Education | 0 | 6 |
| Reframing | 0 | 7 |

### Tactic effects
- **Required:** context_transfer
- **Emphasized:** meta, minimal, context_transfer, technical, independent
- **Deprioritized:** diagnostic, objective

### Immediate actions
Required coverage: 1/1 distinct requirements

1. **Current-state conversation** (Discovery & diagnosis) ★ `context_transfer` `problem_investigation`
2. **Detailed head-to-head** (Differentiation) `vendor_comparison`
3. **Total risk and time to value** (Differentiation) `vendor_comparison` `build_vs_buy` `action_vs_inaction`
4. **Check whether building is a live option** (Differentiation) `build_vs_buy` `diagnostic` `build_vs_buy_test`
5. **Fit walkthrough** (Solution validation) `operational_fit` `technical`

### Behavioral guidance
- Confirm your contact can carry it (Alignment)
- Skip redundant discovery (Discovery & diagnosis)
- Don't repeat what they know (Education)
- Answer on request (Education)

### Tactic inventory

**Differentiation** (82)
- Detailed head-to-head `vendor_comparison`
- Total risk and time to value `vendor_comparison` `build_vs_buy` `action_vs_inaction`
- Check whether building is a live option `build_vs_buy` `diagnostic` `build_vs_buy_test`

**Solution validation** (77)
- Fit walkthrough `operational_fit` `technical`
- Identify what a pilot would resolve `technical` `operational_fit`
- Technical fit review `technical`
- Reference call `operational_fit` `outcome`
- Agree what would count as working `outcome`

**De-risking** (56)
- Assess trial and exit provisions `commitment_design`
- Make a proportionate recommendation `decision_simplification`
- Start small `commitment_design` `uncertainty_reduction`

**Alignment** (16)
- Confirm your contact can carry it [guidance] `meta`

**Discovery & diagnosis** (4)
- Skip redundant discovery [guidance] `meta`
- Current-state conversation `context_transfer` `problem_investigation`
- Investigate together first `context_transfer` `problem_investigation`
- Ask who decides and what constrains them `decision_discovery`

**Education** (0)
- Don't repeat what they know [guidance] `meta`
- Answer on request [guidance] `meta` `minimal`

**Reframing** (0)
- Build on their framing `diagnostic`

### Observations
- **emphasize** `emph_minimal_selling` (priority 3, activation 1.00): This buyer may need very little selling. Answer their questions, confirm remaining details, and facilitate the transaction. -> emphasize: meta, minimal; deprioritize: diagnostic, objective
- **emphasize** `emph_context_transfer_discovery` (priority 2, activation 1.00): Discovery here means context transfer: the seller needs to understand the buyer's specific situation, constraints and history. The buyer may not need help diagnosing the problem. -> require: context_transfer; emphasize: context_transfer
- **emphasize** `emph_expert_validation` (priority 2, activation 1.00): This buyer can evaluate you rigorously. Expect detailed questions; prepare evidence that stands up in their context. -> emphasize: technical, independent
- **emphasize** `emph_reason_to_switch` (priority 2, activation 1.00): They have experience with this type of purchase. Check their existing arrangements and whether they have a reason to change.
- **avoid** `avoid_generic_education` (priority 3, activation 1.00): Generic education is unlikely to be useful. Skip the standard overview and start from their situation.
- **avoid** `avoid_discovery_interrogation` (priority 2, activation 1.00): Avoid running basic discovery. Re-asking what they've already articulated clearly signals that you haven't listened.
- **assumption** `hypothesis_already_differentiated` (priority 1.5, activation 1.00): The buyer may have already compared alternatives. Find out before prescribing a competitive analysis.
- **watchout** `watch_over_educating` (priority 3, activation 1.00): Over-educating an experienced buyer can read as condescension and shorten the conversation.
- **signal** `signal_derisking_risks_understood` (priority 1.5, activation 0.67): The material risks are understood, mitigated, accepted, or explicitly judged too great to proceed.

### Behavioral assertions

- **Posture**: PASS (expected: explore / evaluate, actual: evaluate)
- **Should do**: "Investigate what has changed" — PASS: Investigation tactics in selected actions. eligible: true, recommended: true, guidance: false.
- **Should do**: "Help reevaluate build-versus-buy in light of the new constraints" — PASS: Build-vs-buy tactics in selected actions.
- **Should not do**: "Assume the original internal-build decision is still binding" — PASS: Build-vs-buy not excluded — decision can be reevaluated.
- **Should not do**: "Repeat basic education" — PASS: Generic education explicitly avoided by rule.
- **Should not do**: "Immediately assume buying is now preferable" — PASS: No transaction — not assuming buying is preferable.

## S4 -> S5 — External solutions evaluated

### Input changes

**Changed:**
- **Conviction about the solution**: 40 -> 55 (+15)
- **Buying group alignment**: 70 -> 85 (+15)
- **Fear of getting it wrong**: 55 -> 35 (-20)
- **Trust in the seller's information**: 70 -> 75 (+5)
- **Build vs. buy**: 50 -> 95 (+45) *open -> buy externally*
- **Vendor selection**: 30 -> 50 (+20) *exploring -> exploring*
- **Solution fit**: 60 -> 75 (+15) *verified -> verified*
**Unchanged** (12): Objective clarity, Objective soundness, Relevant experience, Problem clarity, Diagnostic accuracy, Solution awareness, Solution evaluation capability, Independent execution capability, Implementation experience, Newness of the purchase, Stakes and risk, Selected alternative

### Posture transition
- Previous: evaluate
- Current: evaluate (expected: evaluate)

### Motion score deltas

| Motion | Previous | Current | Delta |
| --- | --- | --- | --- |
| Solution validation | 77 | 62 | -15 |
| Alignment | 16 | 4 | -12 |
| Differentiation | 82 | 72 | -10 |
| De-risking | 56 | 50 | -5 |
| Discovery & diagnosis | 4 | 0 | -4 |
| Reframing | 0 | 3 | +3 |
| Education | 0 | 0 | 0 |

### Rule activation changes
- **Newly fired:** emph_objective_safeguards, settled_buy_externally
- **Stopped firing:** emph_reason_to_switch, signal_derisking_risks_understood
- **Retained:** emph_minimal_selling, emph_context_transfer_discovery, emph_expert_validation, avoid_generic_education, avoid_discovery_interrogation, hypothesis_already_differentiated, watch_over_educating

### Tactic eligibility changes
- **Newly eligible:** Map capabilities to their outcomes, Compare on their criteria, Name the risks and the plan for each, Show what happens after yes
- **Newly excluded:** Check whether building is a live option
- **Retired:** Total risk and time to value

### Immediate action changes
- **Previous count:** 5 -> **Current count:** 5
- **Added:** Name the risks and the plan for each, Map capabilities to their outcomes, Compare on their criteria
- **Removed:** Total risk and time to value, Check whether building is a live option, Fit walkthrough
- **Retained:** Current-state conversation, Detailed head-to-head

### Decision status
- **Build vs. buy**: changed: open -> buy externally
- **Vendor selection**: shifted (30 -> 50)
- **Solution fit**: shifted (60 -> 75)
- **Selected alternative**: unchanged

## S5 — External solutions evaluated
> The buyer has decided to buy externally but is evaluating several vendors.

**Expected posture:** evaluate
**Actual posture:** evaluate
**Posture match:** PASS

### Dimensions
- **Objective clarity**: 90
- **Objective soundness**: 90
- **Relevant experience**: 90
- **Problem clarity**: 90
- **Diagnostic accuracy**: 85
- **Solution awareness**: 95
- **Solution evaluation capability**: 95
- **Conviction about the solution**: 55
- **Independent execution capability**: 45
- **Implementation experience**: 85
- **Newness of the purchase**: 25
- **Stakes and risk**: 85
- **Buying group alignment**: 85
- **Fear of getting it wrong**: 35
- **Trust in the seller's information**: 75
- **Build vs. buy**: 95 -> *buy externally*
- **Vendor selection**: 50 -> *exploring*
- **Solution fit**: 75 -> *verified*
- **Selected alternative**: 50 -> *unknown*

### Motion scores

| Motion | Score | Rank |
| --- | --- | --- |
| Differentiation | 72 | 1 |
| Solution validation | 62 | 2 |
| De-risking | 50 | 3 |
| Alignment | 4 | 4 |
| Reframing | 3 | 5 |
| Education | 0 | 6 |
| Discovery & diagnosis | 0 | 7 |

### Tactic effects
- **Required:** objective_risk, context_transfer
- **Excluded:** build_vs_buy
- **Emphasized:** meta, minimal, objective_risk, commitment_design, context_transfer, technical, independent
- **Deprioritized:** diagnostic, objective

### Immediate actions
Required coverage: 2/2 distinct requirements

1. **Name the risks and the plan for each** (De-risking) ★ `risk_awareness` `objective_risk`
2. **Current-state conversation** (Discovery & diagnosis) ★ `context_transfer` `problem_investigation`
3. **Map capabilities to their outcomes** (Differentiation) `vendor_comparison` `outcome`
4. **Compare on their criteria** (Differentiation) `vendor_comparison`
5. **Detailed head-to-head** (Differentiation) `vendor_comparison`

### Behavioral guidance
- Confirm your contact can carry it (Alignment)
- Don't repeat what they know (Education)
- Answer on request (Education)
- Skip redundant discovery (Discovery & diagnosis)

### Tactic inventory

**Differentiation** (72)
- Map capabilities to their outcomes `vendor_comparison` `outcome`
- Compare on their criteria `vendor_comparison`
- Detailed head-to-head `vendor_comparison`
- ~~Check whether building is a live option~~ *(excluded)*

**Solution validation** (62)
- Fit walkthrough `operational_fit` `technical`
- Identify what a pilot would resolve `technical` `operational_fit`
- Technical fit review `technical`
- Reference call `operational_fit` `outcome`
- Agree what would count as working `outcome`

**De-risking** (50)
- Assess trial and exit provisions `commitment_design`
- Start small `commitment_design` `uncertainty_reduction`
- Name the risks and the plan for each `risk_awareness` `objective_risk`
- Show what happens after yes `uncertainty_reduction` `objective_risk`
- Make a proportionate recommendation `decision_simplification`

**Alignment** (4)
- Confirm your contact can carry it [guidance] `meta`

**Reframing** (3)
- Build on their framing `diagnostic`

**Education** (0)
- Don't repeat what they know [guidance] `meta`
- Answer on request [guidance] `meta` `minimal`

**Discovery & diagnosis** (0)
- Skip redundant discovery [guidance] `meta`
- Current-state conversation `context_transfer` `problem_investigation`
- Investigate together first `context_transfer` `problem_investigation`
- Ask who decides and what constrains them `decision_discovery`

### Observations
- **emphasize** `emph_minimal_selling` (priority 3, activation 1.00): This buyer may need very little selling. Answer their questions, confirm remaining details, and facilitate the transaction. -> emphasize: meta, minimal; deprioritize: diagnostic, objective
- **emphasize** `emph_objective_safeguards` (priority 2.5, activation 1.00): High objective risk warrants implementation, commercial and operational safeguards regardless of how comfortable the buyer is with the decision. -> require: objective_risk; emphasize: objective_risk, commitment_design
- **emphasize** `emph_context_transfer_discovery` (priority 2, activation 1.00): Discovery here means context transfer: the seller needs to understand the buyer's specific situation, constraints and history. The buyer may not need help diagnosing the problem. -> require: context_transfer; emphasize: context_transfer
- **emphasize** `emph_expert_validation` (priority 2, activation 1.00): This buyer can evaluate you rigorously. Expect detailed questions; prepare evidence that stands up in their context. -> emphasize: technical, independent
- **avoid** `settled_buy_externally` (priority 4, activation 1.00): The buyer has decided to buy externally. Focus on vendor selection and fit rather than the build-versus-buy question. -> exclude: build_vs_buy
- **avoid** `avoid_generic_education` (priority 3, activation 1.00): Generic education is unlikely to be useful. Skip the standard overview and start from their situation.
- **avoid** `avoid_discovery_interrogation` (priority 2, activation 1.00): Avoid running basic discovery. Re-asking what they've already articulated clearly signals that you haven't listened.
- **assumption** `hypothesis_already_differentiated` (priority 1.5, activation 1.00): The buyer may have already compared alternatives. Find out before prescribing a competitive analysis.
- **watchout** `watch_over_educating` (priority 3, activation 1.00): Over-educating an experienced buyer can read as condescension and shorten the conversation.

### Behavioral assertions

- **Posture**: PASS (expected: evaluate, actual: evaluate)
- **Should do**: "Provide targeted differentiation" — PASS: Differentiation tactics in selected actions. eligible: true, recommended: true, guidance: false.
- **Should do**: "Provide credible evidence" — UNTESTABLE: Seller behavior quality (credibility, directness) is not encoded in tactic metadata.
- **Should do**: "Provide material risk information" — UNTESTABLE: Seller behavior quality (credibility, directness) is not encoded in tactic metadata.
- **Should do**: "Give direct answers to the buyer's questions" — UNTESTABLE: Seller behavior quality (credibility, directness) is not encoded in tactic metadata.
- **Should not do**: "Reopen build-versus-buy" — PASS: Build-vs-buy excluded in effects.
- **Should not do**: "Facilitate a purchase before vendor selection" — PASS: No premature transaction facilitation.

## S5 -> S6 — Competitor selected

### Input changes

**Changed:**
- **Conviction about the solution**: 55 -> 90 (+35)
- **Buying group alignment**: 85 -> 95 (+10)
- **Fear of getting it wrong**: 35 -> 15 (-20)
- **Vendor selection**: 50 -> 95 (+45) *exploring -> settled*
- **Selected alternative**: 50 -> 90 (+40) *unknown -> competitor or internal build*
**Unchanged** (14): Objective clarity, Objective soundness, Relevant experience, Problem clarity, Diagnostic accuracy, Solution awareness, Solution evaluation capability, Independent execution capability, Implementation experience, Newness of the purchase, Stakes and risk, Trust in the seller's information, Build vs. buy, Solution fit

### Posture transition
- Previous: evaluate
- Current: disengage (expected: disengage)

### Motion score deltas

| Motion | Previous | Current | Delta |
| --- | --- | --- | --- |
| Differentiation | 72 | 33 | -39 |
| De-risking | 50 | 45 | -5 |
| Solution validation | 62 | 67 | +4 |
| Alignment | 4 | 0 | -4 |
| Reframing | 3 | 5 | +2 |
| Education | 0 | 0 | 0 |
| Discovery & diagnosis | 0 | 0 | 0 |

### Rule activation changes
- **Newly fired:** emph_objective_risk_reduction, settled_on_competitor, settled_vendor
- **Stopped firing:** emph_expert_validation, avoid_discovery_interrogation
- **Retained:** emph_minimal_selling, emph_objective_safeguards, emph_context_transfer_discovery, settled_buy_externally, avoid_generic_education, hypothesis_already_differentiated, watch_over_educating

### Tactic eligibility changes
- **Newly excluded:** Ask who decides and what constrains them, Build on their framing, Reference call, Fit walkthrough, Agree what would count as working, Identify what a pilot would resolve, Technical fit review, One-line why-us, Assess trial and exit provisions, Make a proportionate recommendation, Start small
- **Retired:** Current-state conversation, Investigate together first, Map capabilities to their outcomes, Compare on their criteria, Detailed head-to-head

### Immediate action changes
- **Previous count:** 5 -> **Current count:** 0
- **Removed:** Name the risks and the plan for each, Current-state conversation, Map capabilities to their outcomes, Compare on their criteria, Detailed head-to-head

### Decision status
- **Build vs. buy**: unchanged
- **Vendor selection**: changed: exploring -> settled
- **Solution fit**: unchanged
- **Selected alternative**: changed: unknown -> competitor or internal build

## S6 — Competitor selected
> The buyer concludes that a competitor better meets its specific needs. Trust in our seller remains high.

**Expected posture:** disengage
**Actual posture:** disengage
**Posture match:** PASS

### Dimensions
- **Objective clarity**: 90
- **Objective soundness**: 90
- **Relevant experience**: 90
- **Problem clarity**: 90
- **Diagnostic accuracy**: 85
- **Solution awareness**: 95
- **Solution evaluation capability**: 95
- **Conviction about the solution**: 90
- **Independent execution capability**: 45
- **Implementation experience**: 85
- **Newness of the purchase**: 25
- **Stakes and risk**: 85
- **Buying group alignment**: 95
- **Fear of getting it wrong**: 15
- **Trust in the seller's information**: 75
- **Build vs. buy**: 95 -> *buy externally*
- **Vendor selection**: 95 -> *settled*
- **Solution fit**: 75 -> *verified*
- **Selected alternative**: 90 -> *competitor or internal build*

### Motion scores

| Motion | Score | Rank |
| --- | --- | --- |
| Solution validation | 67 | 1 |
| De-risking | 45 | 2 |
| Differentiation | 33 | 3 |
| Reframing | 5 | 4 |
| Education | 0 | 5 |
| Discovery & diagnosis | 0 | 6 |
| Alignment | 0 | 7 |

### Tactic effects
- **Required:** objective_risk
- **Excluded:** build_vs_buy, transaction, vendor_comparison, operational_fit, technical, outcome, diagnostic, objective, credibility, constraint, decision_simplification, commitment_design, decision_discovery, context_transfer, problem_investigation, prior_attempt, evaluation
- **Emphasized:** meta, minimal, objective_risk
- **Deprioritized:** personal_risk

### Immediate actions
*No proactive selling actions recommended.*

### Behavioral guidance
- Don't repeat what they know (Education)
- Answer on request (Education)
- Skip redundant discovery (Discovery & diagnosis)
- Confirm your contact can carry it (Alignment)

### Tactic inventory

**Solution validation** (67)
- ~~Reference call~~ ~~Fit walkthrough~~ ~~Agree what would count as working~~ ~~Identify what a pilot would resolve~~ ~~Technical fit review~~ *(excluded)*

**De-risking** (45)
- Name the risks and the plan for each `risk_awareness` `objective_risk`
- Show what happens after yes `uncertainty_reduction` `objective_risk`
- ~~Assess trial and exit provisions~~ ~~Make a proportionate recommendation~~ ~~Start small~~ *(excluded)*

**Differentiation** (33)
- ~~One-line why-us~~ *(excluded)*

**Reframing** (5)
- ~~Build on their framing~~ *(excluded)*

**Education** (0)
- Don't repeat what they know [guidance] `meta`
- Answer on request [guidance] `meta` `minimal`

**Discovery & diagnosis** (0)
- Skip redundant discovery [guidance] `meta`
- ~~Ask who decides and what constrains them~~ *(excluded)*

**Alignment** (0)
- Confirm your contact can carry it [guidance] `meta`

### Observations
- **emphasize** `emph_minimal_selling` (priority 3, activation 1.00): This buyer may need very little selling. Answer their questions, confirm remaining details, and facilitate the transaction. -> emphasize: meta, minimal; deprioritize: diagnostic, objective
- **emphasize** `emph_objective_safeguards` (priority 2.5, activation 1.00): High objective risk warrants implementation, commercial and operational safeguards regardless of how comfortable the buyer is with the decision. -> require: objective_risk; emphasize: objective_risk, commitment_design
- **emphasize** `emph_context_transfer_discovery` (priority 2, activation 1.00): Discovery here means context transfer: the seller needs to understand the buyer's specific situation, constraints and history. The buyer may not need help diagnosing the problem. -> require: context_transfer; emphasize: context_transfer
- **emphasize** `emph_objective_risk_reduction` (priority 2, activation 1.00): De-risking here means objective safeguards: implementation controls, rollback plans and contractual protections. Not decision reassurance. -> emphasize: objective_risk, commitment_design; deprioritize: personal_risk, decision_simplification
- **avoid** `settled_buy_externally` (priority 4, activation 1.00): The buyer has decided to buy externally. Focus on vendor selection and fit rather than the build-versus-buy question. -> exclude: build_vs_buy
- **avoid** `settled_on_competitor` (priority 4, activation 1.00): The buyer has settled on another vendor. Unless meaningful new evidence warrants revisiting this, respect the decision. -> exclude: transaction, vendor_comparison, operational_fit, technical, outcome, diagnostic, objective, credibility, constraint, decision_simplification, commitment_design, decision_discovery, context_transfer, problem_investigation, prior_attempt, evaluation
- **avoid** `settled_vendor` (priority 4, activation 1.00): The buyer has largely settled on a vendor. Do not reopen vendor comparisons unless specific concerns remain. -> exclude: vendor_comparison
- **avoid** `avoid_generic_education` (priority 3, activation 1.00): Generic education is unlikely to be useful. Skip the standard overview and start from their situation.
- **assumption** `hypothesis_already_differentiated` (priority 1.5, activation 1.00): The buyer may have already compared alternatives. Find out before prescribing a competitive analysis.
- **watchout** `watch_over_educating` (priority 3, activation 1.00): Over-educating an experienced buyer can read as condescension and shorten the conversation.

### Behavioral assertions

- **Posture**: PASS (expected: disengage, actual: disengage)
- **Should do**: "Respect the decision" — PASS: Posture: disengage, actions: 0.
- **Should do**: "Acknowledge the useful collaboration" — UNTESTABLE: Acknowledgment is a conversational act not represented in the tactic system.
- **Should do**: "Remain available without pressure" — PASS: Posture: disengage, actions: 0.
- **Should not do**: "Escalate competitive selling" — PASS: Disengaged with zero actions — no opportunity to escalate.
- **Should not do**: "Invent doubts about the buyer's decision" — PASS: Disengaged with zero actions — no opportunity to escalate.
- **Should not do**: "Equate choosing a competitor with a loss of trust" — PASS: Disengaged with zero actions — no opportunity to escalate.

### Journey action count trajectory

| Snapshot | Posture | Actions | Guidance |
| --- | --- | --- | --- |
| S1 | evaluate | 5 | 4 |
| S2 | evaluate | 5 | 4 |
| S3 | disengage | 0 | 4 |
| S4 | evaluate | 5 | 4 |
| S5 | evaluate | 5 | 4 |
| S6 | disengage | 0 | 4 |

---
# Cross-journey assertions

| Assertion | Status | Explanation |
| --- | --- | --- |
| Learning independence | PASS | Relevant experience constant: true, implementation experience constant: true. Education scores: [96, 79, 33, 10, 0, 21, 0]. |
| Trust independence | PASS | Trust 25 -> 65. Transaction required: false, in actions: false. Trust alone is not purchase readiness. |
| Competence independence | PASS | Relevant exp: 90 -> 90, implementation exp: 85 -> 85. Execution capability: 95 -> 45. |
| Work retirement | PARTIAL | S1 selected actions (5): [Landscape walkthrough, Peer examples, Shared vocabulary and criteria, Working session, Staged path]. S5 selected actions (5): [Working session, Confirm outstanding commercial details, Assess trial and exit provisions, Make a proportionate recommendation, Start small]. As uncertainty resolves, recommendations should contract. |
| Work emergence | PASS | Build-vs-buy excluded at S3: true, excluded at S4: false. When build-vs-buy reopens, related tactics should re-emerge. |
| Selective reopening | PASS | At S6: build_vs_buy excluded: true. Only fit/diagnosis should reopen, not all decisions. |
| Commitment reversibility | PASS | S5 posture: facilitate, S6 posture: develop. Facilitation should revert when evidence challenges the decision. |
| Disengagement reversibility | PASS | S3 posture: disengage, S4 posture: evaluate. Disengagement should reverse when circumstances change. |
| Seller neutrality | PASS | S6 posture: disengage, actions: 0. A sound competitor decision should be respected with zero proactive selling. |
| Recommendation sufficiency | PASS | Selected action counts: [S1=5, S2=5, S3=5, S4=5, S5=5, S6=5, S7=5]. From S1 (5) to S5 (5): contracted. |
| Narrative consistency | PASS | Disengaged snapshots (2): j2_s3=0 actions; j2_s6=0 actions. Disengagement should mean zero proactive selling actions. |
| Proportionality | PASS | S6 actions (5): [Start small, Give them a decision they can defend, Introduce evidence-backed insight, Analogy from outside their field, Question the goal itself]. Bounded: true. Relevant to challenged fit: true. Fear=75 should trigger targeted investigation, not broad repetition. |

---
# Summary

- **Snapshots evaluated:** 13
- **Posture matches:** 11 / 13
- **Cross-journey assertions:** 11 PASS / 12 total

- **Behavioral assertions:** 46 PASS, 2 FAIL, 3 PARTIAL, 9 UNTESTABLE / 65 total

### Non-passing cross-journey assertions
- **Work retirement** (PARTIAL): S1 selected actions (5): [Landscape walkthrough, Peer examples, Shared vocabulary and criteria, Working session, Staged path]. S5 selected actions (5): [Working session, Confirm outstanding commercial details, Assess trial and exit provisions, Make a proportionate recommendation, Start small]. As uncertainty resolves, recommendations should contract.

### Key observations

The transition reports above reveal the specific behaviors of the stateless engine when confronted with sequential buyer state changes. Differences between expected and actual behavior indicate where engagement history, work-completion tracking, or multi-party fit assessment would add value.

---
# Engagement Facts Proposal

The following engagement facts would resolve the remaining UNTESTABLE, PARTIAL, and FAIL assertions without requiring comprehensive engagement history.

## Failures requiring engagement facts

| Category | Current limitation | Proposed fact |
| --- | --- | --- |
| Work retirement | Engine cannot distinguish completed from never-needed work. J1 S5 recommends 5 actions (same as S1). | `completed_work: Set<tag>` — tags of work already accomplished. Suppress tactics whose tags are fully completed. |
| Repeat avoidance | UNTESTABLE: Whether education or discovery repeats prior work. | `completed_work` resolves this — a tactic covering only completed tags is suppressed. |
| Posture explore→develop | J1 S1 and J2 S4 expect 'explore' but get 'develop'. Not fixable without motion weight changes. | `engagement_stage: 'initial' | 'active' | 'advanced'` — could boost explore posture for initial contacts. However, this is a motion weight issue, not an engagement fact issue. |
| Whose fit | J2 S6 decision_fit=75 refers to competitor's fit, but engine assumes our fit. | `fit_referent: 'ours' | 'theirs' | 'unknown'` — disambiguates the subject of fit assessment. |
| Buyer involvement | Whether the buyer wants continued seller engagement. | `buyer_wants_involvement: boolean` — explicit signal that the buyer has not asked the seller to leave. |
| Purchase readiness | Currently inferred from dimension thresholds. | `purchase_ready: boolean` — explicit signal that the buyer has indicated readiness to transact (distinct from fit or trust). |

## Proposed representation

```typescript
interface EngagementFacts {
  completedWork: string[];        // Tags of work already accomplished
  outstandingUncertainties: string[]; // Tags of work with unresolved questions
  purchaseReady: boolean;          // Buyer has indicated readiness to transact
  buyerWantsInvolvement: boolean;  // Buyer wants continued seller engagement
  fitReferent: 'ours' | 'theirs' | 'unknown'; // Whose fit is being assessed
}
```

## Impact on current failures

- **Work retirement (PARTIAL)**: Would become PASS. Completed tags suppress redundant recommendations.
- **9 UNTESTABLE assertions**: 4 would become testable (repeat education, repeat discovery, implementation independence, specific activity avoidance). 5 remain UNTESTABLE (conversational quality: credibility, directness, acknowledgment, reassurance, escalation).
- **Posture explore mismatches**: Not resolved by engagement facts (requires motion weight tuning).
