import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace dispatchWitnessRequest {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    acceleratorPath: {
      displayName: 'AcceleratorPath';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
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
    dispatchTimestamp: {
      displayName: 'DispatchTimestamp';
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
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    requestId: {
      displayName: 'RequestId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    searchBound: {
      displayName: 'SearchBound';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    tacticId: {
      displayName: 'TacticId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    targetValue: {
      displayName: 'TargetValue';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
  };

  /**
   * Creates a new MetalWitnessRequest from Lean tactic search parameters and records the dispatch timestamp.
   */
  export interface Params {
    readonly acceleratorPath?: ActionParam.PrimitiveType<'string'> | null;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dispatchTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly requestId: ActionParam.PrimitiveType<'string'>;

    readonly searchBound: ActionParam.PrimitiveType<'integer'>;

    readonly tacticId?: ActionParam.PrimitiveType<'string'> | null;

    readonly targetValue: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new MetalWitnessRequest from Lean tactic search parameters and records the dispatch timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: dispatchWitnessRequest.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<dispatchWitnessRequest.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new MetalWitnessRequest from Lean tactic search parameters and records the dispatch timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [acceleratorPath]
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} dispatchTimestamp
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} requestId
 * @param {ActionParam.PrimitiveType<"integer">} searchBound
 * @param {ActionParam.PrimitiveType<"string">} [tacticId]
 * @param {ActionParam.PrimitiveType<"integer">} targetValue
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface dispatchWitnessRequest extends ActionDefinition<dispatchWitnessRequest.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'dispatchWitnessRequest';
    description: 'Creates a new MetalWitnessRequest from Lean tactic search parameters and records the dispatch timestamp.';
    displayName: 'Dispatch Witness Request';
    modifiedEntities: {
      MetalWitnessRequest: {
        created: true;
        modified: false;
      };
    };
    parameters: dispatchWitnessRequest.ParamsDefinition;
    rid: 'ri.action.dispatch-witness-request';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'dispatch-witness-request';

    signatures: dispatchWitnessRequest.Signatures;
  };
  apiName: 'dispatchWitnessRequest';
  type: 'action';
  unsanitizedApiName: 'dispatch-witness-request';
  osdkMetadata: typeof $osdkMetadata;
}

export const dispatchWitnessRequest: dispatchWitnessRequest = {
  apiName: 'dispatchWitnessRequest',
  type: 'action',
  unsanitizedApiName: 'dispatch-witness-request',
  osdkMetadata: $osdkMetadata,
};
