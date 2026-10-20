/**
 * ============================================================
 *  INVESTIGATE PHASE — content of the Investigate Phase Report
 *  (Knowledge Revolution, October 2026 — final version)
 * ============================================================
 * Everything here comes from the team's report. Used by the Investigate tab
 * of the CBL journey (/cbl) through src/components/features/InvestigateReport.astro.
 */

export const report = {
  title: 'Investigate Phase Report',
  subtitle: 'A free, photorealistic avatar that talks and has real expressions, created from a photo and a text.',
  date: 'October 2026',
  pages: 51,
  pdf: '/docs/knowledge-revolution-investigate-report.pdf',
  pdfSize: '2.8 MB',
  referencePlatform: 'BEAI™ Studio — Agent & Digital-Twin Creation Platform',
};

/** 1.2 · 8.2 — the refined challenge */
export const refined = {
  before: ['Voice', 'Language & RAG', 'Face & Video', 'Multilingual', 'Emotion', 'Content'],
  postponed: ['Language & RAG', 'Content'],
  why: 'The investigation showed that the decisive and missing piece is the avatar itself. Language, RAG and content generation are postponed: the text is given by the professor.',
  objective: 'Create, for free, a photorealistic avatar that talks and has real expressions, from a photo (or a short video) and a text.',
};

/** Figure 1.1 — the six-module pipeline */
export const pipeline = {
  inputs: ['Photo / video · 1–2 min', 'Voice sample · ≈30 s', 'Text · AR · FR'],
  modules: ['Face & 3D model', 'Voice cloning', 'Lip-sync', 'Real expressions', 'Personal style', 'Voice–face emotion'],
  output: 'Talking avatar · HD video with an “AI” label',
  test: 'Final test: “Real or AI?” — ≈50% means people can no longer tell',
};

/** Table 1.1 — deliverables and authors */
export const parts = [
  { n: '01', title: 'Guiding Questions', owner: 'Med Rayen Ayat', color: '#5B8CFF', summary: '18 questions in six sections, mapped to the modules.' },
  { n: '02', title: 'Data Study', owner: 'Maryem Ouichka', color: '#2BB5C2', summary: 'Data types, availability, gaps, legal constraints, data strategy.' },
  { n: '03', title: 'Techniques, Tools & Limits', owner: 'Islem Tellili', color: '#FF8A4C', summary: 'State of the art, hands-on tests of avatar tools, limits.' },
  { n: '04', title: 'Guiding Activities & Resources', owner: 'Malek Tirellil', color: '#2FBF8A', summary: 'One activity card per question, resources, execution plan.' },
  { n: '05', title: 'Legal, Ethical & Market Study', owner: 'Youssef Jouini', color: '#A57BFF', summary: 'Legal framework, ethics, existing solutions, market.' },
  { n: '06', title: 'Synthesis & Objective Tree', owner: 'Yassmine Nouisser', color: '#F0609E', summary: 'Findings, objective tree, global paragraph, requirements.' },
];

export const problemStatement =
  'Realistic talking avatars exist, but they are paid by the minute, closed, weak on expressions and do not check consent. No free tool turns a teacher’s photo and voice into an avatar that looks, sounds and moves like them, in Arabic and French, with consent and an “AI” label built in.';

/** Figure 2.1 — the realism gap: one visible defect per module */
export const realismGap = [
  { n: '01', defect: 'Frozen or drifting face; identity lost', why: 'One photo hides the profile, the teeth and the back of the head; identity drifts when the face moves.' },
  { n: '02', defect: 'Robotic or foreign-sounding voice', why: 'Prosody, breathing and intonation are hard to copy; Arabic and Derja are poorly covered.' },
  { n: '03', defect: 'Mouth out of sync; “dubbed” look', why: 'Fast models blur the mouth, sharp ones are slow; visemes differ between languages.' },
  { n: '04', defect: 'No blinks; fixed gaze; static head', why: 'Models follow the sound, not the meaning; exaggeration or a frozen face both break the illusion.' },
  { n: '05', defect: 'Generic movements: “that is not him”', why: 'Learning someone’s mannerisms needs minutes of video of one person.' },
  { n: '06', defect: 'Happy words on a neutral face', why: 'Voice and face come from separate models; emotion data is acted and mostly English.' },
];

