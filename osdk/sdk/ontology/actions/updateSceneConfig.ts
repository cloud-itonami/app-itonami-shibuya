import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateSceneConfig {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    configId: {
      displayName: 'ConfigId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    configName: {
      displayName: 'ConfigName';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    maxAgents: {
      displayName: 'MaxAgents';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    physicsStepHz: {
      displayName: 'PhysicsStepHz';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    spawnDensity: {
      displayName: 'SpawnDensity';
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
   * Update physics stepping parameters, agent limits, or spawn density on a SceneConfig artifact.
   */
  export interface Params {
    readonly configId: ActionParam.PrimitiveType<'string'>;

    readonly configName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly maxAgents: ActionParam.PrimitiveType<'integer'>;

    readonly physicsStepHz: ActionParam.PrimitiveType<'double'>;

    readonly spawnDensity?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Update physics stepping parameters, agent limits, or spawn density on a SceneConfig artifact.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateSceneConfig.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateSceneConfig.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Update physics stepping parameters, agent limits, or spawn density on a SceneConfig artifact.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} configId
 * @param {ActionParam.PrimitiveType<"string">} configName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} maxAgents
 * @param {ActionParam.PrimitiveType<"double">} physicsStepHz
 * @param {ActionParam.PrimitiveType<"double">} [spawnDensity]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updateSceneConfig extends ActionDefinition<updateSceneConfig.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateSceneConfig';
    description: 'Update physics stepping parameters, agent limits, or spawn density on a SceneConfig artifact.';
    displayName: 'Update Scene Configuration';
    modifiedEntities: {
      SceneConfig: {
        created: true;
        modified: false;
      };
    };
    parameters: updateSceneConfig.ParamsDefinition;
    rid: 'ri.action.update-scene-config';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-scene-config';

    signatures: updateSceneConfig.Signatures;
  };
  apiName: 'updateSceneConfig';
  type: 'action';
  unsanitizedApiName: 'update-scene-config';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateSceneConfig: updateSceneConfig = {
  apiName: 'updateSceneConfig',
  type: 'action',
  unsanitizedApiName: 'update-scene-config',
  osdkMetadata: $osdkMetadata,
};
