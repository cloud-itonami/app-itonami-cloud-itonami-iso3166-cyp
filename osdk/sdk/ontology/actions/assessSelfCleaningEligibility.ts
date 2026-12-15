import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace assessSelfCleaningEligibility {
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
    eligibilityId: {
      displayName: 'EligibilityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    eligibilityStatus: {
      displayName: 'EligibilityStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    exclusionGroundsCleared: {
      displayName: 'ExclusionGroundsCleared';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    lastAssessedAt: {
      displayName: 'LastAssessedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    operatorEntityId: {
      displayName: 'OperatorEntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    selfCleaningApplied: {
      displayName: 'SelfCleaningApplied';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    selfCleaningDate: {
      displayName: 'SelfCleaningDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Evaluate whether the operator qualifies for Article 57(6)-(7) self-cleaning under N.73(I)/2016 and update eligibility status.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly eligibilityId: ActionParam.PrimitiveType<'string'>;

    readonly eligibilityStatus: ActionParam.PrimitiveType<'string'>;

    readonly entityId?: ActionParam.PrimitiveType<'string'> | null;

    readonly exclusionGroundsCleared?: ActionParam.PrimitiveType<'integer'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastAssessedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly operatorEntityId: ActionParam.PrimitiveType<'string'>;

    readonly selfCleaningApplied: ActionParam.PrimitiveType<'boolean'>;

    readonly selfCleaningDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Evaluate whether the operator qualifies for Article 57(6)-(7) self-cleaning under N.73(I)/2016 and update eligibility status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: assessSelfCleaningEligibility.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<assessSelfCleaningEligibility.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Evaluate whether the operator qualifies for Article 57(6)-(7) self-cleaning under N.73(I)/2016 and update eligibility status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} eligibilityId
 * @param {ActionParam.PrimitiveType<"string">} eligibilityStatus
 * @param {ActionParam.PrimitiveType<"string">} [entityId]
 * @param {ActionParam.PrimitiveType<"integer">} [exclusionGroundsCleared]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastAssessedAt]
 * @param {ActionParam.PrimitiveType<"string">} operatorEntityId
 * @param {ActionParam.PrimitiveType<"boolean">} selfCleaningApplied
 * @param {ActionParam.PrimitiveType<"timestamp">} [selfCleaningDate]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface assessSelfCleaningEligibility extends ActionDefinition<assessSelfCleaningEligibility.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'assessSelfCleaningEligibility';
    description: 'Evaluate whether the operator qualifies for Article 57(6)-(7) self-cleaning under N.73(I)/2016 and update eligibility status.';
    displayName: 'Assess Self-Cleaning Eligibility';
    modifiedEntities: {
      ProcurementEligibilityRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: assessSelfCleaningEligibility.ParamsDefinition;
    rid: 'ri.action.assess-self-cleaning-eligibility';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'assess-self-cleaning-eligibility';

    signatures: assessSelfCleaningEligibility.Signatures;
  };
  apiName: 'assessSelfCleaningEligibility';
  type: 'action';
  unsanitizedApiName: 'assess-self-cleaning-eligibility';
  osdkMetadata: typeof $osdkMetadata;
}

export const assessSelfCleaningEligibility: assessSelfCleaningEligibility = {
  apiName: 'assessSelfCleaningEligibility',
  type: 'action',
  unsanitizedApiName: 'assess-self-cleaning-eligibility',
  osdkMetadata: $osdkMetadata,
};