export type Fig = { value: string; label: string; source: string; accent: 'gold' | 'cyan' | 'coral' | 'ink' };

/** 2.1 and 2.4 — the need and what the gap costs */
export const keyFigures: Fig[] = [
  { value: '44 M', label: 'additional teachers needed worldwide by 2030', source: 'UNESCO 2024', accent: 'ink' },
  { value: '67%', label: 'of Tunisian families pay for private lessons — about 1,468 million TND a year', source: 'FTDES 2023', accent: 'coral' },
  { value: '≈3%', label: 'of learners finish online courses: video alone does not keep them engaged', source: 'Science 2019', accent: 'gold' },
  { value: '46%', label: 'of people say they trust AI: a stiff or deceptive avatar loses the rest', source: 'KPMG & Univ. of Melbourne 2025', accent: 'cyan' },
  { value: '3 s', label: 'of audio can be enough to clone a voice: the same realism creates a deepfake risk', source: 'McAfee 2023', accent: 'coral' },
  { value: '$21', label: 'per hour of live avatar (Tavus) vs 15–20 TND for a private tutor in Tunisia', source: 'Tavus pricing; FTDES 2023', accent: 'gold' },
];

export type QStatus = 'answered' | 'partial' | 'measure';

/** Chapter 3 — 18 guiding questions in six sections, with their status (Table 3.1) */
export const questionSections: {
  n: number;
  title: string;
  theme: string;
  output: string;
  questions: { code: string; q: string; module?: string; status: QStatus }[];
}[] = [
  {
    n: 1, title: 'Context', theme: 'the landscape of digital avatars', output: 'Comparison table',
    questions: [
      { code: 'Q1.1', q: 'Where are realistic digital avatars used today? (education, media, customer service, content creation)', status: 'partial' },
      { code: 'Q1.2', q: 'What are the building blocks of a talking avatar, from face to emotion?', status: 'answered' },
      { code: 'Q1.3', q: 'What do commercial solutions like D-ID offer, and at what cost?', status: 'answered' },
    ],
  },
  {
    n: 2, title: 'Problem', theme: 'the realism gap', output: 'Requirements sheet',
    questions: [
      { code: 'Q2.1', q: 'Why do current avatars still feel artificial? (uncanny valley, neutral faces, robotic voice)', status: 'partial' },
      { code: 'Q2.2', q: 'What makes a human face and voice so hard to reproduce convincingly?', status: 'partial' },
      { code: 'Q2.3', q: 'What minimum data is needed to clone a specific person? (1–2 min video, ~30 s audio, Arabic and French)', status: 'partial' },
    ],
  },
  {
    n: 3, title: 'Techniques I', theme: 'identity and speech, modules 1–3', output: 'Model benchmark per module',
    questions: [
      { code: 'Q3.1', q: 'How can a 3D face model be built from a short photo or video?', module: 'M1', status: 'partial' },
      { code: 'Q3.2', q: 'How can a voice be cloned from 30 seconds of audio and speak any text in Arabic and French?', module: 'M2', status: 'partial' },
      { code: 'Q3.3', q: 'How can mouth movements be synchronised precisely with speech, sound by sound?', module: 'M3', status: 'partial' },
    ],
  },
  {
    n: 4, title: 'Techniques II', theme: 'expression and personality, modules 4–6', output: 'Model benchmark per module',
    questions: [
      { code: 'Q4.1', q: 'How can natural expressions (eyebrows, blinks, gaze, head motion) be driven by text or audio?', module: 'M4', status: 'partial' },
      { code: 'Q4.2', q: 'How can an avatar learn a person’s own mannerisms from a reference video?', module: 'M5', status: 'partial' },
      { code: 'Q4.3', q: 'How can voice emotion and facial emotion stay synchronised at the same moment?', module: 'M6', status: 'partial' },
    ],
  },
  {
    n: 5, title: 'Stakeholders', theme: 'ethics and responsibility', output: 'Responsible-use charter',
    questions: [
      { code: 'Q5.1', q: 'Who benefits from a free, open-source avatar alternative?', status: 'partial' },
      { code: 'Q5.2', q: 'How do we get consent and protect the identity of the person being cloned?', status: 'answered' },
      { code: 'Q5.3', q: 'How can this technology be misused as a deepfake, and how do we prevent it?', status: 'partial' },
    ],
  },
  {
    n: 6, title: 'Limitations', theme: 'the challenges ahead', output: 'Failure analysis and “Real or AI?” score',
    questions: [
      { code: 'Q6.1', q: 'What are the limits of open-source models compared to paid tools? (quality, Arabic, compute, real time)', status: 'partial' },
      { code: 'Q6.2', q: 'Where does the pipeline break when the modules are chained together?', status: 'measure' },
      { code: 'Q6.3', q: 'How do we measure whether the avatar is indistinguishable from reality? (≈50% “Real or AI?” target)', status: 'partial' },
    ],
  },
];

