import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace deactivateSectorSubAssociation {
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
    foundedYear: {
      displayName: 'FoundedYear';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
      nullable: true;
      type: 'boolean';
    };
    isicCode: {
      displayName: 'IsicCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    memberCount: {
      displayName: 'MemberCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    subAssociationName: {
      displayName: 'SubAssociationName';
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
   * Sets a sector sub-association to inactive status, halting new rule issuance and membership intake.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly foundedYear: ActionParam.PrimitiveType<'integer'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly isicCode: ActionParam.PrimitiveType<'string'>;

    readonly memberCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly subAssociationName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Sets a sector sub-association to inactive status, halting new rule issuance and membership intake.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: deactivateSectorSubAssociation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<deactivateSectorSubAssociation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Sets a sector sub-association to inactive status, halting new rule issuance and membership intake.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"integer">} foundedYear
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} isicCode
 * @param {ActionParam.PrimitiveType<"integer">} [memberCount]
 * @param {ActionParam.PrimitiveType<"string">} subAssociationName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface deactivateSectorSubAssociation extends ActionDefinition<deactivateSectorSubAssociation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'deactivateSectorSubAssociation';
    description: 'Sets a sector sub-association to inactive status, halting new rule issuance and membership intake.';
    displayName: 'Deactivate Sector Sub-Association';
    modifiedEntities: {
      SectorSubAssociation: {
        created: true;
        modified: false;
      };
    };
    parameters: deactivateSectorSubAssociation.ParamsDefinition;
    rid: 'ri.action.deactivate-sector-sub-association';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'deactivate-sector-sub-association';

    signatures: deactivateSectorSubAssociation.Signatures;
  };
  apiName: 'deactivateSectorSubAssociation';
  type: 'action';
  unsanitizedApiName: 'deactivate-sector-sub-association';
  osdkMetadata: typeof $osdkMetadata;
}

export const deactivateSectorSubAssociation: deactivateSectorSubAssociation = {
  apiName: 'deactivateSectorSubAssociation',
  type: 'action',
  unsanitizedApiName: 'deactivate-sector-sub-association',
  osdkMetadata: $osdkMetadata,
};
