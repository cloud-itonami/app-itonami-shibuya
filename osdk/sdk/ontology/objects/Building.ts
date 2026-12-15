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

export namespace Building {
  export type PropertyKeys =
    | 'buildingId'
    | 'centreX'
    | 'centreY'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'name'
    | 'obstacleMaxX'
    | 'obstacleMinX'
    | 'obstacleMinY'
    | 'sceneId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly scene: $SingleLinkAccessor<ShibuyaScene>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BuildingId'
     */
    readonly buildingId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'CentreX'
     */
    readonly centreX: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CentreY'
     */
    readonly centreY: $PropType['double'] | undefined;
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
     *   display name: 'Name'
     */
    readonly name: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ObstacleMaxX'
     */
    readonly obstacleMaxX: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ObstacleMinX'
     */
    readonly obstacleMinX: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ObstacleMinY'
     */
    readonly obstacleMinY: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SceneId'
     */
    readonly sceneId: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<Building, Building.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof Building.Props = keyof Building.Props,
  > = $Osdk.Instance<Building, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof Building.Props = keyof Building.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface Building extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'Building';
  primaryKeyApiName: 'buildingId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: Building.ObjectSet;
    props: Building.Props;
    linksType: Building.Links;
    strictProps: Building.StrictProps;
    requiredProps: 'buildingId';
    apiName: 'Building';
    description: 'A building entity within the Shibuya scene, derived from OSM city mesh data with static-obstacle bounds.';
    displayName: 'Building';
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
      scene: $ObjectMetadata.Link<ShibuyaScene, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'buildingId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BuildingId'
       */
      buildingId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CentreX'
       */
      centreX: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CentreY'
       */
      centreY: $PropertyDef<'double', 'nullable', 'single'>;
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
       *   display name: 'Name'
       */
      name: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ObstacleMaxX'
       */
      obstacleMaxX: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ObstacleMinX'
       */
      obstacleMinX: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ObstacleMinY'
       */
      obstacleMinY: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SceneId'
       */
      sceneId: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.Building';
    status: 'ACTIVE';
    titleProperty: 'buildingId';
    type: 'object';
    visibility: undefined;
  };
}

export const Building = {
  type: 'object',
  apiName: 'Building',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'buildingId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.Building',
  },
} satisfies Building & { internalDoNotUseMetadata: { rid: string } } as Building;
