export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-7211" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-721-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.foundryschedulinglogisticscoordination" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco7211" as const;
export const ONTOLOGY_DISPLAY_NAME = "Foundry Scheduling & Logistics Coordination Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for ISCO-08 7211 (Metal Moulders and Coremakers) covering crew scheduling, moulding tasks, coremaking operations, and supply-chain coordination under a governor-gated actor pattern." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/foundry-scheduling-logistics-coordination-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "MouldingCrew": "entityId",
  "MouldingTask": "entityId",
  "CoremakingOperation": "entityId",
  "SupplyOrder": "entityId",
  "GovernorDecision": "entityId",
  "ProductionLine": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "assign-crew-to-line": {
    "objectType": "MouldingCrew",
    "primaryKey": "entityId"
  },
  "schedule-moulding-task": {
    "objectType": "MouldingTask",
    "primaryKey": "entityId"
  },
  "approve-coremaking-operation": {
    "objectType": "CoremakingOperation",
    "primaryKey": "entityId"
  },
  "fulfill-supply-order": {
    "objectType": "SupplyOrder",
    "primaryKey": "entityId"
  },
  "record-governor-decision": {
    "objectType": "GovernorDecision",
    "primaryKey": "entityId"
  },
  "activate-production-line": {
    "objectType": "ProductionLine",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
