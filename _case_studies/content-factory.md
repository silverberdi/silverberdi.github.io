---
title: "Content Factory: Simplifying an audiovisual production workflow"
slug: content-factory
order: "04"
name: "Content Factory"
summary: "An audiovisual prototype for turning a podcast source into an editorial plan and script, and the decision to simplify the product around finishing one video."
role: "Solutions Architect & Builder"
engagement: "Internal Product Prototype"
scope: "Editorial Workflow · Provider Boundaries · Product Simplification"
project_status: "In progress"
published: true
---

## 01 · The problem

I wanted to produce short-form audiovisual content easily. The first implementation treated the workflow as a multi-user editorial operating system, with separate views for sourcing, triage, tasks and channels. That exposed useful capabilities, but made the job of one or two operators feel like running an enterprise console.

## 02 · Decisions and trade-offs

- **Keep the editorial and provider boundaries.** The [Angular and .NET application](https://github.com/silverberdi/content-factory) separates the editorial workflow from AI, voice and visual integrations. That gives each step an explicit failure boundary without forcing the operator to navigate each subsystem.
- **Start with one piece.** The podcast Shorts Studio brought the source, concept and script into one workflow. The next design keeps that interaction pattern and makes the output a downloadable vertical video. A connection to a social account should be necessary only for publishing, not for preparing or exporting the piece.
- **Separate editorial identity from publishing destinations.** An editorial profile defines audience, language and focus. A connected account is a place to publish. Keeping those concepts distinct lets one piece be adapted for several destinations without blocking work if a platform account is unavailable.

## 03 · Evidence and limits

The Shorts Studio demonstrates planning and script generation. It does not yet prove video rendering, MP4 download or publishing end to end. The [private testing milestone](https://github.com/silverberdi/content-factory/issues/28) proposes validating the core workflow without depending on Google login or public exposure. This is a product simplification in progress, not a finished production system.
