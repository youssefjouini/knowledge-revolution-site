---
title: "From Investigate to Act: What We Planned, What We Built"
date: 2026-12-23
category: CBL
tags: [act, investigate, cbl, lessons-learned, future-work]
excerpt: "In October we listed candidate tools and targets. In December we presented a working platform. An honest comparison — including what we did not build."
---

At the end of the [Investigate phase](/blog/investigate-phase-what-our-research-revealed), we had candidate tools, targets and an objective tree. At the end of the Act phase, we had BEAI Studio. Here is what changed between the plan and the platform.

## The tools we picked

| Area | Planned in Investigate | Built in Act |
|---|---|---|
| Face & video | Wav2Lip, a viseme network or diffusion | Ditto + TensorRT for the face, LatentSync for the lips |
| Voice | TTS, Seamless or UniSS | VoxCPM2 |
| Speech recognition | Whisper | Whisper, used in the lip-sync step |
| Consent & labelling | Principles set in Engage | A trust gate and an "AI-generated" label drawn on every frame |

We also wrote our own code where no tool fitted: the M4 planner that learns a teacher's gestures, the EmoMotion model that controls emotion, and the liveness module of the trust gate.

## The target we did not reach
The BEAI™ Studio document set a target of **less than 500 ms** end to end for a conversation. Our live agent gives a first reaction in **0.04 s**, but a complete answer takes **14 to 24 s**. The complete answer is not real-time yet, and we say so on our [results page](/results#limits).

## What we did not build
Some ideas from the Investigate phase are not part of the final pipeline. We present them as future work, not as results:

- answers grounded in the professor's own course (RAG), with cited sources;
- speech recognition for Tunisian Derja;
- adaptive personalization (Deep Knowledge Tracing);
- an A/B test of the teaching value: video vs interactive avatar;
- a usability score (SUS) with students and professors.

## What comes next
The final presentation closed on one idea: *from a pipeline we run, to agents that run it*. Four agents come next — a course-builder agent, a translation agent, a tutor agent, and the orchestration of all of them together.

See the full comparison on [AI & Methodology](/methodology#planned-built).
