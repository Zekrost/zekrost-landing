---
id: multiplatform-beyond-webview
status: draft
category: research
kind: engineering_note
author: Zekrost engineering team (authorized assignment pending)
publishedAt: null
createdAt: 2026-12-17
slug: cross-platform-applications-beyond-the-webview
title: Cross-platform applications beyond the WebView
---

# Cross-platform applications beyond the WebView

When a team needs to bring an application to several operating systems, the first technical decision is usually how the interface is materialized on each target. The most common answer over the past decade has been to render the interface inside an embedded web view: one codebase written in browser technologies, displayed by every platform inside a shared container. It is a legitimate approach, with low entry costs and a huge ecosystem, and it remains the right choice for many products. But it is not the only possible architecture, and it is worth understanding what is gained and lost with each alternative.

## The problem is not the WebView, it is the distance

An embedded web view introduces a structural distance between the interface and the operating system: native accessibility, the application lifecycle, system typography, gestures, and integration with device services must all cross a bridge between two worlds. That bridge carries a maintenance cost that is not always accounted for at the start of a project. Every platform adds its own exceptions and, over time, the "single" codebase tends to accumulate conditional branches per system.

The architectural alternative we explore in Elur Universal starts from a different idea: the application describes its interface and behavior in a serializable common model, and each operating system provides a *host* that materializes that model with the corresponding native views — or with the DOM on the web, which is its natural environment. The interface is not drawn inside an embedded browser on native platforms; the host builds real system widgets.

## A common model does not mean identical platforms

A reasonable objection is that promising "one application, six systems" can hide real differences between platforms. That is why Universal's documented model does not pretend magical equivalence: every target has a capability matrix recorded per version, and each host's conformance is verified through a test kit (TCK) with declared profiles. The specification and the conformance record are public in the project's repository (`github.com/elurjs/elur-universal`, `spec/` folder), so limits can be inspected as easily as results.

In practice, this means a capability such as camera, location, or secure storage is expressed as a module with a declared contract, and each host implements — or does not implement — that contract according to the platform's profile. The application can query the capability before depending on it, instead of discovering its absence at runtime.

## What this means for a product team

For anyone evaluating cross-platform technology, the useful question is not "how many platforms does it claim to support?" but "what evidence exists per platform and version?". Three evaluation questions we recommend applying to any stack, including ours:

1. **Does the interface use system views or a single renderer?** The answer affects accessibility, perceived performance, and platform integration.
2. **Does the declared coverage have executable tests behind it?** A capability matrix without verification is a list of intentions.
3. **Can I export and run the result without depending on the provider?** Project continuity should not depend on the existence of a managed service.

In Universal's case, the code is published under the Apache-2.0 license and the specification under CC BY 4.0 with an OWFa 1.0 commitment, precisely so this evaluation can be performed independently.

## A note on comparative honesty

It would be incorrect to claim that all alternative technology depends on a WebView: there are approaches with custom rendering, with native composition, and hybrids of various kinds. The useful comparison is not ideological but concrete: same application, same targets, same measurement criteria. That is the kind of evidence we aim to publish in the repository's benchmarks, with methodology and declared limits, and the kind we recommend demanding from any cross-platform claim.

---

*Verifiable sources: public repository `github.com/elurjs/elur-universal` (README, `spec/ARCHITECTURE-SPEC.md`, `spec/TCK-CONFORMANCE.md`), npm package `@elurjs/universal` 0.7.1. Internal draft pending editorial review; not published.*
