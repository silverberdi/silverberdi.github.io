---
title: "Pilopia: Independent games, shared platform services"
slug: pilopia
order: "02"
name: "Pilopia"
summary: "Keeping three educational games independently releasable while moving common identity, progress and analytics contracts into one API."
role: "Solutions Architect & Builder"
engagement: "Independent Product"
scope: "Web Games · Shared API · Privacy Boundaries"
project_status: "Live games"
published: true
---

## 01 · The problem

Múltiplo, Boxio and Picas y Fijas have different gameplay and release schedules. They share a brand and some platform needs, but stitching all three into one frontend would make changes to one game affect the others. Implementing identity and analytics three times would create a different maintenance problem.

## 02 · Decisions and trade-offs

- **Release each game independently.** Each game keeps its own repository and frontend deployment. The Pilopia site brings them together for visitors, while a new release of Múltiplo does not require rebuilding the other games. The cost is that integrations need explicit contracts, rather than imports from a shared application.
- **Share services at the API boundary.** A modular Fastify API with PostgreSQL defines versioned contracts for shared capabilities and game-specific endpoints. I kept those modules in one backend rather than introducing separate services before the product needed them.
- **Protect the free play experience.** Local gameplay should not depend on reporting being online. Analytics and access to children's progress belong behind a separate boundary, not inside gameplay screens. The product commitment is free play without ads; reporting for families and schools is a separate product direction.

## 03 · Evidence and limits

The [public site](https://pilopia.com/) brings the games together. The separate [Múltiplo](https://github.com/Pilopia/multiplo), [Boxio](https://github.com/Pilopia/boxio) and [Picas y Fijas](https://github.com/Pilopia/picas-fijas) repositories, and the [API architecture and contracts](https://github.com/Pilopia/pilopia-api/blob/main/docs/ARCHITECTURE.md), show where the boundaries land. Shared service rollout is incremental; this case does not claim that all games are on the same integration version or that paid reporting is available.
