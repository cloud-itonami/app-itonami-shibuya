<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-shibuya — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-shibuya-v1`
- **Display Name**: Shibuya Street Digital-Twin Scene Model
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `shibuyaStreetDigitalTwinToRepositoryAnchor` -> `gov.RepositoryAnchor`, `shibuyaStreetDigitalTwinToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `ShibuyaScene` (PK: `entityId`) — Top-level scene artifact representing the parsed EDN scene model for the Shibuya district digital twin.
- `Building` (PK: `entityId`) — A building entity within the Shibuya scene, carrying OSM-derived geometry and static-obstacle bounds.
- `Road` (PK: `entityId`) — A road segment within the Shibuya scene, used for spawn-point sampling and agent pathfinding.
- `KamiAgent` (PK: `entityId`) — A 4-DOF physics agent generated from the kami-genesis URDF template, positioned within the scene.
- `SceneConfig` (PK: `entityId`) — Configuration artifact controlling scene-level parameters, validation rules, and execution mode.
- `PointObject` (PK: `entityId`) — A point-asset entity (traffic light, sign, lamppost) with footprint and colour lookup data.
