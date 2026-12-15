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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-3313 under ADR-2608130100 and ADR-0093.",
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

export const objTransactionRecord = defineObject({
  apiName: "TransactionRecord",
  displayName: "Transaction Record",
  pluralDisplayName: "Transaction Records",
  description: "A financial transaction document processed through the accounting support pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    transactionDate: ts(),
    amount: dbl(),
    currencyCode: str(),
    sourceDocumentId: str(),
    isReconciled: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSourceDocument = defineObject({
  apiName: "SourceDocument",
  displayName: "Source Document",
  pluralDisplayName: "Source Documents",
  description: "An intake document (invoice, receipt, bank statement) captured by the archival robot.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    documentType: str(),
    intakeTimestamp: ts(),
    archiveLocation: str(),
    extractionConfidence: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLedgerEntry = defineObject({
  apiName: "LedgerEntry",
  displayName: "Ledger Entry",
  pluralDisplayName: "Ledger Entrys",
  description: "A committed posting in the practice's independent ledger.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    postingDate: ts(),
    debitAccount: str(),
    creditAccount: str(),
    postedAmount: dbl(),
    isLocked: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorDecision = defineObject({
  apiName: "GovernorDecision",
  displayName: "Governor Decision",
  pluralDisplayName: "Governor Decisions",
  description: "A decision record produced by the AccountingSupportGovernor during the :govern phase.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionTimestamp: ts(),
    decisionCode: str(),
    isHardHold: bool(),
    governorVersion: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objActorRun = defineObject({
  apiName: "ActorRun",
  displayName: "Actor Run",
  pluralDisplayName: "Actor Runs",
  description: "A single execution of the AccountingSupportActor state graph pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    startedAt: ts(),
    completedAt: ts(),
    currentState: str(),
    isEscalated: bool(),
    retryCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPracticeProfile = defineObject({
  apiName: "PracticeProfile",
  displayName: "Practice Profile",
  pluralDisplayName: "Practice Profiles",
  description: "Configuration and identity record for the independent accounting support practice.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    practiceName: str(),
    iscoCode: str(),
    licenseType: str(),
    foundedAt: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSourceDocumentContainsTransaction = defineLink({
  apiName: "sourceDocumentContainsTransaction",
  one: {
    object: objSourceDocument,
    metadata: {
      apiName: "sourceDocuments",
      displayName: "sourceDocuments",
      pluralDisplayName: "sourceDocuments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTransactionRecord,
    metadata: {
      apiName: "transactionRecords",
      displayName: "transactionRecords",
      pluralDisplayName: "transactionRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTransactionRecordPostsToLedger = defineLink({
  apiName: "transactionRecordPostsToLedger",
  one: {
    object: objTransactionRecord,
    metadata: {
      apiName: "transactionRecords",
      displayName: "transactionRecords",
      pluralDisplayName: "transactionRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLedgerEntry,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkActorRunProducesGovernorDecision = defineLink({
  apiName: "actorRunProducesGovernorDecision",
  one: {
    object: objActorRun,
    metadata: {
      apiName: "actorRuns",
      displayName: "actorRuns",
      pluralDisplayName: "actorRuns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorDecision,
    metadata: {
      apiName: "governorDecisions",
      displayName: "governorDecisions",
      pluralDisplayName: "governorDecisions",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPracticeProfileGovernsActorRun = defineLink({
  apiName: "practiceProfileGovernsActorRun",
  one: {
    object: objPracticeProfile,
    metadata: {
      apiName: "practiceProfiles",
      displayName: "practiceProfiles",
      pluralDisplayName: "practiceProfiles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objActorRun,
    metadata: {
      apiName: "actorRuns",
      displayName: "actorRuns",
      pluralDisplayName: "actorRuns",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorDecisionAuthorizesLedgerEntry = defineLink({
  apiName: "governorDecisionAuthorizesLedgerEntry",
  one: {
    object: objGovernorDecision,
    metadata: {
      apiName: "governorDecisions",
      displayName: "governorDecisions",
      pluralDisplayName: "governorDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLedgerEntry,
    metadata: {
      apiName: "ledgerEntriesRef5",
      displayName: "ledgerEntriesRef5",
      pluralDisplayName: "ledgerEntriesRef5",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionIntakeSourceDocument = defineCreateObjectAction({
  objectType: objSourceDocument,
  apiName: "intake-source-document",
  displayName: "Intake Source Document",
  description: "Register a new source document captured by the archival robot into the intake queue.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    documentType: reqStr(),
    intakeTimestamp: reqTs(),
    archiveLocation: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCommitLedgerEntry = defineCreateObjectAction({
  objectType: objLedgerEntry,
  apiName: "commit-ledger-entry",
  displayName: "Commit Ledger Entry",
  description: "Post a new ledger entry after governor approval of the associated actor run.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    postingDate: reqTs(),
    debitAccount: reqStr(),
    creditAccount: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEscalateActorRun = defineCreateObjectAction({
  objectType: objActorRun,
  apiName: "escalate-actor-run",
  displayName: "Escalate Actor Run",
  description: "Flag an actor run for human-in-the-loop review when the governor issues a hard hold.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    startedAt: reqTs(),
    completedAt: reqTs(),
    currentState: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionReconcileTransactionRecord = defineCreateObjectAction({
  objectType: objTransactionRecord,
  apiName: "reconcile-transaction-record",
  displayName: "Reconcile Transaction Record",
  description: "Mark a transaction record as reconciled against its corresponding ledger entry.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    transactionDate: reqTs(),
    amount: reqDbl(),
    currencyCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivatePracticeProfile = defineCreateObjectAction({
  objectType: objPracticeProfile,
  apiName: "activate-practice-profile",
  displayName: "Activate Practice Profile",
  description: "Set a practice profile to active status, enabling the actor pipeline for that practice.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    practiceName: reqStr(),
    iscoCode: reqStr(),
    licenseType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
