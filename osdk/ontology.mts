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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-7211 under ADR-2608130100 and ADR-0093.",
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

export const objMouldingCrew = defineObject({
  apiName: "MouldingCrew",
  displayName: "Moulding Crew",
  pluralDisplayName: "Moulding Crews",
  description: "A registered crew of metal moulders and coremakers assigned to a foundry production line.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    crewName: str(),
    iscoCode: str(),
    headcount: int(),
    activeSince: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMouldingTask = defineObject({
  apiName: "MouldingTask",
  displayName: "Moulding Task",
  pluralDisplayName: "Moulding Tasks",
  description: "A discrete moulding or coremaking work item scheduled on a foundry line.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    taskDescription: str(),
    estimatedDurationMinutes: int(),
    priorityLevel: int(),
    scheduledStart: ts(),
    isCompleted: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCoremakingOperation = defineObject({
  apiName: "CoremakingOperation",
  displayName: "Coremaking Operation",
  pluralDisplayName: "Coremaking Operations",
  description: "A coremaking process step including sand mix, core box assembly, and baking cycle.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    coreType: str(),
    bakeTemperatureCelsius: dbl(),
    sandVolumeLitres: dbl(),
    operationDate: ts(),
    isQualityApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplyOrder = defineObject({
  apiName: "SupplyOrder",
  displayName: "Supply Order",
  pluralDisplayName: "Supply Orders",
  description: "A procurement or logistics order for raw materials (sand, binders, alloys) supporting foundry operations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    materialName: str(),
    quantityKg: dbl(),
    supplierName: str(),
    orderDate: ts(),
    isDelivered: bool(),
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
  description: "An audit-ledger record of a governor-gated decision made by the FoundryCoordGovernor actor.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionOutcome: str(),
    governorNodeId: str(),
    decisionTimestamp: ts(),
    requiresApproval: bool(),
    confidenceScore: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProductionLine = defineObject({
  apiName: "ProductionLine",
  displayName: "Production Line",
  pluralDisplayName: "Production Lines",
  description: "A physical foundry production line where moulding and coremaking tasks are executed.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    lineName: str(),
    capacityUnitsPerHour: int(),
    lastMaintenance: ts(),
    isOperational: bool(),
    totalDowntimeHours: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCrewAssignedToLine = defineLink({
  apiName: "crewAssignedToLine",
  one: {
    object: objMouldingCrew,
    metadata: {
      apiName: "assignedLines",
      displayName: "assignedLines",
      pluralDisplayName: "assignedLines",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProductionLine,
    metadata: {
      apiName: "assignedCrews",
      displayName: "assignedCrews",
      pluralDisplayName: "assignedCrews",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTaskAssignedToCrew = defineLink({
  apiName: "taskAssignedToCrew",
  one: {
    object: objMouldingTask,
    metadata: {
      apiName: "assignedTasks",
      displayName: "assignedTasks",
      pluralDisplayName: "assignedTasks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMouldingCrew,
    metadata: {
      apiName: "assignedCrew",
      displayName: "assignedCrew",
      pluralDisplayName: "assignedCrew",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOperationBelongsToTask = defineLink({
  apiName: "operationBelongsToTask",
  one: {
    object: objCoremakingOperation,
    metadata: {
      apiName: "relatedOperations",
      displayName: "relatedOperations",
      pluralDisplayName: "relatedOperations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMouldingTask,
    metadata: {
      apiName: "parentTask",
      displayName: "parentTask",
      pluralDisplayName: "parentTask",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSupplyOrderSupportsOperation = defineLink({
  apiName: "supplyOrderSupportsOperation",
  one: {
    object: objSupplyOrder,
    metadata: {
      apiName: "supportedOperations",
      displayName: "supportedOperations",
      pluralDisplayName: "supportedOperations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCoremakingOperation,
    metadata: {
      apiName: "supportingOrder",
      displayName: "supportingOrder",
      pluralDisplayName: "supportingOrder",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorDecisionGovernsTask = defineLink({
  apiName: "governorDecisionGovernsTask",
  one: {
    object: objGovernorDecision,
    metadata: {
      apiName: "governedTasks",
      displayName: "governedTasks",
      pluralDisplayName: "governedTasks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMouldingTask,
    metadata: {
      apiName: "governingDecision",
      displayName: "governingDecision",
      pluralDisplayName: "governingDecision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionAssignCrewToLine = defineCreateObjectAction({
  objectType: objMouldingCrew,
  apiName: "assign-crew-to-line",
  displayName: "Assign Crew to Production Line",
  description: "Assigns a moulding crew to a specific production line, updating crew assignment records.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    crewName: reqStr(),
    iscoCode: reqStr(),
    headcount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleMouldingTask = defineCreateObjectAction({
  objectType: objMouldingTask,
  apiName: "schedule-moulding-task",
  displayName: "Schedule Moulding Task",
  description: "Creates or updates a moulding task with scheduling parameters and assigns it to a crew.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    taskDescription: reqStr(),
    estimatedDurationMinutes: reqInt(),
    priorityLevel: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveCoremakingOperation = defineCreateObjectAction({
  objectType: objCoremakingOperation,
  apiName: "approve-coremaking-operation",
  displayName: "Approve Coremaking Operation",
  description: "Marks a coremaking operation as quality-approved after inspection.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    coreType: reqStr(),
    bakeTemperatureCelsius: reqDbl(),
    sandVolumeLitres: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFulfillSupplyOrder = defineCreateObjectAction({
  objectType: objSupplyOrder,
  apiName: "fulfill-supply-order",
  displayName: "Fulfill Supply Order",
  description: "Records delivery of a supply order and updates material availability.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    materialName: reqStr(),
    quantityKg: reqDbl(),
    supplierName: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordGovernorDecision = defineCreateObjectAction({
  objectType: objGovernorDecision,
  apiName: "record-governor-decision",
  displayName: "Record Governor Decision",
  description: "Appends a governor decision to the audit ledger with outcome and confidence metadata.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionOutcome: reqStr(),
    governorNodeId: reqStr(),
    decisionTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateProductionLine = defineCreateObjectAction({
  objectType: objProductionLine,
  apiName: "activate-production-line",
  displayName: "Activate Production Line",
  description: "Sets a production line to operational status and logs the activation timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    lineName: reqStr(),
    capacityUnitsPerHour: reqInt(),
    lastMaintenance: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
