import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveGarmentMockup {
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
    garmentType: {
      displayName: 'GarmentType';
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
    isApproved: {
      displayName: 'IsApproved';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    mockupWidthPx: {
      displayName: 'MockupWidthPx';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    renderedAt: {
      displayName: 'RenderedAt';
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
   * Marks a garment mockup as approved for production use.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly garmentType: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isApproved: ActionParam.PrimitiveType<'boolean'>;

    readonly mockupWidthPx: ActionParam.PrimitiveType<'integer'>;

    readonly renderedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a garment mockup as approved for production use.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveGarmentMockup.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveGarmentMockup.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a garment mockup as approved for production use.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} garmentType
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isApproved
 * @param {ActionParam.PrimitiveType<"integer">} mockupWidthPx
 * @param {ActionParam.PrimitiveType<"timestamp">} [renderedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveGarmentMockup extends ActionDefinition<approveGarmentMockup.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveGarmentMockup';
    description: 'Marks a garment mockup as approved for production use.';
    displayName: 'Approve Garment Mockup';
    modifiedEntities: {
      GarmentMockup: {
        created: true;
        modified: false;
      };
    };
    parameters: approveGarmentMockup.ParamsDefinition;
    rid: 'ri.action.approve-garment-mockup';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-garment-mockup';

    signatures: approveGarmentMockup.Signatures;
  };
  apiName: 'approveGarmentMockup';
  type: 'action';
  unsanitizedApiName: 'approve-garment-mockup';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveGarmentMockup: approveGarmentMockup = {
  apiName: 'approveGarmentMockup',
  type: 'action',
  unsanitizedApiName: 'approve-garment-mockup',
  osdkMetadata: $osdkMetadata,
};