/** Chapter 4 — the 18 activity cards (Table 4.1) */
export const activityCards = [
  { q: 'Q1.1', type: 'Field research', activity: 'Use-case mapping: 20+ real deployments in four sectors', output: 'Use-case map' },
  { q: 'Q1.2', type: 'Project', activity: 'Pipeline decomposition from survey papers, validated by a computer-vision teacher', output: 'Six-module pipeline' },
  { q: 'Q1.3', type: 'Field research', activity: 'Same photo and 30 s script (AR, FR) on D-ID, HeyGen, Synthesia and Tavus', output: 'Feature and price table' },
  { q: 'Q2.1', type: 'Survey', activity: '15–20 avatar clips; 10 students tick a defect checklist', output: 'Ranked realism defects' },
  { q: 'Q2.2', type: 'Interview', activity: 'Interviews with a computer-vision and a speech teacher', output: 'Hard-factors summary' },
  { q: 'Q2.3', type: 'Experiment', activity: 'Three consenting volunteers, AR and FR; audio 10/30/60 s, video 30 s/1/2 min', output: 'Requirements sheet' },
  { q: 'Q3.1', type: 'Experiment', activity: 'DECA, EMOCA, MICA vs Gaussian head avatars', output: 'M1 benchmark' },
  { q: 'Q3.2', type: 'Experiment', activity: 'XTTS-v2 vs F5-TTS and CosyVoice, same 30 s reference', output: 'M2 benchmark' },
  { q: 'Q3.3', type: 'Experiment', activity: 'LatentSync vs Wav2Lip vs MuseTalk on Arabic mouth shapes', output: 'M3 benchmark' },
  { q: 'Q4.1', type: 'Experiment', activity: 'SadTalker vs LivePortrait vs DiffPoseTalk, compared with the real video', output: 'M4 benchmark' },
  { q: 'Q4.2', type: 'Simulation & game', activity: '“Who moves like this?”: clips with and without the person’s style', output: 'M5 benchmark' },
  { q: 'Q4.3', type: 'Experiment', activity: 'Target emotion in speech; face driven by EmoTalk, EAT or EMOTE', output: 'M6 benchmark' },
  { q: 'Q5.1', type: 'Survey', activity: 'Survey of 100+ students; interviews with professors and an administrator', output: 'Stakeholder map' },
  { q: 'Q5.2', type: 'Project', activity: 'Legal review; consent protocol with liveness check and withdrawal', output: 'Consent protocol and form' },
  { q: 'Q5.3', type: 'Simulation & game', activity: 'Red-team role-play: fake lecture, impersonation, fraud', output: 'Safeguards list' },
  { q: 'Q6.1', type: 'Experiment', activity: 'Best open pipeline vs D-ID on the same inputs', output: 'Open vs paid table' },
  { q: 'Q6.2', type: 'Project', activity: 'Chain M1 to M6 on three test cases; log failures at each junction', output: 'Failure analysis' },
  { q: 'Q6.3', type: 'Simulation & game', activity: '“Real or AI?”: 20 clips, 30+ participants, binomial test against 50%', output: '“Real or AI?” score' },
];

