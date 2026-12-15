import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace exportRasterPlate {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dpi: {
      displayName: 'Dpi';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    exportedAt: {
      displayName: 'ExportedAt';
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
    outputFormat: {
      displayName: 'OutputFormat';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    pixelWidth: {
      displayName: 'PixelWidth';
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
  };

  /**
   * Generates a rasterized bitmap export of a separation plate at the specified DPI for proofing or downstream processing.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dpi: ActionParam.PrimitiveType<'integer'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly exportedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly outputFormat: ActionParam.PrimitiveType<'string'>;

    readonly pixelWidth: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Generates a rasterized bitmap export of a separation plate at the specified DPI for proofing or downstream processing.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: exportRasterPlate.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<exportRasterPlate.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Generates a rasterized bitmap export of a separation plate at the specified DPI for proofing or downstream processing.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} dpi
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [exportedAt]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} outputFormat
 * @param {ActionParam.PrimitiveType<"integer">} pixelWidth
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface exportRasterPlate extends ActionDefinition<exportRasterPlate.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'exportRasterPlate';
    description: 'Generates a rasterized bitmap export of a separation plate at the specified DPI for proofing or downstream processing.';
    displayName: 'Export Raster Plate';
    modifiedEntities: {
      RasterExport: {
        created: true;
        modified: false;
      };
    };
    parameters: exportRasterPlate.ParamsDefinition;
    rid: 'ri.action.export-raster-plate';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'export-raster-plate';

    signatures: exportRasterPlate.Signatures;
  };
  apiName: 'exportRasterPlate';
  type: 'action';
  unsanitizedApiName: 'export-raster-plate';
  osdkMetadata: typeof $osdkMetadata;
}

export const exportRasterPlate: exportRasterPlate = {
  apiName: 'exportRasterPlate',
  type: 'action',
  unsanitizedApiName: 'export-raster-plate',
  osdkMetadata: $osdkMetadata,
};
