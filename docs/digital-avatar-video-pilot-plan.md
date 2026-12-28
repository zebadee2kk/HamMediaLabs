# Digital Avatar Video Pilot Plan

## Purpose
Evaluate whether an AI digital presenter (avatar video) is worth adding to the
HamMediaLabs content workflow, using one small, fully disclosed pilot — before
any spend, brand integration, or workflow change.

Background: observed format (Julian Goldie SEO channel) is a talking-head AI
clone of the creator presenting short explainer videos. The same format could
serve TheITRevolution updates, Ricambio explainers, LinkedIn clips, and project
demonstration tutorials.

## Scope
One pilot video, 30–60 seconds, published to one channel, clearly labelled as
AI-generated. No recurring production commitment until the gate criteria below
are met.

## Phase 0 — Provider research and consent gate (before anything else)
- Shortlist providers (see `14-provider-research-backlog.md`, "Avatar & voice"
  category): HeyGen, Synthesia, D-ID, Tavus, Captions/Hedra, plus a local
  fallback (open-source talking-head + local TTS) as a cost baseline.
- Evaluate each against the standard research criteria (cost, limits, API
  access, automation friendliness, ban/ToS risk) **plus avatar-specific
  criteria**: likeness rights model, voice-clone consent flow, watermarking /
  synthetic-media labelling support, export formats.
- **Consent gate (hard rule):** any avatar resembling a real person requires
  that person's explicit written consent for likeness AND voice. Richard's own
  avatar requires Richard's own recorded consent statement on file. No third
  party likeness, ever. Cloned voices must be the consenting person's own.
- Confirm each candidate provider's synthetic-media disclosure tooling works
  for our target platforms (YouTube altered-content flag, LinkedIn AI label).

## Phase 1 — Pilot definition
- **Content:** a 30–60 second explainer of one existing HamMediaLabs-adjacent
  project (script first, avatar second — the avatar is the presenter, not the
  author).
- **Structure:** hook (≤5s) → one concrete point with a visual (screen capture
  or diagram) → single call to action.
- **Disclosure:** spoken or on-screen AI-generated presenter label within the
  first seconds, using copy from `18-disclosure-templates.md`, plus platform
  native labelling.
- **Budget:** free tier or lowest paid tier only; ceiling £20 for the whole
  pilot (see `cost-control-and-free-tier-plan.md` approval process).

## Phase 2 — Production workflow (script → avatar → edit → publish)
1. Write and review the script against `17-style-guide.md`.
2. Generate avatar take from the approved script (one regenerate allowed).
3. Edit: add screen recordings/diagrams, captions, brand card.
4. QA against the rubric below; fix or abandon.
5. Publish to one channel with disclosure; measure for 4 weeks.

## Quality rubric (pass = all three, publish; fail = fix or abandon)
- **Lip-sync & voice:** no visible desync; voice does not glitch mid-sentence.
- **Clarity:** a viewer who doesn't know the project can state the one point
  after one viewing.
- **Disclosure:** label present in-video AND on-platform; checked in a
  logged-out/incognito view.

## Publishing and measurement
- One channel (LinkedIn or YouTube — decide in Phase 0 based on where the
  audience for the chosen project actually is).
- Track: views, watch-through %, comments mentioning "AI/avatar" sentiment,
  click-through on the CTA. Log into the measurement framework's scorecard
  (`measurement-framework.md`) as a labelled experiment row.

## Rights, disclosure, privacy, and safety controls
- Consent records for likeness + voice stored with the project's secrets/
  governance files, not in the repo.
- No personal data of third parties in scripts or B-roll.
- Platform ToS check per platform before publish (synthetic media policies
  change; verify at publish time, not from memory).
- All output carries the standing disclosure templates; no impersonation of
  real people, no political/medical/financial advice topics in the pilot.

## Scale / hold / kill decision (after 4 weeks of data)
- **Scale:** watch-through ≥ 50% on a 60s video AND ≥ 1 positive signal
  (CTA click or explicit comment) AND total cost ≤ £20 → plan a second video
  and a reusable pipeline doc.
- **Hold:** mixed signals → keep the account/provider, produce no more videos
  for one quarter, revisit with the quarterly platform refresh.
- **Kill:** watch-through < 30% OR any disclosure/ToS friction OR cost overrun
  → stop, record the decision and reasoning in `15-decision-log.md`.

## Decision
Recorded in `15-decision-log.md` (2026-12-28): proceed to Phase 0 research
only; no spend, no likeness use, and no publishing without the consent gate.
