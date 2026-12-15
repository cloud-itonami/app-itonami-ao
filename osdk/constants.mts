export const REPO_FULL_NAME = "cloud-itonami/app-itonami-ao" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-ao-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.aoportableorganism" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiAo" as const;
export const ONTOLOGY_DISPLAY_NAME = "Artificial Organism Ontology" as const;
export const ONTOLOGY_SUMMARY = "Models the portable artificial-organism lifecycle — identity, lineage, evolution, and residency — as extracted from kotoba-lang/tamaki into a standalone model library." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/ao-portable-organism-osdk/1" as const;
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
  "ResidencyRecord": "entityId",
  "SelfJudgmentRecord": "entityId",
  "RepositoryAuthority": "entityId"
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
  "revoke-repository-authority": {
    "objectType": "RepositoryAuthority",
    "primaryKey": "entityId"
  },
  "record-self-judgment": {
    "objectType": "SelfJudgmentRecord",
    "primaryKey": "entityId"
  },
  "update-residency-profile": {
    "objectType": "ResidencyRecord",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
