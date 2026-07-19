# ADR 0001: Use Metal as an untrusted witness generator

- Status: Accepted
- Date: 2026-07-19

## Context

Lean, mathlib, Lake, and elan were evaluated for GPU acceleration on Apple
Silicon. Elan manages toolchains and Lake schedules builds, so neither performs
enough proof computation to justify a GPU-oriented fork. Lean elaboration and
kernel checking are dominated by irregular symbolic operations, dependencies,
and branching that do not map naturally to Metal's SIMD execution model.

Some proof-search workloads do contain large, independent batches. A GPU can
efficiently search these batches, but making Metal code or its driver part of
Lean's trusted kernel would enlarge the trusted computing base and require a
substantial reimplementation of reduction, definitional equality, substitution,
universe handling, and environment management.

## Decision

Use Metal only as an untrusted accelerator that generates candidate witnesses.
Convert a returned witness into an ordinary Lean proof using mathlib tactics,
and require Lean's unchanged CPU kernel to check the resulting proof term.

Implement the accelerator as a separate `lean-metal` package rather than forks
of Lean, mathlib, Lake, or elan. Lake builds and invokes the native helper. The
helper boundary is replaceable through `LEAN_METAL_WITNESS`, allowing future
Metal, CUDA, or remote implementations to use the same Lean tactic.

The initial vertical slice is `gpu_square_witness`. It dispatches a bounded
square-witness search to Metal, receives a natural-number candidate, and uses
mathlib's `norm_num` to prove both the bound and arithmetic equality.

## Consequences

### Positive

- Accelerator or driver errors cannot create an accepted false theorem.
- Lean and mathlib remain upstream-compatible.
- GPU backends can evolve independently of the proof checker.
- The architecture generalizes to premise selection, batched tactic ranking,
  finite-field computation, SAT search, and certificate-producing procedures.

### Negative

- GPU results must have an inexpensive CPU-verifiable proof or certificate.
- Process startup and runtime shader compilation dominate small searches.
- The initial square search demonstrates integration and trust boundaries, not
  a performance advantage over a specialized CPU implementation.
- macOS and Metal are currently required to run the native helper.

## Alternatives considered

### Fork Lean's kernel for Metal

Rejected for the initial implementation. Kernel workloads are highly divergent,
declarations have dependency order, data structures require substantial GPU
serialization, and a GPU kernel would significantly enlarge the trusted base.

### Fork mathlib

Rejected. A standalone mathlib-dependent tactic package provides the required
extension point without carrying a long-lived fork.

### Fork Lake or elan

Rejected. Lake only needs a build script for the helper, while elan has no proof
computation to accelerate.

### Trust the GPU result directly

Rejected because it would allow native code, shader, or driver defects to admit
false statements.

## Validation

Validation was performed on Apple Silicon with Lean and mathlib v4.23.0:

- Metal searched 1,000,000 candidates and returned `999999` for target
  `999998000001`.
- `norm_num` constructed proofs of the witness bound and square equality.
- Lean's standard kernel accepted the completed theorem.
- Substituting `/bin/echo` as a malformed accelerator was rejected.
- A search range without the witness returned a nonzero exit status.
- Five end-to-end helper invocations took approximately 0.12–0.17 seconds each,
  including process startup and runtime Metal shader compilation.

Run the reproducible integration checks with:

```sh
lake run verify
```

## Follow-up

Before implementing a broader accelerator, benchmark real proof workloads and
select one with large batches and compact certificates. Keep the standard Lean
kernel as the final verifier unless a separate research objective explicitly
targets independent kernel implementation.
