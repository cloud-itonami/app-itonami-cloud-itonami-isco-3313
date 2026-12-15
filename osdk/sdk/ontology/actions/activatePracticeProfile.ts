import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace activatePracticeProfile {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    foundedAt: {
      displayName: 'FoundedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    iscoCode: {
      displayName: 'IscoCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    licenseType: {
      displayName: 'LicenseType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    practiceName: {
      displayName: 'PracticeName';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Set a practice profile to active status, enabling the actor pipeline for that practice.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly foundedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly iscoCode: ActionParam.PrimitiveType<'string'>;

    readonly licenseType: ActionParam.PrimitiveType<'string'>;

    readonly practiceName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Set a practice profile to active status, enabling the actor pipeline for that practice.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: activatePracticeProfile.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<activatePracticeProfile.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Set a practice profile to active status, enabling the actor pipeline for that practice.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [foundedAt]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} iscoCode
 * @param {ActionParam.PrimitiveType<"string">} licenseType
 * @param {ActionParam.PrimitiveType<"string">} practiceName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface activatePracticeProfile extends ActionDefinition<activatePracticeProfile.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'activatePracticeProfile';
    description: 'Set a practice profile to active status, enabling the actor pipeline for that practice.';
    displayName: 'Activate Practice Profile';
    modifiedEntities: {
      PracticeProfile: {
        created: true;
        modified: false;
      };
    };
    parameters: activatePracticeProfile.ParamsDefinition;
    rid: 'ri.action.activate-practice-profile';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'activate-practice-profile';

    signatures: activatePracticeProfile.Signatures;
  };
  apiName: 'activatePracticeProfile';
  type: 'action';
  unsanitizedApiName: 'activate-practice-profile';
  osdkMetadata: typeof $osdkMetadata;
}

export const activatePracticeProfile: activatePracticeProfile = {
  apiName: 'activatePracticeProfile',
  type: 'action',
  unsanitizedApiName: 'activate-practice-profile',
  osdkMetadata: $osdkMetadata,
};
