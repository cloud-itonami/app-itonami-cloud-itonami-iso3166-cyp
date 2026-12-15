import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordRegulatoryStandingSnapshot {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    drcorStanding: {
      displayName: 'DrcorStanding';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
      nullable: true;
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
    hasOutstandingFilings: {
      displayName: 'HasOutstandingFilings';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    operatorEntityId: {
      displayName: 'OperatorEntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    snapshotDate: {
      displayName: 'SnapshotDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    socialSecurityStanding: {
      displayName: 'SocialSecurityStanding';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    standingId: {
      displayName: 'StandingId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    taxStanding: {
      displayName: 'TaxStanding';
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
   * Capture a point-in-time snapshot of the operator's standing across DRCOR, Tax Department, and social insurance registries.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly drcorStanding: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hasOutstandingFilings?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly operatorEntityId: ActionParam.PrimitiveType<'string'>;

    readonly snapshotDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly socialSecurityStanding?: ActionParam.PrimitiveType<'string'> | null;

    readonly standingId: ActionParam.PrimitiveType<'string'>;

    readonly taxStanding: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Capture a point-in-time snapshot of the operator's standing across DRCOR, Tax Department, and social insurance registries.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordRegulatoryStandingSnapshot.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordRegulatoryStandingSnapshot.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Capture a point-in-time snapshot of the operator's standing across DRCOR, Tax Department, and social insurance registries.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} drcorStanding
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [entityId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [hasOutstandingFilings]
 * @param {ActionParam.PrimitiveType<"string">} operatorEntityId
 * @param {ActionParam.PrimitiveType<"timestamp">} [snapshotDate]
 * @param {ActionParam.PrimitiveType<"string">} [socialSecurityStanding]
 * @param {ActionParam.PrimitiveType<"string">} standingId
 * @param {ActionParam.PrimitiveType<"string">} taxStanding
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordRegulatoryStandingSnapshot extends ActionDefinition<recordRegulatoryStandingSnapshot.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordRegulatoryStandingSnapshot';
    description: "Capture a point-in-time snapshot of the operator's standing across DRCOR, Tax Department, and social insurance registries.";
    displayName: 'Record Regulatory Standing Snapshot';
    modifiedEntities: {
      RegulatoryStandingRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: recordRegulatoryStandingSnapshot.ParamsDefinition;
    rid: 'ri.action.record-regulatory-standing-snapshot';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-regulatory-standing-snapshot';

    signatures: recordRegulatoryStandingSnapshot.Signatures;
  };
  apiName: 'recordRegulatoryStandingSnapshot';
  type: 'action';
  unsanitizedApiName: 'record-regulatory-standing-snapshot';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordRegulatoryStandingSnapshot: recordRegulatoryStandingSnapshot = {
  apiName: 'recordRegulatoryStandingSnapshot',
  type: 'action',
  unsanitizedApiName: 'record-regulatory-standing-snapshot',
  osdkMetadata: $osdkMetadata,
};
