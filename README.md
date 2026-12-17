# Adaptive Selling Simulator

An interactive, open-source simulator that makes the assumptions behind different selling approaches **explicit,
explorable and configurable**.

Buyers are not simply more or less sophisticated. They have different *configurations* of capabilities: someone can
have great clarity about what they want and a misguided view of what's in the way; someone else can have years of
experience solving a problem, in a completely different context. Those differences change what good selling looks like.
Selling analytics to a team of experienced data scientists means competing with what they could build; selling it to a
company that merely aspires to be data-informed means partly educating and diagnosing.

This tool lets you set fifteen buyer dimensions and see the blend of seven selling motions that configuration calls for,
plus rule-based observations on what to emphasize, what to avoid, what to test and what to watch out for.

> The weights and rules are **provisional hypotheses, not empirically validated findings**. The point is to make the
> theory debatable, and then forkable.

- **Simulator** (public, no sign-up, no API key, no backend, no LLM): `apps/simulator`
- **Calibration workbench** (for people who clone or fork): `apps/workbench`
- **Model engine** (pure, deterministic TypeScript): `packages/model-engine`

## Quick start

```bash
npm install
npm run dev          # simulator    → http://localhost:5173
npm run workbench    # workbench    → http://localhost:5174 (or the next free port)
npm test             # engine, config and scenario tests
npm run build        # static build of the simulator → apps/simulator/dist
```

Requires Node 20+.

## The model in one minute

Fifteen dimensions in six categories (Objective, Problem, Solution, Execution, Situation, Decision), each 0–100. Some describe what the buyer
*believes* and others what is *actually the case*; the gap between them drives much of the guidance. Seven motions (Education,
Discovery & diagnosis, Reframing, Solution validation, Differentiation, Alignment, De-risking), each scored independently from 0–100:

```
motion score = baseline + direct influences + interaction effects      (bounded to 0–100)
```

Interactions capture what a weighted average can't, e.g. *high problem clarity + low diagnostic accuracy ⇒ lots of
reframing*, or *certain of a solution they can't evaluate ⇒ test the choice before building on it*. Every score can be explained in terms of its contributing factors.

Full description and limitations: [`docs/model.md`](docs/model.md).

## Fork the theory

The whole theory lives in editable JSON; the interfaces generate themselves from it. Add a dimension or a motion in
`config/` and it appears in the simulator without touching any code.

```
config/
  dimensions.json       categories + buyer dimensions (labels, descriptions, endpoints)
  motions.json          selling motions and their baselines
  influences.json       dimension → motion weights, with optional nonlinear curves and conditions
  interactions.json     combinations of dimensions that add or remove emphasis
  interpretations.json  rules that produce "emphasize / avoid / assumption / watch-out" text
scenarios/scenarios.json   named buyer profiles (examples and plausibility fixtures)
```

Two ways to change the model:

1. **Edit the JSON** directly, then run `npm test` to see whether the scenarios still behave plausibly.
2. **Use the workbench** (`npm run workbench`): edit dimensions, motions, the influence matrix, interactions and rules
   with a live radar preview; save and compare scenarios side by side; run sensitivity sweeps; compare two model
   versions against the same buyer; import and export JSON. When you're happy, export the bundle and run
   `npm run config:split -- model.json` to write it back into `/config`.

An exported bundle is also loadable in the public simulator (*About this model → Load a model JSON*), with no
transformation.

## Repository layout

```
apps/simulator        public single-page app (React + Vite)
apps/workbench        developer-facing calibration workbench (React + Vite)
packages/model-engine scoring, validation, import/export, analysis, editing helpers
packages/shared-ui    sliders, radar chart, observations and breakdown components
config/               model configuration (JSON)
scenarios/            named buyer profiles
tests/                Vitest suites
docs/model.md         assumptions and how scoring works
```

Both apps consume the same `model-engine`. The radar chart is a small dependency-free SVG component.

## Tests

`npm test` covers deterministic scoring, score bounds, direct influences (including curves), interaction effects,
scenario evaluation, configuration validation, adding dimensions and motions through configuration alone,
interpretation rule activation, and configuration import/export.

Passing tests shows that the engine behaves as configured. Whether the configuration is *plausible* is a different
question, which the scenarios and practitioner feedback exist to answer.

## Deployment

The simulator is a static site. `.github/workflows/deploy.yml` type-checks, tests, builds and publishes
`apps/simulator/dist` to GitHub Pages on every push to `main`. The build uses a relative base path, so it works under
any repository name. The workbench is intentionally not published; run it locally.

## Not goals

Not a lead-qualification system, a CRM integration, a buyer maturity assessment, a validated prediction model, a
prescriptive methodology, or an AI sales coach.

## Roadmap ideas

Confidence as a dimension; separating general and context-specific experience; buyer vs. organization capability;
multiple stakeholders; dimensions that evolve during a sale; which motions move which dimensions; comparing selling
philosophies; community-published alternative model configurations.

## License

MIT. See [LICENSE](LICENSE).
