---
id: verifying-interfaces-before-publishing
status: draft
category: engineering
kind: engineering_note
author: Zekrost engineering team (authorized assignment pending)
publishedAt: null
createdAt: 2026-12-17
slug: verifying-interfaces-before-publishing
title: Verifying interfaces before publishing
---

# Verifying interfaces before publishing

Interface errors have an uncomfortable property: the later they surface, the more they cost. Text overflowing its container on a narrow screen, insufficient contrast that makes a price unreadable, or a button that disappears when the keyboard opens are not minor cosmetic defects; they are functional defects that reached production because nobody checked them systematically beforehand. Automated interface verification exists to move that discovery forward to the moment when fixing is still cheap.

## What a machine can check — and what it cannot

Automated verification excels at objective, repeatable properties: layout geometry, text measurement, overflow, computed color contrast, presence of accessible names, focus behavior along defined paths. It is incapable, however, of judging whether a screen "makes sense", whether the tone is right, or whether a flow fits the business operation. That is why the correct relationship between verification and QA is not substitution but division of labor: the machine discards the classes of error it can enumerate, and human judgment concentrates on the rest.

In Elur's open infrastructure this idea takes concrete form in Elur Preflight and in the engine's documented checks: a corpus of layout cases verified against an oracle (43/43 cases with 0.00 px drift within the supported corpus, according to the project's public record), geometric parity comparisons between hosts, and a divergence budget that turns new differences into blocking signals before integration.

## The discipline of the reproducible fixture

The most important link in credible verification is not the tool but the test case. A useful *fixture* has three properties: it is minimal (it demonstrates exactly one problem), it is deterministic (it produces the same result on every run), and it is versioned alongside the code it verifies. When an overflow fixture fails on a specific viewport and passes again after the fix, the team has turned a defect into an impossible regression: the case stays in the corpus forever.

The methodology we recommend — and practice in our own infrastructure — follows a simple cycle: reproduce the defect in a minimal fixture, verify the rule detects it, fix the cause, confirm the fixture passes, and keep both cases, the broken and the corrected, as executable documentation of expected behavior.

## Limits are documented too

No rule covers every situation, and pretending otherwise destroys trust in the ones that do work. Honest verification declares its corpus: which layout cases it supports, which accessibility properties it checks, and which remain outside. The report of a run should answer three questions unambiguously: what was checked, against which reference, and what cannot be claimed from the result.

That transparency has a practical consequence: as the corpus grows, confidence grows with it cumulatively and measurably. The alternative — generalist manual review on every release — neither scales nor leaves evidence.

## What to ask of a verification process

If you are evaluating how to bring interface verification into a project, three questions structure the conversation: are the test cases executable and repeatable by anyone on the team? Does the result block integration when a new divergence appears? And are the corpus limits written down with the same clarity as the successes? A process that answers yes to all three does not eliminate human QA: it gives back the time to do the work only human judgment can do.

---

*Verifiable sources: evidence and conformance records at `github.com/elurjs/elur-universal` (`docs/ESTADO.md`, `spec/TCK-CONFORMANCE.md`), npm package `@elurjs/universal` 0.7.1. Cited figures correspond to the corpus reported by the project at the indicated version. Internal draft pending review; not published.*
