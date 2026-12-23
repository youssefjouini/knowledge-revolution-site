# Results & Demo — final version (replaces "coming soon")

Source: final presentation. Figures: data/pipeline.json.

## Hero
- Title idea: "The avatars, alive."
- Badge: "Act phase · completed" (replace "Coming soon").

## Demo videos
1. **A cloned professor (Clone Myself)** — one photo, one voice sample, one script: the teacher's digital twin. ≈ 12 min to create the avatar; delivered as MP4 + SRT with the AI label.
   - Video file: TODO → media/demo-cloned-professor.mp4 (to export from the final presentation or from BEAI Studio)
   - Poster image: TODO → media/demo-cloned-professor.jpg
2. **Live AI Agent** — the avatar answers a spoken question. TODO → media/demo-live-agent.mp4 or a YouTube link
3. **BEAI Studio live demo** (app walkthrough) — TODO → media/beai-studio-screenshot.png
4. **Call-to-action video (Engage)** — the old "[TODO] Video link — site.ctaVideoUrl" is still empty. TODO: lien de la vidéo, ou retirer la carte.

> IMPORTANT : avant de publier la vidéo du professeur cloné, confirmer que ce professeur a donné son accord écrit pour une publication sur un site public (pas seulement pour la démo).

## Metrics vs reference (bar chart)
Reference = control, phase 1 or raw output; final = final version.
| Metric | Module | Reference | Final |
|---|---|---|---|
| Gesture similarity | Personal style | 20 % | 88 % |
| Head-pose similarity | Personal style | 36 % | 76 % |
| Emotion control | Emotion | 91 % | 98.5 % |
| Anger recovered | Emotion | 45 % | 94 % |
| Smile kept | Lip sync | 50 % | 71 % |

Highlights: −38 % face 3D time per frame (92.6 → 57.6 ms) · −11.2 % expression error vs baseline on 19 unseen actors · 125 s to learn a new person's style (was 28 min).

## Live call: where the time goes (stacked bar)
Speech-to-text 0.6–0.7 s · LLM 0.5–0.7 s · Voice 1.3–1.7 s · Transfer 3.2 s (21 %) · Face, step 4: 7–11 s (60 %).
First reaction 0.04 s · complete answer 14–24 s · 21–25 s before TensorRT.

## Speed or accuracy
Fast: 14 s / 22 s / 24 s (live). Precise: 180 s / 274 s / 282 s (prepared clips).

## Challenges we solved
- Speed: TensorRT on the face engine → −38 % time per frame.
- Set-up: no training per person → ≈ 12 min for a complete avatar.

## Limits (say them honestly)
- The complete live answer takes 14–24 s: fine for a demo, not yet a fluid conversation. The face step takes 60 % of the time.
- The precise mode (3–5 min) is too slow for live use, for now.
- Multilingual: shown in the demo, not measured in the presentation.
- GFPGAN licence is a grey zone.

## Next steps
Course-builder agent · Translation agent · Tutor agent · Multi-agent orchestration.
"From a pipeline we run, to agents that run it."

## Key figures section (update the existing one)
Keep Engage and Investigate figures, add an "Act phase" group:
- 6 factory steps + 1 trust gate
- 2 products (Clone Myself, AI Agent)
- ≈ 12 min to create an avatar
- 17 components checked for licences
- 0 generations without consent
