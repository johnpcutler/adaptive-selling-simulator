# Adaptive Selling Simulator
## Product and technical specification — v0.1

### 1. Background and motivation

A lot of advice about selling implicitly assumes a particular configuration of buyer knowledge, experience, clarity, and capabilities without making those assumptions explicit.

Buyers are not simply more or less sophisticated. They have different configurations of capabilities. Someone can have tremendous clarity about what they're trying to achieve but a misguided understanding of what's standing in their way. Someone else might have extensive experience solving a problem, but in a fundamentally different context.

These differences have a profound impact on the appropriate selling approach.

For example, selling an analytics product to a company with experienced data scientists and analytics practitioners is fundamentally different from selling to a company that aspires to be data-informed. In the former case, you may primarily be competing against what the buyer could build themselves. In the latter, you may be partially in the education and problem-diagnosis business.

The purpose of this project is to make these underlying dynamics explicit, explorable, and configurable.

### 2. Product concept

An interactive, open-source simulator that allows someone to configure a multidimensional buyer profile and explore the corresponding blend of selling approaches.

The tool should not classify buyers into discrete personas or maturity levels. Instead, it should illustrate how different configurations of buyer characteristics influence the appropriate selling motion.

The project consists of three components:

- A simple public-facing web application.
- A configurable, deterministic underlying model.
- A separate model calibration workbench available to people who clone or fork the repository.

### 3. Buyer dimensions

The initial model contains eight dimensions, organized into four categories. Each dimension is independently adjustable on a scale of 0–100.

#### Objective

| Dimension | Low | High |
|---|---|---|
| Objective clarity | Vague aspiration | Clearly articulated desired outcome |
| Relevant experience | Little experience pursuing this objective | Extensive firsthand experience pursuing this objective in comparable contexts |

#### Problem

| Dimension | Low | High |
|---|---|---|
| Problem clarity | Unable to articulate obstacles | Clearly articulated understanding of obstacles |
| Diagnostic accuracy | Misguided or inaccurate diagnosis | Accurate understanding of what's standing in the way |

#### Solution

| Dimension | Low | High |
|---|---|---|
| Solution awareness | Unaware of available approaches | Extensive knowledge of the solution space |
| Solution evaluation capability | Unable to meaningfully assess alternatives | Highly capable of evaluating suitability and trade-offs |

#### Execution

| Dimension | Low | High |
|---|---|---|
| Independent execution capability | Highly dependent on external help | Capable of solving the problem independently |
| Implementation experience | Little firsthand implementation experience | Extensive experience implementing solutions in comparable contexts |

Important distinctions:

- Clarity is not the same as accuracy.
- Awareness is not the same as capability.
- Experience pursuing an objective is not the same as experience implementing a solution.
- Past experience may not translate to the current context.
- Confidence is not necessarily correlated with competence.

Confidence is a candidate for a future dimension or cross-cutting attribute.

### 4. Selling motions

The initial model produces an independent intensity score for five primary selling motions.

| Motion | Purpose |
|---|---|
| Education | Expand the buyer's understanding of what's possible. |
| Discovery and diagnosis | Jointly understand the objective, context, and obstacles. |
| Reframing | Challenge or expand the buyer's existing understanding. |
| Solution validation | Establish whether a solution will work in the buyer's particular context. |
| Differentiation | Establish why a solution is preferable to alternatives, including solving the problem internally. |

These motions are not mutually exclusive. The scores do not need to total 100.

A particular buyer might require substantial education and discovery simultaneously. Another might require very little education but extensive validation and differentiation.

The output represents a suggested selling profile rather than a single prescribed methodology.

### 5. Public-facing application

The public application should be deliberately simple, requiring no registration, API key, or external service.

#### Buyer profile controls

- Eight sliders organized into the four categories.
- Short explanations of each dimension.
- Meaningful descriptions of the low and high endpoints.
- Immediate recalculation when a value changes.
- Ability to reset the profile.
- Optional predefined buyer scenarios.

#### Selling profile visualization

A five-axis radar chart displays the relative intensity of the recommended selling motions.

The chart updates in real time as the buyer dimensions change.

#### Contextual interpretation

Alongside the radar chart, the application generates a small number of contextually relevant observations:

- What to emphasize.
- What to avoid.
- Assumptions to test.
- Potentially counterproductive selling behaviors.

Example:

> This buyer has considerable relevant experience but may have misdiagnosed what's standing in their way. Generic education is unlikely to be useful. Focus on testing the diagnosis without dismissing their experience.

These observations should be derived from explicit model rules, not generated by an LLM.

### 6. Underlying model

The model should be completely separated from the presentation layer.

All buyer dimensions, categories, selling motions, influence weights, interaction effects, and interpretive rules should be defined in editable configuration files.

The public interface should generate itself from those definitions. Adding a dimension or selling motion should not require manually rewriting the interface.

#### 6.1 Direct influences

Each buyer dimension can positively or negatively influence any selling motion.

Illustrative starting relationships:

| Buyer dimension increases | Potential effect |
|---|---|
| Objective clarity | Reduce foundational discovery |
| Relevant experience | Reduce foundational education |
| Problem clarity | Reduce basic problem elicitation |
| Diagnostic accuracy | Reduce need for reframing |
| Solution awareness | Reduce solution-space education |
| Solution evaluation capability | Shift toward deeper validation and differentiation |
| Independent execution capability | Increase build-versus-buy differentiation |
| Implementation experience | Reduce basic implementation education |

