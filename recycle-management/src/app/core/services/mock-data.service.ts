import { Injectable } from '@angular/core';
import { User, UserRole } from '../models/user.model';
import { Order, OrderStatus, GarbageType } from '../models/order.model';
import { PointsTransaction, PointsTransactionType, Product } from '../models/points.model';
import { RecyclingStatistics, MonthlyTrend, GarbageTypeStat } from '../models/statistics.model';

@Injectable({
  providedIn: 'root'
})
export class MockDataService {
  private users: User[] = [
    {
      id: '1',
      username: 'resident1',
      email: 'resident1@example.com',
      password: '123456',
      role: UserRole.RESIDENT,
      name: '张三',
      phone: '13800138001',
      address: '阳光小区1号楼1单元101室',
      points: 520,
      createdAt: new Date('2024-01-15'),
      isActive: true
    },
    {
      id: '2',
      username: 'collector1',
      email: 'collector1@example.com',
      password: '123456',
      role: UserRole.COLLECTOR,
      name: '李四',
      phone: '13800138002',
      address: '阳光小区物业办公室',
      points: 0,
      createdAt: new Date('2024-01-10'),
      isActive: true
    },
    {
      id: '3',
      username: 'admin',
      email: 'admin@example.com',
      password: '123456',
      role: UserRole.ADMIN,
      name: '管理员',
      phone: '13800138000',
      address: '社区管理中心',
      points: 0,
      createdAt: new Date('2024-01-01'),
      isActive: true
    }
  ];

  private orders: Order[] = [
    {
      id: '1',
      orderNumber: 'ORD20240401001',
      userId: '1',
      userName: '张三',
      userPhone: '13800138001',
      userAddress: '阳光小区1号楼1单元101室',
      collectorId: '2',
      collectorName: '李四',
      garbageType: GarbageType.RECYCLABLE,
      estimatedWeight: 5,
      actualWeight: 4.8,
      scheduledDate: new Date('2024-04-02'),
      scheduledTime: '09:00-11:00',
      status: OrderStatus.COMPLETED,
      notes: '旧报纸和纸箱',
      pointsEarned: 48,
      createdAt: new Date('2024-04-01'),
      updatedAt: new Date('2024-04-02')
    },
    {
      id: '2',
      orderNumber: 'ORD20240415001',
      userId: '1',
      userName: '张三',
      userPhone: '13800138001',
      userAddress: '阳光小区1号楼1单元101室',
      collectorId: null,
      collectorName: null,
      garbageType: GarbageType.KITCHEN,
      estimatedWeight: 2,
      actualWeight: null,
      scheduledDate: new Date('2024-04-16'),
      scheduledTime: '14:00-16:00',
      status: OrderStatus.PENDING,
      notes: '厨余垃圾',
      pointsEarned: null,
      createdAt: new Date('2024-04-15'),
      updatedAt: new Date('2024-04-15')
    },
    {
      id: '3',
      orderNumber: 'ORD20240410001',
      userId: '1',
      userName: '张三',
      userPhone: '13800138001',
      userAddress: '阳光小区1号楼1单元101室',
      collectorId: '2',
      collectorName: '李四',
      garbageType: GarbageType.HAZARDOUS,
      estimatedWeight: 0.5,
      actualWeight: null,
      scheduledDate: new Date('2024-04-11'),
      scheduledTime: '10:00-12:00',
      status: OrderStatus.ACCEPTED,
      notes: '过期电池',
      pointsEarned: null,
      createdAt: new Date('2024-04-10'),
      updatedAt: new Date('2024-04-10')
    }
  ];

  private pointsTransactions: PointsTransaction[] = [
    {
      id: '1',
      userId: '1',
      orderId: '1',
      type: PointsTransactionType.EARNED,
      amount: 48,
      balance: 520,
      description: '回收可回收物 4.8kg，获得积分',
      createdAt: new Date('2024-04-02')
    },
    {
      id: '2',
      userId: '1',
      orderId: null,
      type: PointsTransactionType.EARNED,
      amount: 100,
      balance: 472,
      description: '新用户注册奖励',
      createdAt: new Date('2024-01-15')
    }
  ];

  private products: Product[] = [
    {
      id: '1',
      name: '洗洁精',
      description: '500ml瓶装洗洁精',
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=500ml%20bottle%20dishwashing%20liquid%20product%20photo&image_size=square',
      pointsRequired: 100,
      stock: 50,
      category: '日用品',
      isActive: true
    },
    {
      id: '2',
      name: '卫生纸',
      description: '10卷装卫生纸',
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=10%20rolls%20toilet%20paper%20package%20product%20photo&image_size=square',
      pointsRequired: 80,
      stock: 100,
      category: '日用品',
      isActive: true
    },
    {
      id: '3',
      name: '洗衣液',
      description: '2L瓶装洗衣液',
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=2L%20bottle%20laundry%20detergent%20product%20photo&image_size=square',
      pointsRequired: 200,
      stock: 30,
      category: '日用品',
      isActive: true
    },
    {
      id: '4',
      name: '垃圾袋',
      description: '50只装加厚垃圾袋',
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=50%20pieces%20thick%20garbage%20bags%20package%20product%20photo&image_size=square',
      pointsRequired: 50,
      stock: 200,
      category: '日用品',
      isActive: true
    }
  ];

  constructor() { }

  getUsers(): User[] {
    return [...this.users];
  }

  getUserById(id: string): User | undefined {
    return this.users.find(u => u.id === id);
  }

  getUserByUsername(username: string): User | undefined {
    return this.users.find(u => u.username === username);
  }

  getUserByEmail(email: string): User | undefined {
    return this.users.find(u => u.email === email);
  }

