import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace generateAgentUrdf {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    agentId: {
      displayName: 'AgentId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    agentType: {
      displayName: 'AgentType';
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
    dofCount: {
      displayName: 'DofCount';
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    massKg: {
      displayName: 'MassKg';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    roadId: {
      displayName: 'RoadId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    spawnRoadId: {
      displayName: 'SpawnRoadId';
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
   * Generate a 4-DOF URDF kinematic structure for a KamiAgent based on its agent type and mass properties.
   */
  export interface Params {
    readonly agentId: ActionParam.PrimitiveType<'string'>;

    readonly agentType: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dofCount: ActionParam.PrimitiveType<'integer'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly massKg?: ActionParam.PrimitiveType<'double'> | null;

    readonly roadId?: ActionParam.PrimitiveType<'string'> | null;

    readonly spawnRoadId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Generate a 4-DOF URDF kinematic structure for a KamiAgent based on its agent type and mass properties.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: generateAgentUrdf.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<generateAgentUrdf.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Generate a 4-DOF URDF kinematic structure for a KamiAgent based on its agent type and mass properties.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} agentId
 * @param {ActionParam.PrimitiveType<"string">} agentType
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} dofCount
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"double">} [massKg]
 * @param {ActionParam.PrimitiveType<"string">} [roadId]
 * @param {ActionParam.PrimitiveType<"string">} spawnRoadId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface generateAgentUrdf extends ActionDefinition<generateAgentUrdf.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'generateAgentUrdf';
    description: 'Generate a 4-DOF URDF kinematic structure for a KamiAgent based on its agent type and mass properties.';
    displayName: 'Generate Agent URDF';
    modifiedEntities: {
      KamiAgent: {
        created: true;
        modified: false;
      };
    };
    parameters: generateAgentUrdf.ParamsDefinition;
    rid: 'ri.action.generate-agent-urdf';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'generate-agent-urdf';

    signatures: generateAgentUrdf.Signatures;
  };
  apiName: 'generateAgentUrdf';
  type: 'action';
  unsanitizedApiName: 'generate-agent-urdf';
  osdkMetadata: typeof $osdkMetadata;
}

export const generateAgentUrdf: generateAgentUrdf = {
  apiName: 'generateAgentUrdf',
  type: 'action',
  unsanitizedApiName: 'generate-agent-urdf',
  osdkMetadata: $osdkMetadata,
};
