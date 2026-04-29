export enum RecyclingPointType {
  FIXED = 'fixed',
  SMART = 'smart',
  COMMUNITY = 'community'
}

export enum CrowdingLevel {
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high'
}

export interface RecyclingPoint {
  id: string;
  name: string;
  type: RecyclingPointType;
  address: string;
  latitude: number;
  longitude: number;
  openingHours: string;
  phone: string;
  description: string;
  image: string;
  distance?: number;
  acceptedTypes: GarbageTypeInfo[];
  crowdingLevel: CrowdingLevel;
  crowdingPercentage: number;
  todayWeight: number;
  todayCount: number;
  isActive: boolean;
  lastUpdated: Date;
}

export interface GarbageTypeInfo {
  type: GarbageTypeEnum;
  name: string;
  icon: string;
  color: string;
}

export enum GarbageTypeEnum {
  RECYCLABLE = 'recyclable',
  KITCHEN = 'kitchen',
  HAZARDOUS = 'hazardous',
  OTHER = 'other'
}

export interface RecyclingPointRanking {
  id: string;
  name: string;
  type: RecyclingPointType;
  todayWeight: number;
  todayCount: number;
  rank: number;
  trend: 'up' | 'down' | 'same';
}

export interface CrowdingHistory {
  pointId: string;
  timestamp: Date;
  percentage: number;
}

export interface MapConfig {
  center: {
    lat: number;
    lng: number;
  };
  zoom: number;
  apiKey?: string;
}