/** 4.2 — additional activities */
export const extraActivities = [
  { title: 'Realism pilot', text: '10 students rate 20 clips (real teacher vs today’s avatars) to spot what feels uncanny.' },
  { title: 'Feasibility tests', text: 'Small tests on free models for each module, before building anything.' },
  { title: 'Wizard of Oz', text: 'A teammate plays the avatar behind a screen to observe real student questions.' },
  { title: 'Pilot A/B test', text: 'Same content as a classic video and as an avatar; compare quiz scores and engagement.' },
  { title: 'Ethics review', text: 'Signed consent and an ethics review before recording any volunteer.' },
  { title: 'Open-source vs paid demo', text: 'Show where a small open pipeline breaks compared with paid tools.' },
];

/** 4.4 — four-week execution plan */
export const executionPlan = [
  { week: 'Week 1', title: 'Sections 1 and 2', text: 'Common test set recorded (Q2.3)' },
  { week: 'Week 2', title: 'Section 3', text: 'M1–M3 benchmarks' },
  { week: 'Week 3', title: 'Sections 4 and 5', text: 'M4–M6 benchmarks; responsible-use charter' },
  { week: 'Week 4', title: 'Section 6 and report', text: 'Integration; “Real or AI?”' },
];

/** Chapter 5 — data study */
export const dataStudy = {
  messages: [
    { title: 'Every module has public data', text: 'in five families: 3D face, voice, talking face, emotion and motion style.' },
    { title: 'Language coverage is very uneven', text: 'voice is multilingual; video, emotion and gesture data are mostly English, acted and filmed in a studio.' },
    { title: 'Eight gaps limit the study', text: 'five of them severe.' },
    { title: 'The legal barrier is major', text: 'faces and voices are personal, often biometric data, and key datasets (FLAME, MEAD, HDTF, CelebA) are non-commercial.' },
  ],
  gaps: [
    { gap: 'No large multilingual audio-visual corpus', severity: 'High', mitigation: 'Language-independent features (Whisper, HuBERT, XLS-R); small test set per language' },
    { gap: 'Acted, scarce, mostly English emotions', severity: 'High', mitigation: 'Fine-tune on MEAD; emotion classifier as a loss' },
    { gap: 'Few long videos per person', severity: 'High', mitigation: 'Volunteer collection; few-shot style transfer' },
    { gap: 'Studio data vs real use (selfies, phone audio)', severity: 'High', mitigation: 'Augmentation; “real conditions” test set' },
    { gap: 'Demographic and regional imbalance', severity: 'High', mitigation: 'Bias audit by subgroup; targeted collection' },
    { gap: 'Non-reproducible YouTube datasets', severity: 'Medium', mitigation: 'Archive and hash what is downloaded' },
    { gap: 'Few 3D ground truths', severity: 'Medium', mitigation: 'Pretrained FLAME fitters; evaluation on FaceScape' },
    { gap: 'No human evaluation data', severity: 'Medium', mitigation: 'Perceptual protocol: MOS ratings and A/B tests' },
  ],
  minimum: 'Face of at least 256 px (ideally 512 px); video at 25 fps or more; audio at 16 kHz for analysis and 24 kHz for synthesis; one speaker.',
  collection: '20 to 50 adult volunteers, diverse in language, age and accent, 10 to 30 minutes each, one studio and one phone recording, under written consent.',
};

/** 6.2 — state of the art and the candidate selected for each module */
export const stateOfTheArt = [
  { n: '01', module: 'Face & 3D', techniques: 'DECA, EMOCA, MICA, SMIRK; GaussianAvatars; ArcFace', candidate: 'EMOCA + InsightFace; GaussianAvatars if a video is given' },
  { n: '02', module: 'Voice', techniques: 'XTTS-v2, F5-TTS, CosyVoice 2', candidate: 'XTTS-v2, compared with CosyVoice 2' },
  { n: '03', module: 'Lip-sync', techniques: 'Wav2Lip, LatentSync, MuseTalk', candidate: 'LatentSync offline, MuseTalk live' },
  { n: '04', module: 'Expressions', techniques: 'SadTalker, LivePortrait, Hallo2, EchoMimic', candidate: 'LivePortrait, compared with SadTalker and Hallo2' },
  { n: '05', module: 'Personal style', techniques: 'StyleTalk, DiffPoseTalk, Imitator, SyncTalk', candidate: 'DiffPoseTalk style encoder' },
  { n: '06', module: 'Voice–face emotion', techniques: 'CosyVoice 2; EAT, EmoTalk, EMOTE; emotion2vec', candidate: 'CosyVoice 2 + EAT, checked with emotion2vec' },
];

