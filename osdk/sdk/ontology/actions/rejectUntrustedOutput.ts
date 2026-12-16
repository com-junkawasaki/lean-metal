import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace rejectUntrustedOutput {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    malformedOutput: {
      displayName: 'MalformedOutput';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    rejectionId: {
      displayName: 'RejectionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    rejectionReason: {
      displayName: 'RejectionReason';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    rejectionTimestamp: {
      displayName: 'RejectionTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    testSuiteName: {
      displayName: 'TestSuiteName';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    witnessId: {
      displayName: 'WitnessId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
  };

  /**
   * Records a rejection when accelerator output is malformed or fails pre-verification checks.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly malformedOutput: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly rejectionId: ActionParam.PrimitiveType<'string'>;

    readonly rejectionReason: ActionParam.PrimitiveType<'string'>;

    readonly rejectionTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly testSuiteName?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly witnessId?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a rejection when accelerator output is malformed or fails pre-verification checks.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: rejectUntrustedOutput.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<rejectUntrustedOutput.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a rejection when accelerator output is malformed or fails pre-verification checks.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} malformedOutput
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} rejectionId
 * @param {ActionParam.PrimitiveType<"string">} rejectionReason
 * @param {ActionParam.PrimitiveType<"timestamp">} rejectionTimestamp
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} [testSuiteName]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} [witnessId]
 */
export interface rejectUntrustedOutput extends ActionDefinition<rejectUntrustedOutput.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'rejectUntrustedOutput';
    description: 'Records a rejection when accelerator output is malformed or fails pre-verification checks.';
    displayName: 'Reject Untrusted Output';
    modifiedEntities: {
      RejectionRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: rejectUntrustedOutput.ParamsDefinition;
    rid: 'ri.action.reject-untrusted-output';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'reject-untrusted-output';

    signatures: rejectUntrustedOutput.Signatures;
  };
  apiName: 'rejectUntrustedOutput';
  type: 'action';
  unsanitizedApiName: 'reject-untrusted-output';
  osdkMetadata: typeof $osdkMetadata;
}

export const rejectUntrustedOutput: rejectUntrustedOutput = {
  apiName: 'rejectUntrustedOutput',
  type: 'action',
  unsanitizedApiName: 'reject-untrusted-output',
  osdkMetadata: $osdkMetadata,
};
