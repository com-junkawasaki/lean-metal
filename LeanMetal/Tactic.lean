import Mathlib.Tactic.NormNum

open Lean Elab Tactic

namespace LeanMetal

private def gpuExecutable : IO String := do
  if let some path ← IO.getEnv "LEAN_METAL_WITNESS" then
    return path
  return ".lake/build/bin/gpu-witness"

private def findSquareWitness (bound target : Nat) : IO Nat := do
  let executable ← gpuExecutable
  let result ← IO.Process.output {
    cmd := executable
    args := #["search", toString bound, toString target]
  }
  if result.exitCode != 0 then
    throw <| IO.userError s!"Metal witness search failed: {result.stderr.trim}"
  let output := result.stdout.trim
  match output.toNat? with
  | some witness => return witness
  | none => throw <| IO.userError s!"Metal search returned no witness: {output}"

/--
`gpu_square_witness bound target` asks an untrusted Metal program for a natural
number whose square is `target` and which is below `bound`.  It then constructs
a proof using `norm_num`; the GPU result is never trusted by the Lean kernel.
-/
elab "gpu_square_witness" bound:num target:num : tactic => do
  let some boundValue := Syntax.isNatLit? bound
    | throwErrorAt bound "expected a natural-number literal"
  let some targetValue := Syntax.isNatLit? target
    | throwErrorAt target "expected a natural-number literal"
  let witness ← findSquareWitness boundValue targetValue
  let witnessTerm := quote witness
  evalTactic <| ← `(tactic|
    exact ⟨$witnessTerm, by norm_num, by norm_num⟩)

end LeanMetal
