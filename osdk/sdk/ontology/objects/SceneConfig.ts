import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ShibuyaScene } from './ShibuyaScene.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace SceneConfig {
  export type PropertyKeys =
    | 'configId'
    | 'configName'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'maxAgents'
    | 'physicsStepHz'
    | 'spawnDensity'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly configuredScenes: ShibuyaScene.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ConfigId'
     */
    readonly configId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ConfigName'
     */
    readonly configName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MaxAgents'
     */
    readonly maxAgents: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PhysicsStepHz'
     */
    readonly physicsStepHz: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SpawnDensity'
     */
    readonly spawnDensity: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<SceneConfig, SceneConfig.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SceneConfig.Props = keyof SceneConfig.Props,
  > = $Osdk.Instance<SceneConfig, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SceneConfig.Props = keyof SceneConfig.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface SceneConfig extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'SceneConfig';
  primaryKeyApiName: 'configId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: SceneConfig.ObjectSet;
    props: SceneConfig.Props;
    linksType: SceneConfig.Links;
    strictProps: SceneConfig.StrictProps;
    requiredProps: 'configId';
    apiName: 'SceneConfig';
    description: 'EDN configuration artifact that defines scene parameters, agent counts, and physics stepping settings for a simulation run.';
    displayName: 'Scene Configuration';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      configuredScenes: $ObjectMetadata.Link<ShibuyaScene, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'configId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ConfigId'
       */
      configId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ConfigName'
       */
      configName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MaxAgents'
       */
      maxAgents: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PhysicsStepHz'
       */
      physicsStepHz: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SpawnDensity'
       */
      spawnDensity: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.SceneConfig';
    status: 'ACTIVE';
    titleProperty: 'configId';
    type: 'object';
    visibility: undefined;
  };
}

export const SceneConfig = {
  type: 'object',
  apiName: 'SceneConfig',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'configId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.SceneConfig',
  },
} satisfies SceneConfig & { internalDoNotUseMetadata: { rid: string } } as SceneConfig;
