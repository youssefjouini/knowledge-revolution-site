---
title: "Fast or Precise? Where the Time Goes in a Live Answer"
date: 2026-12-23
category: AI
tags: [act, ai-agent, live-call, latency, tensorrt, beai-studio]
cover: ../../assets/images/blog/live-call-fast-precise-cover.jpg
coverAlt: "Live call demo: the same AI-generated avatar of a historical figure in fast mode and in precise mode, side by side, with the time each mode took to answer."
excerpt: "Our AI Agent reacts in 0.04 s, but a complete answer takes 14 to 24 s. We timed every part of it, and asked the same three questions in a fast and a precise mode."
---

The second product of BEAI Studio is the **AI Agent**: a live call where the avatar listens to a spoken question and answers with its voice and face. For the demo, we used a recreation of a historical figure — clearly labelled, with words that are generated, not quotes.

## The first reaction is instant. The answer is not.
The avatar reacts in **0.04 s**. A complete answer takes **14 to 24 s** — it took 21 to 25 s before we optimised the face engine. That is fine for a demo, but not yet a fluid conversation. So we timed every part of one answer:

| Part | Time | Share |
|---|---|---|
| Speech-to-text | 0.6–0.7 s | |
| LLM | 0.5–0.7 s | |
| Voice | 1.3–1.7 s | |
| Transfer | 3.2 s | 21 % |
| Face (step 4) | 7–11 s | 60 % |

Understanding the question and writing the answer are fast. **The face takes 60 % of the time**, and moving the data takes another 21 %.

## The same three questions, asked both ways
We asked the avatar the same three questions in two modes:

| Question | Fast | Precise |
|---|---|---|
| "Are you the real Alan Turing?" | 14 s | 180 s |
| "What is the imitation game?" | 22 s | 274 s |
| "What did you do at Bletchley Park?" | 24 s | 282 s |

- **Fast** — voice and face in one pass, four steps: listen, think, voice, face. It fits a live conversation, but the mouth is less accurate.
- **Precise** — the same four steps plus an M3 refinement pass. Studio-quality face and mouth, but 3 to 5 minutes is too slow for a live call, for now.

Our choice today: **fast for live answers, precise for prepared clips.**

## What TensorRT changed
Rendering was our first bottleneck. Running the face engine with TensorRT brought the time per frame from 92.6 ms down to 57.6 ms (−38 %), and the frame rate from 10.8 to 17.4 fps. With it, a complete live answer went from 21–25 s to 14–24 s.

The face step is still where most of the time goes. Watch both modes in the live call demo on our [Results & Demo](/results#demo) page, and see the full breakdown on [AI & Methodology](/methodology#live-call).
