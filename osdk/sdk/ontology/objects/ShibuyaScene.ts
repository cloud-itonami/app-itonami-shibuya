import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { Building } from './Building.js';
import type { Road } from './Road.js';
import type { PointObject } from './PointObject.js';
import type { SceneConfig } from './SceneConfig.js';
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

export namespace ShibuyaScene {
  export type PropertyKeys =
    | 'blueprintId'
    | 'configId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isicRev5Code'
    | 'sceneId'
    | 'sceneName'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly buildings: Building.ObjectSet;
    readonly config: $SingleLinkAccessor<SceneConfig>;
    readonly pointObjects: PointObject.ObjectSet;
    readonly roads: Road.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BlueprintId'
     */
    readonly blueprintId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ConfigId'
     */
    readonly configId: $PropType['string'] | undefined;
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
     *   display name: 'IsicRev5Code'
     */
    readonly isicRev5Code: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SceneId'
     */
    readonly sceneId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'SceneName'
     */
    readonly sceneName: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ShibuyaScene, ShibuyaScene.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ShibuyaScene.Props = keyof ShibuyaScene.Props,
  > = $Osdk.Instance<ShibuyaScene, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ShibuyaScene.Props = keyof ShibuyaScene.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ShibuyaScene extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ShibuyaScene';
  primaryKeyApiName: 'sceneId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ShibuyaScene.ObjectSet;
    props: ShibuyaScene.Props;
    linksType: ShibuyaScene.Links;
    strictProps: ShibuyaScene.StrictProps;
    requiredProps: 'sceneId';
    apiName: 'ShibuyaScene';
    description: 'Top-level scene artifact representing the parsed digital-twin environment for the Shibuya district, containing buildings, roads, and point objects.';
    displayName: 'Shibuya Scene';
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
      buildings: $ObjectMetadata.Link<Building, true>;
      config: $ObjectMetadata.Link<SceneConfig, false>;
      pointObjects: $ObjectMetadata.Link<PointObject, true>;
      roads: $ObjectMetadata.Link<Road, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'sceneId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BlueprintId'
       */
      blueprintId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ConfigId'
       */
      configId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'IsicRev5Code'
       */
      isicRev5Code: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SceneId'
       */
      sceneId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SceneName'
       */
      sceneName: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.ShibuyaScene';
    status: 'ACTIVE';
    titleProperty: 'sceneId';
    type: 'object';
    visibility: undefined;
  };
}

export const ShibuyaScene = {
  type: 'object',
  apiName: 'ShibuyaScene',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'sceneId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ShibuyaScene',
  },
} satisfies ShibuyaScene & { internalDoNotUseMetadata: { rid: string } } as ShibuyaScene;
