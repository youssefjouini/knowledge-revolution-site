/**
 * ============================================================
 *  ACT PHASE — BEAI Studio × FBAI's (final presentation)
 *  (voir README.md, section « Phase Act »)
 * ============================================================
 * Every figure comes from ressources/act/data/pipeline.json, the single source of the
 * final presentation (48 slides). Never type a number here: read it from `pipeline`.
 * Texts come from ressources/act/content/*.md.
 */
import fs from 'node:fs';
import path from 'node:path';
import pipeline from '../../ressources/act/data/pipeline.json';

export { pipeline };
export const { product, clientNeeds, inputs, trustGate, factory, delivery, speedVsQuality, metricsVsReference, challenges, licences, nextSteps } = pipeline;

export type Metric = { value: string; label: string };

/* ---------------- Number helpers (for bar widths only, never shown as text) ---------------- */

/** "0.6–0.7 s" → 0.65 · "3.2 s" → 3.2 · "7–11 s" → 9 */
export function midpoint(text: string): number {
  const nums = (text.match(/\d+(?:\.\d+)?/g) ?? []).map(Number);
  if (!nums.length) return 0;
  return nums.reduce((a, b) => a + b, 0) / nums.length;
}

/** "14 s" → 14 */
export const seconds = (text: string) => Number(text.match(/\d+(?:\.\d+)?/)?.[0] ?? 0);

/* ---------------- Pipeline diagram (methodology) ---------------- */

const [clone, agent] = delivery;
export const cloneMyself = clone;
export const aiAgent = agent;

/** Live call: each part of one answer, with a bar width taken from the middle of its range.
 *  The widths reproduce the shares of the slide (transfer 21 %, face 60 %). */
const liveTotal = agent.timeBreakdown.reduce((sum, p) => sum + midpoint(p.time), 0);
export const liveBreakdown = agent.timeBreakdown.map((p) => ({
  ...p,
  width: (midpoint(p.time) / liveTotal) * 100,
}));

/** The three questions of the live demo (video "Live call — two solutions"). */
export const liveQuestions = ['“Are you the real Alan Turing?”', '“What is the imitation game?”', '“What did you do at Bletchley Park?”'];

const speedMax = Math.max(...speedVsQuality.precise.times.map(seconds));
export const speedRows = liveQuestions.map((q, i) => ({
  question: q,
  fast: speedVsQuality.fast.times[i],
  precise: speedVsQuality.precise.times[i],
  fastWidth: (seconds(speedVsQuality.fast.times[i]) / speedMax) * 100,
  preciseWidth: (seconds(speedVsQuality.precise.times[i]) / speedMax) * 100,
}));

/** Engines of each factory step, split for chips. */
export const engines = (s: { engine: string }) => s.engine.split(/,\s*/);

export const factoryIcons = ['volume', 'users', 'sparkle', 'cube', 'chat', 'shield'];
export const inputIcons = ['image', 'mic', 'play', 'book'];

/* ---------------- Licences ---------------- */

export const licenceCount = licences.groups.reduce((n, g) => n + g.items.length, 0);
// [TODO] Licences: the slide legend separates "commercial use OK" from "non-commercial: to replace".
// The colours are not readable from the text export: mark each component after checking the slide,
// then add a `commercial: true | false` field in pipeline.json and show it in the table.
// [TODO] Headline: the slide shows both "17/17 commercial-ready" and "17 / 17 validated for academic use".
// Until the team decides, the site only says "17 components checked one by one".

/* ---------------- Act content (ressources/act/content/act-phase.md) ---------------- */

export const solutionLine = product.summary; // "Four uploads in, one trusted avatar out, used two ways."

export const fromInvestigate =
  'The Investigate phase narrowed six modules to one main objective: a free, photorealistic talking avatar from a photo and text, built on the BEAI™ Studio reference platform. In the Act phase, we built and integrated that pipeline: BEAI Studio, an agent and digital-avatar creation platform.';

const fig = (list: Metric[], value: string) => list.find((m) => m.value === value)!;

