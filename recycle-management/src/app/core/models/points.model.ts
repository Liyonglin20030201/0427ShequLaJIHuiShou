export enum PointsTransactionType {
  EARNED = 'earned',
  SPENT = 'spent',
  ADJUSTMENT = 'adjustment'
}

export interface PointsTransaction {
  id: string;
  userId: string;
  orderId: string | null;
  type: PointsTransactionType;
  amount: number;
  balance: number;
  description: string;
  createdAt: Date;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  image: string;
  pointsRequired: number;
  stock: number;
  category: string;
  isActive: boolean;
}

export interface ExchangeOrder {
  id: string;
  userId: string;
  userName: string;
  productId: string;
  productName: string;
  pointsSpent: number;
  quantity: number;
  status: 'pending' | 'approved' | 'rejected' | 'delivered';
  createdAt: Date;
  updatedAt: Date;
}

export interface PointsStatistics {
  totalEarned: number;
  totalSpent: number;
  currentBalance: number;
  transactions: PointsTransaction[];
}
