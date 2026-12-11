import {
  BookableService,
  DatasetReference,
  MicroTask,
  PincodeRecord,
  ServiceBranch,
  StateSupplyDemand,
  TaskSector,
  TaskStatus,
  TradeMapping,
  VeteranProfile,
} from '../types';

export const PINCODE_DIRECTORY: PincodeRecord[] = [
  {
    pincode: '180004',
    officeName: 'Gandhi Nagar, Jammu S.O',
    taluk: 'Jammu',
    district: 'Jammu',
    state: 'Jammu & Kashmir',
    lgdDistrictCode: '0005',
    areaType: 'Urban',
    nearArmyHq: true,
    lat: 32.7044,
    lng: 74.8594,
  },
  {
    pincode: '180001',
    officeName: 'Jammu City H.O',
    taluk: 'Jammu',
    district: 'Jammu',
    state: 'Jammu & Kashmir',
    lgdDistrictCode: '0005',
    areaType: 'Urban',
    nearArmyHq: false,
    lat: 32.7266,
    lng: 74.857,
  },
  {
    pincode: '180003',
    officeName: 'Jammu Cantt / Satwari S.O',
    taluk: 'Jammu',
    district: 'Jammu',
    state: 'Jammu & Kashmir',
    lgdDistrictCode: '0005',
    areaType: 'Urban',
    nearArmyHq: true,
    lat: 32.6815,
    lng: 74.835,
  },
  {
    pincode: '182301',
    officeName: 'Katra (Reasi) S.O',
    taluk: 'Katra',
    district: 'Reasi',
    state: 'Jammu & Kashmir',
    lgdDistrictCode: '0012',
    areaType: 'Urban',
    nearArmyHq: false,
    lat: 32.9915,
    lng: 74.9318,
  },
  {
    pincode: '182101',
    officeName: 'Udhampur H.O',
    taluk: 'Udhampur',
    district: 'Udhampur',
    state: 'Jammu & Kashmir',
    lgdDistrictCode: '0014',
    areaType: 'Urban',
    nearArmyHq: true,
    lat: 32.916,
    lng: 75.1416,
  },
  {
    pincode: '184121',
    officeName: 'Samba H.O',
    taluk: 'Samba',
    district: 'Samba',
    state: 'Jammu & Kashmir',
    lgdDistrictCode: '0013',
    areaType: 'Rural',
    nearArmyHq: true,
    lat: 32.5535,
    lng: 75.1118,
  },
  {
    pincode: '181201',
    officeName: 'Akhnoor S.O',
    taluk: 'Akhnoor',
    district: 'Jammu',
    state: 'Jammu & Kashmir',
    lgdDistrictCode: '0005',
    areaType: 'Rural',
    nearArmyHq: true,
    lat: 32.8972,
    lng: 74.7364,
  },
  {
    pincode: '184101',
    officeName: 'Kathua H.O',
    taluk: 'Kathua',
    district: 'Kathua',
    state: 'Jammu & Kashmir',
    lgdDistrictCode: '0007',
    areaType: 'Rural',
    nearArmyHq: false,
    lat: 32.3865,
    lng: 75.518,
  },
  {
    pincode: '185131',
    officeName: 'Rajouri H.O',
    taluk: 'Rajouri',
    district: 'Rajouri',
    state: 'Jammu & Kashmir',
    lgdDistrictCode: '0011',
    areaType: 'Rural',
    nearArmyHq: true,
    lat: 33.3716,
    lng: 74.3152,
  },
  {
    pincode: '110010',
    officeName: 'Delhi Cantt S.O',
    taluk: 'Delhi Cantt',
    district: 'New Delhi',
    state: 'Delhi NCT',
    lgdDistrictCode: '0709',
    areaType: 'Urban',
    nearArmyHq: true,
    lat: 28.5902,
    lng: 77.1436,
  },
  {
    pincode: '110075',
    officeName: 'Dwarka Sector 10 S.O',
    taluk: 'Dwarka',
    district: 'South West Delhi',
    state: 'Delhi NCT',
    lgdDistrictCode: '0708',
    areaType: 'Urban',
    nearArmyHq: false,
    lat: 28.5808,
    lng: 77.0586,
  },
  {
    pincode: '122001',
    officeName: 'Gurugram H.O',
    taluk: 'Gurugram',
    district: 'Gurugram',
    state: 'Haryana',
    lgdDistrictCode: '0618',
    areaType: 'Urban',
    nearArmyHq: false,
    lat: 28.4595,
    lng: 77.0266,
  },
  {
    pincode: '411001',
    officeName: 'Pune Camp H.O',
    taluk: 'Pune City',
    district: 'Pune',
    state: 'Maharashtra',
    lgdDistrictCode: '2725',
    areaType: 'Urban',
    nearArmyHq: true,
    lat: 18.5167,
    lng: 73.8806,
  },
  {
    pincode: '411014',
    officeName: 'Viman Nagar S.O',
    taluk: 'Haveli',
    district: 'Pune',
    state: 'Maharashtra',
    lgdDistrictCode: '2725',
    areaType: 'Urban',
    nearArmyHq: false,
    lat: 18.5679,
    lng: 73.9143,
  },
  {
    pincode: '248001',
    officeName: 'Dehradun G.P.O',
    taluk: 'Dehradun',
    district: 'Dehradun',
    state: 'Uttarakhand',
    lgdDistrictCode: '0505',
    areaType: 'Urban',
    nearArmyHq: false,
    lat: 30.3165,
    lng: 78.0322,
  },
  {
    pincode: '248003',
    officeName: 'Premnagar S.O',
    taluk: 'Vikasnagar',
    district: 'Dehradun',
    state: 'Uttarakhand',
    lgdDistrictCode: '0505',
    areaType: 'Rural',
    nearArmyHq: true,
    lat: 30.3341,
    lng: 77.9602,
  },
  {
    pincode: '160017',
    officeName: 'Chandigarh Sector 17 G.P.O',
    taluk: 'Chandigarh',
    district: 'Chandigarh',
    state: 'Chandigarh',
    lgdDistrictCode: '0401',
    areaType: 'Urban',
    nearArmyHq: false,
    lat: 30.7415,
    lng: 76.7832,
  },
  {
    pincode: '560008',
    officeName: 'Ulsoor / MEG Centre S.O',
    taluk: 'Bengaluru East',
    district: 'Bengaluru Urban',
    state: 'Karnataka',
    lgdDistrictCode: '2920',
    areaType: 'Urban',
    nearArmyHq: true,
    lat: 12.9817,
    lng: 77.6286,
  },
  {
    pincode: '226002',
    officeName: 'Lucknow Cantt S.O',
    taluk: 'Lucknow',
    district: 'Lucknow',
    state: 'Uttar Pradesh',
    lgdDistrictCode: '0927',
    areaType: 'Urban',
    nearArmyHq: true,
    lat: 26.8147,
    lng: 80.9462,
  },
  {
    pincode: '302001',
    officeName: 'Jaipur G.P.O',
    taluk: 'Jaipur',
    district: 'Jaipur',
    state: 'Rajasthan',
    lgdDistrictCode: '0812',
    areaType: 'Urban',
    nearArmyHq: false,
    lat: 26.9154,
    lng: 75.8189,
  },
  {
    pincode: '682004',
    officeName: 'Kochi Naval Base S.O',
    taluk: 'Kanayannur',
    district: 'Ernakulam',
    state: 'Kerala',
    lgdDistrictCode: '3208',
    areaType: 'Urban',
    nearArmyHq: true,
    lat: 9.9406,
    lng: 76.2653,
  },
];

