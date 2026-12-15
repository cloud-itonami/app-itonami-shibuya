import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-shibuya under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objShibuyaScene = defineObject({
  apiName: "ShibuyaScene",
  displayName: "Shibuya Scene",
  pluralDisplayName: "Shibuya Scenes",
  description: "Top-level scene artifact representing the parsed digital-twin environment for the Shibuya district, containing buildings, roads, and point objects.",
  primaryKeyPropertyApiName: "sceneId",
  titlePropertyApiName: "sceneId",
  implementsInterfaces: interfaceMapping,
  properties: {
    sceneId: str(),
    sceneName: str(),
    isicRev5Code: str(),
    blueprintId: str(),
    configId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBuilding = defineObject({
  apiName: "Building",
  displayName: "Building",
  pluralDisplayName: "Buildings",
  description: "A building entity within the Shibuya scene, derived from OSM city mesh data with static-obstacle bounds.",
  primaryKeyPropertyApiName: "buildingId",
  titlePropertyApiName: "buildingId",
  implementsInterfaces: interfaceMapping,
  properties: {
    buildingId: str(),
    name: str(),
    centreX: dbl(),
    centreY: dbl(),
    obstacleMinX: dbl(),
    obstacleMinY: dbl(),
    obstacleMaxX: dbl(),
    sceneId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRoad = defineObject({
  apiName: "Road",
  displayName: "Road",
  pluralDisplayName: "Roads",
  description: "A road segment within the Shibuya scene mesh, used for road-sampled agent spawn points.",
  primaryKeyPropertyApiName: "roadId",
  titlePropertyApiName: "roadId",
  implementsInterfaces: interfaceMapping,
  properties: {
    roadId: str(),
    name: str(),
    lengthMeters: dbl(),
    laneCount: int(),
    speedLimitKph: dbl(),
    sceneId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPointObject = defineObject({
  apiName: "PointObject",
  displayName: "Point Object",
  pluralDisplayName: "Point Objects",
  description: "A point-asset entity (e.g. traffic light, sign, lamp) within the scene with footprint and colour lookup data.",
  primaryKeyPropertyApiName: "pointObjectId",
  titlePropertyApiName: "pointObjectId",
  implementsInterfaces: interfaceMapping,
  properties: {
    pointObjectId: str(),
    assetType: str(),
    positionX: dbl(),
    positionY: dbl(),
    footprintRadius: dbl(),
    colourHex: str(),
    sceneId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKamiAgent = defineObject({
  apiName: "KamiAgent",
  displayName: "Kami Agent",
  pluralDisplayName: "Kami Agents",
  description: "A 4-DOF multi-agent entity in the kami-genesis full-physics simulation, with URDF-generated kinematic structure.",
  primaryKeyPropertyApiName: "agentId",
  titlePropertyApiName: "agentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    agentId: str(),
    agentType: str(),
    spawnRoadId: str(),
    dofCount: int(),
    massKg: dbl(),
    isActive: bool(),
    roadId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSceneConfig = defineObject({
  apiName: "SceneConfig",
  displayName: "Scene Configuration",
  pluralDisplayName: "Scene Configurations",
  description: "EDN configuration artifact that defines scene parameters, agent counts, and physics stepping settings for a simulation run.",
  primaryKeyPropertyApiName: "configId",
  titlePropertyApiName: "configId",
  implementsInterfaces: interfaceMapping,
  properties: {
    configId: str(),
    configName: str(),
    maxAgents: int(),
    physicsStepHz: dbl(),
    spawnDensity: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSceneContainsBuilding = defineLink({
  apiName: "sceneContainsBuilding",
  one: {
    object: objShibuyaScene,
    metadata: {
      apiName: "buildings",
      displayName: "buildings",
      pluralDisplayName: "buildings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBuilding,
    metadata: {
      apiName: "scene",
      displayName: "scene",
      pluralDisplayName: "scene",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "sceneId",
});

export const linkSceneContainsRoad = defineLink({
  apiName: "sceneContainsRoad",
  one: {
    object: objShibuyaScene,
    metadata: {
      apiName: "roads",
      displayName: "roads",
      pluralDisplayName: "roads",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRoad,
    metadata: {
      apiName: "scene",
      displayName: "scene",
      pluralDisplayName: "scene",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "sceneId",
});

export const linkSceneContainsPointObject = defineLink({
  apiName: "sceneContainsPointObject",
  one: {
    object: objShibuyaScene,
    metadata: {
      apiName: "pointObjects",
      displayName: "pointObjects",
      pluralDisplayName: "pointObjects",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPointObject,
    metadata: {
      apiName: "scene",
      displayName: "scene",
      pluralDisplayName: "scene",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "sceneId",
});

export const linkRoadSpawnPointForAgent = defineLink({
  apiName: "roadSpawnPointForAgent",
  one: {
    object: objRoad,
    metadata: {
      apiName: "spawnedAgents",
      displayName: "spawnedAgents",
      pluralDisplayName: "spawnedAgents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKamiAgent,
    metadata: {
      apiName: "spawnRoad",
      displayName: "spawnRoad",
      pluralDisplayName: "spawnRoad",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "roadId",
});

export const linkSceneConfiguresScene = defineLink({
  apiName: "sceneConfiguresScene",
  one: {
    object: objSceneConfig,
    metadata: {
      apiName: "configuredScenes",
      displayName: "configuredScenes",
      pluralDisplayName: "configuredScenes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objShibuyaScene,
    metadata: {
      apiName: "config",
      displayName: "config",
      pluralDisplayName: "config",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "configId",
});

export const actionParseSceneEdn = defineCreateObjectAction({
  objectType: objShibuyaScene,
  apiName: "parse-scene-edn",
  displayName: "Parse Scene EDN",
  description: "Parse a scene EDN file from the resources directory into a ShibuyaScene object, extracting buildings, roads, and point objects.",
  status: "active",
  parameterConfiguration: {
    sceneId: reqStr(),
    sceneName: reqStr(),
    isicRev5Code: reqStr(),
    blueprintId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGenerateAgentUrdf = defineCreateObjectAction({
  objectType: objKamiAgent,
  apiName: "generate-agent-urdf",
  displayName: "Generate Agent URDF",
  description: "Generate a 4-DOF URDF kinematic structure for a KamiAgent based on its agent type and mass properties.",
  status: "active",
  parameterConfiguration: {
    agentId: reqStr(),
    agentType: reqStr(),
    spawnRoadId: reqStr(),
    dofCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionComputeRoadSpawnPoints = defineCreateObjectAction({
  objectType: objRoad,
  apiName: "compute-road-spawn-points",
  displayName: "Compute Road Spawn Points",
  description: "Derive road-sampled spawn points along a Road segment for agent placement during simulation initialization.",
  status: "active",
  parameterConfiguration: {
    roadId: reqStr(),
    name: reqStr(),
    lengthMeters: reqDbl(),
    laneCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionValidateStaticObstacleBounds = defineCreateObjectAction({
  objectType: objBuilding,
  apiName: "validate-static-obstacle-bounds",
  displayName: "Validate Static Obstacle Bounds",
  description: "Validate that a Building's static-obstacle bounding box is consistent with its centre coordinates and does not overlap adjacent roads.",
  status: "active",
  parameterConfiguration: {
    buildingId: reqStr(),
    name: reqStr(),
    centreX: reqDbl(),
    centreY: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateSceneConfig = defineCreateObjectAction({
  objectType: objSceneConfig,
  apiName: "update-scene-config",
  displayName: "Update Scene Configuration",
  description: "Update physics stepping parameters, agent limits, or spawn density on a SceneConfig artifact.",
  status: "active",
  parameterConfiguration: {
    configId: reqStr(),
    configName: reqStr(),
    maxAgents: reqInt(),
    physicsStepHz: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
