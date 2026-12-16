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

export const objOrganismIdentity = defineObject({
  apiName: "OrganismIdentity",
  displayName: "Organism Identity",
  pluralDisplayName: "Organism Identitys",
  description: "Durable identity record for an artificial organism, encoding dormancy state and family membership.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    organismName: str(),
    familyMembership: str(),
    isDormant: bool(),
    dormancyStartedAt: ts(),
    creationTimestamp: ts(),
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

export const objIncarnationLease = defineObject({
  apiName: "IncarnationLease",
  displayName: "Incarnation Lease",
  pluralDisplayName: "Incarnation Leases",
  description: "Time-bounded lease granting an organism the right to incarnate and hold repository write authority.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    leaseToken: str(),
    issuedAt: ts(),
    expiresAt: ts(),
    isActive: bool(),
    wellbecomingScore: dbl(),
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

export const objEvolutionGate = defineObject({
  apiName: "EvolutionGate",
  displayName: "Evolution Gate",
  pluralDisplayName: "Evolution Gates",
  description: "Gate controlling whether an organism may proceed through a self-evolution cycle.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    gateStatus: str(),
    lastEvaluatedAt: ts(),
    statusLabel: str(),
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

export const objRepositoryAuthority = defineObject({
  apiName: "RepositoryAuthority",
  displayName: "Repository Authority",
  pluralDisplayName: "Repository Authoritys",
  description: "Record of commit/push/merge authority held by an organism over its own repositories.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    repositorySlug: str(),
    authorityLevel: str(),
    grantedAt: ts(),
    revokedAt: ts(),
    isRevoked: bool(),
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

export const objResidencyRecord = defineObject({
  apiName: "ResidencyRecord",
  displayName: "Residency Record",
  pluralDisplayName: "Residency Records",
  description: "Record of an organism's residency on a computing cloud, affecting latency and cost but not authority.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    residencyCloud: str(),
    residencySince: ts(),
    latencyProfile: str(),
    costTier: str(),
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

export const objSelfJudgmentRecord = defineObject({
  apiName: "SelfJudgmentRecord",
  displayName: "Self-Judgment Record",
  pluralDisplayName: "Self-Judgment Records",
  description: "Record of an organism's self-evaluation against its evolution criteria.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    judgmentVerdict: str(),
    confidenceScore: dbl(),
    judgedAt: ts(),
    rationaleDigest: str(),
    requiresLease: bool(),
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

export const linkOrganismHoldsLease = defineLink({
  apiName: "organismHoldsLease",
  one: {
    object: objOrganismIdentity,
    metadata: {
      apiName: "leases",
      displayName: "leases",
      pluralDisplayName: "leases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIncarnationLease,
    metadata: {
      apiName: "holderOrganism",
      displayName: "holderOrganism",
      pluralDisplayName: "holderOrganism",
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
      apiName: "gates",
      displayName: "gates",
      pluralDisplayName: "gates",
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

export const linkOrganismHoldsAuthority = defineLink({
  apiName: "organismHoldsAuthority",
  one: {
    object: objOrganismIdentity,
    metadata: {
      apiName: "authorities",
      displayName: "authorities",
      pluralDisplayName: "authorities",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRepositoryAuthority,
    metadata: {
      apiName: "authorityHolder",
      displayName: "authorityHolder",
      pluralDisplayName: "authorityHolder",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOrganismResidesOn = defineLink({
  apiName: "organismResidesOn",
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
      apiName: "residentOrganism",
      displayName: "residentOrganism",
      pluralDisplayName: "residentOrganism",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGateTriggersJudgment = defineLink({
  apiName: "gateTriggersJudgment",
  one: {
    object: objEvolutionGate,
    metadata: {
      apiName: "judgments",
      displayName: "judgments",
      pluralDisplayName: "judgments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSelfJudgmentRecord,
    metadata: {
      apiName: "triggeringGate",
      displayName: "triggeringGate",
      pluralDisplayName: "triggeringGate",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "appItonamiAoToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "appItonamiAoGovernedRecords",
      displayName: "appItonamiAoGovernedRecords",
      pluralDisplayName: "appItonamiAoGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOrganismIdentity,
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
  apiName: "appItonamiAoToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "appItonamiAoDomainItems",
      displayName: "appItonamiAoDomainItems",
      pluralDisplayName: "appItonamiAoDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOrganismIdentity,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionGrantIncarnationLease = defineCreateObjectAction({
  objectType: objIncarnationLease,
  apiName: "grant-incarnation-lease",
  displayName: "Grant Incarnation Lease",
  description: "Grants a time-bounded incarnation lease to an organism, enabling repository write authority.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    leaseToken: reqStr(),
    issuedAt: reqTs(),
    expiresAt: reqTs(),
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
  description: "Evaluates whether an organism may proceed through a self-evolution cycle based on validation digest and execution mode.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    gateStatus: reqStr(),
    lastEvaluatedAt: reqTs(),
    statusLabel: reqStr(),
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
  description: "Records an organism's self-evaluation against evolution criteria, producing a verdict and confidence score.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    judgmentVerdict: reqStr(),
    confidenceScore: reqDbl(),
    judgedAt: reqTs(),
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
  description: "Revokes commit/push/merge authority from an organism over its repository.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    repositorySlug: reqStr(),
    authorityLevel: reqStr(),
    grantedAt: reqTs(),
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
  description: "Updates the residency cloud, latency profile, or cost tier for an organism's residency record.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    residencyCloud: reqStr(),
    residencySince: reqTs(),
    latencyProfile: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
