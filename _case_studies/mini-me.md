---
title: "Mini me: Governing AI-assisted software delivery"
slug: mini-me
order: "01"
name: "Mini me"
summary: "Turning GitHub issues into reviewable changes by bounding what agents can do, tying tests to the candidate, and keeping consequential decisions with the operator."
role: "Solutions Architect & Builder"
engagement: "Personal Engineering System"
scope: "Agent Orchestration · Test Evidence · Security · Bounded Autonomy"
project_status: "In use"
related_articles:
  - 2026-08-12-ai-needs-architectural-guardrails
published: true
---

## 01 · The problem

I wanted to spend less time relaying instructions between coding agents without giving up control of what reached a repository. The difficult part was what happened between the code and the merge: which change was authorized, which revision was tested, and whether a run could recover without duplicating work or overriding an operator decision.

## 02 · Decisions and trade-offs

- **Keep GitHub and OpenSpec in charge of different things.** GitHub Issues define incoming work; OpenSpec defines the change and its acceptance criteria. Mini me selects eligible work, prepares an isolated Git worktree and coordinates agents through the native OpenSpec workflow. Reusing that workflow avoids maintaining a second specification engine.
- **Treat verification as evidence, not narration.** The quality contract calls for checks tied to the exact candidate commit and distinguishes focused tests from broader end-to-end coverage. An agent saying “tests passed” cannot substitute for missing evidence, and a result from a different commit does not validate the current candidate. Independent review is reserved for higher-risk changes so routine work does not pay the same cost.
- **Separate execution from authority.** Project-specific workspaces and scoped GitHub access bound what the runner can touch. Operators decide which changes are authorized; agents work in branches, and reviewable PRs are the handoff. Product deployments remain with the project's own CI/CD.
- **Make autonomy recoverable.** A run can resume or retry after defined technical failures, but without skipping a human gate. Recovery reconciles with GitHub instead of assuming local status is current. That adds state to reason about, but prevents a resumed run from treating an already closed or merged PR as open work.

## 03 · Evidence and limits

The [project contract](https://github.com/silverberdi/mini-me/blob/main/docs/CONTRATO_RECTOR.md) describes the intended operating boundaries. [PR #710](https://github.com/silverberdi/mini-me/pull/710) is a concrete recovery example: it prevents a pending run from reusing an already closed or merged PR. Mini me is a personal engineering system, not an unattended production release service. The claim is a reviewable delivery path, not that every agent run succeeds or that all checks cover the entire application.