These are provisional hypotheses, not empirically established relationships.

#### 6.2 Interaction effects

The model must support interactions between dimensions.

For example:

- High problem clarity combined with low diagnostic accuracy increases the need for reframing.
- High objective clarity combined with low problem clarity increases the need for discovery and diagnosis.
- High solution awareness combined with low evaluation capability increases the need for guided solution validation.
- High independent execution capability combined with high implementation experience increases the importance of differentiation.
- High relevant experience combined with low diagnostic accuracy suggests carefully testing the buyer's existing mental model.

Interaction effects allow the model to represent dynamics that cannot be captured by a simple weighted average.

#### 6.3 Scoring

A suggested initial scoring mechanism:

Motion score = baseline + direct influences + interaction effects

Scores are bounded between 0 and 100.

The model should support linear influences initially, with an extensible mechanism for thresholds, curves, conditional rules, and nonlinear relationships.

Each result should be explainable in terms of its contributing factors.

### 7. Model calibration workbench

The workbench is a separate developer-facing application included in the repository. It is not part of the default public experience.

Its purpose is to make the underlying theory of selling easy to explore, modify, and challenge.

#### Configuration capabilities

- Add, remove, rename, and reorganize buyer dimensions.
- Edit dimension descriptions and scale endpoints.
- Add, remove, or redefine selling motions.
- Adjust baseline scores.
- Edit influence weights using a dimension-by-motion matrix.
- Configure nonlinear relationships.
- Define interaction effects.
- Author contextual interpretation and watch-out rules.

#### Calibration capabilities

- Create and save named buyer scenarios.
- Compare multiple scenarios side by side.
- Preview the resulting radar charts.
- Inspect the factors contributing to each motion score.
- Adjust weights and observe the resulting changes.
- Perform sensitivity analysis on individual dimensions.
- Compare two model configurations against the same buyer profile.

#### Import and export

The workbench should support importing and exporting model configurations as JSON.

An exported configuration should be usable directly by the public application without additional transformation.

### 8. Representative scenarios

The repository should include a collection of named buyer profiles that serve both as examples and model test fixtures.

| Scenario | Expected emphasis |
|---|---|
| Aspirational buyer | Education, discovery |
| Experienced practitioner | Validation, differentiation |
| Confident but misguided buyer | Reframing, diagnosis |
| Clear objective, unclear problem | Discovery, diagnosis |
| Experienced buyer in an unfamiliar context | Contextual discovery, validation |
| Buyer capable of building internally | Differentiation, build-versus-buy |
| Buyer aware of solutions but unable to evaluate them | Guided validation, education |

These scenarios should be editable and extensible.

Their purpose is to help contributors determine whether changes to the model produce intuitively reasonable results.

### 9. Technical architecture

Suggested implementation:

- TypeScript for the underlying model and application.
- React and Vite for the interfaces.
- A radar chart visualization library.
- JSON-based model configuration.
- Static hosting through GitHub Pages.
- No backend, database, or LLM dependency required for the initial version.

Proposed repository structure:

    /apps
      /simulator
      /workbench
    /packages
      /model-engine
      /shared-ui
    /config
      dimensions.json
      motions.json
      influences.json
      interactions.json
      interpretations.json
    /scenarios
    /tests
    README.md

The simulator and workbench should consume the same model engine.

### 10. Testing and validation

The repository should include automated tests covering:

- Deterministic scoring.
- Score boundaries.
- Direct influence calculations.
- Interaction effects.
- Scenario evaluation.
- Configuration validation.
- Adding dimensions without changing application code.
- Adding selling motions without changing application code.
- Interpretation rule activation.
- Configuration import and export.

Model correctness and model plausibility should be treated separately.

Automated tests can establish that the engine behaves as configured. Representative scenarios and practitioner feedback help establish whether the configuration itself makes sense.

### 11. Initial release scope

The first public release should contain:

- Eight buyer dimensions.
- Four dimension categories.
- Five selling motions.
- Interactive sliders.
- A dynamically updating radar chart.
- Contextual watch-outs and assumptions to test.
- A small collection of predefined buyer scenarios.
- An editable model configuration.
- A basic developer-facing calibration workbench.
- Documentation explaining the underlying assumptions.

### 12. Future possibilities

Potential extensions include:

- Confidence as an independent or cross-cutting attribute.
- Separating general experience from context-specific experience.
- Distinguishing the buyer's capabilities from those of their broader organization.
- Modeling multiple stakeholders with different profiles.
- Modeling how buyer dimensions evolve over the course of a sale.
- Exploring which selling motions might influence which buyer dimensions.
- Comparing different philosophies and methodologies of selling.
- Allowing contributors to publish alternative model configurations.

### 13. Non-goals

The initial project is not intended to be:

- A lead qualification system.
- A CRM integration.
- A buyer maturity assessment.
- A scientifically validated prediction model.
- A prescriptive sales methodology.
- An AI-powered sales coach.

### 14. Guiding philosophy

The interesting thing about this project is not necessarily arriving at the perfect set of dimensions or the perfect set of influence weights.

It is making the implicit assumptions behind different selling approaches explicit and explorable.

The public application makes those relationships accessible. The workbench makes them debatable. The open-source repository makes them forkable.

People should be able to fork not just the software, but the underlying theory of selling.