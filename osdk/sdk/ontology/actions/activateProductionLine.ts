import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace activateProductionLine {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    capacityUnitsPerHour: {
      displayName: 'CapacityUnitsPerHour';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isOperational: {
      displayName: 'IsOperational';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastMaintenance: {
      displayName: 'LastMaintenance';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    lineName: {
      displayName: 'LineName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    totalDowntimeHours: {
      displayName: 'TotalDowntimeHours';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Sets a production line to operational status and logs the activation timestamp.
   */
  export interface Params {
    readonly capacityUnitsPerHour: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isOperational?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastMaintenance: ActionParam.PrimitiveType<'timestamp'>;

    readonly lineName: ActionParam.PrimitiveType<'string'>;

    readonly totalDowntimeHours?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Sets a production line to operational status and logs the activation timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: activateProductionLine.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<activateProductionLine.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Sets a production line to operational status and logs the activation timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} capacityUnitsPerHour
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isOperational]
 * @param {ActionParam.PrimitiveType<"timestamp">} lastMaintenance
 * @param {ActionParam.PrimitiveType<"string">} lineName
 * @param {ActionParam.PrimitiveType<"double">} [totalDowntimeHours]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface activateProductionLine extends ActionDefinition<activateProductionLine.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'activateProductionLine';
    description: 'Sets a production line to operational status and logs the activation timestamp.';
    displayName: 'Activate Production Line';
    modifiedEntities: {
      ProductionLine: {
        created: true;
        modified: false;
      };
    };
    parameters: activateProductionLine.ParamsDefinition;
    rid: 'ri.action.activate-production-line';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'activate-production-line';

    signatures: activateProductionLine.Signatures;
  };
  apiName: 'activateProductionLine';
  type: 'action';
  unsanitizedApiName: 'activate-production-line';
  osdkMetadata: typeof $osdkMetadata;
}

export const activateProductionLine: activateProductionLine = {
  apiName: 'activateProductionLine',
  type: 'action',
  unsanitizedApiName: 'activate-production-line',
  osdkMetadata: $osdkMetadata,
};