/** 6.4 — hands-on test of five commercial avatar tools (Table 6.3) */
export const toolsTested = [
  { name: 'Synthesia', mode: 'Video', realism: 'High', conversation: false, consent: 'Custom avatar only', free: '500 credits/month', limit: 'Business video, no interaction', good: 'Studio-quality avatars; video from documents and slides' },
  { name: 'HeyGen', mode: 'Video', realism: 'Best', conversation: false, consent: 'Not tested', free: 'Free start', limit: 'Reads a script, no personality', good: 'Most accurate lip-sync we saw; voice-synced emotion' },
  { name: 'D-ID', mode: 'Live', realism: 'Good', conversation: true, consent: 'None — Einstein accepted', free: '12 credits', limit: 'No consent check; never says “I don’t know”', good: 'Answered every question live, in 100+ languages' },
  { name: 'Tavus', mode: 'Live, API', realism: 'High', conversation: true, consent: 'On-camera consent', free: 'Paid ($59 for 175 min)', limit: 'Only 3 live sessions at once', good: 'A tutor built just by talking to an agent' },
  { name: 'Anam', mode: 'Live', realism: 'Blurry background', conversation: true, consent: 'Refused a public figure', free: '30 min/month', limit: 'Quality and free minutes', good: 'The only tool that refused Einstein’s face' },
];

/** 6.5 — feature coverage of educational vs avatar tools: 2 = yes, 1 = partial, 0 = no */
export const toolMatrix = {
  capabilities: ['Course', 'Persona', 'Voice', 'Avatar', 'Learner model', 'Socratic', 'Identity', 'Analytics'],
  tools: [
    { name: 'Quizlet', family: 'edu', v: [1, 0, 0, 0, 1, 1, 0, 1] },
    { name: 'Khan Academy', family: 'edu', v: [1, 1, 0, 0, 2, 2, 1, 2] },
    { name: 'Edpuzzle / Classroom', family: 'edu', v: [1, 0, 0, 0, 0, 0, 1, 1] },
    { name: 'Canvas + IgniteAI', family: 'edu', v: [1, 0, 0, 0, 1, 1, 2, 2] },
    { name: 'Synthesia', family: 'avatar', v: [1, 1, 1, 2, 0, 0, 1, 0] },
    { name: 'D-ID', family: 'avatar', v: [1, 2, 2, 2, 0, 0, 1, 1] },
    { name: 'Tavus CVI', family: 'avatar', v: [1, 2, 2, 2, 0, 1, 1, 1] },
    { name: 'HeyGen', family: 'avatar', v: [0, 1, 0, 2, 0, 0, 1, 0] },
  ],
};

/** 6.7 — what is missing today */
export const missing = [
  { title: 'A free, open pipeline', text: 'Every realistic avatar tested is billed per minute or credit; open models exist but are not chained.' },
  { title: 'Real expressions', text: 'Faces talk but barely express; expressions follow the sound, not the meaning.' },
  { title: 'Personal style', text: 'Avatars move generically; nothing keeps the teacher’s own mannerisms.' },
  { title: 'Arabic and Derja', text: '“100+ languages” are vendor claims; quality for dialects is not documented.' },
  { title: 'Consent and identity', text: 'Consent is self-declared; a famous face was accepted by D-ID.' },
  { title: 'Honesty and transparency', text: 'Agents never say “I don’t know”; no visible “AI” label by default.' },
];

/** 7.1 — legal framework */
export const legal = [
  { title: 'Say it is an AI', rule: 'EU AI Act · Art. 50 — since Aug 2026', text: 'Every avatar introduces itself as an AI; synthetic faces and voices are labelled.' },
  { title: 'No emotion reading', rule: 'EU AI Act · Art. 5 — since Feb 2025', text: 'Emotion recognition is banned in education: no webcam analysis of students.' },
  { title: 'Consent for every face and voice', rule: 'GDPR Art. 9 · Law 2004-63 — in force', text: 'Faces and voices can be biometric data: written consent from every professor.' },
  { title: 'Protect minors', rule: 'GDPR Art. 8 · US COPPA — in force', text: 'Age gate and parental consent: under 16 in the EU, under 13 in the US.' },
];