export const TRADE_MAPPINGS: TradeMapping[] = [
  {
    id: 'tr-signals',
    branch: ServiceBranch.ARMY,
    corpsOrTrade: 'Corps of Signals — Telecom & Network Technician',
    typicalRank: 'Havildar / Naik',
    ncoCode: '3521.0100',
    ncoTitle: 'Telecommunications & Network Systems Technician',
    civilianSkills: ['CCTV & Intercom Setup', 'Community Wi-Fi Mesh', 'Emergency Radio Dispatch'],
    recommendedHourlyInr: 340,
    urbanCompanyEquivInr: 499,
    eligibleSectors: [TaskSector.TECHNICAL, TaskSector.DISASTER_RELIEF, TaskSector.CIVIC_WORK],
  },
  {
    id: 'tr-amc',
    branch: ServiceBranch.ARMY,
    corpsOrTrade: 'Army Medical Corps — Battle Field Nursing Assistant',
    typicalRank: 'Naik / Havildar',
    ncoCode: '3221.0100',
    ncoTitle: 'Community Nursing & First-Aid Care Coordinator',
    civilianSkills: ['Senior Vitals Check', 'Post-Hospital Mobility Escort', 'First-Aid & Triage Camp'],
    recommendedHourlyInr: 360,
    urbanCompanyEquivInr: 550,
    eligibleSectors: [TaskSector.ELDERLY_CARE, TaskSector.DISASTER_RELIEF],
  },
  {
    id: 'tr-eme',
    branch: ServiceBranch.ARMY,
    corpsOrTrade: 'Corps of EME — Vehicle & Power Generator Mechanic',
    typicalRank: 'Subedar / Havildar',
    ncoCode: '7231.0200',
    ncoTitle: 'Diesel Generator, Pump & Utility Maintenance Technician',
    civilianSkills: ['RWA Genset Inspection', 'Solar Inverter Audit', 'Water Pump Servicing'],
    recommendedHourlyInr: 380,
    urbanCompanyEquivInr: 599,
    eligibleSectors: [TaskSector.TECHNICAL, TaskSector.CIVIC_WORK, TaskSector.ENVIRONMENT],
  },
  {
    id: 'tr-aoc',
    branch: ServiceBranch.ARMY,
    corpsOrTrade: 'Army Ordnance Corps — Storekeeper Technical & Logistics',
    typicalRank: 'Subedar / Naib Subedar',
    ncoCode: '4321.0100',
    ncoTitle: 'Supply Chain, Relief Inventory & Dispatch Supervisor',
    civilianSkills: ['NGO Relief Stock Audit', 'Community Ration Dispatch', 'Vendor Gate Verification'],
    recommendedHourlyInr: 310,
    urbanCompanyEquivInr: 450,
    eligibleSectors: [TaskSector.DISASTER_RELIEF, TaskSector.CIVIC_WORK, TaskSector.EDUCATION],
  },
  {
    id: 'tr-engineers',
    branch: ServiceBranch.ARMY,
    corpsOrTrade: 'Corps of Engineers (Sappers) — Field Civil & Water Works',
    typicalRank: 'Havildar / Subedar',
    ncoCode: '7112.0100',
    ncoTitle: 'Civil Infrastructure, Rainwater & Site Safety Inspector',
    civilianSkills: ['Rainwater Pit Inspection', 'School Structural Safety', 'Community Tree Plantation'],
    recommendedHourlyInr: 350,
    urbanCompanyEquivInr: 520,
    eligibleSectors: [TaskSector.ENVIRONMENT, TaskSector.CIVIC_WORK, TaskSector.DISASTER_RELIEF],
  },
  {
    id: 'tr-navy-elec',
    branch: ServiceBranch.NAVY,
    corpsOrTrade: 'Electrical Artificer (Power) — Marine Switchgear',
    typicalRank: 'Petty Officer',
    ncoCode: '7411.0100',
    ncoTitle: 'Building Electrical Safety & Solar Microgrid Specialist',
    civilianSkills: ['ELCB / Earthing Audit', 'Rooftop Solar Cleaning & Check', 'Senior Home Wiring Fix'],
    recommendedHourlyInr: 400,
    urbanCompanyEquivInr: 620,
    eligibleSectors: [TaskSector.TECHNICAL, TaskSector.ELDERLY_CARE],
  },
  {
    id: 'tr-iaf-drill',
    branch: ServiceBranch.AIR_FORCE,
    corpsOrTrade: 'Physical Training & Ground Security Instructor',
    typicalRank: 'Sergeant',
    ncoCode: '3423.0100',
    ncoTitle: 'Youth Fitness, NCC Drill & Civic Safety Mentor',
    civilianSkills: ['Agniveer / NCC Morning Drill', 'School Fire Evacuation Mock', 'Park Safety Marshal'],
    recommendedHourlyInr: 320,
    urbanCompanyEquivInr: 480,
    eligibleSectors: [TaskSector.EDUCATION, TaskSector.CIVIC_WORK, TaskSector.DISASTER_RELIEF],
  },
  {
    id: 'tr-capf-ndrf',
    branch: ServiceBranch.CAPF,
    corpsOrTrade: 'CRPF / NDRF — Disaster Response & Crowd Safety Specialist',
    typicalRank: 'Sub-Inspector / Head Constable',
    ncoCode: '5411.0100',
    ncoTitle: 'Emergency Evacuation, Disaster Relief & Event Marshal',
    civilianSkills: ['Flood & Fire Evacuation Drill', 'Community Relief Camp Security', 'First-Responder Triage'],
    recommendedHourlyInr: 350,
    urbanCompanyEquivInr: 520,
    eligibleSectors: [TaskSector.DISASTER_RELIEF, TaskSector.CIVIC_WORK, TaskSector.EDUCATION],
  },
  {
    id: 'tr-icg-rescue',
    branch: ServiceBranch.COAST_GUARD,
    corpsOrTrade: 'Indian Coast Guard — Coastal Safety & Marine Engine Technician',
    typicalRank: 'Adhikari / Pradhan Navik',
    ncoCode: '7233.0100',
    ncoTitle: 'Pump, Boat Engine & Monsoon Flood Safety Technician',
    civilianSkills: ['Monsoon Dewatering Pump Check', 'Coastal Ward Preparedness', 'Emergency First-Aid'],
    recommendedHourlyInr: 370,
    urbanCompanyEquivInr: 560,
    eligibleSectors: [TaskSector.DISASTER_RELIEF, TaskSector.ENVIRONMENT, TaskSector.TECHNICAL],
  },
];

