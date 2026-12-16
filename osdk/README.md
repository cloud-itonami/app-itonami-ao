<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-ao — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-ao-v1`
- **Display Name**: Artificial Organism Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `appItonamiAoToRepositoryAnchor` -> `gov.RepositoryAnchor`, `appItonamiAoToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `OrganismIdentity` (PK: `entityId`) — Durable identity record for an artificial organism, encoding dormancy state and family membership.
- `IncarnationLease` (PK: `entityId`) — Time-bounded lease granting an organism the right to incarnate and hold repository write authority.
- `EvolutionGate` (PK: `entityId`) — Gate controlling whether an organism may proceed through a self-evolution cycle.
- `RepositoryAuthority` (PK: `entityId`) — Record of commit/push/merge authority held by an organism over its own repositories.
- `ResidencyRecord` (PK: `entityId`) — Record of an organism's residency on a computing cloud, affecting latency and cost but not authority.
- `SelfJudgmentRecord` (PK: `entityId`) — Record of an organism's self-evaluation against its evolution criteria.
