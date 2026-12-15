export const REPO_FULL_NAME = "cloud-itonami/app-itonami-shirohan" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-shirohan-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.shirohanplateengine" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiShirohan" as const;
export const ONTOLOGY_DISPLAY_NAME = "Shirohan Plate Engine Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the deterministic garment-print plate engine that decomposes vector artwork into white-base, knockout, and spot-color separation plates with registration and choke control." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/shirohan-plate-engine-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ArtworkDesign": "entityId",
  "PlateJob": "entityId",
  "SeparationPlate": "entityId",
  "PrintFinding": "entityId",
  "GarmentMockup": "entityId",
  "RasterExport": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "plan-plate-job": {
    "objectType": "PlateJob",
    "primaryKey": "entityId"
  },
  "verify-plate-job": {
    "objectType": "PlateJob",
    "primaryKey": "entityId"
  },
  "approve-garment-mockup": {
    "objectType": "GarmentMockup",
    "primaryKey": "entityId"
  },
  "export-raster-plate": {
    "objectType": "RasterExport",
    "primaryKey": "entityId"
  },
  "register-artwork-design": {
    "objectType": "ArtworkDesign",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
