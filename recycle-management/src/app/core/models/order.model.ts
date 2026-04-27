export enum OrderStatus {
  PENDING = 'pending',
  ACCEPTED = 'accepted',
  IN_PROGRESS = 'in_progress',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled'
}

export enum GarbageType {
  RECYCLABLE = 'recyclable',
  KITCHEN = 'kitchen',
  HAZARDOUS = 'hazardous',
  OTHER = 'other'
}

export interface Order {
  id: string;
  orderNumber: string;
  userId: string;
  userName: string;
  userPhone: string;
  userAddress: string;
  collectorId: string | null;
  collectorName: string | null;
  garbageType: GarbageType;
  estimatedWeight: number;
  actualWeight: number | null;
  scheduledDate: Date;
  scheduledTime: string;
  status: OrderStatus;
  notes: string;
  pointsEarned: number | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateOrderRequest {
  garbageType: GarbageType;
  estimatedWeight: number;
  scheduledDate: Date;
  scheduledTime: string;
  notes: string;
}

export interface UpdateOrderStatusRequest {
  orderId: string;
  status: OrderStatus;
  actualWeight?: number;
  notes?: string;
}

export interface OrderFilter {
  status?: OrderStatus;
  userId?: string;
  collectorId?: string;
  startDate?: Date;
  endDate?: Date;
}
