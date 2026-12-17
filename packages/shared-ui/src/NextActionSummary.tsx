import {
  activeTactics,
  engagementPosture,
  type EvaluationResult,
  type ModelConfig,
  type EngagementPosture,
} from "@adaptive-selling/model-engine";

interface Props {
  config: ModelConfig;
  result: EvaluationResult;
  ranking: string[];
}

interface TaggedAction {
  label: string;
  motion: string;
  tags: string[];
  deferred: boolean;
  conditional: boolean;
  conditionTest: boolean;
  availableOnRequest: boolean;
  guidance: boolean;
}

const POSTURE_LABELS: Record<EngagementPosture, string> = {
  explore: "Explore — Learn what this buyer needs",
  develop: "Develop — Build understanding and credibility",
  evaluate: "Evaluate — Help the buyer assess fit",
  facilitate: "Facilitate — Support the buying process",
  pause: "Pause — Resolve prerequisites first",
  disengage: "Disengage — This buyer is unlikely to choose us",
};

const POSTURE_CSS: Record<EngagementPosture, string> = {
  explore: "posture-explore",
  develop: "posture-develop",
  evaluate: "posture-evaluate",
  facilitate: "posture-facilitate",
  pause: "posture-pause",
  disengage: "posture-disengage",
};

/**
 * Greedy set-cover selection: pick tactics that cover the most uncovered
 * required tags first, then fill remaining slots with high-scoring tactics.
 * Guidance (meta-tagged) tactics are collected separately and don't fill action slots.
 * Returns 0-5 actions plus 0-N guidance items.
 */
function selectNextActions(
  config: ModelConfig,
  result: EvaluationResult,
  ranking: string[],
  posture: EngagementPosture,
): { actions: TaggedAction[]; guidance: TaggedAction[]; phase1aCount: number } {
  const motionById = new Map(config.motions.map((m) => [m.id, m]));
  const requiredSet = new Set(result.tacticEffects.requiredTags);

  // Collect all actionable tactics across all motions
  const allTactics: (TaggedAction & { score: number; coveredTags: string[] })[] = [];

  for (const mid of ranking) {
    const mot = motionById.get(mid)!;
    const score = result.scores[mid];
    const { tactics } = activeTactics(mot, score, result.tacticEffects, config.interpretations?.maxPerRequiredTag);

    for (const t of tactics) {
      const tags = t.tags ?? [];
      const coveredTags = tags.filter((tag) => requiredSet.has(tag));
      allTactics.push({
        label: t.label,
        motion: mot.label,
        tags,
        deferred: !!t.deferred,
        conditional: !!t.conditional,
        conditionTest: !!t.conditionTest,
        availableOnRequest: !!t.availableOnRequest,
        guidance: !!t.guidance,
        score,
        coveredTags,
      });
    }
  }

  // Filter to actionable: not deferred, not conditional (unless conditionTest), not on-request
  const actionable = allTactics.filter(
    (t) => !t.deferred && !(t.conditional && !t.conditionTest) && !t.availableOnRequest,
  );

  // Separate guidance from actions
  const guidanceTactics = actionable.filter((t) => t.guidance);
  const actionCandidates = actionable.filter((t) => !t.guidance);

  // Disengagement: suppress all proactive actions. Guidance is retained.
  if (posture === "disengage") {
    const gSeen = new Set<string>();
    const guidanceOut = guidanceTactics.filter((g) => {
      if (gSeen.has(g.label)) return false;
      gSeen.add(g.label);
      return true;
    });
    return { actions: [], guidance: guidanceOut, phase1aCount: 0 };
  }

  // --- Greedy set-cover for required tags ---
  // Partition required tags: investigate/diagnose tags take priority over
  // transaction/commitment tags. This prevents commitment design from being
  // selected before contradictory evidence is investigated.
  const deferredRequiredTags = new Set(["transaction", "commitment", "minimal"]);
  const investigateFirst = new Set([...requiredSet].filter((t) => !deferredRequiredTags.has(t)));
  const executeLater = new Set([...requiredSet].filter((t) => deferredRequiredTags.has(t)));

  const uncoveredTags = new Set(requiredSet);
  const selectedActions: TaggedAction[] = [];
  const seenLabels = new Set<string>();

  // Phase 1a: Cover investigate-first required tags greedily
  const phase1aUncovered = new Set(investigateFirst);
  while (phase1aUncovered.size > 0 && selectedActions.length < 5) {
    let bestCandidate: (typeof actionCandidates)[number] | null = null;
    let bestNewCoverage = 0;

    for (const t of actionCandidates) {
      if (seenLabels.has(t.label)) continue;
      const newCoverage = t.coveredTags.filter((tag) => phase1aUncovered.has(tag)).length;
      if (newCoverage > bestNewCoverage || (newCoverage === bestNewCoverage && bestCandidate && t.score > bestCandidate.score)) {
        bestCandidate = t;
        bestNewCoverage = newCoverage;
      }
    }

    if (!bestCandidate || bestNewCoverage === 0) break;

    seenLabels.add(bestCandidate.label);
    selectedActions.push(bestCandidate);
    for (const tag of bestCandidate.coveredTags) {
      phase1aUncovered.delete(tag);
      uncoveredTags.delete(tag);
    }
  }

  const phase1aSelected = selectedActions.length;

  // Phase 1b: Cover remaining required tags (transaction/commitment)
  while (uncoveredTags.size > 0 && selectedActions.length < 5) {
    let bestCandidate: (typeof actionCandidates)[number] | null = null;
    let bestNewCoverage = 0;

    for (const t of actionCandidates) {
      if (seenLabels.has(t.label)) continue;
      const newCoverage = t.coveredTags.filter((tag) => uncoveredTags.has(tag)).length;
      if (newCoverage > bestNewCoverage || (newCoverage === bestNewCoverage && bestCandidate && t.score > bestCandidate.score)) {
        bestCandidate = t;
        bestNewCoverage = newCoverage;
      }
    }

    if (!bestCandidate || bestNewCoverage === 0) break;

    seenLabels.add(bestCandidate.label);
    selectedActions.push(bestCandidate);
    for (const tag of bestCandidate.coveredTags) {
      uncoveredTags.delete(tag);
    }
  }

  // Phase 2: Fill remaining slots (up to 5) with highest-scoring non-required tactics
  if (selectedActions.length < 5) {
    // Prerequisite-resolving tactics first (from prerequisite observations)
    const prereqObs = result.observations.filter((o) => o.kind === "prerequisite");
    const prereqTagsFromObs = new Set<string>();
    for (const obs of prereqObs) {
      if (obs.effects) {
        for (const tag of obs.effects.requireTags ?? []) prereqTagsFromObs.add(tag);
        for (const tag of obs.effects.emphasizeTags ?? []) prereqTagsFromObs.add(tag);
      }
    }

    const remaining = actionCandidates
      .filter((t) => !seenLabels.has(t.label))
      .sort((a, b) => {
        // Prerequisite-resolving first
        const aPrereq = a.tags.some((tag) => prereqTagsFromObs.has(tag));
        const bPrereq = b.tags.some((tag) => prereqTagsFromObs.has(tag));
        if (aPrereq !== bPrereq) return aPrereq ? -1 : 1;
        return b.score - a.score;
      });

    for (const t of remaining) {
      if (seenLabels.has(t.label)) continue;
      seenLabels.add(t.label);
      selectedActions.push(t);
      if (selectedActions.length >= 5) break;
    }
  }

  // Deduplicate guidance by label
  const guidanceSeen = new Set<string>();
  const selectedGuidance: TaggedAction[] = [];
  for (const g of guidanceTactics) {
    if (guidanceSeen.has(g.label)) continue;
    guidanceSeen.add(g.label);
    selectedGuidance.push(g);
  }

  return { actions: selectedActions, guidance: selectedGuidance, phase1aCount: phase1aSelected };
}

