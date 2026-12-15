import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { IncorporatedOperator } from './IncorporatedOperator.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace RegulatoryStandingRecord {
  export type PropertyKeys =
    | 'createdAt'
    | 'drcorStanding'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'hasOutstandingFilings'
    | 'operatorEntityId'
    | 'snapshotDate'
    | 'socialSecurityStanding'
    | 'standingId'
    | 'taxStanding'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly standingOperator: $SingleLinkAccessor<IncorporatedOperator>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DrcorStanding'
     */
    readonly drcorStanding: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HasOutstandingFilings'
     */
    readonly hasOutstandingFilings: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OperatorEntityId'
     */
    readonly operatorEntityId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SnapshotDate'
     */
    readonly snapshotDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SocialSecurityStanding'
     */
    readonly socialSecurityStanding: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StandingId'
     */
    readonly standingId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'TaxStanding'
     */
    readonly taxStanding: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<RegulatoryStandingRecord, RegulatoryStandingRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RegulatoryStandingRecord.Props = keyof RegulatoryStandingRecord.Props,
  > = $Osdk.Instance<RegulatoryStandingRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RegulatoryStandingRecord.Props = keyof RegulatoryStandingRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface RegulatoryStandingRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'RegulatoryStandingRecord';
  primaryKeyApiName: 'standingId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: RegulatoryStandingRecord.ObjectSet;
    props: RegulatoryStandingRecord.Props;
    linksType: RegulatoryStandingRecord.Links;
    strictProps: RegulatoryStandingRecord.StrictProps;
    requiredProps: 'standingId';
    apiName: 'RegulatoryStandingRecord';
    description: "Snapshot of an operator's regulatory standing across DRCOR, Tax Department, and PPD registries at a given point in time.";
    displayName: 'Regulatory Standing Record';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      standingOperator: $ObjectMetadata.Link<IncorporatedOperator, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'standingId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DrcorStanding'
       */
      drcorStanding: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HasOutstandingFilings'
       */
      hasOutstandingFilings: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OperatorEntityId'
       */
      operatorEntityId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SnapshotDate'
       */
      snapshotDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SocialSecurityStanding'
       */
      socialSecurityStanding: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StandingId'
       */
      standingId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TaxStanding'
       */
      taxStanding: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.RegulatoryStandingRecord';
    status: 'ACTIVE';
    titleProperty: 'standingId';
    type: 'object';
    visibility: undefined;
  };
}

export const RegulatoryStandingRecord = {
  type: 'object',
  apiName: 'RegulatoryStandingRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'standingId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.RegulatoryStandingRecord',
  },
} satisfies RegulatoryStandingRecord & { internalDoNotUseMetadata: { rid: string } } as RegulatoryStandingRecord;
