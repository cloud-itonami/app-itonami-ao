export const REPO_FULL_NAME = "cloud-itonami/app-itonami-ao" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-ao-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.appitonamiao" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiAo" as const;
export const ONTOLOGY_DISPLAY_NAME = "Artificial Organism Ontology" as const;
export const ONTOLOGY_SUMMARY = "Models the portable artificial-organism lifecycle — identity, incarnation leases, evolution gates, self-judgment, and repository authority — for the itonami AO platform." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "appItonamiAoToRepositoryAnchor",
    "fromObject": "OrganismIdentity",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "appItonamiAoToCanonicalParent",
    "fromObject": "OrganismIdentity",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 3 as const;
export const SDK_PACKAGE_NAME = "@itonami/app-itonami-ao-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "OrganismIdentity": "entityId",
  "IncarnationLease": "entityId",
  "EvolutionGate": "entityId",
  "RepositoryAuthority": "entityId",
  "ResidencyRecord": "entityId",
  "SelfJudgmentRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "grant-incarnation-lease": {
    "objectType": "IncarnationLease",
    "primaryKey": "entityId"
  },
  "evaluate-evolution-gate": {
    "objectType": "EvolutionGate",
    "primaryKey": "entityId"
  },
  "record-self-judgment": {
    "objectType": "SelfJudgmentRecord",
    "primaryKey": "entityId"
  },
  "revoke-repository-authority": {
    "objectType": "RepositoryAuthority",
    "primaryKey": "entityId"
  },
  "update-residency-profile": {
    "objectType": "ResidencyRecord",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
