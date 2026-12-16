<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# com-junkawasaki/lean-metal — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.com-junkawasaki-lean-metal-v1`
- **Display Name**: Lean Metal Witness Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `leanMetalWitnessToRepositoryAnchor` -> `gov.RepositoryAnchor`, `leanMetalWitnessToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `MetalWitnessRequest` (PK: `requestId`) — A dispatch record sent from the Lean tactic to the native accelerator helper containing literal search parameters.
- `CandidateWitness` (PK: `witnessId`) — An untrusted candidate result returned by the GPU accelerator before kernel verification.
- `ProofTerm` (PK: `proofId`) — A Lean proof term produced by norm_num after verifying an untrusted witness candidate.
- `LeanTactic` (PK: `tacticId`) — A Lean tactic definition that orchestrates witness dispatch, norm_num conversion, and kernel checking.
- `NativeHelper` (PK: `helperId`) — A native accelerator executable (Metal, CUDA, or remote) that generates untrusted witness candidates.
- `RejectionRecord` (PK: `rejectionId`) — An audit entry recording a malformed or untrusted accelerator output that was rejected before kernel verification.