/** 7.5 — differentiation */
export const differentiation = [
  { title: 'Pedagogy', problem: 'AI that only gives answers lowers exam grades (−17%, PNAS 2025).', answer: 'Socratic mode: hints and questions first.' },
  { title: 'Trust', problem: 'Chatbots invent facts; consent is handled case by case.', answer: 'Approved sources and consent first.' },
  { title: 'Compliance', problem: 'No “I am an AI” label, no age gate, no teacher hand-off.', answer: 'AI label, parental consent, the real teacher steps in.' },
  { title: 'Cost and access', problem: 'About $21 per hour of live avatar; only 36% of Africa online.', answer: 'Low-bandwidth mode, Arabic and French, free tier.' },
];

/** 8.1 — key findings */
export const findings = [
  { theme: 'Need for teachers', text: '44 M teachers missing by 2030; 67% of Tunisian families pay for private lessons. An avatar multiplies a teacher’s presence, not their hours.', quality: 'Institutional' },
  { theme: 'Avatars exist, but paid and closed', text: 'Synthesia, HeyGen, D-ID, Tavus and Anam produce convincing avatars; all are billed per minute or credit; none is built for teaching.', quality: 'Hands-on tests' },
  { theme: 'Faces talk but barely express', text: 'Uncanny valley; AI teachers judged less emotionally authentic; expressions follow the sound, not the meaning.', quality: 'Peer-reviewed' },
  { theme: 'Open models cover each step', text: 'EMOCA, XTTS-v2, LatentSync, LivePortrait, DiffPoseTalk, EAT… exist for every module, but are not chained, and several are research-only.', quality: 'Literature' },
  { theme: 'Data is uneven', text: 'Voice data is multilingual; talking-face and emotion data are mostly English, acted and non-commercial; no Derja audio-visual corpus.', quality: 'To verify' },
  { theme: 'No consent check', text: 'D-ID accepted an Einstein agent without any verification; only Anam refused a public figure. 3 s of audio can clone a voice.', quality: 'Hands-on tests' },
  { theme: 'Law sets the frame', text: 'AI label (Art. 50), no emotion reading of students (Art. 5), biometric consent (GDPR Art. 9, Law 2004-63), protection of minors.', quality: 'Official texts' },
  { theme: 'Teaching value not proven', text: 'No study shows that a 3D avatar teaches better than voice or text; the A/B test remains the key experiment.', quality: 'Not measured' },
];

/** 8.5 — tensions to manage */
export const tensions = [
  { tension: 'Free vs licences', handle: 'Research-only weights and datasets for Investigate and Act experiments; replaced or licensed before any product.' },
  { tension: 'Quality vs real time', handle: 'Offline HD video first (pre-recorded path); real-time mode as an option.' },
  { tension: 'Expressions vs AI Act Art. 5', handle: 'Expressions are the avatar’s own, driven by text or audio — never read from students.' },
  { tension: 'Realism vs deception', handle: 'Visible “AI” label burned into the video, plus a watermark.' },
  { tension: 'Restoration vs identity', handle: 'Identity re-checked after face restoration (quality check).' },
];

