export type ScreenId = 'overview' | 'console' | 'systems' | 'tours';

export type FxCategory = 'Pyrotechnics' | 'Lasers' | 'Atmospherics' | 'Control';

export type TriggerType = 'pyro' | 'laser' | 'cryo' | 'spark';

export type StageZone =
  | 'Downstage Left'
  | 'Downstage Right'
  | 'Catwalk Truss'
  | 'FOH Delay Tower';

export type CueStatus = 'Armed' | 'Standby' | 'Fired' | 'Bypassed';

export interface ShowCue {
  id: string;
  timecode: string;
  seconds: number;
  name: string;
  category: FxCategory;
  triggerType: TriggerType;
  zone: StageZone;
  universe: string;
  intensity: number;
  durationSec: number;
  status: CueStatus;
}

export interface RigUnit {
  id: string;
  model: string;
  title: string;
  category: FxCategory;
  summary: string;
  dmxFootprint: string;
  powerDraw: string;
  powerKw: number;
  outputSpec: string;
  weightKg: number;
  riggingSpec: string;
  certification: string;
  dayRateUsd: number;
  schematicType: 'flame' | 'laser' | 'cryo' | 'spark' | 'haze' | 'controller';
}

export interface RiderItem {
  unitId: string;
  quantity: number;
}

export interface TourCaseStudy {
  id: string;
  tourName: string;
  client: string;
  venueScale: string;
  metricHeadline: string;
  metricContext: string;
  quote: string;
  directorName: string;
  directorRole: string;
  systemsUsed: string[];
}

export interface TourPreset {
  id: string;
  name: string;
  scale: string;
  crewCount: number;
  items: RiderItem[];
}