/**
 * Compute distinct required tags covered by the given actions.
 */
function coveredRequiredTags(actions: TaggedAction[], requiredTags: string[]): string[] {
  const reqSet = new Set(requiredTags);
  const covered = new Set<string>();
  for (const a of actions) {
    for (const tag of a.tags) {
      if (reqSet.has(tag)) covered.add(tag);
    }
  }
  return [...covered];
}

/**
 * A concise summary answering the key seller questions:
 * 1. Engagement posture
 * 2. What does this buyer actually need from us?
 * 3. What should we do next? (actions + guidance separately)
 * 4. What should we establish before doing anything else?
 * 5. What should we explicitly avoid doing?
 * 6. What would indicate that we've made progress?
 */
export function NextActionSummary({ config, result, ranking }: Props) {
  const motionById = new Map(config.motions.map((m) => [m.id, m]));
  const posture = engagementPosture(result);

  // 1. What does this buyer need? Top motions with score > 20 that have actionable tactics
  const needs: { label: string; score: number }[] = [];
  for (const id of ranking) {
    const score = result.scores[id];
    if (score <= 20) continue;
    const mot = motionById.get(id)!;
    const { tactics } = activeTactics(mot, score, result.tacticEffects, config.interpretations?.maxPerRequiredTag);
    const actionable = tactics.filter((t) => !t.deferred && !t.conditional);
    if (actionable.length === 0) continue;
    needs.push({ label: mot.label, score: Math.round(score) });
    if (needs.length >= 3) break;
  }

  // 2. What should we do next? Greedy set-cover
  const { actions: nextActions, guidance: guidanceItems, phase1aCount } = selectNextActions(config, result, ranking, posture);

  // Split into "do now" (Phase 1a: investigation/diagnosis) and "consider next" (Phase 1b + Phase 2)
  const doNow = nextActions.slice(0, Math.max(phase1aCount, 1));
  const considerNext = nextActions.slice(Math.max(phase1aCount, 1));

  // Coverage stats
  const reqTags = result.tacticEffects.requiredTags;
  const covered = coveredRequiredTags(nextActions, reqTags);
  const distinctReqTags = new Set(reqTags);

  // 3. Prerequisites + deferred required
  const prerequisites = result.observations
    .filter((o) => o.kind === "prerequisite")
    .map((o) => o.message);

  const requiredSet = new Set(result.tacticEffects.requiredTags);
  const deferredRequired: string[] = [];
  for (const mid of ranking) {
    const mot = motionById.get(mid)!;
    const { tactics } = activeTactics(mot, result.scores[mid], result.tacticEffects, config.interpretations?.maxPerRequiredTag);
    for (const t of tactics) {
      if (t.deferred && (t.tags ?? []).some((tag) => requiredSet.has(tag))) {
        deferredRequired.push(`${t.label} (${mot.label}) — deferred until prerequisite is met`);
      }
    }
  }

  // 4. Avoids
  const avoids = result.observations
    .filter((o) => o.kind === "avoid")
    .map((o) => o.message);

  // 5. Signals
  const signals = result.observations
    .filter((o) => o.kind === "signal")
    .map((o) => o.message);

  const hasContent = needs.length > 0 || nextActions.length > 0 || guidanceItems.length > 0 ||
    prerequisites.length > 0 || avoids.length > 0 || signals.length > 0;

  if (!hasContent && posture !== "disengage" && posture !== "pause") {
    return (
      <div className="next-action-summary">
        <h2>Recommended Approach</h2>
        <p className="summary-prereq">No specific recommendations for this buyer profile. Move the sliders to explore different configurations.</p>
      </div>
    );
  }

  return (
    <div className="next-action-summary">
      <h2>Recommended Approach</h2>

      <div className={`posture-badge ${POSTURE_CSS[posture]}`}>
        {POSTURE_LABELS[posture]}
      </div>

      {needs.length > 0 && (
        <section className="summary-section">
          <h3>What this buyer needs</h3>
          <ul>
            {needs.map((n) => (
              <li key={n.label}><strong>{n.label}</strong> <span className="summary-score">({n.score})</span></li>
            ))}
          </ul>
        </section>
      )}

      {doNow.length > 0 && (
        <section className="summary-section">
          <h3>Do now</h3>
          <ol>
            {doNow.map((a, i) => (
              <li key={i}>
                {a.label} <span className="summary-motion">({a.motion})</span>
                {a.conditionTest && <span className="summary-condition-test"> [testing hypothesis]</span>}
              </li>
            ))}
          </ol>
        </section>
      )}

      {considerNext.length > 0 && (
        <section className="summary-section">
          <h3>Consider next</h3>
          <ol start={doNow.length + 1}>
            {considerNext.map((a, i) => (
              <li key={i}>
                {a.label} <span className="summary-motion">({a.motion})</span>
                {a.conditionTest && <span className="summary-condition-test"> [testing hypothesis]</span>}
              </li>
            ))}
          </ol>
        </section>
      )}

      {nextActions.length === 0 && posture === "disengage" && (
        <section className="summary-section">
          <h3>Do now</h3>
          <p className="summary-prereq">No immediate actions recommended. This buyer has likely selected another path.</p>
        </section>
      )}

      {guidanceItems.length > 0 && (
        <section className="summary-section">
          <h3>Behavioral guidance</h3>
          <ul>
            {guidanceItems.map((g, i) => (
              <li key={i}>{g.label} <span className="summary-motion">({g.motion})</span></li>
            ))}
          </ul>
        </section>
      )}

      {(prerequisites.length > 0 || deferredRequired.length > 0) && (
        <section className="summary-section">
          <h3>Establish first</h3>
          {prerequisites.map((p, i) => (
            <p key={i} className="summary-prereq">{p}</p>
          ))}
          {deferredRequired.length > 0 && (
            <ul>
              {deferredRequired.map((d, i) => (
                <li key={i} className="summary-deferred-note">{d}</li>
              ))}
            </ul>
          )}
        </section>
      )}

      {avoids.length > 0 && (
        <section className="summary-section">
          <h3>Avoid</h3>
          <ul>
            {avoids.map((a, i) => (
              <li key={i}>{a}</li>
            ))}
          </ul>
        </section>
      )}

      {signals.length > 0 && (
        <section className="summary-section">
          <h3>Progress indicators</h3>
          <ul>
            {signals.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
