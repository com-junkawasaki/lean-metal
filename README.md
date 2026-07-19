# lean-metal

Experimental Metal acceleration for Lean/mathlib proof search on Apple Silicon.
The GPU is an untrusted witness generator: every returned result is converted to
a proof term by mathlib's `norm_num` and checked by Lean's standard kernel.

## Verify

```sh
lake update
lake run verify
```

The demo dispatches one million candidate square roots to Metal and proves:

```lean
theorem metal_found_square :
    ∃ i : Nat, i < 1000000 ∧ i * i = 999998000001 := by
  gpu_square_witness 1000000 999998000001
```

Set `LEAN_METAL_WITNESS` to override the accelerator executable path. This lets
the same Lean package use a CUDA or remote implementation without trusting it.

## Architecture

1. The tactic sends literal search parameters to the native helper.
2. Metal tests candidates in parallel and returns a candidate witness.
3. `norm_num` proves the inequalities and arithmetic equality on the CPU.
4. Lean's unchanged kernel checks the generated proof term.

`lake run verify` also substitutes `/bin/echo` for the accelerator and checks
that malformed, untrusted output is rejected before completing the same theorem
independently.

`elan` and Lake do not perform proof computation, so they are not forked. Lake
only builds and invokes the accelerator. The experiment is intentionally a
separate package so existing mathlib projects can depend on it without carrying
a Lean or mathlib fork.
