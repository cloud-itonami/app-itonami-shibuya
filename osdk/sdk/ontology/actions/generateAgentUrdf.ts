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
    agentType: {
      displayName: 'AgentType';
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
    jointCount: {
      displayName: 'JointCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    massKg: {
      displayName: 'MassKg';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    spawnPointIndex: {
      displayName: 'SpawnPointIndex';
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
    urdfPath: {
      displayName: 'UrdfPath';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Generates a 4-DOF agent URDF from the kami-genesis template and assigns it to the agent.
   */
  export interface Params {
    readonly agentType: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly jointCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly massKg?: ActionParam.PrimitiveType<'double'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly spawnPointIndex: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly urdfPath: ActionParam.PrimitiveType<'string'>;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Generates a 4-DOF agent URDF from the kami-genesis template and assigns it to the agent.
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
 * Generates a 4-DOF agent URDF from the kami-genesis template and assigns it to the agent.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} agentType
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"integer">} [jointCount]
 * @param {ActionParam.PrimitiveType<"double">} [massKg]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"integer">} spawnPointIndex
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} urdfPath
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface generateAgentUrdf extends ActionDefinition<generateAgentUrdf.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'generateAgentUrdf';
    description: 'Generates a 4-DOF agent URDF from the kami-genesis template and assigns it to the agent.';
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
