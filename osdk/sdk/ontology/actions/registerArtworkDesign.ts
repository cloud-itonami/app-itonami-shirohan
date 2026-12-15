import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerArtworkDesign {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    colorCount: {
      displayName: 'ColorCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    printWidthMm: {
      displayName: 'PrintWidthMm';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    sourceFormat: {
      displayName: 'SourceFormat';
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
   * Registers a new vector artwork source file into the ontology for plate generation.
   */
  export interface Params {
    readonly colorCount: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly printWidthMm: ActionParam.PrimitiveType<'double'>;

    readonly sourceFormat: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new vector artwork source file into the ontology for plate generation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerArtworkDesign.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerArtworkDesign.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new vector artwork source file into the ontology for plate generation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} colorCount
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} printWidthMm
 * @param {ActionParam.PrimitiveType<"string">} sourceFormat
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerArtworkDesign extends ActionDefinition<registerArtworkDesign.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerArtworkDesign';
    description: 'Registers a new vector artwork source file into the ontology for plate generation.';
    displayName: 'Register Artwork Design';
    modifiedEntities: {
      ArtworkDesign: {
        created: true;
        modified: false;
      };
    };
    parameters: registerArtworkDesign.ParamsDefinition;
    rid: 'ri.action.register-artwork-design';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-artwork-design';

    signatures: registerArtworkDesign.Signatures;
  };
  apiName: 'registerArtworkDesign';
  type: 'action';
  unsanitizedApiName: 'register-artwork-design';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerArtworkDesign: registerArtworkDesign = {
  apiName: 'registerArtworkDesign',
  type: 'action',
  unsanitizedApiName: 'register-artwork-design',
  osdkMetadata: $osdkMetadata,
};
