export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-cyp" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.cypruspublicprocurementmarketentry" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Cyp" as const;
export const ONTOLOGY_DISPLAY_NAME = "Cyprus Public-Sector Market-Entry Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for an already-incorporated operator navigating public procurement and regulatory compliance in the Republic of Cyprus (ISO 3166 CYP), covering DRCOR registration, PPD e-tendering el" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/cyprus-public-procurement-market-entry-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "IncorporatedOperator": "entityId",
  "ProcurementEligibilityRecord": "eligibilityId",
  "PublicProcurementTender": "tenderId",
  "RegulatoryStandingRecord": "standingId",
  "CompliancePhase": "phaseId",
  "AuditLedgerEntry": "ledgerEntryId"
} as const;
export const ACTION_BINDINGS = {
  "verify-drcor-registration": {
    "objectType": "IncorporatedOperator",
    "primaryKey": "entityId"
  },
  "assess-self-cleaning-eligibility": {
    "objectType": "ProcurementEligibilityRecord",
    "primaryKey": "eligibilityId"
  },
  "advance-compliance-phase": {
    "objectType": "CompliancePhase",
    "primaryKey": "phaseId"
  },
  "record-regulatory-standing-snapshot": {
    "objectType": "RegulatoryStandingRecord",
    "primaryKey": "standingId"
  },
  "log-audit-ledger-event": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "ledgerEntryId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
