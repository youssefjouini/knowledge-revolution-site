/**
 * ============================================================
 *  CBL JOURNEY — Engage · Investigate · Act
 *  (voir README.md, section « Mettre à jour la page CBL »)
 * ============================================================
 * Empty lists are shown on the site as [TODO].
 */
import { bigIdea, challenge, essentialQuestion, closingLine } from './site';
import { guidingQuestions, activityCards, headline } from './investigate';
import { product, needsDelivered, metricsVsReference } from './act';

export const engage = {
  bigIdea,
  bigIdeaText:
    'Humanity has gone through several revolutions in how it shares knowledge. The next one is about bringing the best teachers and minds to every learner, personally.',
  essentialQuestion,
  challenge,
  deliverables: [
    'Engage phase presentation to our supervisors, Mr. Safouane Jebali and Mrs. Wided Askri',
    'Call-to-action video',
    'Social media launch: Instagram @fbais.esprit with a 4-pillar content strategy (The Project, Educate, Engage, Behind the Scenes)',
    'Potential partner identified: Indiana University',
  ],
};

export const investigate = {
  quote: closingLine,
  /** Plan-level Guiding Questions of the Investigate report (Table 1.6). */
  guidingQuestions: guidingQuestions.map((g) => `${g.code} — ${g.q}`),
  /** One activity card per guiding question (Chapter 4). */
  activities: activityCards.map((a) => `${a.q} · ${a.type} — ${a.activity}`),
  /** Shared toolkit (Chapter 4). */
  resources: [
    'Papers: arXiv, Google Scholar, Semantic Scholar',
    'Models, code and datasets: Hugging Face, GitHub',
    'Free GPUs: Google Colab, Kaggle',
    'A common test set: three consenting volunteers, in Arabic and French',
  ],
  /** Synthesis (Part 6). */
  synthesis: headline as string | null,
};
// The full report content of the Investigate tab is in src/components/features/InvestigateReport.astro
// (data: src/data/investigate.ts).

// The full content of the Act tab is in src/components/features/ActReport.astro
// (data: src/data/act.ts ← ressources/act/data/pipeline.json). The short version below is a fallback.
export const act = {
  solution: product.summary as string | null,
  implementation: needsDelivered.map((n) => `${n.id} ${n.title} — ${n.delivered}`),
  evaluation: metricsVsReference.rows.map((r) => `${r.metric}: ${r.reference} % → ${r.final} %`),
};
