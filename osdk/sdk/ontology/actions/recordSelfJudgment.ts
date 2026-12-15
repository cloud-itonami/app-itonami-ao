import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordSelfJudgment {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    confidenceScore: {
      displayName: 'ConfidenceScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    judgedAt: {
      displayName: 'JudgedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    judgmentType: {
      displayName: 'JudgmentType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    outcome: {
      displayName: 'Outcome';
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
   * Logs a self-judgment event for an AO or yakuwari, capturing outcome and confidence without requiring a lease.
   */
  export interface Params {
    readonly confidenceScore: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly judgedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly judgmentType: ActionParam.PrimitiveType<'string'>;

    readonly outcome: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Logs a self-judgment event for an AO or yakuwari, capturing outcome and confidence without requiring a lease.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordSelfJudgment.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordSelfJudgment.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Logs a self-judgment event for an AO or yakuwari, capturing outcome and confidence without requiring a lease.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} confidenceScore
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [judgedAt]
 * @param {ActionParam.PrimitiveType<"string">} judgmentType
 * @param {ActionParam.PrimitiveType<"string">} outcome
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordSelfJudgment extends ActionDefinition<recordSelfJudgment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordSelfJudgment';
    description: 'Logs a self-judgment event for an AO or yakuwari, capturing outcome and confidence without requiring a lease.';
    displayName: 'Record Self-Judgment';
    modifiedEntities: {
      SelfJudgmentRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: recordSelfJudgment.ParamsDefinition;
    rid: 'ri.action.record-self-judgment';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-self-judgment';

    signatures: recordSelfJudgment.Signatures;
  };
  apiName: 'recordSelfJudgment';
  type: 'action';
  unsanitizedApiName: 'record-self-judgment';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordSelfJudgment: recordSelfJudgment = {
  apiName: 'recordSelfJudgment',
  type: 'action',
  unsanitizedApiName: 'record-self-judgment',
  osdkMetadata: $osdkMetadata,
};
