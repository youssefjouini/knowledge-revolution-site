---
title: "Act Phase: One Photo, One Voice, a Teacher Who Answers"
date: 2026-12-20   # [TODO] mettre la date réelle de la présentation finale
category: CBL
# [TODO] Orthographe : la présentation finale écrit "Safouene", le site écrit "Safouane" (texte ci-dessous).
tags: [act, cbl, beai-studio, digital-twin, final-presentation]
cover: ../../assets/images/blog/act-multilingual-avatar-cover.jpg
coverAlt: "A synthetic teacher avatar labelled AI-generated, next to the English version of the same sentence, in the BEAI Studio multilingual demo."
excerpt: "We presented BEAI Studio: four uploads in, one consented, checked and labelled avatar out, used for prepared lessons and live answers."
---

The challenge was set in Engage, investigated in Investigate, and in the Act phase we built it. We presented **BEAI Studio × FBAI's**, an agent and digital-avatar creation platform, to our supervisors Mr. Safouane Jebali, Mrs. Wided Askri, Mr. Lamjed Bettaieb and Mrs. Sonia Mesbeh.

## Four uploads in, one trusted avatar out
A teacher uploads a face photo, a short voice sample, a style video and a script. Before anything is generated, a trust gate checks that a living person is present and that a consent receipt is signed. No receipt, no generation.

Then a six-step factory builds the avatar: the voice is cloned, the teacher's gestures are learned, emotion follows the script, the face is animated from one photo, the lips are synced, and every video is checked and labelled "AI-generated" on every frame.

## Used two ways
- **Clone Myself**: a prepared lesson video, MP4 with subtitles, without the teacher recording themselves.
- **AI Agent**: a live call where the avatar answers a student's spoken question. First reaction in 0.04 s, a complete answer in 14 to 24 s.

## What we measured
Gesture similarity rose from 20 % to 88 %, head pose from 36 % to 76 %, emotion control from 91 % to 98.5 %. TensorRT cut face rendering time by 38 %, and a complete avatar now takes about 12 minutes, with no training per person.

## What we learned
Live answers still take too long for a fluid conversation: the face step alone takes 60 % of the time. Today we use a fast mode for live answers and a precise mode for prepared clips.

## What's next
From a pipeline we run, to agents that run it: a course-builder agent, a translation agent, a tutor agent, and multi-agent orchestration.

One photo. One voice. Teach any time. Answer live.

Watch the demos on our [Results & Demo](/results) page, explore every step of the [pipeline](/methodology#pipeline), and read the full [Act phase](/cbl#act-report) of our CBL journey.