export const VETERAN_PROFILES: VeteranProfile[] = [
  {
    id: 'vet-kuldeep',
    name: 'Subedar Kuldeep Sharma (Retd.)',
    rank: 'Subedar',
    branch: ServiceBranch.ARMY,
    corps: 'Corps of Signals',
    tradeId: 'tr-signals',
    ncoCode: '3521.0100',
    yearsOfService: 22,
    pincode: '180003',
    city: 'Jammu Cantt',
    state: 'Jammu & Kashmir',
    avatarUrl: '/src/assets/images/veteran_havildar_vikram_1796109880520.jpg',
    completedTasks: 41,
    totalEarnedInr: 49200,
    rating: 4.95,
    verifiedBoardId: 'RSB-JK-2020-3104',
  },
  {
    id: 'vet-rakesh',
    name: 'Naik Rakesh Singh Dogra (Retd.)',
    rank: 'Naik',
    branch: ServiceBranch.ARMY,
    corps: 'Army Medical Corps',
    tradeId: 'tr-amc',
    ncoCode: '3221.0100',
    yearsOfService: 16,
    pincode: '182301',
    city: 'Katra',
    state: 'Jammu & Kashmir',
    avatarUrl: '/src/assets/images/veteran_subedar_rajesh_1796109882234.jpg',
    completedTasks: 36,
    totalEarnedInr: 42800,
    rating: 4.9,
    verifiedBoardId: 'ZSB-REASI-2021-1182',
  },
  {
    id: 'vet-devinder',
    name: 'Sergeant Devinder Jamwal (Retd.)',
    rank: 'Sergeant',
    branch: ServiceBranch.AIR_FORCE,
    corps: 'IAF Electrical & Radar',
    tradeId: 'tr-navy-elec',
    ncoCode: '7411.0100',
    yearsOfService: 20,
    pincode: '182101',
    city: 'Udhampur',
    state: 'Jammu & Kashmir',
    completedTasks: 28,
    totalEarnedInr: 35600,
    rating: 4.9,
    verifiedBoardId: 'ZSB-UDH-2021-5409',
  },
  {
    id: 'vet-rajesh',
    name: 'Subedar Rajeshwar Negi (Retd.)',
    rank: 'Subedar',
    branch: ServiceBranch.ARMY,
    corps: 'Corps of EME',
    tradeId: 'tr-eme',
    ncoCode: '7231.0200',
    yearsOfService: 26,
    pincode: '248001',
    city: 'Dehradun',
    state: 'Uttarakhand',
    avatarUrl: '/src/assets/images/veteran_subedar_rajesh_1796109882234.jpg',
    completedTasks: 38,
    totalEarnedInr: 46850,
    rating: 4.9,
    verifiedBoardId: 'ZSB-UK-2019-4418',
  },
  {
    id: 'vet-vikram',
    name: 'Havildar Vikram Singh Rathore (Retd.)',
    rank: 'Havildar',
    branch: ServiceBranch.ARMY,
    corps: 'Corps of Signals',
    tradeId: 'tr-signals',
    ncoCode: '3521.0100',
    yearsOfService: 17,
    pincode: '110010',
    city: 'Delhi Cantt',
    state: 'Delhi NCT',
    avatarUrl: '/src/assets/images/veteran_havildar_vikram_1796109880520.jpg',
    completedTasks: 52,
    totalEarnedInr: 61420,
    rating: 4.95,
    verifiedBoardId: 'RSB-DL-2021-8832',
  },
  {
    id: 'vet-anita',
    name: 'Naik Anita Deshmukh (Retd.)',
    rank: 'Naik',
    branch: ServiceBranch.ARMY,
    corps: 'Army Medical Corps',
    tradeId: 'tr-amc',
    ncoCode: '3221.0100',
    yearsOfService: 14,
    pincode: '411001',
    city: 'Pune',
    state: 'Maharashtra',
    avatarUrl: '/src/assets/images/veteran_corps_anita_1796109881793.jpg',
    completedTasks: 44,
    totalEarnedInr: 54900,
    rating: 5.0,
    verifiedBoardId: 'ZSB-MH-2020-1920',
  },
  {
    id: 'vet-harpreet',
    name: 'Sergeant Harpreet Gill (Retd.)',
    rank: 'Sergeant',
    branch: ServiceBranch.AIR_FORCE,
    corps: 'IAF Ground Training',
    tradeId: 'tr-iaf-drill',
    ncoCode: '3423.0100',
    yearsOfService: 20,
    pincode: '160017',
    city: 'Chandigarh',
    state: 'Chandigarh',
    completedTasks: 29,
    totalEarnedInr: 33100,
    rating: 4.85,
    verifiedBoardId: 'ZSB-CH-2022-0714',
  },
  {
    id: 'vet-suresh',
    name: 'Petty Officer Suresh Nair (Retd.)',
    rank: 'Petty Officer',
    branch: ServiceBranch.NAVY,
    corps: 'Electrical Branch',
    tradeId: 'tr-navy-elec',
    ncoCode: '7411.0100',
    yearsOfService: 15,
    pincode: '560008',
    city: 'Bengaluru',
    state: 'Karnataka',
    completedTasks: 31,
    totalEarnedInr: 41200,
    rating: 4.9,
    verifiedBoardId: 'RSB-KA-2021-5109',
  },
  {
    id: 'vet-manoj',
    name: 'Inspector Manoj Tiwari (Retd.)',
    rank: 'Inspector',
    branch: ServiceBranch.CAPF,
    corps: 'CRPF / NDRF Battalion',
    tradeId: 'tr-capf-ndrf',
    ncoCode: '5411.0100',
    yearsOfService: 24,
    pincode: '226002',
    city: 'Lucknow',
    state: 'Uttar Pradesh',
    completedTasks: 24,
    totalEarnedInr: 29450,
    rating: 4.8,
    verifiedBoardId: 'CAPF-WARB-UP-6643',
  },
  {
    id: 'vet-arun',
    name: 'Adhikari Arun Menon (Retd.)',
    rank: 'Adhikari',
    branch: ServiceBranch.COAST_GUARD,
    corps: 'Coastal Engineering',
    tradeId: 'tr-icg-rescue',
    ncoCode: '7233.0100',
    yearsOfService: 19,
    pincode: '682004',
    city: 'Kochi',
    state: 'Kerala',
    completedTasks: 19,
    totalEarnedInr: 24700,
    rating: 4.9,
    verifiedBoardId: 'ICG-WEL-KL-3102',
  },
];

