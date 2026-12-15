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
  description: "Common governed interface for cloud-itonami/app-itonami-shirohan under ADR-2608130100 and ADR-0093.",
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

export const objArtworkDesign = defineObject({
  apiName: "ArtworkDesign",
  displayName: "Artwork Design (Zuan)",
  pluralDisplayName: "Artwork Design (Zuan)s",
  description: "A vector artwork source file (SVG or similar) that serves as the input for plate generation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceFormat: str(),
    colorCount: int(),
    printWidthMm: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPlateJob = defineObject({
  apiName: "PlateJob",
  displayName: "Plate Job (Han)",
  pluralDisplayName: "Plate Job (Han)s",
  description: "A planning job that orchestrates the decomposition of an artwork into separable plates.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    chokeMm: dbl(),
    status: str(),
    findingCount: int(),
    generatedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSeparationPlate = defineObject({
  apiName: "SeparationPlate",
  displayName: "Separation Plate (Han-ban)",
  pluralDisplayName: "Separation Plate (Han-ban)s",
  description: "An individual output plate (white base, knockout, or spot-color) derived from a plate job.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    plateLabel: str(),
    plateIndex: int(),
    outputFilename: str(),
    isWhiteBase: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPrintFinding = defineObject({
  apiName: "PrintFinding",
  displayName: "Print Finding (Hatto)",
  pluralDisplayName: "Print Finding (Hatto)s",
  description: "A pre-print issue or warning detected during plate generation that should be resolved before printing.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    severity: str(),
    message: str(),
    relatedPlateIndex: int(),
    detectedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGarmentMockup = defineObject({
  apiName: "GarmentMockup",
  displayName: "Garment Mockup (Zasso)",
  pluralDisplayName: "Garment Mockup (Zasso)s",
  description: "A visual mockup of the printed design on a garment (T-shirt, etc.) for preview purposes.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    garmentType: str(),
    mockupWidthPx: int(),
    isApproved: bool(),
    renderedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRasterExport = defineObject({
  apiName: "RasterExport",
  displayName: "Raster Export (Rastera)",
  pluralDisplayName: "Raster Export (Rastera)s",
  description: "A rasterized bitmap export of a plate or artwork for downstream raster processing or proofing.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    dpi: int(),
    outputFormat: str(),
    pixelWidth: int(),
    exportedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkArtworkDesignHasPlateJob = defineLink({
  apiName: "artworkDesignHasPlateJob",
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
      apiName: "sourceArtwork",
      displayName: "sourceArtwork",
      pluralDisplayName: "sourceArtwork",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPlateJobContainsSeparationPlate = defineLink({
  apiName: "plateJobContainsSeparationPlate",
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

export const linkPlateJobHasPrintFinding = defineLink({
  apiName: "plateJobHasPrintFinding",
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
      apiName: "parentJob",
      displayName: "parentJob",
      pluralDisplayName: "parentJob",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSeparationPlateHasRasterExport = defineLink({
  apiName: "separationPlateHasRasterExport",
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

export const linkArtworkDesignHasGarmentMockup = defineLink({
  apiName: "artworkDesignHasGarmentMockup",
  one: {
    object: objArtworkDesign,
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
      apiName: "sourceArtwork",
      displayName: "sourceArtwork",
      pluralDisplayName: "sourceArtwork",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionPlanPlateJob = defineCreateObjectAction({
  objectType: objPlateJob,
  apiName: "plan-plate-job",
  displayName: "Plan Plate Job",
  description: "Initiates a new plate job by decomposing the source artwork into white-base, knockout, and spot-color plates with choke and registration parameters.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    chokeMm: reqDbl(),
    status: reqStr(),
    findingCount: reqInt(),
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
  description: "Runs deterministic verification checks on a completed plate job to confirm all findings are resolved and plates are print-ready.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    chokeMm: reqDbl(),
    status: reqStr(),
    findingCount: reqInt(),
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
  description: "Marks a garment mockup as approved for production use.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    garmentType: reqStr(),
    mockupWidthPx: reqInt(),
    isApproved: reqBool(),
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
  description: "Generates a rasterized bitmap export of a separation plate at the specified DPI for proofing or downstream processing.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    dpi: reqInt(),
    outputFormat: reqStr(),
    pixelWidth: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterArtworkDesign = defineCreateObjectAction({
  objectType: objArtworkDesign,
  apiName: "register-artwork-design",
  displayName: "Register Artwork Design",
  description: "Registers a new vector artwork source file into the ontology for plate generation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceFormat: reqStr(),
    colorCount: reqInt(),
    printWidthMm: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
