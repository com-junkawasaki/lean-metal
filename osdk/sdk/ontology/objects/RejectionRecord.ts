import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CandidateWitness } from './CandidateWitness.js';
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

export namespace RejectionRecord {
  export type PropertyKeys =
    | 'canonicalTargetId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'malformedOutput'
    | 'ontologyVerificationState'
    | 'rejectionId'
    | 'rejectionReason'
    | 'rejectionTimestamp'
    | 'repositoryAnchorId'
    | 'testSuiteName'
    | 'updatedAt'
    | 'validationDigest'
    | 'witnessId';

  export interface Links {
    readonly rejectedWitness: $SingleLinkAccessor<CandidateWitness>;
  }

  export interface Props {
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
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MalformedOutput'
     */
    readonly malformedOutput: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RejectionId'
     */
    readonly rejectionId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'RejectionReason'
     */
    readonly rejectionReason: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RejectionTimestamp'
     */
    readonly rejectionTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TestSuiteName'
     */
    readonly testSuiteName: $PropType['string'] | undefined;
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
    readonly witnessId: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<RejectionRecord, RejectionRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RejectionRecord.Props = keyof RejectionRecord.Props,
  > = $Osdk.Instance<RejectionRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RejectionRecord.Props = keyof RejectionRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface RejectionRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'RejectionRecord';
  primaryKeyApiName: 'rejectionId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: RejectionRecord.ObjectSet;
    props: RejectionRecord.Props;
    linksType: RejectionRecord.Links;
    strictProps: RejectionRecord.StrictProps;
    requiredProps: 'rejectionId';
    apiName: 'RejectionRecord';
    description: 'An audit entry recording a malformed or untrusted accelerator output that was rejected before kernel verification.';
    displayName: 'Rejection Record';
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
      rejectedWitness: $ObjectMetadata.Link<CandidateWitness, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'rejectionId';
    primaryKeyType: 'string';
    properties: {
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
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MalformedOutput'
       */
      malformedOutput: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RejectionId'
       */
      rejectionId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RejectionReason'
       */
      rejectionReason: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RejectionTimestamp'
       */
      rejectionTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TestSuiteName'
       */
      testSuiteName: $PropertyDef<'string', 'nullable', 'single'>;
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
      witnessId: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.RejectionRecord';
    status: 'ACTIVE';
    titleProperty: 'rejectionId';
    type: 'object';
    visibility: undefined;
  };
}

export const RejectionRecord = {
  type: 'object',
  apiName: 'RejectionRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'rejectionId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.RejectionRecord',
  },
} satisfies RejectionRecord & { internalDoNotUseMetadata: { rid: string } } as RejectionRecord;