export const INITIAL_TASKS: MicroTask[] = [
  {
    id: 'TSK-1041',
    title: 'Elder Care & Clinic Escort (2h)',
    description:
      'Morning blood-pressure check, medicine pickup, and hospital escort in Gandhi Nagar, Jammu.',
    sector: TaskSector.ELDERLY_CARE,
    posterName: 'Gandhi Nagar Senior Residents Welfare',
    posterType: 'RWA / Society',
    pincode: '180004',
    locality: 'Gandhi Nagar',
    district: 'Jammu',
    state: 'Jammu & Kashmir',
    requiredNcoCode: '3221.0100',
    requiredTradeLabel: 'AMC Nursing & First-Aid',
    durationHours: 2,
    grossAmountInr: 720,
    platformFeePct: 9.0,
    urbanCompanyBenchmarkInr: 1050,
    plfsHourlyFloorInr: 172,
    scheduledWindow: 'Tomorrow · 09:00 AM',
    status: TaskStatus.OPEN,
    createdAt: '2026-11-30T09:15:00Z',
  },
  {
    id: 'TSK-1042',
    title: 'Yatri Guest House First-Aid & Relief Desk (3h)',
    description:
      'Set up first-aid kit inventory and crowd safety check near Banganga Road, Katra.',
    sector: TaskSector.DISASTER_RELIEF,
    posterName: 'Trikuta Seva Trust',
    posterType: 'NGO Darpan',
    darpanId: 'JK/2021/0274110',
    pincode: '182301',
    locality: 'Banganga Road, Katra',
    district: 'Reasi',
    state: 'Jammu & Kashmir',
    requiredNcoCode: '3221.0100',
    requiredTradeLabel: 'First-Aid & Relief',
    durationHours: 3,
    grossAmountInr: 960,
    platformFeePct: 8.5,
    urbanCompanyBenchmarkInr: 1450,
    plfsHourlyFloorInr: 172,
    scheduledWindow: 'Today · 4:00 PM',
    status: TaskStatus.CLAIMED,
    assignedVeteranId: 'vet-rakesh',
    createdAt: '2026-11-30T10:00:00Z',
  },
  {
    id: 'TSK-1043',
    title: 'Electrical & Solar Inverter Check (2h)',
    description:
      'Check home MCB board, earthing, and rooftop solar inverter backup in Shakti Nagar, Udhampur.',
    sector: TaskSector.TECHNICAL,
    posterName: 'Udhampur Housing Society',
    posterType: 'RWA / Society',
    pincode: '182101',
    locality: 'Shakti Nagar',
    district: 'Udhampur',
    state: 'Jammu & Kashmir',
    requiredNcoCode: '7411.0100',
    requiredTradeLabel: 'Electrical & Solar',
    durationHours: 2,
    grossAmountInr: 740,
    platformFeePct: 9.0,
    urbanCompanyBenchmarkInr: 1100,
    plfsHourlyFloorInr: 172,
    scheduledWindow: 'Thu · 10:00 AM',
    status: TaskStatus.OPEN,
    createdAt: '2026-11-30T10:30:00Z',
  },
  {
    id: 'TSK-1044',
    title: 'CCTV & Gate Wi-Fi Setup (2h)',
    description:
      'Inspect society gate cameras, backup battery, and Wi-Fi router coverage in Satwari, Jammu Cantt.',
    sector: TaskSector.TECHNICAL,
    posterName: 'Satwari Enclave RWA',
    posterType: 'RWA / Society',
    pincode: '180003',
    locality: 'Jammu Cantt',
    district: 'Jammu',
    state: 'Jammu & Kashmir',
    requiredNcoCode: '3521.0100',
    requiredTradeLabel: 'CCTV & Wi-Fi',
    durationHours: 2,
    grossAmountInr: 680,
    platformFeePct: 9.0,
    urbanCompanyBenchmarkInr: 998,
    plfsHourlyFloorInr: 172,
    scheduledWindow: 'Completed Yesterday',
    status: TaskStatus.SETTLED,
    assignedVeteranId: 'vet-kuldeep',
    createdAt: '2026-11-29T10:00:00Z',
  },
  {
    id: 'TSK-1045',
    title: 'Senior Residence Health Camp (4h)',
    description:
      'Mobility & vitals screening for senior residents at Pune Camp.',
    sector: TaskSector.ELDERLY_CARE,
    posterName: 'Sahyadri Elder Care Foundation',
    posterType: 'NGO Darpan',
    darpanId: 'MH/2020/0194421',
    pincode: '411001',
    locality: 'Pune Camp',
    district: 'Pune',
    state: 'Maharashtra',
    requiredNcoCode: '3221.0100',
    requiredTradeLabel: 'AMC Nursing & First-Aid',
    durationHours: 4,
    grossAmountInr: 1440,
    platformFeePct: 8.5,
    urbanCompanyBenchmarkInr: 2250,
    plfsHourlyFloorInr: 185,
    scheduledWindow: 'Tomorrow · 09:00 AM',
    status: TaskStatus.OPEN,
    createdAt: '2026-11-30T13:05:00Z',
  },
  {
    id: 'TSK-1046',
    title: 'Water Pump & Backup Motor Check (2h)',
    description:
      'Inspect overhead water pump and society backup generator near Vijaypur, Samba.',
    sector: TaskSector.CIVIC_WORK,
    posterName: 'Vijaypur Residents Welfare',
    posterType: 'RWA / Society',
    pincode: '184121',
    locality: 'Vijaypur, Samba',
    district: 'Samba',
    state: 'Jammu & Kashmir',
    requiredNcoCode: '7231.0200',
    requiredTradeLabel: 'Water Pump & Power',
    durationHours: 2,
    grossAmountInr: 680,
    platformFeePct: 9.0,
    urbanCompanyBenchmarkInr: 1050,
    plfsHourlyFloorInr: 172,
    scheduledWindow: 'Sat · 09:30 AM',
    status: TaskStatus.OPEN,
    createdAt: '2026-11-30T14:00:00Z',
  },
  {
    id: 'TSK-1047',
    title: 'Morning Youth Fitness & Safety Drill (2h)',
    description:
      'Morning fitness coaching and park safety patrol in Sector 17, Chandigarh.',
    sector: TaskSector.EDUCATION,
    posterName: 'NYKS Youth Brigade',
    posterType: 'NYKS / MY Bharat',
    pincode: '160017',
    locality: 'Sector 17',
    district: 'Chandigarh',
    state: 'Chandigarh',
    requiredNcoCode: '3423.0100',
    requiredTradeLabel: 'Fitness & Safety',
    durationHours: 2,
    grossAmountInr: 640,
    platformFeePct: 8.5,
    urbanCompanyBenchmarkInr: 960,
    plfsHourlyFloorInr: 190,
    scheduledWindow: 'Mon · 06:30 AM',
    status: TaskStatus.CLAIMED,
    assignedVeteranId: 'vet-harpreet',
    createdAt: '2026-11-29T16:40:00Z',
  },
  {
    id: 'TSK-1048',
    title: 'Community Learning Centre ELCB & Rooftop Solar Safety Check',
    description:
      'Test earth leakage breakers, solar DC isolator switches, and wiring conduit safety across 8 classrooms near Ulsoor Lake.',
    sector: TaskSector.TECHNICAL,
    posterName: 'Namma Bengaluru Vidya Trust',
    posterType: 'NGO Darpan',
    darpanId: 'KA/2019/0241908',
    pincode: '560008',
    locality: 'Ulsoor',
    district: 'Bengaluru Urban',
    state: 'Karnataka',
    requiredNcoCode: '7411.0100',
    requiredTradeLabel: 'Naval Electrical Artificer',
    durationHours: 3,
    grossAmountInr: 1450,
    platformFeePct: 9.0,
    urbanCompanyBenchmarkInr: 1950,
    plfsHourlyFloorInr: 205,
    scheduledWindow: 'Completed Yesterday',
    status: TaskStatus.SETTLED,
    assignedVeteranId: 'vet-suresh',
    createdAt: '2026-11-28T09:00:00Z',
  },
];

