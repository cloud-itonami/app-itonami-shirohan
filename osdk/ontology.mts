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

export const objArtworkDesign = defineObject({
  apiName: "ArtworkDesign",
  displayName: "Artwork Design",
  pluralDisplayName: "Artwork Designs",
  description: "A registered vector artwork design (SVG) intended for garment decoration printing.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    designName: str(),
    sourceFormat: str(),
    registeredAt: ts(),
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

export const objSeparationPlate = defineObject({
  apiName: "SeparationPlate",
  displayName: "Separation Plate",
  pluralDisplayName: "Separation Plates",
  description: "A single-color separation plate derived from an artwork design for screen printing.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    plateLabel: str(),
    plateIndex: int(),
    inkColorHex: str(),
    isWhiteBase: bool(),
    generatedAt: ts(),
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

export const objPlateJob = defineObject({
  apiName: "PlateJob",
  displayName: "Plate Job",
  pluralDisplayName: "Plate Jobs",
  description: "A planned plate job that orchestrates the full separation plate generation pipeline for an artwork design.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    chokeMm: dbl(),
    printWidthMm: dbl(),
    status: str(),
    plannedAt: ts(),
    isVerified: bool(),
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

export const objGarmentMockup = defineObject({
  apiName: "GarmentMockup",
  displayName: "Garment Mockup",
  pluralDisplayName: "Garment Mockups",
  description: "A visual mockup of the printed design on a garment (e.g., T-shirt) for preview purposes.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    garmentType: str(),
    mockupFilePath: str(),
    generatedAt: ts(),
    isApproved: bool(),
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

export const objRasterExport = defineObject({
  apiName: "RasterExport",
  displayName: "Raster Export",
  pluralDisplayName: "Raster Exports",
  description: "A rasterized export of separation plates for production-ready output.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    exportFormat: str(),
    dpi: int(),
    exportedAt: ts(),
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

export const objPrintFinding = defineObject({
  apiName: "PrintFinding",
  displayName: "Print Finding",
  pluralDisplayName: "Print Findings",
  description: "A diagnostic finding identified during plate planning that indicates a potential print issue.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    findingLabel: str(),
    severity: str(),
    detectedAt: ts(),
    isResolved: bool(),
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

export const linkDesignHasPlateJob = defineLink({
  apiName: "designHasPlateJob",
  one: {
    object: objArtworkDesign,
    metadata: {
      apiName: "plateJobs",
      displayName: "plateJobs",
      pluralDisplayName: "plateJobs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPlateJob,
    metadata: {
      apiName: "sourceDesign",
      displayName: "sourceDesign",
      pluralDisplayName: "sourceDesign",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPlateJobContainsPlate = defineLink({
  apiName: "plateJobContainsPlate",
  one: {
    object: objPlateJob,
    metadata: {
      apiName: "plates",
      displayName: "plates",
      pluralDisplayName: "plates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSeparationPlate,
    metadata: {
      apiName: "parentJob",
      displayName: "parentJob",
      pluralDisplayName: "parentJob",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPlateJobHasFinding = defineLink({
  apiName: "plateJobHasFinding",
  one: {
    object: objPlateJob,
    metadata: {
      apiName: "findings",
      displayName: "findings",
      pluralDisplayName: "findings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPrintFinding,
    metadata: {
      apiName: "sourceJob",
      displayName: "sourceJob",
      pluralDisplayName: "sourceJob",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPlateJobHasMockup = defineLink({
  apiName: "plateJobHasMockup",
  one: {
    object: objPlateJob,
    metadata: {
      apiName: "mockups",
      displayName: "mockups",
      pluralDisplayName: "mockups",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGarmentMockup,
    metadata: {
      apiName: "sourceJob",
      displayName: "sourceJob",
      pluralDisplayName: "sourceJob",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPlateHasRasterExport = defineLink({
  apiName: "plateHasRasterExport",
  one: {
    object: objSeparationPlate,
    metadata: {
      apiName: "rasterExports",
      displayName: "rasterExports",
      pluralDisplayName: "rasterExports",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRasterExport,
    metadata: {
      apiName: "sourcePlate",
      displayName: "sourcePlate",
      pluralDisplayName: "sourcePlate",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "shirohanPlateEngineToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "shirohanPlateEngineGovernedRecords",
      displayName: "shirohanPlateEngineGovernedRecords",
      pluralDisplayName: "shirohanPlateEngineGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objArtworkDesign,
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
  apiName: "shirohanPlateEngineToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "shirohanPlateEngineDomainItems",
      displayName: "shirohanPlateEngineDomainItems",
      pluralDisplayName: "shirohanPlateEngineDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objArtworkDesign,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterArtworkDesign = defineCreateObjectAction({
  objectType: objArtworkDesign,
  apiName: "register-artwork-design",
  displayName: "Register Artwork Design",
  description: "Registers a new vector artwork design into the ontology for plate planning.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    designName: reqStr(),
    sourceFormat: reqStr(),
    registeredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPlanPlateJob = defineCreateObjectAction({
  objectType: objPlateJob,
  apiName: "plan-plate-job",
  displayName: "Plan Plate Job",
  description: "Initiates deterministic plate separation planning for an artwork design with choke and print-width parameters.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    chokeMm: reqDbl(),
    printWidthMm: reqDbl(),
    status: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyPlateJob = defineCreateObjectAction({
  objectType: objPlateJob,
  apiName: "verify-plate-job",
  displayName: "Verify Plate Job",
  description: "Runs validation checks on a planned plate job to confirm print-readiness.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    chokeMm: reqDbl(),
    printWidthMm: reqDbl(),
    status: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveGarmentMockup = defineCreateObjectAction({
  objectType: objGarmentMockup,
  apiName: "approve-garment-mockup",
  displayName: "Approve Garment Mockup",
  description: "Approves a generated garment mockup for production use.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    garmentType: reqStr(),
    mockupFilePath: reqStr(),
    generatedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionExportRasterPlate = defineCreateObjectAction({
  objectType: objRasterExport,
  apiName: "export-raster-plate",
  displayName: "Export Raster Plate",
  description: "Produces a rasterized export of a separation plate at the specified DPI and format.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    exportFormat: reqStr(),
    dpi: reqInt(),
    exportedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
