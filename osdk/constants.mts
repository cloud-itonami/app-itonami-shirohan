export const REPO_FULL_NAME = "cloud-itonami/app-itonami-shirohan" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-shirohan-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.shirohanplateengine" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiShirohan" as const;
export const ONTOLOGY_DISPLAY_NAME = "Shirohan Plate Engine Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the deterministic garment-print plate engine that transforms vector artwork designs into separation plates, mockups, and raster exports for screen printing." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "shirohanPlateEngineToRepositoryAnchor",
    "fromObject": "ArtworkDesign",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "shirohanPlateEngineToCanonicalParent",
    "fromObject": "ArtworkDesign",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 1 as const;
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
  "SeparationPlate": "entityId",
  "PlateJob": "entityId",
  "GarmentMockup": "entityId",
  "RasterExport": "entityId",
  "PrintFinding": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-artwork-design": {
    "objectType": "ArtworkDesign",
    "primaryKey": "entityId"
  },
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
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