export const STATE_SUPPLY_DEMAND: StateSupplyDemand[] = [
  {
    state: 'Jammu & Kashmir',
    esmPopulation: 92400,
    registeredNgos: 3680,
    plfsHourlyBaselineInr: 172,
    avgTaskPayoutInr: 1320,
    priorityTier: 'Launch Wave 1',
    keyCantonments: ['Jammu', 'Katra', 'Udhampur', 'Samba', 'Akhnoor'],
  },
  {
    state: 'Uttar Pradesh',
    esmPopulation: 405200,
    registeredNgos: 28400,
    plfsHourlyBaselineInr: 155,
    avgTaskPayoutInr: 1220,
    priorityTier: 'Launch Wave 1',
    keyCantonments: ['Lucknow', 'Meerut', 'Agra', 'Bareilly', 'Prayagraj'],
  },
  {
    state: 'Haryana',
    esmPopulation: 388400,
    registeredNgos: 6420,
    plfsHourlyBaselineInr: 185,
    avgTaskPayoutInr: 1380,
    priorityTier: 'Launch Wave 1',
    keyCantonments: ['Ambala', 'Gurugram', 'Hisar', 'Rohtak'],
  },
  {
    state: 'Punjab',
    esmPopulation: 374100,
    registeredNgos: 5890,
    plfsHourlyBaselineInr: 182,
    avgTaskPayoutInr: 1340,
    priorityTier: 'Launch Wave 1',
    keyCantonments: ['Jalandhar', 'Patiala', 'Bathinda', 'Pathankot'],
  },
  {
    state: 'Maharashtra',
    esmPopulation: 225800,
    registeredNgos: 24900,
    plfsHourlyBaselineInr: 185,
    avgTaskPayoutInr: 1490,
    priorityTier: 'Launch Wave 1',
    keyCantonments: ['Pune', 'Mumbai Colaba', 'Nashik (Deolali)', 'Nagpur'],
  },
  {
    state: 'Rajasthan',
    esmPopulation: 212400,
    registeredNgos: 11200,
    plfsHourlyBaselineInr: 162,
    avgTaskPayoutInr: 1260,
    priorityTier: 'Wave 2 Expansion',
    keyCantonments: ['Jaipur', 'Jodhpur', 'Bikaner', 'Ajmer'],
  },
  {
    state: 'Kerala',
    esmPopulation: 188900,
    registeredNgos: 8340,
    plfsHourlyBaselineInr: 210,
    avgTaskPayoutInr: 1560,
    priorityTier: 'Wave 2 Expansion',
    keyCantonments: ['Kochi Naval Base', 'Thiruvananthapuram', 'Kannur'],
  },
  {
    state: 'Tamil Nadu',
    esmPopulation: 172300,
    registeredNgos: 16500,
    plfsHourlyBaselineInr: 178,
    avgTaskPayoutInr: 1390,
    priorityTier: 'Wave 2 Expansion',
    keyCantonments: ['Chennai', 'Wellington', 'Coimbatore'],
  },
  {
    state: 'Uttarakhand',
    esmPopulation: 148600,
    registeredNgos: 4120,
    plfsHourlyBaselineInr: 168,
    avgTaskPayoutInr: 1350,
    priorityTier: 'Launch Wave 1',
    keyCantonments: ['Dehradun', 'Lansdowne', 'Ranikhet', 'Roorkee'],
  },
  {
    state: 'Karnataka',
    esmPopulation: 95400,
    registeredNgos: 14800,
    plfsHourlyBaselineInr: 205,
    avgTaskPayoutInr: 1510,
    priorityTier: 'Regional Hub',
    keyCantonments: ['Bengaluru MEG', 'Belagavi'],
  },
  {
    state: 'Delhi NCT',
    esmPopulation: 68200,
    registeredNgos: 12600,
    plfsHourlyBaselineInr: 195,
    avgTaskPayoutInr: 1480,
    priorityTier: 'Launch Wave 1',
    keyCantonments: ['Delhi Cantt', 'Dwarka', 'Noida Border'],
  },
  {
    state: 'Chandigarh',
    esmPopulation: 42500,
    registeredNgos: 1840,
    plfsHourlyBaselineInr: 190,
    avgTaskPayoutInr: 1420,
    priorityTier: 'Launch Wave 1',
    keyCantonments: ['Sector 17', 'Chandimandir'],
  },
];

