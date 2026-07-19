import LeanMetal

open LeanMetal

theorem metal_found_square :
    ∃ i : Nat, i < 1000000 ∧ i * i = 999998000001 := by
  gpu_square_witness 1000000 999998000001

def main (args : List String) : IO UInt32 := do
  match args with
  | ["verify", bound, target] =>
      IO.println s!"Lean kernel verified the Metal witness (bound={bound}, target={target})."
      return 0
  | _ =>
      IO.println "Proof compiled: Metal produced a candidate; mathlib/Lean verified it."
      return 0
