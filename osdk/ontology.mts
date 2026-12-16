import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objMetalWitnessRequest = defineObject({
  apiName: "MetalWitnessRequest",
  displayName: "Metal Witness Request",
  pluralDisplayName: "Metal Witness Requests",
  description: "A dispatch record sent from the Lean tactic to the native accelerator helper containing literal search parameters.",
  primaryKeyPropertyApiName: "requestId",
  titlePropertyApiName: "requestId",
  implementsInterfaces: interfaceMapping,
  properties: {
    requestId: str(),
    searchBound: int(),
    targetValue: int(),
    dispatchTimestamp: ts(),
    acceleratorPath: str(),
    tacticId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCandidateWitness = defineObject({
  apiName: "CandidateWitness",
  displayName: "Candidate Witness",
  pluralDisplayName: "Candidate Witnesses",
  description: "An untrusted candidate result returned by the GPU accelerator before kernel verification.",
  primaryKeyPropertyApiName: "witnessId",
  titlePropertyApiName: "witnessId",
  implementsInterfaces: interfaceMapping,
  properties: {
    witnessId: str(),
    candidateValue: int(),
    isTrusted: bool(),
    generationTimestamp: ts(),
    sourceBackend: str(),
    requestId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProofTerm = defineObject({
  apiName: "ProofTerm",
  displayName: "Proof Term",
  pluralDisplayName: "Proof Terms",
  description: "A Lean proof term produced by norm_num after verifying an untrusted witness candidate.",
  primaryKeyPropertyApiName: "proofId",
  titlePropertyApiName: "proofId",
  implementsInterfaces: interfaceMapping,
  properties: {
    proofId: str(),
    termExpression: str(),
    kernelChecked: bool(),
    verificationTimestamp: ts(),
    normNumDurationMs: dbl(),
    witnessId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLeanTactic = defineObject({
  apiName: "LeanTactic",
  displayName: "Lean Tactic",
  pluralDisplayName: "Lean Tactics",
  description: "A Lean tactic definition that orchestrates witness dispatch, norm_num conversion, and kernel checking.",
  primaryKeyPropertyApiName: "tacticId",
  titlePropertyApiName: "tacticId",
  implementsInterfaces: interfaceMapping,
  properties: {
    tacticId: str(),
    tacticName: str(),
    modulePath: str(),
    isActive: bool(),
    lastInvoked: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objNativeHelper = defineObject({
  apiName: "NativeHelper",
  displayName: "Native Helper",
  pluralDisplayName: "Native Helpers",
  description: "A native accelerator executable (Metal, CUDA, or remote) that generates untrusted witness candidates.",
  primaryKeyPropertyApiName: "helperId",
  titlePropertyApiName: "helperId",
  implementsInterfaces: interfaceMapping,
  properties: {
    helperId: str(),
    executablePath: str(),
    backendType: str(),
    isAvailable: bool(),
    registeredTimestamp: ts(),
    requestId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRejectionRecord = defineObject({
  apiName: "RejectionRecord",
  displayName: "Rejection Record",
  pluralDisplayName: "Rejection Records",
  description: "An audit entry recording a malformed or untrusted accelerator output that was rejected before kernel verification.",
  primaryKeyPropertyApiName: "rejectionId",
  titlePropertyApiName: "rejectionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    rejectionId: str(),
    rejectionReason: str(),
    malformedOutput: str(),
    rejectionTimestamp: ts(),
    testSuiteName: str(),
    witnessId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkDispatchedWitnessRequest = defineLink({
  apiName: "dispatchedWitnessRequest",
  one: {
    object: objLeanTactic,
    metadata: {
      apiName: "dispatchedRequests",
      displayName: "dispatchedRequests",
      pluralDisplayName: "dispatchedRequests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMetalWitnessRequest,
    metadata: {
      apiName: "originatingTactic",
      displayName: "originatingTactic",
      pluralDisplayName: "originatingTactic",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "tacticId",
});

export const linkReturnedCandidate = defineLink({
  apiName: "returnedCandidate",
  one: {
    object: objMetalWitnessRequest,
    metadata: {
      apiName: "returnedCandidates",
      displayName: "returnedCandidates",
      pluralDisplayName: "returnedCandidates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCandidateWitness,
    metadata: {
      apiName: "sourceRequest",
      displayName: "sourceRequest",
      pluralDisplayName: "sourceRequest",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "requestId",
});

export const linkVerifiedProofTerm = defineLink({
  apiName: "verifiedProofTerm",
  one: {
    object: objCandidateWitness,
    metadata: {
      apiName: "verifiedProofs",
      displayName: "verifiedProofs",
      pluralDisplayName: "verifiedProofs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProofTerm,
    metadata: {
      apiName: "sourceWitness",
      displayName: "sourceWitness",
      pluralDisplayName: "sourceWitness",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "witnessId",
});

export const linkExecutedByHelper = defineLink({
  apiName: "executedByHelper",
  one: {
    object: objMetalWitnessRequest,
    metadata: {
      apiName: "executedRequests",
      displayName: "executedRequests",
      pluralDisplayName: "executedRequests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objNativeHelper,
    metadata: {
      apiName: "handlingHelper",
      displayName: "handlingHelper",
      pluralDisplayName: "handlingHelper",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "requestId",
});

export const linkRejectedByTest = defineLink({
  apiName: "rejectedByTest",
  one: {
    object: objCandidateWitness,
    metadata: {
      apiName: "rejections",
      displayName: "rejections",
      pluralDisplayName: "rejections",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRejectionRecord,
    metadata: {
      apiName: "rejectedWitness",
      displayName: "rejectedWitness",
      pluralDisplayName: "rejectedWitness",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "witnessId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "leanMetalWitnessToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "leanMetalWitnessGovernedRecords",
      displayName: "leanMetalWitnessGovernedRecords",
      pluralDisplayName: "leanMetalWitnessGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMetalWitnessRequest,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "leanMetalWitnessToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "leanMetalWitnessDomainItems",
      displayName: "leanMetalWitnessDomainItems",
      pluralDisplayName: "leanMetalWitnessDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMetalWitnessRequest,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionDispatchWitnessRequest = defineCreateObjectAction({
  objectType: objMetalWitnessRequest,
  apiName: "dispatch-witness-request",
  displayName: "Dispatch Witness Request",
  description: "Creates a new MetalWitnessRequest from Lean tactic search parameters and records the dispatch timestamp.",
  status: "active",
  parameterConfiguration: {
    requestId: reqStr(),
    searchBound: reqInt(),
    targetValue: reqInt(),
    dispatchTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionMarkWitnessVerified = defineCreateObjectAction({
  objectType: objCandidateWitness,
  apiName: "mark-witness-verified",
  displayName: "Mark Witness Verified",
  description: "Sets isTrusted to true on a CandidateWitness after norm_num and kernel verification succeed.",
  status: "active",
  parameterConfiguration: {
    witnessId: reqStr(),
    candidateValue: reqInt(),
    isTrusted: reqBool(),
    generationTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRejectUntrustedOutput = defineCreateObjectAction({
  objectType: objRejectionRecord,
  apiName: "reject-untrusted-output",
  displayName: "Reject Untrusted Output",
  description: "Records a rejection when accelerator output is malformed or fails pre-verification checks.",
  status: "active",
  parameterConfiguration: {
    rejectionId: reqStr(),
    rejectionReason: reqStr(),
    malformedOutput: reqStr(),
    rejectionTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterNativeHelper = defineCreateObjectAction({
  objectType: objNativeHelper,
  apiName: "register-native-helper",
  displayName: "Register Native Helper",
  description: "Registers a new native accelerator executable (Metal, CUDA, or remote) with its backend type and availability status.",
  status: "active",
  parameterConfiguration: {
    helperId: reqStr(),
    executablePath: reqStr(),
    backendType: reqStr(),
    isAvailable: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateLeanTactic = defineCreateObjectAction({
  objectType: objLeanTactic,
  apiName: "activate-lean-tactic",
  displayName: "Activate Lean Tactic",
  description: "Enables a Lean tactic definition for use in the current build and updates the lastInvoked timestamp.",
  status: "active",
  parameterConfiguration: {
    tacticId: reqStr(),
    tacticName: reqStr(),
    modulePath: reqStr(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