export const DATASET_CATALOG: DatasetReference[] = [
  {
    id: 'ds-ksb',
    pillar: 'Supply & Skills',
    name: 'State-wise Ex-Servicemen Population Data',
    publisher: 'Kendriya Sainik Board (KSB) / Ministry of Defence (PIB)',
    where: 'ksb.gov.in & pib.gov.in',
    format: 'Web tables / PIB Parliament releases',
    identifier: 'ESM Total > 2.77M across 36 States/UTs',
    appRole: 'Weights veteran supply density by state/cantonment to prioritize launch cities in Regional Density.',
    sampleRecord: {
      state: 'Uttarakhand',
      esm_count: 148600,
      zila_sainik_boards: 13,
      launch_wave: 'Wave 1',
    },
  },
  {
    id: 'ds-dgr',
    pillar: 'Supply & Skills',
    name: 'DGR Directory of Equation of Service Trades',
    publisher: 'Directorate General Resettlement (DESW, MoD)',
    where: 'dgrindia.gov.in / desw.gov.in',
    format: 'PDFs / Structured Trade Equations',
    identifier: 'Army / Navy / Air Force / Coast Guard / CAPF Crosswalk',
    appRole: 'Translates uniformed forces trades (Signals, EME, AMC, CAPF/NDRF, Coast Guard) into verified civilian service skills.',
    sampleRecord: {
      service_trade: 'Corps of Signals - Telecom Tech Class I',
      rank_band: 'Havildar / Naik',
      civilian_equiv: 'Telecom & Security Network Technician',
    },
  },
  {
    id: 'ds-nco',
    pillar: 'Supply & Skills',
    name: 'National Classification of Occupations (NCO-2015)',
    publisher: 'Ministry of Labour & Employment (NCS)',
    where: 'ncs.gov.in & Kaggle (NCO-2015 CSV)',
    format: 'CSV / PDF',
    identifier: '8-digit Standardized Occupation Codes',
    appRole: 'Powers structured skill tags (e.g., 3221.0100, 7231.0200) and algorithmic veteran-to-task matching.',
    sampleRecord: {
      nco_2015_code: '3221.0100',
      occupation_title: 'Community Nursing & First-Aid Care Coordinator',
      skill_level: 3,
    },
  },
  {
    id: 'ds-darpan',
    pillar: 'Community Demand',
    name: 'NGO Darpan Master Data',
    publisher: 'NITI Aayog',
    where: 'ngodarpan.gov.in · Dataful · GitHub (dattatembare/ngo-data)',
    format: 'CSV / XLSX / Parquet',
    identifier: 'Unique Darpan IDs (e.g., DL/2021/0284910)',
    appRole: 'Seeds verified NGO/community task posters by state, district, and social sector.',
    sampleRecord: {
      darpan_id: 'UK/2022/0310824',
      ngo_name: 'Himalayan Jal Seva Kendra',
      district: 'Dehradun',
      sector: 'Environment & Water',
    },
  },
  {
    id: 'ds-mybharat',
    pillar: 'Community Demand',
    name: 'MY Bharat & NYKS Community Program Guidelines',
    publisher: 'Ministry of Youth Affairs & Sports',
    where: 'mybharat.gov.in & nyks.nic.in',
    format: 'Web portals / Programmatic guidelines',
    identifier: 'Grassroots Civic & Youth Task Taxonomy',
    appRole: 'Defines standard Indian micro-volunteering categories (disaster prep, civic audits, NCC mentoring).',
    sampleRecord: {
      program_code: 'NYKS-CIVIC-04',
      category: 'Disaster Readiness & Physical Drill',
      verification_mode: 'Ward / NGO Sign-off',
    },
  },
  {
    id: 'ds-pincode',
    pillar: 'Hyperlocal Location',
    name: 'All India Pincode Directory (India Post)',
    publisher: 'Department of Posts / Open Government Data (OGD)',
    where: 'data.gov.in · GitHub (dropdevrahul/pincodes-india)',
    format: 'CSV / JSON / XML REST API',
    identifier: 'OGD Resource ID: 6176ee09-3d56-4a3b-8115-21841576b2f6',
    appRole: 'Resolves 6-digit pincode to taluk/district/state and computes Haversine hyperlocal distance.',
    sampleRecord: {
      pincode: '110010',
      office: 'Delhi Cantt S.O',
      district: 'New Delhi',
      state: 'Delhi NCT',
    },
  },
  {
    id: 'ds-lgd',
    pillar: 'Hyperlocal Location',
    name: 'Local Government Directory (LGD) & Data{Meet} Maps',
    publisher: 'Ministry of Panchayati Raj / Data{Meet} Community',
    where: 'lgdirectory.gov.in & github.com/datameet/maps',
    format: 'CSV / GeoJSON / Shapefiles',
    identifier: 'LGD State & District Codes',
    appRole: 'Standardizes administrative district codes for geofencing and regional density views.',
    sampleRecord: {
      lgd_district_code: '0505',
      district_name: 'Dehradun',
      state_name: 'Uttarakhand',
    },
  },
  {
    id: 'ds-urban',
    pillar: 'Pricing & Marketplace',
    name: 'Urban Company India Services Dataset',
    publisher: 'Kaggle Public Benchmark',
    where: 'Kaggle (Urban_Company_India_Services_Data)',
    format: 'CSV',
    identifier: 'City-wise Service Fee & Rating Benchmarks',
    appRole: 'Calibrates task pricing so communities save ~25–30% vs commercial marketplaces while paying veterans fairly.',
    sampleRecord: {
      city: 'Pune',
      service_category: 'Appliance & Utility Inspection',
      commercial_rate_inr: 599,
      raahat_relief_hourly_inr: 380,
    },
  },
  {
    id: 'ds-gig',
    pillar: 'Pricing & Marketplace',
    name: 'India Gig and Platform Workers Dataset (2023–2026)',
    publisher: 'Kaggle Public Workforce Dataset',
    where: 'Kaggle ("India Gig and Platform Workers Dataset")',
    format: 'CSV',
    identifier: 'Earnings, Hours & Commission Sensitivity',
    appRole: 'Models micro-task durations (2–4 hrs) and tests the 8–10% platform commission take-rate.',
    sampleRecord: {
      worker_tier: 'Skilled Technical',
      avg_task_hours: 3.5,
      platform_commission_pct: 9.0,
      net_retention_pct: 91.0,
    },
  },
  {
    id: 'ds-plfs',
    pillar: 'Pricing & Marketplace',
    name: 'MoSPI PLFS & NITI Aayog Booming Gig Economy Report',
    publisher: 'Ministry of Statistics & Programme Implementation / NITI Aayog',
    where: 'mospi.gov.in · microdata.gov.in · Dataful',
    format: 'Microdata / Summary Tables / PDF',
    identifier: 'PLFS Regional Hourly Wage Baselines',
    appRole: 'Enforces minimum fair-wage guardrails per state when posters configure task payouts.',
    sampleRecord: {
      state: 'Delhi NCT',
      plfs_urban_hourly_floor_inr: 195,
      recommended_veteran_floor_inr: 280,
    },
  },
];

