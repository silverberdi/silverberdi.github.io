---
title: "Content Factory — Deterministic Publishing Pipeline"
slug: content-factory
order: "03"
summary: "A staged Markdown publishing pipeline built around provider abstractions, boring contracts, and static-site compatibility."
role: "Solutions Architect & Builder"
engagement: "Editorial Pipeline"
scope: "Pipeline Architecture · Provider Abstraction · Static Publishing"
related_articles:
  - 2026-05-15-the-pipeline-architecture
  - 2026-06-03-the-provider-problem
published: true
---

## 01 · Architectural Challenge

Automating technical publishing without sacrificing editorial control or breaking static-site conventions requires strict separation between content generation, provider integration, and the final Markdown artifact.

## 02 · Decisions & Approach

The pipeline was structured as a sequence of small, composable stages targeting standard Jekyll Markdown files:

- Abstracted external AI and media providers behind uniform contracts to avoid vendor lock-in.
- Kept the output format boring and inspectable: standard `_posts/YYYY-MM-DD-slug.md` files with explicit front matter.
- Preserved GitHub Pages, `kramdown`, RSS (`jekyll-feed`), and historical permalinks without custom runtime servers.

## 03 · Verifiable Outcomes

New articles publish cleanly through standard Git commits, integrate seamlessly with Jekyll's Markdown pipeline, and remain portable across tools and editors.
