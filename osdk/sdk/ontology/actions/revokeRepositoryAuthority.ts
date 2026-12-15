import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace revokeRepositoryAuthority {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    branchPattern: {
      displayName: 'BranchPattern';
      multiplicity: false;
      nullable: false;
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
    grantedAt: {
      displayName: 'GrantedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    mergeEnabled: {
      displayName: 'MergeEnabled';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    repositoryRef: {
      displayName: 'RepositoryRef';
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
   * Withdraws git write authority from an AO's repository access, typically upon lease expiry or dormancy.
   */
  export interface Params {
    readonly branchPattern: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly grantedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly mergeEnabled: ActionParam.PrimitiveType<'boolean'>;

    readonly repositoryRef: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Withdraws git write authority from an AO's repository access, typically upon lease expiry or dormancy.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: revokeRepositoryAuthority.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<revokeRepositoryAuthority.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Withdraws git write authority from an AO's repository access, typically upon lease expiry or dormancy.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} branchPattern
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [grantedAt]
 * @param {ActionParam.PrimitiveType<"boolean">} mergeEnabled
 * @param {ActionParam.PrimitiveType<"string">} repositoryRef
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface revokeRepositoryAuthority extends ActionDefinition<revokeRepositoryAuthority.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'revokeRepositoryAuthority';
    description: "Withdraws git write authority from an AO's repository access, typically upon lease expiry or dormancy.";
    displayName: 'Revoke Repository Authority';
    modifiedEntities: {
      RepositoryAuthority: {
        created: true;
        modified: false;
      };
    };
    parameters: revokeRepositoryAuthority.ParamsDefinition;
    rid: 'ri.action.revoke-repository-authority';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'revoke-repository-authority';

    signatures: revokeRepositoryAuthority.Signatures;
  };
  apiName: 'revokeRepositoryAuthority';
  type: 'action';
  unsanitizedApiName: 'revoke-repository-authority';
  osdkMetadata: typeof $osdkMetadata;
}

export const revokeRepositoryAuthority: revokeRepositoryAuthority = {
  apiName: 'revokeRepositoryAuthority',
  type: 'action',
  unsanitizedApiName: 'revoke-repository-authority',
  osdkMetadata: $osdkMetadata,
};
