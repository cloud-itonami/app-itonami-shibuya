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
    buildingType: {
      displayName: 'BuildingType';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    footprintArea: {
      displayName: 'FootprintArea';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    heightMeters: {
      displayName: 'HeightMeters';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    isStaticObstacle: {
      displayName: 'IsStaticObstacle';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    osmId: {
      displayName: 'OsmId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    staticObstacleBounds: {
      displayName: 'StaticObstacleBounds';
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
   * Computes and validates AABB static-obstacle bounds for a building, updating the bounds field.
   */
  export interface Params {
    readonly buildingType: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly footprintArea?: ActionParam.PrimitiveType<'double'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly heightMeters: ActionParam.PrimitiveType<'double'>;

    readonly isStaticObstacle?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly osmId: ActionParam.PrimitiveType<'string'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly staticObstacleBounds?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Computes and validates AABB static-obstacle bounds for a building, updating the bounds field.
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
 * Computes and validates AABB static-obstacle bounds for a building, updating the bounds field.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} buildingType
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"double">} [footprintArea]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} heightMeters
 * @param {ActionParam.PrimitiveType<"boolean">} [isStaticObstacle]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} osmId
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} [staticObstacleBounds]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface validateStaticObstacleBounds extends ActionDefinition<validateStaticObstacleBounds.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'validateStaticObstacleBounds';
    description: 'Computes and validates AABB static-obstacle bounds for a building, updating the bounds field.';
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
