import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace grantIncarnationLease {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    expiresAt: {
      displayName: 'ExpiresAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    issuedAt: {
      displayName: 'IssuedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    leaseToken: {
      displayName: 'LeaseToken';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    successionSequence: {
      displayName: 'SuccessionSequence';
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
    wellbecoming: {
      displayName: 'Wellbecoming';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
  };

  /**
   * Issues a new incarnation lease to an AO, establishing wellbecoming eligibility and succession position.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly expiresAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly issuedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly leaseToken: ActionParam.PrimitiveType<'string'>;

    readonly successionSequence: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly wellbecoming: ActionParam.PrimitiveType<'boolean'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Issues a new incarnation lease to an AO, establishing wellbecoming eligibility and succession position.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: grantIncarnationLease.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<grantIncarnationLease.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Issues a new incarnation lease to an AO, establishing wellbecoming eligibility and succession position.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [expiresAt]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [issuedAt]
 * @param {ActionParam.PrimitiveType<"string">} leaseToken
 * @param {ActionParam.PrimitiveType<"integer">} successionSequence
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"boolean">} wellbecoming
 */
export interface grantIncarnationLease extends ActionDefinition<grantIncarnationLease.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'grantIncarnationLease';
    description: 'Issues a new incarnation lease to an AO, establishing wellbecoming eligibility and succession position.';
    displayName: 'Grant Incarnation Lease';
    modifiedEntities: {
      IncarnationLease: {
        created: true;
        modified: false;
      };
    };
    parameters: grantIncarnationLease.ParamsDefinition;
    rid: 'ri.action.grant-incarnation-lease';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'grant-incarnation-lease';

    signatures: grantIncarnationLease.Signatures;
  };
  apiName: 'grantIncarnationLease';
  type: 'action';
  unsanitizedApiName: 'grant-incarnation-lease';
  osdkMetadata: typeof $osdkMetadata;
}

export const grantIncarnationLease: grantIncarnationLease = {
  apiName: 'grantIncarnationLease',
  type: 'action',
  unsanitizedApiName: 'grant-incarnation-lease',
  osdkMetadata: $osdkMetadata,
};