/** 8.3 — objective tree (Figure 8.2) */
export const objectiveTree = {
  goal: 'Every learner can learn face to face from the best teachers, in their own language',
  main: 'Create, for free, a photorealistic avatar that talks and has real expressions',
  pillars: [
    { title: 'Capture the person', modules: ['01', '02'] },
    { title: 'Bring it to life', modules: ['03', '04'] },
    { title: 'True to the person', modules: ['05', '06'] },
  ],
  modules: [
    { n: '01', title: 'Face and 3D model', io: 'Photo / video → 3D face', solves: 'lost or generic identity', color: '#6E6BF0', core: false, objectives: ['Detect and align the face', 'Rebuild 3D shape and texture', 'Separate identity from expression', 'Gaussian avatar from a video'], models: 'InsightFace · EMOCA/DECA (FLAME) · GaussianAvatars', measure: 'ArcFace identity similarity; realism 1–5' },
    { n: '02', title: 'Voice cloning', io: '≈30 s audio + text → same voice', solves: 'robotic or foreign voice', color: '#3B8BEB', core: false, objectives: ['Clone the voice from ≈30 s', 'Speak any text in AR and FR', 'Keep timbre and intonation', 'Test Derja and code-switching'], models: 'XTTS-v2 · CosyVoice 2 · F5-TTS', measure: 'Speaker similarity; WER; MOS in AR, FR, Derja' },
    { n: '03', title: 'Lip-sync', io: 'Audio → mouth, sound by sound', solves: '“dubbed” mouth', color: '#2FBF8A', core: false, objectives: ['Match each sound to its viseme', 'Keep lips and teeth sharp', 'Handle Arabic mouth shapes', 'Offer a real-time mode'], models: 'LatentSync · MuseTalk · Wav2Lip', measure: 'LSE-C, LSE-D; FPS; GPU memory' },
    { n: '04', title: 'Real expressions', io: 'Text / audio → expressive face', solves: 'frozen “talking photo”', color: '#E5508E', core: true, objectives: ['Brows, smile, surprise', 'Natural blinks and gaze', 'Head motion that follows speech', 'Driven by text or audio only'], models: 'LivePortrait · SadTalker · Hallo2 · EchoMimic', measure: 'Blink rate and head motion vs real; expressions recognised' },
    { n: '05', title: 'Personal style', io: 'Reference video → own mannerisms', solves: 'generic movements', color: '#F07A4A', core: false, objectives: ['Learn style from a 1–2 min video', 'Keep head-tilt and smile habits', 'Keep the speech rhythm', 'Recognised by people who know them'], models: 'DiffPoseTalk · StyleTalk · Media2Face', measure: 'Share of viewers choosing the styled clip' },
    { n: '06', title: 'Voice–face emotion', io: 'Target emotion → voice + face', solves: 'happy words, neutral face', color: '#E8A93A', core: false, objectives: ['Choose the emotion from the text', 'Emotional voice (CosyVoice 2)', 'Same emotion on the face', 'Agreement checked frame by frame'], models: 'CosyVoice 2 · EAT / EmoTalk · emotion2vec', measure: 'Audio–face emotion agreement; time offset' },
  ],
  enablers: [
    { title: 'Consent and liveness', note: 'GDPR Art. 9 · Law 2004-63' },
    { title: '“AI” label and watermark', note: 'AI Act Art. 50' },
    { title: 'HD rendering', note: 'CodeFormer · Real-ESRGAN' },
    { title: 'Quality check', note: 'SyncNet · ArcFace' },
    { title: 'Free GPUs and open models', note: 'licence check per model' },
    { title: 'AR · FR · Derja data', note: 'collected with consent' },
  ],
};

/** 8.6 — requirements for the Act phase */
export const requirements = [
  { text: 'Create the avatar from one photo (or a 1–2 min video) and a text; output a talking video', type: 'Must-have' },
  { text: 'Clone the voice from ≈30 s of audio, in Arabic and French', type: 'Must-have' },
  { text: 'Accurate lip-sync, sound by sound, measured with SyncNet', type: 'Must-have' },
  { text: 'Real expressions (brows, smile, surprise, blinks, gaze, head) driven by text or audio', type: 'Must-have' },
  { text: 'Personal style and consistent voice–face emotion', type: 'Must-have' },
  { text: 'Free to create: open models on free GPU quotas', type: 'Must-have' },
  { text: 'Liveness test and explicit, separate consent before any cloning; right to withdraw', type: 'Constraint' },
  { text: 'Visible “AI” label in the video, plus watermark; refusal of minors and public figures', type: 'Constraint' },
  { text: 'No facial emotion analysis of students', type: 'Constraint' },
  { text: 'Licence checked for every model; research-only data kept out of any product', type: 'Constraint' },
  { text: 'Authorised or local hosting of face and voice data', type: 'Constraint' },
  { text: 'Automatic quality check and HD restoration before export', type: 'Opportunity' },
  { text: 'Real-time mode for the live-agent path', type: 'Opportunity' },
  { text: 'Measured teaching value (A/B test) before any claim', type: 'Opportunity' },
];

