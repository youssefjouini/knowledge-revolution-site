---
title: "Inside the Trust Gate: No Consent Receipt, No Generation"
date: 2026-12-23
category: AI
tags: [act, responsible-ai, consent, liveness, ai-label, beai-studio]
excerpt: "Before BEAI Studio clones a face or a voice, a trust gate checks the photo, makes sure a living person is there and asks for a signed consent receipt. Here is how it works — and what it does not prove."
---

In the Investigate phase, our legal and ethical study ended with a clear rule: a digital professor must be [trustworthy by design](/blog/trust-by-design-law-ethics-digital-professor), not by promise. In the Act phase, we turned that rule into code. Before anything is generated, every avatar goes through a **trust gate**.

## Three checks before the factory starts

**1. Photo checks.** The face photo is checked at import. On our test set, **10 / 10** photos were sorted right: 5 good photos accepted, 5 bad ones rejected.

**2. Liveness.** The teacher records a 20-second webcam video and must pass **3 of 5** random challenges. The video is deleted right after the check.

**3. Consent.** The teacher signs a consent receipt. Our count of generations without a signed receipt is **0** — the factory simply does not start without one.

> No consent receipt, no generation.

## What the gate does not prove
We want to be honest about its limits. The liveness check proves that **a living person** is in front of the camera — not **who** that person is. Its verdict is either *LIVE* or *NOT VERIFIED*, never "identity confirmed".

## After the gate: checked and labelled
The trust gate is only the first lock. At the end of the six-step factory, every video is checked again:

- lip-sync offset of 30 ms or less,
- identity compared with the source face,
- the "AI-generated" label on every frame.

The label is **drawn on the frames**, not added afterwards as a caption that could be cut out. If any check fails, the video goes to **human review** and is never published as is.

## Licences, component by component
Trust also means knowing what we build on. We checked the licence of each of the 17 components of the platform, one by one. One of them, GFPGAN, is a grey zone: we flagged it rather than hide it.

Consented, checked, labelled: explore the trust gate and every other step in our interactive [pipeline](/methodology#pipeline).
