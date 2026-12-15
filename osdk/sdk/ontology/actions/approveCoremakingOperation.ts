import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveCoremakingOperation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    bakeTemperatureCelsius: {
      displayName: 'BakeTemperatureCelsius';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    coreType: {
      displayName: 'CoreType';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isQualityApproved: {
      displayName: 'IsQualityApproved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    operationDate: {
      displayName: 'OperationDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    sandVolumeLitres: {
      displayName: 'SandVolumeLitres';
      multiplicity: false;
      nullable: false;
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
   * Marks a coremaking operation as quality-approved after inspection.
   */
  export interface Params {
    readonly bakeTemperatureCelsius: ActionParam.PrimitiveType<'double'>;

    readonly coreType: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isQualityApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly operationDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly sandVolumeLitres: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a coremaking operation as quality-approved after inspection.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveCoremakingOperation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveCoremakingOperation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a coremaking operation as quality-approved after inspection.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} bakeTemperatureCelsius
 * @param {ActionParam.PrimitiveType<"string">} coreType
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isQualityApproved]
 * @param {ActionParam.PrimitiveType<"timestamp">} [operationDate]
 * @param {ActionParam.PrimitiveType<"double">} sandVolumeLitres
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveCoremakingOperation extends ActionDefinition<approveCoremakingOperation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveCoremakingOperation';
    description: 'Marks a coremaking operation as quality-approved after inspection.';
    displayName: 'Approve Coremaking Operation';
    modifiedEntities: {
      CoremakingOperation: {
        created: true;
        modified: false;
      };
    };
    parameters: approveCoremakingOperation.ParamsDefinition;
    rid: 'ri.action.approve-coremaking-operation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-coremaking-operation';

    signatures: approveCoremakingOperation.Signatures;
  };
  apiName: 'approveCoremakingOperation';
  type: 'action';
  unsanitizedApiName: 'approve-coremaking-operation';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveCoremakingOperation: approveCoremakingOperation = {
  apiName: 'approveCoremakingOperation',
  type: 'action',
  unsanitizedApiName: 'approve-coremaking-operation',
  osdkMetadata: $osdkMetadata,
};
