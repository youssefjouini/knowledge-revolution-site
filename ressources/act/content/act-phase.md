# CBL — Phase 3: ACT ✅ (completed)

Source: final presentation "BEAI Studio × FBAI's — Agent & Digital Avatar Creation Platform" (48 slides).
Structured data for every number below: data/pipeline.json.

## Status
- Engage: completed
- Investigate: completed (report, October 2026)
- Act: completed — final presentation delivered. Date: TODO (date de la soutenance finale)

## Supervisors of the final presentation
- Mr. Safouene Jebali
- Mrs. Wided Askri
- Mr. Lamjed Bettaieb
- Mrs. Sonia Mesbeh

> NOTE pour l'équipe : la présentation écrit "Safouene", le site écrit "Safouane". Choisir la bonne orthographe et l'utiliser partout.

## From Investigate to Act
The Investigate phase narrowed six modules to one main objective: a free, photorealistic talking avatar from a photo and text, built on the BEAI™ Studio reference platform sent by Indiana University.
In the Act phase, the team built and integrated that pipeline: **BEAI Studio**, an agent and digital-avatar creation platform.

## The solution
**Four uploads in, one trusted avatar out, used two ways.**

- Inputs: a face photo, a voice sample, a style video and a script.
- Trust gate: liveness check + signed consent receipt. No consent receipt, no generation.
- Factory, 6 steps: voice cloning → personal style → emotion → face 3D → lip sync → checks + AI label.
- Two products:
  - **Clone Myself** — a prepared lesson video (MP4 + SRT) in the teacher's face and voice.
  - **AI Agent** — a live call where the avatar answers students' spoken questions.

## How it answers the client's needs
| Need | What was delivered |
|---|---|
| FCT-01 Pre-scripted videos (Clone Myself) | Prepared lesson video, MP4 + SRT, ≈ 7 min of processing per 10 s of video |
| FCT-02 Real-time visual agents (Build an AI Agent) | Live AI Agent: first reaction in 0.04 s, complete answer in 14–24 s |
| FCT-03 Digital twin (Avatar creation) | A complete avatar in ≈ 12 min from one photo, one voice sample and one style video, with no training per person |
| FCT-04 Several languages (Multilingual) | Shown as "One avatar, multiple languages" in the demo. TODO : aucune mesure dans la présentation — indiquer quelles langues ont réellement été testées |

## Evaluation (measured results)
See content/results.md and data/pipeline.json → metricsVsReference.
Key figures: gesture similarity 20 % → 88 %; head pose 36 % → 76 %; emotion control 91 % → 98.5 %; anger recovered 45 % → 94 %; smile kept 50 % → 71 %; face rendering −38 % time per frame.

## Challenges we solved
1. **Speed** — rendering was too slow. Fix: TensorRT on the face engine. Result: −38 % time per frame (92.6 → 57.6 ms).
2. **Set-up** — creating an avatar took too long. Fix: no training per person. Result: ≈ 12 min for a complete avatar (style learned in 125 s, was 28 min).

## Responsible by design (link with the Investigate legal & ethical study)
- Consented: no generation without a signed consent receipt; liveness check proves a living person is present.
- Checked: every video is checked for lip-sync, identity vs the source face, and the AI label.
- Labelled: "AI-generated" is drawn on every frame, not added afterwards; a failed check goes to human review and is never published as is.
- Licences: every component checked one by one (17 components). GFPGAN is a "grey zone".

## Act deliverables
- Working platform: BEAI Studio (web app; slide "beai-studio · live demo")
- Demo: a cloned professor (≈ 12 min to create the avatar, MP4 + SRT with the AI label)
- Live AI Agent demo
- Final presentation (48 slides)
- TODO : lien vers le dépôt GitHub / la démo en ligne si elle est publique

## Next steps
From a pipeline we run, to agents that run it:
1. Course-builder agent
2. Translation agent
3. Tutor agent
4. Multi-agent orchestration

## Closing line
One photo. One voice. Teach any time. Answer live.
