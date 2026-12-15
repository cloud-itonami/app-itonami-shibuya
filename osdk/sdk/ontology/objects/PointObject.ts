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

export namespace PointObject {
  export type PropertyKeys =
    | 'assetType'
    | 'colourHex'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'footprintRadius'
    | 'governanceStatus'
    | 'pointObjectId'
    | 'positionX'
    | 'positionY'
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
     *   display name: 'AssetType'
     */
    readonly assetType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ColourHex'
     */
    readonly colourHex: $PropType['string'] | undefined;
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
     *   display name: 'FootprintRadius'
     */
    readonly footprintRadius: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PointObjectId'
     */
    readonly pointObjectId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'PositionX'
     */
    readonly positionX: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PositionY'
     */
    readonly positionY: $PropType['double'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<PointObject, PointObject.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PointObject.Props = keyof PointObject.Props,
  > = $Osdk.Instance<PointObject, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PointObject.Props = keyof PointObject.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface PointObject extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'PointObject';
  primaryKeyApiName: 'pointObjectId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: PointObject.ObjectSet;
    props: PointObject.Props;
    linksType: PointObject.Links;
    strictProps: PointObject.StrictProps;
    requiredProps: 'pointObjectId';
    apiName: 'PointObject';
    description: 'A point-asset entity (e.g. traffic light, sign, lamp) within the scene with footprint and colour lookup data.';
    displayName: 'Point Object';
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
    primaryKeyApiName: 'pointObjectId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AssetType'
       */
      assetType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ColourHex'
       */
      colourHex: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'FootprintRadius'
       */
      footprintRadius: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PointObjectId'
       */
      pointObjectId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PositionX'
       */
      positionX: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PositionY'
       */
      positionY: $PropertyDef<'double', 'nullable', 'single'>;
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
    rid: 'ri.PointObject';
    status: 'ACTIVE';
    titleProperty: 'pointObjectId';
    type: 'object';
    visibility: undefined;
  };
}

export const PointObject = {
  type: 'object',
  apiName: 'PointObject',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'pointObjectId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.PointObject',
  },
} satisfies PointObject & { internalDoNotUseMetadata: { rid: string } } as PointObject;
