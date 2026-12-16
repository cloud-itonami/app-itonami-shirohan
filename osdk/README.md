<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-shirohan — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-shirohan-v1`
- **Display Name**: Shirohan Plate Engine Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `shirohanPlateEngineToRepositoryAnchor` -> `gov.RepositoryAnchor`, `shirohanPlateEngineToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 1 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `ArtworkDesign` (PK: `entityId`) — A registered vector artwork design (SVG) intended for garment decoration printing.
- `SeparationPlate` (PK: `entityId`) — A single-color separation plate derived from an artwork design for screen printing.
- `PlateJob` (PK: `entityId`) — A planned plate job that orchestrates the full separation plate generation pipeline for an artwork design.
- `GarmentMockup` (PK: `entityId`) — A visual mockup of the printed design on a garment (e.g., T-shirt) for preview purposes.
- `RasterExport` (PK: `entityId`) — A rasterized export of separation plates for production-ready output.
- `PrintFinding` (PK: `entityId`) — A diagnostic finding identified during plate planning that indicates a potential print issue.
