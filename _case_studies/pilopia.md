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

## 01 · The constraint

[Pilopia](https://pilopia.com/) is home to Múltiplo, Boxio and Picas y Fijas. For a child, each game should feel simple: start playing, understand what's happening and try again. On the engineering side, these are different products. One teaches multiplication with audio guidance; another has to keep several browsers in agreement about whose turn it is. I wanted shared platform services without forcing every game to release together.

## 02 · Separate the games; share contracts where they help

Each game keeps its own repository and frontend deployment. Pilopia brings them together for visitors, but releasing a lesson in Múltiplo does not require rebuilding Boxio. The common backend uses Fastify and PostgreSQL and has versioned contracts for shared concerns and game-specific operations. Modules share a backend deployment rather than becoming separate services by default.

That choice moves complexity to the boundary: client and server have to agree on authorization, request semantics and compatibility. It also lets us migrate integrations in stages instead of tying a game release to a platform-wide cutover.

## 03 · Security and privacy: separate play from identity

Children's games should remain free, ad-free and usable in guest mode where the game allows it. Progress tied to a profile and reports meant for adults have different privacy requirements from aggregate usage counts. In Múltiplo, the initial metrics rollout deliberately accepted aggregate counts without collecting a child's identity. Those counts can show completed rounds, for example; they cannot establish who played or prove that a child learned a skill.

The shared API puts authorization on the server for protected actions and profiles. Inviting someone to a room is also different from granting them the right to resume another player's session. Synthetic tests of private API flows are useful evidence for those boundaries, but are not a certification of every browser path or integration.

## 04 · Múltiplo: make audio part of the interaction

A young player should be able to follow a prompt by listening, while keeping the text on screen so the activity works without sound. Feedback and reattempts are part of the exercise, not punishment. For the multilingual update, producing and validating separate clip catalogs by language gives more control over phrasing and timing than relying on whatever voice a device happens to have.

Delivering the right files is part of the feature. A build can pass browser checks while carrying a legacy catalog or missing a newly approved one. We found that gap in staging. The release check needs to verify the catalog in the exact build and confirm that it plays in each supported language. This is a design and validation story, not a claim that the new audio is fully deployed.

## 05 · Boxio: use sockets for delivery, not as the source of truth

WebSockets give players timely updates, but a connection can disappear just as a move is sent. The server decides which moves count and holds match state durably. Retrying a move must not award points twice. A player who reconnects during the short reservation window should recover the same seat and score instead of creating a new player or resetting the board.

The game distinguishes a private room, where play can continue after a player leaves, from a public match, where a permanent disconnect can end the match as a forfeit. That difference belongs in game rules and server state, not in a browser timer.

## 06 · What is live and what is next

The public site brings independently released games together. The shared API, staged metrics and multiplayer rules show why the platform has more depth than its simple game screens suggest. Integration rollout and audio certification are incremental. Reporting for parents and schools remains a separate product direction; the games do not depend on that offering being finished.
