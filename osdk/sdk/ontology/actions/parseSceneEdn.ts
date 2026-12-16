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
    buildingCount: {
      displayName: 'BuildingCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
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
    lastParsedAt: {
      displayName: 'LastParsedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    pointObjectCount: {
      displayName: 'PointObjectCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    roadCount: {
      displayName: 'RoadCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    sceneName: {
      displayName: 'SceneName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sourceEdnPath: {
      displayName: 'SourceEdnPath';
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
   * Parses a scene EDN file into a ShibuyaScene object, populating building, road, and point-object counts.
   */
  export interface Params {
    readonly buildingCount: ActionParam.PrimitiveType<'integer'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastParsedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly pointObjectCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly roadCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly sceneName: ActionParam.PrimitiveType<'string'>;

    readonly sourceEdnPath: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Parses a scene EDN file into a ShibuyaScene object, populating building, road, and point-object counts.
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
 * Parses a scene EDN file into a ShibuyaScene object, populating building, road, and point-object counts.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} buildingCount
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastParsedAt]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"integer">} [pointObjectCount]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"integer">} [roadCount]
 * @param {ActionParam.PrimitiveType<"string">} sceneName
 * @param {ActionParam.PrimitiveType<"string">} sourceEdnPath
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface parseSceneEdn extends ActionDefinition<parseSceneEdn.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'parseSceneEdn';
    description: 'Parses a scene EDN file into a ShibuyaScene object, populating building, road, and point-object counts.';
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
