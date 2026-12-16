import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objShibuyaScene = defineObject({
  apiName: "ShibuyaScene",
  displayName: "Shibuya Scene",
  pluralDisplayName: "Shibuya Scenes",
  description: "Top-level scene artifact representing the parsed EDN scene model for the Shibuya district digital twin.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sceneName: str(),
    sourceEdnPath: str(),
    buildingCount: int(),
    roadCount: int(),
    pointObjectCount: int(),
    lastParsedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBuilding = defineObject({
  apiName: "Building",
  displayName: "Building",
  pluralDisplayName: "Buildings",
  description: "A building entity within the Shibuya scene, carrying OSM-derived geometry and static-obstacle bounds.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    osmId: str(),
    buildingType: str(),
    heightMeters: dbl(),
    footprintArea: dbl(),
    staticObstacleBounds: str(),
    isStaticObstacle: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRoad = defineObject({
  apiName: "Road",
  displayName: "Road",
  pluralDisplayName: "Roads",
  description: "A road segment within the Shibuya scene, used for spawn-point sampling and agent pathfinding.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    osmId: str(),
    roadType: str(),
    lengthMeters: dbl(),
    laneCount: int(),
    spawnPointCount: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKamiAgent = defineObject({
  apiName: "KamiAgent",
  displayName: "Kami Agent",
  pluralDisplayName: "Kami Agents",
  description: "A 4-DOF physics agent generated from the kami-genesis URDF template, positioned within the scene.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    agentType: str(),
    spawnPointIndex: int(),
    urdfPath: str(),
    jointCount: int(),
    massKg: dbl(),
    isActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSceneConfig = defineObject({
  apiName: "SceneConfig",
  displayName: "Scene Configuration",
  pluralDisplayName: "Scene Configurations",
  description: "Configuration artifact controlling scene-level parameters, validation rules, and execution mode.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    configVersion: str(),
    statusLabel: str(),
    domainRef: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPointObject = defineObject({
  apiName: "PointObject",
  displayName: "Point Object",
  pluralDisplayName: "Point Objects",
  description: "A point-asset entity (traffic light, sign, lamppost) with footprint and colour lookup data.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    osmId: str(),
    pointType: str(),
    footprintRadiusMeters: dbl(),
    colourHex: str(),
    isStaticObstacle: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkContainsBuilding = defineLink({
  apiName: "containsBuilding",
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
  manyForeignKeyProperty: "entityId",
});

export const linkContainsRoad = defineLink({
  apiName: "containsRoad",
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
  manyForeignKeyProperty: "entityId",
});

export const linkContainsPointObject = defineLink({
  apiName: "containsPointObject",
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
  manyForeignKeyProperty: "entityId",
});

export const linkSpawnedOnRoad = defineLink({
  apiName: "spawnedOnRoad",
  one: {
    object: objKamiAgent,
    metadata: {
      apiName: "spawnedAgents",
      displayName: "spawnedAgents",
      pluralDisplayName: "spawnedAgents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRoad,
    metadata: {
      apiName: "road",
      displayName: "road",
      pluralDisplayName: "road",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernedSceneConfig = defineLink({
  apiName: "governedSceneConfig",
  one: {
    object: objShibuyaScene,
    metadata: {
      apiName: "sceneConfig",
      displayName: "sceneConfig",
      pluralDisplayName: "sceneConfig",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSceneConfig,
    metadata: {
      apiName: "governedScenes",
      displayName: "governedScenes",
      pluralDisplayName: "governedScenes",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "shibuyaStreetDigitalTwinToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "shibuyaStreetDigitalTwinGovernedRecords",
      displayName: "shibuyaStreetDigitalTwinGovernedRecords",
      pluralDisplayName: "shibuyaStreetDigitalTwinGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objShibuyaScene,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "shibuyaStreetDigitalTwinToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "shibuyaStreetDigitalTwinDomainItems",
      displayName: "shibuyaStreetDigitalTwinDomainItems",
      pluralDisplayName: "shibuyaStreetDigitalTwinDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objShibuyaScene,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionParseSceneEdn = defineCreateObjectAction({
  objectType: objShibuyaScene,
  apiName: "parse-scene-edn",
  displayName: "Parse Scene EDN",
  description: "Parses a scene EDN file into a ShibuyaScene object, populating building, road, and point-object counts.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sceneName: reqStr(),
    sourceEdnPath: reqStr(),
    buildingCount: reqInt(),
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
  description: "Generates a 4-DOF agent URDF from the kami-genesis template and assigns it to the agent.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    agentType: reqStr(),
    spawnPointIndex: reqInt(),
    urdfPath: reqStr(),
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
  description: "Derives spawn points along road geometry and updates the spawn-point count on the road.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    osmId: reqStr(),
    roadType: reqStr(),
    lengthMeters: reqDbl(),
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
  description: "Computes and validates AABB static-obstacle bounds for a building, updating the bounds field.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    osmId: reqStr(),
    buildingType: reqStr(),
    heightMeters: reqDbl(),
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
  description: "Updates the scene configuration including validation digest, execution mode, and egress posture.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    configVersion: reqStr(),
    statusLabel: reqStr(),
    domainRef: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