export function getPincodeInfo(pincode: string): PincodeRecord | undefined {
  return PINCODE_DIRECTORY.find((p) => p.pincode === pincode.trim());
}

export function haversineKm(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Math.round(R * c * 10) / 10;
}

export function getDistanceBetweenPincodes(pinA: string, pinB: string): number | null {
  const a = getPincodeInfo(pinA);
  const b = getPincodeInfo(pinB);
  if (!a || !b) return null;
  if (a.pincode === b.pincode) return 1.2;
  return haversineKm(a.lat, a.lng, b.lat, b.lng);
}

export function computeCommissionBreakdown(grossAmountInr: number, feePct: number) {
  const clampedPct = Math.min(10, Math.max(8, feePct));
  const platformFeeInr = Math.round((grossAmountInr * clampedPct) / 100);
  const netVeteranPayoutInr = grossAmountInr - platformFeeInr;
  return {
    grossAmountInr,
    feePct: clampedPct,
    platformFeeInr,
    netVeteranPayoutInr,
  };
}

export function computeVeteranTaskMatch(veteran: VeteranProfile, task: MicroTask) {
  const trade = TRADE_MAPPINGS.find((t) => t.id === veteran.tradeId);
  const exactNcoMatch = veteran.ncoCode === task.requiredNcoCode;
  const sectorMatch = trade ? trade.eligibleSectors.includes(task.sector) : false;
  const distanceKm = getDistanceBetweenPincodes(veteran.pincode, task.pincode);

  let score = 45;
  if (exactNcoMatch) score += 35;
  else if (sectorMatch) score += 20;

  if (distanceKm !== null) {
    if (distanceKm <= 10) score += 20;
    else if (distanceKm <= 25) score += 14;
    else if (distanceKm <= 60) score += 6;
  } else if (veteran.state === task.state) {
    score += 10;
  }

  return {
    score: Math.min(99, score),
    exactNcoMatch,
    sectorMatch,
    distanceKm,
  };
}

