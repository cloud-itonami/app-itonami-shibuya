import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace validateStaticObstacleBounds {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    buildingId: {
      displayName: 'BuildingId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    centreX: {
      displayName: 'CentreX';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    centreY: {
      displayName: 'CentreY';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    name: {
      displayName: 'Name';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    obstacleMaxX: {
      displayName: 'ObstacleMaxX';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    obstacleMinX: {
      displayName: 'ObstacleMinX';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    obstacleMinY: {
      displayName: 'ObstacleMinY';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    sceneId: {
      displayName: 'SceneId';
      multiplicity: false;
      nullable: true;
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
   * Validate that a Building's static-obstacle bounding box is consistent with its centre coordinates and does not overlap adjacent roads.
   */
  export interface Params {
    readonly buildingId: ActionParam.PrimitiveType<'string'>;

    readonly centreX: ActionParam.PrimitiveType<'double'>;

    readonly centreY: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly name: ActionParam.PrimitiveType<'string'>;

    readonly obstacleMaxX?: ActionParam.PrimitiveType<'double'> | null;

    readonly obstacleMinX?: ActionParam.PrimitiveType<'double'> | null;

    readonly obstacleMinY?: ActionParam.PrimitiveType<'double'> | null;

    readonly sceneId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Validate that a Building's static-obstacle bounding box is consistent with its centre coordinates and does not overlap adjacent roads.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: validateStaticObstacleBounds.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<validateStaticObstacleBounds.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Validate that a Building's static-obstacle bounding box is consistent with its centre coordinates and does not overlap adjacent roads.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} buildingId
 * @param {ActionParam.PrimitiveType<"double">} centreX
 * @param {ActionParam.PrimitiveType<"double">} centreY
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} name
 * @param {ActionParam.PrimitiveType<"double">} [obstacleMaxX]
 * @param {ActionParam.PrimitiveType<"double">} [obstacleMinX]
 * @param {ActionParam.PrimitiveType<"double">} [obstacleMinY]
 * @param {ActionParam.PrimitiveType<"string">} [sceneId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface validateStaticObstacleBounds extends ActionDefinition<validateStaticObstacleBounds.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'validateStaticObstacleBounds';
    description: "Validate that a Building's static-obstacle bounding box is consistent with its centre coordinates and does not overlap adjacent roads.";
    displayName: 'Validate Static Obstacle Bounds';
    modifiedEntities: {
      Building: {
        created: true;
        modified: false;
      };
    };
    parameters: validateStaticObstacleBounds.ParamsDefinition;
    rid: 'ri.action.validate-static-obstacle-bounds';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'validate-static-obstacle-bounds';

    signatures: validateStaticObstacleBounds.Signatures;
  };
  apiName: 'validateStaticObstacleBounds';
  type: 'action';
  unsanitizedApiName: 'validate-static-obstacle-bounds';
  osdkMetadata: typeof $osdkMetadata;
}

export const validateStaticObstacleBounds: validateStaticObstacleBounds = {
  apiName: 'validateStaticObstacleBounds',
  type: 'action',
  unsanitizedApiName: 'validate-static-obstacle-bounds',
  osdkMetadata: $osdkMetadata,
};
