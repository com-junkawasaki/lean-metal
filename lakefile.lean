import Lake
open Lake DSL

package «lean-metal» where

require mathlib from git
  "https://github.com/leanprover-community/mathlib4.git" @ "v4.23.0"

@[default_target]
lean_lib LeanMetal where

lean_exe «lean-metal-demo» where
  root := `Main

script «build-gpu» do
  let root ← IO.currentDir
  let output := root / ".lake" / "build" / "bin" / "gpu-witness"
  IO.FS.createDirAll (root / ".lake" / "build" / "bin")
  let result ← IO.Process.output {
    cmd := "xcrun"
    args := #["swiftc", "-O", "native/GpuWitness.swift", "-o", output.toString]
  }
  if result.exitCode != 0 then
    IO.eprintln result.stderr
    return 1
  IO.println s!"built {output}"
  return 0

script «verify» do
  let gpu ← IO.Process.output { cmd := "lake", args := #["run", "build-gpu"] }
  if gpu.exitCode != 0 then
    IO.eprintln gpu.stderr
    return gpu.exitCode
  let build ← IO.Process.output { cmd := "lake", args := #["lean", "Main.lean"] }
  if build.exitCode != 0 then
    IO.eprintln build.stderr
    return build.exitCode
  let rejection ← IO.Process.output {
    cmd := "lake"
    args := #["env", "env", "LEAN_METAL_WITNESS=/bin/echo", "lean", "Tests/RejectUntrusted.lean"]
  }
  if rejection.exitCode != 0 then
    IO.eprintln rejection.stderr
    return rejection.exitCode
  IO.println "Lean kernel verified the Metal-produced witness."
  return 0
