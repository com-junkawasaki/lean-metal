import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { MetalWitnessRequest } from './MetalWitnessRequest.js';
import type { ProofTerm } from './ProofTerm.js';
import type { RejectionRecord } from './RejectionRecord.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace CandidateWitness {
  export type PropertyKeys =
    | 'candidateValue'
    | 'canonicalTargetId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'generationTimestamp'
    | 'governanceStatus'
    | 'isTrusted'
    | 'ontologyVerificationState'
    | 'repositoryAnchorId'
    | 'requestId'
    | 'sourceBackend'
    | 'updatedAt'
    | 'validationDigest'
    | 'witnessId';

  export interface Links {
    readonly rejections: RejectionRecord.ObjectSet;
    readonly sourceRequest: $SingleLinkAccessor<MetalWitnessRequest>;
    readonly verifiedProofs: ProofTerm.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CandidateValue'
     */
    readonly candidateValue: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CanonicalTargetId'
     */
    readonly canonicalTargetId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GenerationTimestamp'
     */
    readonly generationTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsTrusted'
     */
    readonly isTrusted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RequestId'
     */
    readonly requestId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SourceBackend'
     */
    readonly sourceBackend: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'WitnessId'
     */
    readonly witnessId: $PropType['string'];
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<CandidateWitness, CandidateWitness.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CandidateWitness.Props = keyof CandidateWitness.Props,
  > = $Osdk.Instance<CandidateWitness, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CandidateWitness.Props = keyof CandidateWitness.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CandidateWitness extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CandidateWitness';
  primaryKeyApiName: 'witnessId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CandidateWitness.ObjectSet;
    props: CandidateWitness.Props;
    linksType: CandidateWitness.Links;
    strictProps: CandidateWitness.StrictProps;
    requiredProps: 'witnessId';
    apiName: 'CandidateWitness';
    description: 'An untrusted candidate result returned by the GPU accelerator before kernel verification.';
    displayName: 'Candidate Witness';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    inverseInterfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    links: {
      rejections: $ObjectMetadata.Link<RejectionRecord, true>;
      sourceRequest: $ObjectMetadata.Link<MetalWitnessRequest, false>;
      verifiedProofs: $ObjectMetadata.Link<ProofTerm, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'witnessId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CandidateValue'
       */
      candidateValue: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CanonicalTargetId'
       */
      canonicalTargetId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GenerationTimestamp'
       */
      generationTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsTrusted'
       */
      isTrusted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RequestId'
       */
      requestId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SourceBackend'
       */
      sourceBackend: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'WitnessId'
       */
      witnessId: $PropertyDef<'string', 'non-nullable', 'single'>;
    };
    rid: 'ri.CandidateWitness';
    status: 'ACTIVE';
    titleProperty: 'witnessId';
    type: 'object';
    visibility: undefined;
  };
}

export const CandidateWitness = {
  type: 'object',
  apiName: 'CandidateWitness',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'witnessId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CandidateWitness',
  },
} satisfies CandidateWitness & { internalDoNotUseMetadata: { rid: string } } as CandidateWitness;