export const BOOKABLE_SERVICES: BookableService[] = [
  {
    id: 'svc-elder-care',
    title: 'Elder Care',
    shortDesc: 'Health checkups, medicine pickup & hospital escort.',
    deliverables: ['BP & oxygen check', 'Medicine help', 'Clinic escort'],
    sector: TaskSector.ELDERLY_CARE,
    tradeId: 'tr-amc',
    defaultDurationHours: 2,
    recommendedFeePct: 9.0,
    imageUrl: '/src/assets/images/service_elder_care_1796210490362.jpg',
  },
  {
    id: 'svc-elec-solar',
    title: 'Electrical & Solar',
    shortDesc: 'Home wiring, MCB checks, inverter & solar care.',
    deliverables: ['Switchboard check', 'Inverter check', 'Earthing test'],
    sector: TaskSector.TECHNICAL,
    tradeId: 'tr-navy-elec',
    defaultDurationHours: 2,
    recommendedFeePct: 9.0,
    imageUrl: '/src/assets/images/service_electrical_solar_1796215098138.jpg',
  },
  {
    id: 'svc-cctv-net',
    title: 'CCTV & Wi-Fi',
    shortDesc: 'Camera setup, intercom repair & Wi-Fi coverage fix.',
    deliverables: ['Camera setup', 'Intercom check', 'Wi-Fi fix'],
    sector: TaskSector.TECHNICAL,
    tradeId: 'tr-signals',
    defaultDurationHours: 2,
    recommendedFeePct: 9.0,
    imageUrl: '/src/assets/images/service_cctv_tech_1796210490225.jpg',
  },
  {
    id: 'svc-genset-pump',
    title: 'Water Pump & Power',
    shortDesc: 'Water motor, overhead pump & backup generator check.',
    deliverables: ['Pump check', 'Generator check', 'Meter inspection'],
    sector: TaskSector.CIVIC_WORK,
    tradeId: 'tr-eme',
    defaultDurationHours: 2,
    recommendedFeePct: 9.0,
    imageUrl: '/src/assets/images/service_pump_genset_1796215098325.jpg',
  },
  {
    id: 'svc-disaster-relief',
    title: 'Emergency & Relief',
    shortDesc: 'First-aid camp setup, relief kits & safety drills.',
    deliverables: ['First-aid setup', 'Relief packing', 'Safety drill'],
    sector: TaskSector.DISASTER_RELIEF,
    tradeId: 'tr-capf-ndrf',
    defaultDurationHours: 3,
    recommendedFeePct: 8.5,
    imageUrl: '/src/assets/images/service_disaster_relief_1796210491118.jpg',
  },
  {
    id: 'svc-youth-safety',
    title: 'Fitness & Safety',
    shortDesc: 'Morning fitness training & society/school safety.',
    deliverables: ['Fitness coaching', 'Morning drill', 'Campus patrol'],
    sector: TaskSector.EDUCATION,
    tradeId: 'tr-iaf-drill',
    defaultDurationHours: 2,
    recommendedFeePct: 8.5,
    imageUrl: '/src/assets/images/service_youth_fitness_1796210491647.jpg',
  },
];

export interface MarketBookingQuote {
  stateName: string;
  areaType: 'Urban' | 'Rural';
  nearArmyHq: boolean;
  plfsHourlyFloorInr: number;
  regionalMultiplier: number;
  skillHourlyRateInr: number;
  expressSurchargePct: number;
  effectiveHourlyInr: number;
  grossBookingInr: number;
  platformFeePct: number;
  platformFeeInr: number;
  netVolunteerInr: number;
  commercialBenchmarkInr: number;
  savingsPct: number;
  estimatedClusterPool: number;
  stateEsmTotal: number;
  stateNgoCount: number;
}

const PINCODE_LOCALITY_OFFSET: Record<string, number> = {
  '180004': 0.09,  // Gandhi Nagar (highest urban Jammu rate)
  '180001': 0.02,  // Jammu City
  '180003': 0.0,   // Jammu Cantt (adds +0.08 Near Army HQ)
  '182301': -0.06, // Katra (lower than Jammu)
  '182101': 0.02,  // Udhampur (adds +0.08 Near Army HQ)
  '185131': 0.02,  // Rajouri (Rural +0.15 & Near Army HQ +0.08)
};

export function calculateMarketBookingQuote(params: {
  pincode: string;
  tradeId: string;
  durationHours: number;
  isExpressSlot: boolean;
  platformFeePct: number;
}): MarketBookingQuote {
  const pinInfo = getPincodeInfo(params.pincode);
  const stateName = pinInfo?.state ?? 'Jammu & Kashmir';
  const areaType = pinInfo?.areaType ?? 'Urban';
  const nearArmyHq = pinInfo?.nearArmyHq ?? false;
  const stateRow =
    STATE_SUPPLY_DEMAND.find((s) => s.state === stateName) ?? STATE_SUPPLY_DEMAND[0];
  const trade = TRADE_MAPPINGS.find((t) => t.id === params.tradeId) ?? TRADE_MAPPINGS[0];

  // Calculate regional multiplier from:
  // 1) State baseline wage (PLFS)
  // 2) Rural (+15%) vs Urban (0%)
  // 3) Near Army HQ / Cantonment (+8%)
  // 4) Specific city/town adjustment (e.g., Gandhi Nagar > Jammu > Katra)
  const stateRatio = stateRow.plfsHourlyBaselineInr / 180;
  const ruralFactor = areaType === 'Rural' ? 0.15 : 0;
  const armyHqFactor = nearArmyHq ? 0.08 : 0;
  const localityOffset = PINCODE_LOCALITY_OFFSET[params.pincode] ?? 0;

  const regionalMultiplier = Number(
    (stateRatio + ruralFactor + armyHqFactor + localityOffset).toFixed(2)
  );
  const skillHourlyRateInr = Math.max(
    stateRow.plfsHourlyBaselineInr + 80,
    Math.round(trade.recommendedHourlyInr * Math.max(0.82, Math.min(1.3, regionalMultiplier)))
  );

  const expressSurchargePct = params.isExpressSlot ? 10 : 0;
  const effectiveHourlyInr =
    Math.round((skillHourlyRateInr * (1 + expressSurchargePct / 100)) / 10) * 10;
  const grossBookingInr = Math.round((effectiveHourlyInr * params.durationHours) / 10) * 10;

  const { feePct, platformFeeInr, netVeteranPayoutInr } = computeCommissionBreakdown(
    grossBookingInr,
    params.platformFeePct
  );

  const commercialBenchmarkInr = Math.round(
    trade.urbanCompanyEquivInr * params.durationHours * (params.isExpressSlot ? 1.1 : 1.0)
  );
  const savingsPct = Math.max(
    0,
    Math.round(((commercialBenchmarkInr - grossBookingInr) / Math.max(1, commercialBenchmarkInr)) * 100)
  );

  const estimatedClusterPool = Math.max(
    18,
    Math.round((stateRow.esmPopulation * 0.00038) + (stateRow.registeredNgos * 0.0012))
  );

  return {
    stateName,
    areaType,
    nearArmyHq,
    plfsHourlyFloorInr: stateRow.plfsHourlyBaselineInr,
    regionalMultiplier,
    skillHourlyRateInr,
    expressSurchargePct,
    effectiveHourlyInr,
    grossBookingInr,
    platformFeePct: feePct,
    platformFeeInr,
    netVolunteerInr: netVeteranPayoutInr,
    commercialBenchmarkInr,
    savingsPct,
    estimatedClusterPool,
    stateEsmTotal: stateRow.esmPopulation,
    stateNgoCount: stateRow.registeredNgos,
  };
}

export function formatInr(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}
