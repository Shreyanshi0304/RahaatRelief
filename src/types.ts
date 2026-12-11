export enum ServiceBranch {
  ARMY = 'Indian Army',
  NAVY = 'Indian Navy',
  AIR_FORCE = 'Indian Air Force',
  COAST_GUARD = 'Indian Coast Guard',
  CAPF = 'CAPF (CRPF / BSF / CISF)',
}

export enum TaskSector {
  ELDERLY_CARE = 'Elderly Care',
  DISASTER_RELIEF = 'Disaster Relief',
  CIVIC_WORK = 'Civic & RWA',
  TECHNICAL = 'Technical & Solar',
  EDUCATION = 'Education & NCC',
  ENVIRONMENT = 'Environment',
}

export enum TaskStatus {
  OPEN = 'Open',
  CLAIMED = 'Assigned',
  SETTLED = 'Settled',
}

export type ActiveView =
  | 'book'
  | 'marketplace'
  | 'veterans'
  | 'data';

export interface PincodeRecord {
  pincode: string;
  officeName: string;
  taluk: string;
  district: string;
  state: string;
  lgdDistrictCode: string;
  areaType: 'Urban' | 'Rural';
  nearArmyHq: boolean;
  lat: number;
  lng: number;
}

export interface TradeMapping {
  id: string;
  branch: ServiceBranch;
  corpsOrTrade: string;
  typicalRank: string;
  ncoCode: string;
  ncoTitle: string;
  civilianSkills: string[];
  recommendedHourlyInr: number;
  urbanCompanyEquivInr: number;
  eligibleSectors: TaskSector[];
}

export interface VeteranProfile {
  id: string;
  name: string;
  rank: string;
  branch: ServiceBranch;
  corps: string;
  tradeId: string;
  ncoCode: string;
  yearsOfService: number;
  pincode: string;
  city: string;
  state: string;
  avatarUrl?: string;
  completedTasks: number;
  totalEarnedInr: number;
  rating: number;
  verifiedBoardId: string;
}

export interface MicroTask {
  id: string;
  title: string;
  description: string;
  sector: TaskSector;
  posterName: string;
  posterType: 'NGO Darpan' | 'RWA / Society' | 'NYKS / MY Bharat' | 'Municipal Ward';
  darpanId?: string;
  pincode: string;
  locality: string;
  district: string;
  state: string;
  requiredNcoCode: string;
  requiredTradeLabel: string;
  durationHours: number;
  grossAmountInr: number;
  platformFeePct: number; // 8.0 to 10.0
  urbanCompanyBenchmarkInr: number;
  plfsHourlyFloorInr: number;
  scheduledWindow: string;
  status: TaskStatus;
  assignedVeteranId?: string;
  createdAt: string;
}

export interface StateSupplyDemand {
  state: string;
  esmPopulation: number; // KSB data
  registeredNgos: number; // NGO Darpan
  plfsHourlyBaselineInr: number; // MoSPI PLFS regional hourly baseline
  avgTaskPayoutInr: number;
  priorityTier: 'Launch Wave 1' | 'Wave 2 Expansion' | 'Regional Hub';
  keyCantonments: string[];
}

export interface DatasetReference {
  id: string;
  pillar: 'Supply & Skills' | 'Community Demand' | 'Hyperlocal Location' | 'Pricing & Marketplace';
  name: string;
  publisher: string;
  where: string;
  format: string;
  identifier: string;
  appRole: string;
  sampleRecord: Record<string, string | number>;
}

export interface BookableService {
  id: string;
  title: string;
  shortDesc: string;
  deliverables: string[];
  sector: TaskSector;
  tradeId: string;
  defaultDurationHours: number;
  recommendedFeePct: number;
  imageUrl?: string;
}