export const globalParagraph =
  'Our investigation shows that the barrier to learning from the best is no longer distance but availability: 44 million teachers are missing by 2030 and Tunisian families spend about 1,468 million dinars a year on private lessons. Realistic avatars of real teachers could multiply their presence, and the technology already exists (Synthesia, HeyGen, D-ID, Tavus and Anam sell talking avatars), but it is paid by the minute, closed, poor in expressions and, as our test with Einstein’s face showed, it does not always check consent. Open-source models now cover every step, yet each works alone, mostly in English and on strong GPUs. Our objective is therefore to chain them into a free pipeline that turns a photo (or a short video) and a text into a photorealistic avatar that speaks with the person’s voice, moves its lips sound by sound, shows real expressions, keeps the person’s own style and matches the emotion of its voice and face. Consent, a visible “AI” label, a watermark and a quality check are part of the objective, not an addition. Arabic and Derja quality, each model’s licence and the avatar’s teaching value must still be measured in the Act phase.';

/** 9.2 — the four open questions, in the order they will be tested */
export const openQuestions = [
  { tag: 'Q3.2', q: 'Is the cloned voice good in Arabic and Derja?' },
  { tag: 'Q3.1 · Q3.3', q: 'Does the identity stay when the face moves?' },
  { tag: 'Q4.1', q: 'Which model gives the most natural expressions?' },
  { tag: 'Q6.3 · A/B', q: 'Does the avatar help students learn better?' },
];

/** Table 9.1 — priority experiments for the Act phase */
export const priorityExperiments = [
  { priority: 'High', experiment: 'Voice cloning from 30 s and 60 s in Arabic, French and Derja: XTTS-v2 vs CosyVoice 2 vs F5-TTS', success: 'Naturalness ≥ 4/5; low WER' },
  { priority: 'High', experiment: 'Face and lip-sync: identity kept when the face moves; SyncNet scores; GPU and speed', success: 'Stable ArcFace similarity; LSE-C close to real videos' },
  { priority: 'High', experiment: 'Expressions: LivePortrait vs SadTalker vs Hallo2 vs EchoMimic, compared with the real person', success: 'Expressions recognised; natural blink rate' },
  { priority: 'Medium', experiment: 'Style and emotion: “Who moves like this?” game and audio–face emotion agreement', success: 'Styled clip chosen most often; high agreement' },
  { priority: 'Medium', experiment: 'Full pipeline integration and failure analysis', success: 'Every junction logged and fixed' },
  { priority: 'Medium', experiment: '“Real or AI?” game (30+ people) and pilot A/B test (video vs avatar)', success: 'Detection ≈50%; learning at least equal to video' },
];

/** 9.3 — points to confirm with the supervisors */
export const toConfirm = [
  'Scope of the Act phase: offline HD video first, real-time mode second.',
  'Academic status of the project, which allows research-only datasets and weights for experiments.',
  'Priority languages: Arabic (MSA and Derja) and French, with English as a baseline.',
  'Ethics review and consent form before recording the three volunteers of the common test set.',
  'Sources behind the BEAI performance targets (latency, lip-sync offset, FPS, GPU memory).',
];

export const perspective =
  'If the avatar passes the “Real or AI?” test and keeps consent and transparency built in, the same pipeline becomes the face of the future learning platform: a teacher’s avatar that can later answer students’ questions from the course, in their language, at any time. This is the Knowledge Revolution announced in the Engage phase.';

/** Short versions used by the CBL data (src/data/cbl.ts) */
export const headline =
  'The technology already exists, but it is paid by the minute, closed, poor in expressions and does not check consent. Our objective: chain open models into a free pipeline that turns a photo and a text into a photorealistic avatar that talks and has real expressions.';
export const guidingQuestions = questionSections.flatMap((s) => s.questions.map((q) => ({ code: q.code, area: s.title, q: q.q })));