/** How each need of the BEAI™ Studio brief is answered. */
export const needsDelivered = [
  {
    ...clientNeeds[0],
    delivered: `Prepared lesson video, MP4 + SRT, ${fig(clone.metrics, '≈ 7 min').value} of processing ${fig(clone.metrics, '≈ 7 min').label}.`,
    done: true,
  },
  {
    ...clientNeeds[1],
    delivered: `Live AI Agent: first reaction in ${agent.metrics[0].value}, complete answer in ${agent.metrics[1].value}.`,
    done: true,
  },
  {
    ...clientNeeds[2],
    delivered: `A complete avatar in ${fig(clone.metrics, '≈ 12 min').value} from one photo, one voice sample and one style video, with no training per person.`,
    done: true,
  },
  {
    ...clientNeeds[3],
    // [TODO] Multilingual: no measurement in the presentation. The demo video shows English, French and Spanish:
    // confirm which languages were really tested before claiming more.
    delivered: 'Shown in the demo: one synthetic avatar, the same voice and the same sentence in English, French and Spanish. Not measured yet.',
    done: false,
  },
];

export const responsibleBuilt = [
  { icon: 'shield', title: 'Consented', text: `${trustGate.rule} A liveness check proves that a living person is present: ${trustGate.metrics[1].value} ${trustGate.metrics[1].label}.` },
  { icon: 'check', title: 'Checked', text: `Every video is checked before it leaves the factory: ${factory[5].checks!.join(' · ')}.` },
  { icon: 'info', title: 'Labelled', text: `${factory[5].note} A failed check goes to human review and is never published as is.` },
  { icon: 'book', title: 'Licences', text: `Every component was checked one by one (${licenceCount} components). GFPGAN is a “grey zone”.` },
];

export const deliverables = [
  'Working platform: BEAI Studio, a web app shown live during the final presentation',
  `Demo: a cloned professor (${fig(clone.metrics, '≈ 12 min').value} to create the avatar, MP4 + SRT with the AI label)`,
  'Demo: one synthetic avatar speaking several languages',
  'Live AI Agent demo: a recreation of a historical figure answering spoken questions',
  'Final presentation (48 slides)',
  // [TODO] Link to the BEAI Studio GitHub repository / online demo, if it is public.
];

/* ---------------- Planned → built (methodology-final.md, section 7) ---------------- */

export const plannedVsBuilt = [
  { area: 'Face & video', planned: 'Wav2Lip · viseme network · diffusion', built: 'Ditto + TensorRT for the face, LatentSync for the lips' },
  { area: 'Voice', planned: 'TTS · Seamless · UniSS', built: 'VoxCPM2' },
  // [TODO] The presentation does not name the speech-to-text engine of the live agent.
  { area: 'Speech recognition', planned: 'Whisper', built: 'Whisper, used in the lip-sync step' },
  { area: 'Consent & labelling', planned: 'Principles set in Engage', built: 'Trust gate + “AI-generated” label drawn on every frame' },
  {
    area: 'Latency',
    planned: '< 500 ms end to end (BEAI™ Studio target)',
    built: `First reaction in ${agent.metrics[0].value}, complete answer in ${agent.metrics[1].value}: not real-time yet`,
  },
];

/** Investigate items the final pipeline does not cover — shown as future work, never as done.
 *  [TODO] If the team measured any of them elsewhere, move it to plannedVsBuilt with the result. */
export const notBuilt = [
  'Course-grounded answers (RAG) with cited sources',
  'Tunisian Derja speech recognition',
  'Adaptive personalization (Deep Knowledge Tracing)',
  'A/B test of the teaching value: video vs interactive avatar',
  'Usability score (SUS) with students and professors',
];

/* ---------------- Results: limits and key figures (results.md) ---------------- */

const faceShare = agent.timeBreakdown.find((p) => p.part.startsWith('Face'))!.share;

