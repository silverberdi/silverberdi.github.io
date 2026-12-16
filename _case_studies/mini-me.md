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

## 01 · Why I built it

I was developing several products one change at a time with OpenSpec. The specs helped me clarify what I wanted, but I still had to move context between tools, notice when an agent had stalled, and verify that the thing it tested was the thing I was about to merge. Mini me started as an attempt to take that coordination off my plate without delegating architectural judgment.

The design problem was not how to run more models. It was how to run a change safely after a crash, a failed test, an ambiguous requirement, or a human decision that the agent could not make.

## 02 · Orchestration: use the workflow we already trust

GitHub Issues are the work queue. An eligible issue maps to one cohesive OpenSpec change. A Git worktree gives the run its own checkout, and the agents use the native OpenSpec workflows to propose, apply, verify and archive the change. I kept proposal, implementation and independent review as separate responsibilities. Higher-risk changes can get a second set of eyes without forcing the same review cost on routine work.

I deliberately avoided making the orchestrator generate its own substitute for OpenSpec. GitHub owns ticket state, Git owns revisions, OpenSpec owns the specifications, and the orchestrator records enough in PostgreSQL to resume work and explain what happened. That makes reconciliation more important, but avoids two systems quietly disagreeing about which ticket or specification is authoritative.

## 03 · Testing: prove which revision you tested

The core rule is to tie evidence to a candidate commit. If the candidate changes, the old result does not validate the new revision. Focused tests should prove the issue's acceptance criteria; relevant regression and browser checks should protect the workflows the change could break. Mocked dependencies can be useful for isolating behavior, but their results do not establish that a real integration works.

One example: on a game project, the browser checks exercised real user interactions, including drag and drop and assisted activity. The result showed those paths passed for a specific candidate. It did not certify every language, audio playback or the public deployment. I wanted the system to preserve that distinction instead of collapsing all of it into a green badge.

## 04 · Security and autonomy: automate recovery, not authority

Agents work within the authorized project and branch. Permissions and worktree isolation limit the scope of a run. Missing evidence, drift in the tested commit, or a decision outside the issue's authority should block progress rather than be guessed away. The operator keeps control of consequential decisions, and the project's own CI/CD owns production deployment.

A recoverable run also needs to observe the remote state before repeating an action. We fixed a case where a resumed run could encounter a previously closed or merged PR. Recovery now distinguishes that historical PR from the review still required for the current run. Rules like that let the system resume technical work without turning retries into duplicate actions or using an old approval for new work.

## 05 · What this proved

The useful output is an issue that becomes an inspectable change: scope, candidate revision, verification and review remain connected. Mini me is in use as my personal development system. That does not mean every run finishes unattended or every design rule is equally mature. A run stopping with an actionable reason is often the correct result.
