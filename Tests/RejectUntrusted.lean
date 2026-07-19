import LeanMetal

open LeanMetal

-- Run this file with LEAN_METAL_WITNESS=/bin/echo.  The fake accelerator
-- returns protocol text instead of a natural-number witness, and the tactic
-- must fail.  The theorem is then completed independently to keep the test
-- file itself valid.
example : ∃ i : Nat, i < 1000000 ∧ i * i = 999998000001 := by
  fail_if_success gpu_square_witness 1000000 999998000001
  exact ⟨999999, by norm_num, by norm_num⟩
