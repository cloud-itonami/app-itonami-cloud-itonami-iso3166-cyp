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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-cyp under ADR-2608130100 and ADR-0093.",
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

export const objIncorporatedOperator = defineObject({
  apiName: "IncorporatedOperator",
  displayName: "Incorporated Operator",
  pluralDisplayName: "Incorporated Operators",
  description: "An entity already incorporated in Cyprus under the Companies Law (Cap. 113) and registered with DRCOR, eligible to pursue public-sector contracts.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    drcorRegistrationNumber: str(),
    legalName: str(),
    incorporationDate: ts(),
    taxRegistrationNumber: str(),
    vatNumber: str(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcurementEligibilityRecord = defineObject({
  apiName: "ProcurementEligibilityRecord",
  displayName: "Procurement Eligibility Record",
  pluralDisplayName: "Procurement Eligibility Records",
  description: "Assessment record determining whether an operator qualifies to participate in public procurement under N.73(I)/2016, including Article 57(6)-(7) self-cleaning eligibility.",
  primaryKeyPropertyApiName: "eligibilityId",
  titlePropertyApiName: "eligibilityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    eligibilityId: str(),
    operatorEntityId: str(),
    eligibilityStatus: str(),
    selfCleaningApplied: bool(),
    selfCleaningDate: ts(),
    exclusionGroundsCleared: int(),
    lastAssessedAt: ts(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPublicProcurementTender = defineObject({
  apiName: "PublicProcurementTender",
  displayName: "Public Procurement Tender",
  pluralDisplayName: "Public Procurement Tenders",
  description: "A public-sector tender published on the e-PPS (eprocurement.gov.cy) portal by the Public Procurement Directorate (PPD) of the Treasury of the Republic of Cyprus.",
  primaryKeyPropertyApiName: "tenderId",
  titlePropertyApiName: "tenderId",
  implementsInterfaces: interfaceMapping,
  properties: {
    tenderId: str(),
    tenderTitle: str(),
    issuingAuthority: str(),
    publicationDate: ts(),
    submissionDeadline: ts(),
    estimatedContractValue: dbl(),
    procedureType: str(),
    eligibilityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegulatoryStandingRecord = defineObject({
  apiName: "RegulatoryStandingRecord",
  displayName: "Regulatory Standing Record",
  pluralDisplayName: "Regulatory Standing Records",
  description: "Snapshot of an operator's regulatory standing across DRCOR, Tax Department, and PPD registries at a given point in time.",
  primaryKeyPropertyApiName: "standingId",
  titlePropertyApiName: "standingId",
  implementsInterfaces: interfaceMapping,
  properties: {
    standingId: str(),
    operatorEntityId: str(),
    drcorStanding: str(),
    taxStanding: str(),
    socialSecurityStanding: str(),
    snapshotDate: ts(),
    hasOutstandingFilings: bool(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCompliancePhase = defineObject({
  apiName: "CompliancePhase",
  displayName: "Compliance Phase",
  pluralDisplayName: "Compliance Phases",
  description: "A defined phase in the market-entry compliance workflow for an operator entering Cyprus public procurement, tracked through the phase state machine.",
  primaryKeyPropertyApiName: "phaseId",
  titlePropertyApiName: "phaseId",
  implementsInterfaces: interfaceMapping,
  properties: {
    phaseId: str(),
    phaseName: str(),
    phaseStatus: str(),
    startedAt: ts(),
    completedAt: ts(),
    governorApprovalRequired: bool(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "Immutable audit record of a compliance-relevant event in the operator's market-entry journey, supporting transparency and accountability.",
  primaryKeyPropertyApiName: "ledgerEntryId",
  titlePropertyApiName: "ledgerEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ledgerEntryId: str(),
    eventType: str(),
    eventTimestamp: ts(),
    actorId: str(),
    payloadHash: str(),
    relatedEntityId: str(),
    phaseId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkOperatorEligibilityAssessment = defineLink({
  apiName: "operatorEligibilityAssessment",
  one: {
    object: objIncorporatedOperator,
    metadata: {
      apiName: "eligibilityRecords",
      displayName: "eligibilityRecords",
      pluralDisplayName: "eligibilityRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementEligibilityRecord,
    metadata: {
      apiName: "assessedOperator",
      displayName: "assessedOperator",
      pluralDisplayName: "assessedOperator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOperatorRegulatoryStanding = defineLink({
  apiName: "operatorRegulatoryStanding",
  one: {
    object: objIncorporatedOperator,
    metadata: {
      apiName: "standingRecords",
      displayName: "standingRecords",
      pluralDisplayName: "standingRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegulatoryStandingRecord,
    metadata: {
      apiName: "standingOperator",
      displayName: "standingOperator",
      pluralDisplayName: "standingOperator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOperatorPhaseProgression = defineLink({
  apiName: "operatorPhaseProgression",
  one: {
    object: objIncorporatedOperator,
    metadata: {
      apiName: "compliancePhases",
      displayName: "compliancePhases",
      pluralDisplayName: "compliancePhases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCompliancePhase,
    metadata: {
      apiName: "phaseOperator",
      displayName: "phaseOperator",
      pluralDisplayName: "phaseOperator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTenderEligibilityCheck = defineLink({
  apiName: "tenderEligibilityCheck",
  one: {
    object: objProcurementEligibilityRecord,
    metadata: {
      apiName: "targetedTenders",
      displayName: "targetedTenders",
      pluralDisplayName: "targetedTenders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPublicProcurementTender,
    metadata: {
      apiName: "checkedByEligibility",
      displayName: "checkedByEligibility",
      pluralDisplayName: "checkedByEligibility",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "eligibilityId",
});

export const linkPhaseAuditTrail = defineLink({
  apiName: "phaseAuditTrail",
  one: {
    object: objCompliancePhase,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "loggedPhase",
      displayName: "loggedPhase",
      pluralDisplayName: "loggedPhase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "phaseId",
});

export const actionVerifyDrcorRegistration = defineCreateObjectAction({
  objectType: objIncorporatedOperator,
  apiName: "verify-drcor-registration",
  displayName: "Verify DRCOR Registration",
  description: "Query DRCOR to confirm the operator's active registration status under Cap. 113 and update the isActive property.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    drcorRegistrationNumber: reqStr(),
    legalName: reqStr(),
    incorporationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssessSelfCleaningEligibility = defineCreateObjectAction({
  objectType: objProcurementEligibilityRecord,
  apiName: "assess-self-cleaning-eligibility",
  displayName: "Assess Self-Cleaning Eligibility",
  description: "Evaluate whether the operator qualifies for Article 57(6)-(7) self-cleaning under N.73(I)/2016 and update eligibility status.",
  status: "active",
  parameterConfiguration: {
    eligibilityId: reqStr(),
    operatorEntityId: reqStr(),
    eligibilityStatus: reqStr(),
    selfCleaningApplied: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceCompliancePhase = defineCreateObjectAction({
  objectType: objCompliancePhase,
  apiName: "advance-compliance-phase",
  displayName: "Advance Compliance Phase",
  description: "Transition the compliance phase to the next state, enforcing governor approval gates where required.",
  status: "active",
  parameterConfiguration: {
    phaseId: reqStr(),
    phaseName: reqStr(),
    phaseStatus: reqStr(),
    startedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordRegulatoryStandingSnapshot = defineCreateObjectAction({
  objectType: objRegulatoryStandingRecord,
  apiName: "record-regulatory-standing-snapshot",
  displayName: "Record Regulatory Standing Snapshot",
  description: "Capture a point-in-time snapshot of the operator's standing across DRCOR, Tax Department, and social insurance registries.",
  status: "active",
  parameterConfiguration: {
    standingId: reqStr(),
    operatorEntityId: reqStr(),
    drcorStanding: reqStr(),
    taxStanding: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogAuditLedgerEvent = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "log-audit-ledger-event",
  displayName: "Log Audit Ledger Event",
  description: "Append an immutable, hash-verified entry to the audit ledger for a compliance-relevant event.",
  status: "active",
  parameterConfiguration: {
    ledgerEntryId: reqStr(),
    eventType: reqStr(),
    eventTimestamp: reqTs(),
    actorId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
