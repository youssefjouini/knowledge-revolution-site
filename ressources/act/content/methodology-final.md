# AI & Methodology — final version (replaces the "candidate" pipeline)

Source: final presentation (48 slides). Every figure: data/pipeline.json.
The current /methodology page still shows the Investigate-phase design (candidate tools, "coming soon").
It must now show the pipeline that was actually built.

## Hero
- Title idea: "Four uploads in. One trusted avatar out."
- Subtitle: BEAI Studio turns one photo, one voice sample, one style video and a script into a consented, checked and labelled digital twin — used for prepared lessons and live answers.

## 1. Inputs — four ingredients
Face photo · Voice sample · Style video · Script.

## 2. Trust gate — liveness + consent
- Photo checks: 10 / 10 test photos sorted right at import (5 good accepted, 5 bad rejected).
- Liveness: 3 of 5 random challenges in a 20 s webcam video, deleted after the check.
- Consent: 0 generations without a signed consent receipt.
- It proves a living person is there, not their identity. Verdict: LIVE / NOT VERIFIED.

## 3. The factory — 6 steps
| # | Step | Engine | In → Out | Key figures |
|---|---|---|---|---|
| 1 | Voice cloning | VoxCPM2 | script + 16.7 s voice sample → speech in that voice, 48 kHz | 1.15 s compute per second of speech · 10/10 listening check |
| 2 | Personal style | M4 planner (own code), DWPose, LivePortrait | answer audio + style package → body, hands, head, 25 fps | 88 % gesture similarity · 76 % head-pose similarity · 125 s for a new person, no training · 3–5 ms per second of audio on CPU |
| 3 | Emotion control | EmoMotion (own model), Qwen3-4B, XLS-R-300M, YuNet | script + speech → emotion on 21 face keypoints, 25 fps | 98.5 % emotion control · −11.2 % motion error vs baseline · F1 0.98 from text · 6 emotions × 3 intensities |
| 4 | Face 3D + expressions | Ditto + TensorRT, MediaPipe | photo + speech + head and emotion → talking face, 1024 px, AI label | 57.6 ms/frame (was 92.6, target < 120) · 17.4 fps (was 10.8) · identity 0.901 · ≤ 30 ms lip-sync offset · 142 ms API response |
| 5 | Lip sync | LatentSync, Whisper, SD VAE, GFPGAN | step-4 video + speech → same video, mouth regenerated | 4.3 ms lip–audio offset · LSE-C 7.6 (≥ 5) · smile kept 0.71 (raw 0.50) · identity 0.970 (source 0.935) · 1.17× mouth sharpness |
| 6 | Checks + label | — | rendered video → MP4 + SRT, or human review | lip-sync ≤ 30 ms · identity vs source face · AI label on every frame |

Emotions: anger, disgust, fear, happy, neutral, sad.

## 4. Delivery — two products
### Clone Myself (prepared video)
script + avatar → lesson video, MP4 + SRT. All 6 steps, lip sync included. ≈ 7 min of processing per 10 s of video.

### AI Agent (live call)
spoken question → spoken answer, face from step 4 only.
Where the time goes in one answer: speech-to-text 0.6–0.7 s · LLM 0.5–0.7 s · voice 1.3–1.7 s · transfer 3.2 s (21 %) · face 7–11 s (60 %).
First reaction 0.04 s · complete answer 14–24 s · 21–25 s before TensorRT.

### Speed or accuracy
The same three questions, asked both ways:
- Fast (voice + face, one pass, 4 steps) — 14 s, 22 s, 24 s. Used live today. Fits a conversation; mouth less accurate.
- Precise (the same four + M3 refinement pass, 5 steps) — 180 s, 274 s, 282 s. Studio-quality face and mouth; too slow for a live call, for now.
Today: fast for live answers, precise for prepared clips.

## 5. Licences, component by component
See data/pipeline.json → licences. 17 components; GFPGAN is a grey zone.
> TODO : la légende de la diapositive distingue "commercial use OK" et "non-commercial: to replace" — vérifier sur la diapositive quels composants sont dans chaque catégorie.

## 6. Responsible AI — keep and update the existing section
Keep "Transparent by design", and add what was actually built: the trust gate, the AI label drawn on every frame, human review for any failed check.

## 7. From Investigate to Act (short comparison)
Keep a compact "what we planned → what we built" block instead of deleting the Investigate work:
- Face & video: Wav2Lip / viseme network / diffusion (candidates) → Ditto + TensorRT for the face, LatentSync for the lips.
- Voice: TTS / Seamless / UniSS (candidates) → VoxCPM2.
- Speech recognition: Whisper (candidate) → Whisper is used in the lip-sync step. TODO : la présentation ne nomme pas le moteur speech-to-text du live agent — à compléter.
- Consent and labelling: principles in Engage → trust gate + label on every frame.
- Old targets: latency < 500 ms end-to-end was the target from the BEAI document; the live agent now gives a first reaction in 0.04 s and a complete answer in 14–24 s. Say this honestly: the complete answer is not real-time yet.
- Items from Investigate NOT covered by the final pipeline (do not claim them): course-grounded RAG with sources, Tunisian Derja speech recognition, adaptive personalization (Deep Knowledge Tracing), A/B test of teaching value, SUS usability score. Present them as future work, or as TODO if the team measured them elsewhere.
