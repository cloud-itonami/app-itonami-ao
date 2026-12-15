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
  description: "Common governed interface for cloud-itonami/app-itonami-ao under ADR-2608130100 and ADR-0093.",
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

export const objOrganismIdentity = defineObject({
  apiName: "OrganismIdentity",
  displayName: "AO Identity",
  pluralDisplayName: "AO Identitys",
  description: "Durable identity record for an artificial organism, encoding dormancy state and family membership.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    durableId: str(),
    dormant: bool(),
    familyId: str(),
    lastDormancyTransition: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIncarnationLease = defineObject({
  apiName: "IncarnationLease",
  displayName: "Incarnation Lease",
  pluralDisplayName: "Incarnation Leases",
  description: "The lease governing a single incarnation of an AO, including wellbecoming status and succession tracking.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    leaseToken: str(),
    wellbecoming: bool(),
    successionSequence: int(),
    issuedAt: ts(),
    expiresAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEvolutionGate = defineObject({
  apiName: "EvolutionGate",
  displayName: "Evolution Gate",
  pluralDisplayName: "Evolution Gates",
  description: "Record of a self-evolution event where the AO modifies its own definition and exercises git write authority.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    gateStatus: str(),
    writeAuthorityGranted: bool(),
    definitionHash: str(),
    evaluatedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objResidencyRecord = defineObject({
  apiName: "ResidencyRecord",
  displayName: "Residency Record",
  pluralDisplayName: "Residency Records",
  description: "Tracks where an organism is resident on murakumo (kotoba computing cloud), affecting latency and cost but never authority.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    residencyNode: str(),
    resident: bool(),
    latencyProfile: str(),
    costTier: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSelfJudgmentRecord = defineObject({
  apiName: "SelfJudgmentRecord",
  displayName: "Self-Judgment Record",
  pluralDisplayName: "Self-Judgment Records",
  description: "Captures a self-judgment event performed by an AO or yakuwari, recording the evaluation outcome without requiring a lease.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    judgmentType: str(),
    outcome: str(),
    confidenceScore: dbl(),
    judgedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRepositoryAuthority = defineObject({
  apiName: "RepositoryAuthority",
  displayName: "Repository Authority",
  pluralDisplayName: "Repository Authoritys",
  description: "Encapsulates the git write authority held exclusively by an AO, including branch and merge permissions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    repositoryRef: str(),
    branchPattern: str(),
    mergeEnabled: bool(),
    grantedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkOrganismHasIdentity = defineLink({
  apiName: "organismHasIdentity",
  one: {
    object: objOrganismIdentity,
    metadata: {
      apiName: "incarnationLeases",
      displayName: "incarnationLeases",
      pluralDisplayName: "incarnationLeases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIncarnationLease,
    metadata: {
      apiName: "identityRecord",
      displayName: "identityRecord",
      pluralDisplayName: "identityRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkLeaseGatesEvolution = defineLink({
  apiName: "leaseGatesEvolution",
  one: {
    object: objIncarnationLease,
    metadata: {
      apiName: "evolutionGates",
      displayName: "evolutionGates",
      pluralDisplayName: "evolutionGates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEvolutionGate,
    metadata: {
      apiName: "gatingLease",
      displayName: "gatingLease",
      pluralDisplayName: "gatingLease",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkIdentityResidesOn = defineLink({
  apiName: "identityResidesOn",
  one: {
    object: objOrganismIdentity,
    metadata: {
      apiName: "residencyRecords",
      displayName: "residencyRecords",
      pluralDisplayName: "residencyRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objResidencyRecord,
    metadata: {
      apiName: "identityRecord",
      displayName: "identityRecord",
      pluralDisplayName: "identityRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkIdentitySubjectToJudgment = defineLink({
  apiName: "identitySubjectToJudgment",
  one: {
    object: objOrganismIdentity,
    metadata: {
      apiName: "judgmentRecords",
      displayName: "judgmentRecords",
      pluralDisplayName: "judgmentRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSelfJudgmentRecord,
    metadata: {
      apiName: "judgedIdentity",
      displayName: "judgedIdentity",
      pluralDisplayName: "judgedIdentity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkLeaseHoldsAuthority = defineLink({
  apiName: "leaseHoldsAuthority",
  one: {
    object: objIncarnationLease,
    metadata: {
      apiName: "authorityRecords",
      displayName: "authorityRecords",
      pluralDisplayName: "authorityRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRepositoryAuthority,
    metadata: {
      apiName: "holdingLease",
      displayName: "holdingLease",
      pluralDisplayName: "holdingLease",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionGrantIncarnationLease = defineCreateObjectAction({
  objectType: objIncarnationLease,
  apiName: "grant-incarnation-lease",
  displayName: "Grant Incarnation Lease",
  description: "Issues a new incarnation lease to an AO, establishing wellbecoming eligibility and succession position.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    leaseToken: reqStr(),
    wellbecoming: reqBool(),
    successionSequence: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEvaluateEvolutionGate = defineCreateObjectAction({
  objectType: objEvolutionGate,
  apiName: "evaluate-evolution-gate",
  displayName: "Evaluate Evolution Gate",
  description: "Assesses whether a self-evolution proposal passes the gate and may receive git write authority.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    gateStatus: reqStr(),
    writeAuthorityGranted: reqBool(),
    definitionHash: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRevokeRepositoryAuthority = defineCreateObjectAction({
  objectType: objRepositoryAuthority,
  apiName: "revoke-repository-authority",
  displayName: "Revoke Repository Authority",
  description: "Withdraws git write authority from an AO's repository access, typically upon lease expiry or dormancy.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    repositoryRef: reqStr(),
    branchPattern: reqStr(),
    mergeEnabled: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordSelfJudgment = defineCreateObjectAction({
  objectType: objSelfJudgmentRecord,
  apiName: "record-self-judgment",
  displayName: "Record Self-Judgment",
  description: "Logs a self-judgment event for an AO or yakuwari, capturing outcome and confidence without requiring a lease.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    judgmentType: reqStr(),
    outcome: reqStr(),
    confidenceScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateResidencyProfile = defineCreateObjectAction({
  objectType: objResidencyRecord,
  apiName: "update-residency-profile",
  displayName: "Update Residency Profile",
  description: "Updates the residency node, latency profile, and cost tier for an organism on murakumo.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    residencyNode: reqStr(),
    resident: reqBool(),
    latencyProfile: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