  createUser(user: Omit<User, 'id' | 'createdAt' | 'isActive' | 'points'>): User {
    const newUser: User = {
      ...user,
      id: (this.users.length + 1).toString(),
      points: 100,
      createdAt: new Date(),
      isActive: true
    };
    this.users.push(newUser);
    return newUser;
  }

  updateUser(id: string, updates: Partial<User>): User | undefined {
    const index = this.users.findIndex(u => u.id === id);
    if (index !== -1) {
      this.users[index] = { ...this.users[index], ...updates };
      return this.users[index];
    }
    return undefined;
  }

  getOrders(): Order[] {
    return [...this.orders];
  }

  getOrderById(id: string): Order | undefined {
    return this.orders.find(o => o.id === id);
  }

  getOrdersByUserId(userId: string): Order[] {
    return this.orders.filter(o => o.userId === userId);
  }

  getOrdersByCollectorId(collectorId: string): Order[] {
    return this.orders.filter(o => o.collectorId === collectorId);
  }

  createOrder(order: Omit<Order, 'id' | 'orderNumber' | 'collectorId' | 'collectorName' | 'actualWeight' | 'status' | 'pointsEarned' | 'createdAt' | 'updatedAt'>, user: User): Order {
    const orderCount = this.orders.filter(o => 
      o.createdAt.toDateString() === new Date().toDateString()
    ).length + 1;
    
    const newOrder: Order = {
      ...order,
      id: (this.orders.length + 1).toString(),
      orderNumber: `ORD${new Date().toISOString().slice(0, 10).replace(/-/g, '')}${orderCount.toString().padStart(3, '0')}`,
      collectorId: null,
      collectorName: null,
      actualWeight: null,
      status: OrderStatus.PENDING,
      pointsEarned: null,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    this.orders.push(newOrder);
    return newOrder;
  }

  updateOrder(id: string, updates: Partial<Order>): Order | undefined {
    const index = this.orders.findIndex(o => o.id === id);
    if (index !== -1) {
      this.orders[index] = { 
        ...this.orders[index], 
        ...updates,
        updatedAt: new Date()
      };
      return this.orders[index];
    }
    return undefined;
  }

  getPointsTransactions(): PointsTransaction[] {
    return [...this.pointsTransactions];
  }

  getPointsTransactionsByUserId(userId: string): PointsTransaction[] {
    return this.pointsTransactions.filter(t => t.userId === userId);
  }

  createPointsTransaction(transaction: Omit<PointsTransaction, 'id'>): PointsTransaction {
    const newTransaction: PointsTransaction = {
      ...transaction,
      id: (this.pointsTransactions.length + 1).toString()
    };
    this.pointsTransactions.push(newTransaction);
    return newTransaction;
  }

  getProducts(): Product[] {
    return [...this.products];
  }

  getProductById(id: string): Product | undefined {
    return this.products.find(p => p.id === id);
  }

  updateProductStock(id: string, quantity: number): Product | undefined {
    const index = this.products.findIndex(p => p.id === id);
    if (index !== -1) {
      this.products[index].stock -= quantity;
      return this.products[index];
    }
    return undefined;
  }

  getStatistics(): RecyclingStatistics {
    const totalWeight = this.orders
      .filter(o => o.status === OrderStatus.COMPLETED && o.actualWeight)
      .reduce((sum, o) => sum + (o.actualWeight || 0), 0);
    
    const totalOrders = this.orders.length;
    const totalPointsEarned = this.pointsTransactions
      .filter(t => t.type === PointsTransactionType.EARNED)
      .reduce((sum, t) => sum + t.amount, 0);
    
    const activeUsers = this.users.filter(u => u.isActive).length;

    const garbageTypeStats: GarbageTypeStat[] = [];
    const typeMap = new Map<string, { weight: number; orders: number }>();
    
    this.orders
      .filter(o => o.status === OrderStatus.COMPLETED)
      .forEach(o => {
        const type = o.garbageType;
        if (!typeMap.has(type)) {
          typeMap.set(type, { weight: 0, orders: 0 });
        }
        const stats = typeMap.get(type)!;
        stats.weight += o.actualWeight || 0;
        stats.orders += 1;
      });

    typeMap.forEach((value, key) => {
      garbageTypeStats.push({
        type: key,
        weight: value.weight,
        orders: value.orders,
        percentage: totalWeight > 0 ? (value.weight / totalWeight) * 100 : 0
      });
    });

    const monthlyTrend: MonthlyTrend[] = [];
    const monthMap = new Map<string, { weight: number; orders: number; points: number }>();
    
    this.orders
      .filter(o => o.status === OrderStatus.COMPLETED)
      .forEach(o => {
        const monthKey = o.createdAt.toISOString().slice(0, 7);
        if (!monthMap.has(monthKey)) {
          monthMap.set(monthKey, { weight: 0, orders: 0, points: 0 });
        }
        const stats = monthMap.get(monthKey)!;
        stats.weight += o.actualWeight || 0;
        stats.orders += 1;
        stats.points += o.pointsEarned || 0;
      });

    monthMap.forEach((value, key) => {
      const [year, month] = key.split('-').map(Number);
      monthlyTrend.push({
        month: key,
        year,
        weight: value.weight,
        orders: value.orders,
        points: value.points
      });
    });

    return {
      totalWeight,
      totalOrders,
      totalPointsEarned,
      activeUsers,
      garbageTypeBreakdown: garbageTypeStats,
      monthlyTrend: monthlyTrend.sort((a, b) => a.month.localeCompare(b.month)),
      dailyTrend: []
    };
  }
}
