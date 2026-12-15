import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace parseSceneEdn {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    blueprintId: {
      displayName: 'BlueprintId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    configId: {
      displayName: 'ConfigId';
      multiplicity: false;
      nullable: true;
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
    isicRev5Code: {
      displayName: 'IsicRev5Code';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sceneId: {
      displayName: 'SceneId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sceneName: {
      displayName: 'SceneName';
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
   * Parse a scene EDN file from the resources directory into a ShibuyaScene object, extracting buildings, roads, and point objects.
   */
  export interface Params {
    readonly blueprintId: ActionParam.PrimitiveType<'string'>;

    readonly configId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isicRev5Code: ActionParam.PrimitiveType<'string'>;

    readonly sceneId: ActionParam.PrimitiveType<'string'>;

    readonly sceneName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Parse a scene EDN file from the resources directory into a ShibuyaScene object, extracting buildings, roads, and point objects.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: parseSceneEdn.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<parseSceneEdn.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Parse a scene EDN file from the resources directory into a ShibuyaScene object, extracting buildings, roads, and point objects.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} blueprintId
 * @param {ActionParam.PrimitiveType<"string">} [configId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} isicRev5Code
 * @param {ActionParam.PrimitiveType<"string">} sceneId
 * @param {ActionParam.PrimitiveType<"string">} sceneName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface parseSceneEdn extends ActionDefinition<parseSceneEdn.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'parseSceneEdn';
    description: 'Parse a scene EDN file from the resources directory into a ShibuyaScene object, extracting buildings, roads, and point objects.';
    displayName: 'Parse Scene EDN';
    modifiedEntities: {
      ShibuyaScene: {
        created: true;
        modified: false;
      };
    };
    parameters: parseSceneEdn.ParamsDefinition;
    rid: 'ri.action.parse-scene-edn';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'parse-scene-edn';

    signatures: parseSceneEdn.Signatures;
  };
  apiName: 'parseSceneEdn';
  type: 'action';
  unsanitizedApiName: 'parse-scene-edn';
  osdkMetadata: typeof $osdkMetadata;
}

export const parseSceneEdn: parseSceneEdn = {
  apiName: 'parseSceneEdn',
  type: 'action',
  unsanitizedApiName: 'parse-scene-edn',
  osdkMetadata: $osdkMetadata,
};
