export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-3313" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-331-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.accountingsupportpractice" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco3313" as const;
export const ONTOLOGY_DISPLAY_NAME = "Accounting Support Practice Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for an independent accounting support practice where a document intake robot manages transaction records under a governor-gated actor pipeline." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/accounting-support-practice-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "TransactionRecord": "entityId",
  "SourceDocument": "entityId",
  "LedgerEntry": "entityId",
  "GovernorDecision": "entityId",
  "ActorRun": "entityId",
  "PracticeProfile": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "intake-source-document": {
    "objectType": "SourceDocument",
    "primaryKey": "entityId"
  },
  "commit-ledger-entry": {
    "objectType": "LedgerEntry",
    "primaryKey": "entityId"
  },
  "escalate-actor-run": {
    "objectType": "ActorRun",
    "primaryKey": "entityId"
  },
  "reconcile-transaction-record": {
    "objectType": "TransactionRecord",
    "primaryKey": "entityId"
  },
  "activate-practice-profile": {
    "objectType": "PracticeProfile",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
