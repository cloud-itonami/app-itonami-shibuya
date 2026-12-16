export const REPO_FULL_NAME = "cloud-itonami/app-itonami-shibuya" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-shibuya-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.shibuyastreetdigitaltwin" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiShibuya" as const;
export const ONTOLOGY_DISPLAY_NAME = "Shibuya Street Digital-Twin Scene Model" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the Shibuya street digital-twin scene model covering buildings, roads, point objects, agents, scene configuration, and derived geometry artifacts." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "shibuyaStreetDigitalTwinToRepositoryAnchor",
    "fromObject": "ShibuyaScene",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "shibuyaStreetDigitalTwinToCanonicalParent",
    "fromObject": "ShibuyaScene",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 2 as const;
export const SDK_PACKAGE_NAME = "@itonami/shibuya-street-digital-twin-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ShibuyaScene": "entityId",
  "Building": "entityId",
  "Road": "entityId",
  "KamiAgent": "entityId",
  "SceneConfig": "entityId",
  "PointObject": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "parse-scene-edn": {
    "objectType": "ShibuyaScene",
    "primaryKey": "entityId"
  },
  "generate-agent-urdf": {
    "objectType": "KamiAgent",
    "primaryKey": "entityId"
  },
  "compute-road-spawn-points": {
    "objectType": "Road",
    "primaryKey": "entityId"
  },
  "validate-static-obstacle-bounds": {
    "objectType": "Building",
    "primaryKey": "entityId"
  },
  "update-scene-config": {
    "objectType": "SceneConfig",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
