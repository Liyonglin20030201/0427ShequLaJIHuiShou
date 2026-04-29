export interface RecyclingStatistics {
  totalWeight: number;
  totalOrders: number;
  totalPointsEarned: number;
  activeUsers: number;
  garbageTypeBreakdown: GarbageTypeStat[];
  monthlyTrend: MonthlyTrend[];
  dailyTrend: DailyTrend[];
}

export interface GarbageTypeStat {
  type: string;
  weight: number;
  orders: number;
  percentage: number;
}

export interface MonthlyTrend {
  month: string;
  year: number;
  weight: number;
  orders: number;
  points: number;
}

export interface DailyTrend {
  date: string;
  weight: number;
  orders: number;
  points: number;
}

export interface StatisticsFilter {
  startDate: Date;
  endDate: Date;
  userId?: string;
  collectorId?: string;
}
