import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateResidencyProfile {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    costTier: {
      displayName: 'CostTier';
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
    latencyProfile: {
      displayName: 'LatencyProfile';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    residencyNode: {
      displayName: 'ResidencyNode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    resident: {
      displayName: 'Resident';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
   * Updates the residency node, latency profile, and cost tier for an organism on murakumo.
   */
  export interface Params {
    readonly costTier?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly latencyProfile: ActionParam.PrimitiveType<'string'>;

    readonly residencyNode: ActionParam.PrimitiveType<'string'>;

    readonly resident: ActionParam.PrimitiveType<'boolean'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Updates the residency node, latency profile, and cost tier for an organism on murakumo.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateResidencyProfile.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateResidencyProfile.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Updates the residency node, latency profile, and cost tier for an organism on murakumo.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [costTier]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} latencyProfile
 * @param {ActionParam.PrimitiveType<"string">} residencyNode
 * @param {ActionParam.PrimitiveType<"boolean">} resident
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updateResidencyProfile extends ActionDefinition<updateResidencyProfile.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateResidencyProfile';
    description: 'Updates the residency node, latency profile, and cost tier for an organism on murakumo.';
    displayName: 'Update Residency Profile';
    modifiedEntities: {
      ResidencyRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: updateResidencyProfile.ParamsDefinition;
    rid: 'ri.action.update-residency-profile';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-residency-profile';

    signatures: updateResidencyProfile.Signatures;
  };
  apiName: 'updateResidencyProfile';
  type: 'action';
  unsanitizedApiName: 'update-residency-profile';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateResidencyProfile: updateResidencyProfile = {
  apiName: 'updateResidencyProfile',
  type: 'action',
  unsanitizedApiName: 'update-residency-profile',
  osdkMetadata: $osdkMetadata,
};
