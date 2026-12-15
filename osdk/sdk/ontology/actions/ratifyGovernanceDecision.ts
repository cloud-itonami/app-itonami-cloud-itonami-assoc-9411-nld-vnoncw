import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace ratifyGovernanceDecision {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    decisionCode: {
      displayName: 'DecisionCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    decisionDate: {
      displayName: 'DecisionDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    decisionSubject: {
      displayName: 'DecisionSubject';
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
    isRatified: {
      displayName: 'IsRatified';
      multiplicity: false;
      nullable: true;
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
    votesAgainst: {
      displayName: 'VotesAgainst';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    votesFor: {
      displayName: 'VotesFor';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
  };

  /**
   * Formally ratifies a governance decision following board or general assembly vote.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decisionCode: ActionParam.PrimitiveType<'string'>;

    readonly decisionDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly decisionSubject: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isRatified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly votesAgainst?: ActionParam.PrimitiveType<'integer'> | null;

    readonly votesFor?: ActionParam.PrimitiveType<'integer'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Formally ratifies a governance decision following board or general assembly vote.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: ratifyGovernanceDecision.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<ratifyGovernanceDecision.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Formally ratifies a governance decision following board or general assembly vote.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} decisionCode
 * @param {ActionParam.PrimitiveType<"timestamp">} decisionDate
 * @param {ActionParam.PrimitiveType<"string">} decisionSubject
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isRatified]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"integer">} [votesAgainst]
 * @param {ActionParam.PrimitiveType<"integer">} [votesFor]
 */
export interface ratifyGovernanceDecision extends ActionDefinition<ratifyGovernanceDecision.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'ratifyGovernanceDecision';
    description: 'Formally ratifies a governance decision following board or general assembly vote.';
    displayName: 'Ratify Governance Decision';
    modifiedEntities: {
      GovernanceDecision: {
        created: true;
        modified: false;
      };
    };
    parameters: ratifyGovernanceDecision.ParamsDefinition;
    rid: 'ri.action.ratify-governance-decision';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'ratify-governance-decision';

    signatures: ratifyGovernanceDecision.Signatures;
  };
  apiName: 'ratifyGovernanceDecision';
  type: 'action';
  unsanitizedApiName: 'ratify-governance-decision';
  osdkMetadata: typeof $osdkMetadata;
}

export const ratifyGovernanceDecision: ratifyGovernanceDecision = {
  apiName: 'ratifyGovernanceDecision',
  type: 'action',
  unsanitizedApiName: 'ratify-governance-decision',
  osdkMetadata: $osdkMetadata,
};
