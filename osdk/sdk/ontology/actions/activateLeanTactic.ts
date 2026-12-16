import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace activateLeanTactic {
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastInvoked: {
      displayName: 'LastInvoked';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    modulePath: {
      displayName: 'ModulePath';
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
    tacticId: {
      displayName: 'TacticId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    tacticName: {
      displayName: 'TacticName';
      multiplicity: false;
      nullable: false;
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
  };

  /**
   * Enables a Lean tactic definition for use in the current build and updates the lastInvoked timestamp.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive: ActionParam.PrimitiveType<'boolean'>;

    readonly lastInvoked?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly modulePath: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly tacticId: ActionParam.PrimitiveType<'string'>;

    readonly tacticName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Enables a Lean tactic definition for use in the current build and updates the lastInvoked timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: activateLeanTactic.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<activateLeanTactic.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Enables a Lean tactic definition for use in the current build and updates the lastInvoked timestamp.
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
 * @param {ActionParam.PrimitiveType<"boolean">} isActive
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastInvoked]
 * @param {ActionParam.PrimitiveType<"string">} modulePath
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} tacticId
 * @param {ActionParam.PrimitiveType<"string">} tacticName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface activateLeanTactic extends ActionDefinition<activateLeanTactic.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'activateLeanTactic';
    description: 'Enables a Lean tactic definition for use in the current build and updates the lastInvoked timestamp.';
    displayName: 'Activate Lean Tactic';
    modifiedEntities: {
      LeanTactic: {
        created: true;
        modified: false;
      };
    };
    parameters: activateLeanTactic.ParamsDefinition;
    rid: 'ri.action.activate-lean-tactic';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'activate-lean-tactic';

    signatures: activateLeanTactic.Signatures;
  };
  apiName: 'activateLeanTactic';
  type: 'action';
  unsanitizedApiName: 'activate-lean-tactic';
  osdkMetadata: typeof $osdkMetadata;
}

export const activateLeanTactic: activateLeanTactic = {
  apiName: 'activateLeanTactic',
  type: 'action',
  unsanitizedApiName: 'activate-lean-tactic',
  osdkMetadata: $osdkMetadata,
};
