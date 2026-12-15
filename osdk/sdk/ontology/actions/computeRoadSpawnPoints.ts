import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace computeRoadSpawnPoints {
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
    laneCount: {
      displayName: 'LaneCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    lengthMeters: {
      displayName: 'LengthMeters';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    name: {
      displayName: 'Name';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    roadId: {
      displayName: 'RoadId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sceneId: {
      displayName: 'SceneId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    speedLimitKph: {
      displayName: 'SpeedLimitKph';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
   * Derive road-sampled spawn points along a Road segment for agent placement during simulation initialization.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly laneCount: ActionParam.PrimitiveType<'integer'>;

    readonly lengthMeters: ActionParam.PrimitiveType<'double'>;

    readonly name: ActionParam.PrimitiveType<'string'>;

    readonly roadId: ActionParam.PrimitiveType<'string'>;

    readonly sceneId?: ActionParam.PrimitiveType<'string'> | null;

    readonly speedLimitKph?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Derive road-sampled spawn points along a Road segment for agent placement during simulation initialization.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: computeRoadSpawnPoints.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<computeRoadSpawnPoints.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Derive road-sampled spawn points along a Road segment for agent placement during simulation initialization.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} laneCount
 * @param {ActionParam.PrimitiveType<"double">} lengthMeters
 * @param {ActionParam.PrimitiveType<"string">} name
 * @param {ActionParam.PrimitiveType<"string">} roadId
 * @param {ActionParam.PrimitiveType<"string">} [sceneId]
 * @param {ActionParam.PrimitiveType<"double">} [speedLimitKph]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface computeRoadSpawnPoints extends ActionDefinition<computeRoadSpawnPoints.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'computeRoadSpawnPoints';
    description: 'Derive road-sampled spawn points along a Road segment for agent placement during simulation initialization.';
    displayName: 'Compute Road Spawn Points';
    modifiedEntities: {
      Road: {
        created: true;
        modified: false;
      };
    };
    parameters: computeRoadSpawnPoints.ParamsDefinition;
    rid: 'ri.action.compute-road-spawn-points';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'compute-road-spawn-points';

    signatures: computeRoadSpawnPoints.Signatures;
  };
  apiName: 'computeRoadSpawnPoints';
  type: 'action';
  unsanitizedApiName: 'compute-road-spawn-points';
  osdkMetadata: typeof $osdkMetadata;
}

export const computeRoadSpawnPoints: computeRoadSpawnPoints = {
  apiName: 'computeRoadSpawnPoints',
  type: 'action',
  unsanitizedApiName: 'compute-road-spawn-points',
  osdkMetadata: $osdkMetadata,
};