export const limits = [
  { title: 'Live answers are not a fluid conversation yet', text: `The complete live answer takes ${agent.metrics[1].value}: fine for a demo, not yet a conversation. The face step alone takes ${faceShare} of the time.` },
  { title: 'Precise mode is too slow for live use', text: `The precise mode takes ${speedVsQuality.precise.range}: ${speedVsQuality.precise.con}.` },
  { title: 'Multilingual is shown, not measured', text: 'One avatar speaks English, French and Spanish in the demo, but the presentation gives no measurement of it.' },
  { title: 'One licence is a grey zone', text: 'GFPGAN, used in the lip-sync step, has an unclear licence and may have to be replaced.' },
];

export const actFigures = [
  { value: String(factory.length), suffix: ' + 1', label: 'factory steps + one trust gate' },
  { value: String(delivery.length), label: `products: ${delivery.map((d) => d.name).join(' and ')}` },
  { value: fig(clone.metrics, '≈ 12 min').value, label: 'to create an avatar' },
  { value: String(licenceCount), label: 'components checked for licences' },
  { value: trustGate.metrics[2].value, label: 'generations without consent' },
];

/* ---------------- Demo videos (public/videos/) ---------------- */

export type Demo = {
  id: string;
  title: string;
  product: string;
  text: string;
  src?: string;        // /videos/….mp4 in public/
  youtube?: string;    // or a YouTube / Google Drive link
  poster: string;      // /videos/….jpg
  captions?: string;   // WebVTT URL, found automatically
  duration?: string;
  /** false = never shown on the site, even when the file is there. */
  publishConsent: boolean;
};

const publicDir = path.join(process.cwd(), 'public');
const exists = (url?: string) => !!url && fs.existsSync(path.join(publicDir, url));

/** Subtitles: put demo-xxx.vtt (or demo-xxx.srt, converted automatically) next to the video. */
function captionsFor(id: string) {
  if (exists(`/videos/${id}.vtt`)) return `/videos/${id}.vtt`;
  if (exists(`/videos/${id}.srt`)) return `/captions/${id}.vtt`;
  return undefined;
}

const allDemos: Demo[] = [
  {
    id: 'demo-cloned-professor',
    title: 'A cloned professor',
    product: 'Clone Myself',
    text: `One photo, one voice sample, one script: the teacher's digital twin. ${fig(clone.metrics, '≈ 12 min').value} to create the avatar, delivered as MP4 + SRT with the AI label.`,
    src: '/videos/demo-cloned-professor.mp4',
    poster: '/videos/demo-cloned-professor.jpg',
    duration: '0:19',
    // [TODO] IMPORTANT — the video is NOT in the repository: anything in public/ is online, even unlinked.
    // Once the professor has given written consent to publish it on a public website (not only for the demo):
    // 1. copy it to public/videos/demo-cloned-professor.mp4 (+ a .jpg poster), 2. set publishConsent to true.
    publishConsent: false,
  },
  {
    id: 'demo-multilingual-avatar',
    title: 'One avatar, several languages',
    product: 'Multilingual',
    text: 'A synthetic teacher, whose face belongs to no real person, says the same sentence with the same voice in English, French and Spanish.',
    src: '/videos/demo-multilingual-avatar.mp4',
    poster: '/videos/demo-multilingual-avatar.jpg',
    duration: '0:46',
    publishConsent: true,
  },
  {
    id: 'demo-live-call',
    title: 'Live call, two solutions',
    product: 'AI Agent',
    text: 'A recreation of a historical figure answers three spoken questions on the platform, in fast mode and in precise mode. Words are generated, not quotes.',
    src: '/videos/demo-live-call.mp4',
    poster: '/videos/demo-live-call.jpg',
    duration: '2:02',
    publishConsent: true,
  },
  // [TODO] BEAI Studio app walkthrough: add public/videos/beai-studio-screenshot.png (or a video) and an entry here.
];

/** Only the demos whose file (or link) exists and whose publication is allowed. */
export const demos: Demo[] = allDemos
  .filter((d) => d.publishConsent && (d.youtube || (exists(d.src) && exists(d.poster))))
  .map((d) => ({ ...d, captions: captionsFor(d.id) }));
