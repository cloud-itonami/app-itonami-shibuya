export const REPO_FULL_NAME = "cloud-itonami/app-itonami-shibuya" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-shibuya-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.shibuyastreetdigitaltwin" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiShibuya" as const;
export const ONTOLOGY_DISPLAY_NAME = "Shibuya Street Digital-Twin Scene Model" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the Shibuya street digital-twin scene model covering buildings, roads, point objects, agents, and scene configuration artifacts used in the kami-genesis multi-agent simulation." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/shibuya-street-digital-twin-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ShibuyaScene": "sceneId",
  "Building": "buildingId",
  "Road": "roadId",
  "PointObject": "pointObjectId",
  "KamiAgent": "agentId",
  "SceneConfig": "configId"
} as const;
export const ACTION_BINDINGS = {
  "parse-scene-edn": {
    "objectType": "ShibuyaScene",
    "primaryKey": "sceneId"
  },
  "generate-agent-urdf": {
    "objectType": "KamiAgent",
    "primaryKey": "agentId"
  },
  "compute-road-spawn-points": {
    "objectType": "Road",
    "primaryKey": "roadId"
  },
  "validate-static-obstacle-bounds": {
    "objectType": "Building",
    "primaryKey": "buildingId"
  },
  "update-scene-config": {
    "objectType": "SceneConfig",
    "primaryKey": "configId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
