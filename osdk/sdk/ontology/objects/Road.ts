import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ShibuyaScene } from './ShibuyaScene.js';
import type { KamiAgent } from './KamiAgent.js';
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

export namespace Road {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'laneCount'
    | 'lengthMeters'
    | 'name'
    | 'roadId'
    | 'sceneId'
    | 'speedLimitKph'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly scene: $SingleLinkAccessor<ShibuyaScene>;
    readonly spawnedAgents: KamiAgent.ObjectSet;
  }

  export interface Props {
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
     *   display name: 'LaneCount'
     */
    readonly laneCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LengthMeters'
     */
    readonly lengthMeters: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Name'
     */
    readonly name: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RoadId'
     */
    readonly roadId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'SceneId'
     */
    readonly sceneId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SpeedLimitKph'
     */
    readonly speedLimitKph: $PropType['double'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<Road, Road.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof Road.Props = keyof Road.Props,
  > = $Osdk.Instance<Road, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof Road.Props = keyof Road.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface Road extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'Road';
  primaryKeyApiName: 'roadId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: Road.ObjectSet;
    props: Road.Props;
    linksType: Road.Links;
    strictProps: Road.StrictProps;
    requiredProps: 'roadId';
    apiName: 'Road';
    description: 'A road segment within the Shibuya scene mesh, used for road-sampled agent spawn points.';
    displayName: 'Road';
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
      spawnedAgents: $ObjectMetadata.Link<KamiAgent, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'roadId';
    primaryKeyType: 'string';
    properties: {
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
       *   display name: 'LaneCount'
       */
      laneCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LengthMeters'
       */
      lengthMeters: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Name'
       */
      name: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RoadId'
       */
      roadId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SceneId'
       */
      sceneId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SpeedLimitKph'
       */
      speedLimitKph: $PropertyDef<'double', 'nullable', 'single'>;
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
    rid: 'ri.Road';
    status: 'ACTIVE';
    titleProperty: 'roadId';
    type: 'object';
    visibility: undefined;
  };
}

export const Road = {
  type: 'object',
  apiName: 'Road',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'roadId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.Road',
  },
} satisfies Road & { internalDoNotUseMetadata: { rid: string } } as Road;
