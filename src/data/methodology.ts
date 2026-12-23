/**
 * ============================================================
 *  AI & METHODOLOGY — texts of /methodology that are not figures
 *  (voir README.md, section « Remplir la page AI & Methodology »)
 * ============================================================
 * The pipeline that was built (inputs → trust gate → 6 steps → 2 products), its figures,
 * the licences and the "planned → built" comparison come from src/data/act.ts,
 * itself read from ressources/act/data/pipeline.json.
 * The candidate pipeline of the Investigate phase stays in src/data/investigate.ts (/cbl, Investigate tab).
 */

export const hero = {
  eyebrow: 'AI & methodology · BEAI Studio',
  title: 'Four uploads in.',
  accent: 'One trusted avatar out.',
  lead: 'BEAI Studio turns one photo, one voice sample, one style video and a script into a consented, checked and labelled digital twin — used for prepared lessons and live answers.',
};

/** Principles set during the Engage phase (kept), completed with what was built in Act (src/data/act.ts). */
export const responsiblePrinciples = [
  { icon: 'shield', title: 'Clear disclosure', text: 'AI-generated avatars and voices are always labelled as such, as required by the EU AI Act since August 2026.' },
  { icon: 'volume', title: 'Voice-cloning awareness', text: 'A voice can be cloned from 3 seconds of audio — voices are handled with care and transparency.' },
  { icon: 'users', title: 'Building trust', text: 'Only 46% of people trust AI while 66% use it: transparency is our difference.' },
];
