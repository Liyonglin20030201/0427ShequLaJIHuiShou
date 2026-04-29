import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, throwError } from 'rxjs';
import { Order, CreateOrderRequest, UpdateOrderStatusRequest, OrderFilter, OrderStatus, GarbageType } from '../models/order.model';
import { User } from '../models/user.model';
import { PointsTransactionType } from '../models/points.model';
import { MockDataService } from './mock-data.service';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class OrderService {

  constructor(
    private http: HttpClient,
    private mockDataService: MockDataService,
    private authService: AuthService
  ) { }

  createOrder(request: CreateOrderRequest): Observable<Order> {
    const currentUser = this.authService.getCurrentUser();
    if (!currentUser) {
      return throwError(() => new Error('用户未登录'));
    }

    const newOrder = this.mockDataService.createOrder({
      userId: currentUser.id,
      userName: currentUser.name,
      userPhone: currentUser.phone,
      userAddress: currentUser.address,
      garbageType: request.garbageType,
      estimatedWeight: request.estimatedWeight,
      scheduledDate: request.scheduledDate,
      scheduledTime: request.scheduledTime,
      notes: request.notes
    }, currentUser);

    return of(newOrder);
  }

  getOrderById(id: string): Observable<Order | undefined> {
    const order = this.mockDataService.getOrderById(id);
    return of(order);
  }

  getMyOrders(): Observable<Order[]> {
    const currentUser = this.authService.getCurrentUser();
    if (!currentUser) {
      return throwError(() => new Error('用户未登录'));
    }

    let orders: Order[];
    if (currentUser.role === 'resident') {
      orders = this.mockDataService.getOrdersByUserId(currentUser.id);
    } else if (currentUser.role === 'collector') {
      orders = this.mockDataService.getOrdersByCollectorId(currentUser.id);
      
      const pendingOrders = this.mockDataService.getOrders().filter(o => o.status === OrderStatus.PENDING);
      orders = [...pendingOrders, ...orders];
    } else {
      orders = this.mockDataService.getOrders();
    }

    return of(orders);
  }

  getAllOrders(filter?: OrderFilter): Observable<Order[]> {
    let orders = this.mockDataService.getOrders();

    if (filter) {
      if (filter.status) {
        orders = orders.filter(o => o.status === filter.status);
      }
      if (filter.userId) {
        orders = orders.filter(o => o.userId === filter.userId);
      }
      if (filter.collectorId) {
        orders = orders.filter(o => o.collectorId === filter.collectorId);
      }
      if (filter.startDate !== undefined) {
        orders = orders.filter(o => o.createdAt >= filter.startDate!);
      }
      if (filter.endDate !== undefined) {
        orders = orders.filter(o => o.createdAt <= filter.endDate!);
      }
    }

    return of(orders);
  }

  acceptOrder(orderId: string): Observable<Order> {
    const currentUser = this.authService.getCurrentUser();
    if (!currentUser) {
      return throwError(() => new Error('用户未登录'));
    }

    const order = this.mockDataService.getOrderById(orderId);
    if (!order) {
      return throwError(() => new Error('订单不存在'));
    }

    if (order.status !== OrderStatus.PENDING) {
      return throwError(() => new Error('订单状态不允许接单'));
    }

    const updatedOrder = this.mockDataService.updateOrder(orderId, {
      status: OrderStatus.ACCEPTED,
      collectorId: currentUser.id,
      collectorName: currentUser.name
    });

    if (!updatedOrder) {
      return throwError(() => new Error('接单失败'));
    }

    return of(updatedOrder);
  }

  updateOrderStatus(request: UpdateOrderStatusRequest): Observable<Order> {
    const order = this.mockDataService.getOrderById(request.orderId);
    if (!order) {
      return throwError(() => new Error('订单不存在'));
    }

    let pointsEarned: number | null = null;
    if (request.status === OrderStatus.COMPLETED && request.actualWeight) {
      pointsEarned = Math.floor(request.actualWeight * 10);
    }

    const updates: Partial<Order> = {
      status: request.status,
      actualWeight: request.actualWeight,
      pointsEarned
    };

    const updatedOrder = this.mockDataService.updateOrder(request.orderId, updates);
    if (!updatedOrder) {
      return throwError(() => new Error('更新订单状态失败'));
    }

    if (request.status === OrderStatus.COMPLETED && updatedOrder.pointsEarned) {
      const user = this.mockDataService.getUserById(updatedOrder.userId);
      if (user) {
        this.mockDataService.updateUser(updatedOrder.userId, {
          points: user.points + updatedOrder.pointsEarned
        });

        this.mockDataService.createPointsTransaction({
          userId: updatedOrder.userId,
          orderId: updatedOrder.id,
          type: PointsTransactionType.EARNED,
          amount: updatedOrder.pointsEarned,
          balance: user.points + updatedOrder.pointsEarned,
          description: `回收${this.getGarbageTypeName(updatedOrder.garbageType)} ${updatedOrder.actualWeight}kg，获得积分`,
          createdAt: new Date()
        });
      }
    }

    return of(updatedOrder);
  }

  cancelOrder(orderId: string): Observable<Order> {
    const order = this.mockDataService.getOrderById(orderId);
    if (!order) {
      return throwError(() => new Error('订单不存在'));
    }

    if (order.status !== OrderStatus.PENDING && order.status !== OrderStatus.ACCEPTED) {
      return throwError(() => new Error('订单状态不允许取消'));
    }

    const updatedOrder = this.mockDataService.updateOrder(orderId, {
      status: OrderStatus.CANCELLED
    });

    if (!updatedOrder) {
      return throwError(() => new Error('取消订单失败'));
    }

    return of(updatedOrder);
  }

  getOrderStatusName(status: OrderStatus): string {
    const statusMap: Record<OrderStatus, string> = {
      [OrderStatus.PENDING]: '待接单',
      [OrderStatus.ACCEPTED]: '已接单',
      [OrderStatus.IN_PROGRESS]: '进行中',
      [OrderStatus.COMPLETED]: '已完成',
      [OrderStatus.CANCELLED]: '已取消'
    };
    return statusMap[status] || status;
  }

  getGarbageTypeName(type: GarbageType): string {
    const typeMap: Record<GarbageType, string> = {
      [GarbageType.RECYCLABLE]: '可回收物',
      [GarbageType.KITCHEN]: '厨余垃圾',
      [GarbageType.HAZARDOUS]: '有害垃圾',
      [GarbageType.OTHER]: '其他垃圾'
    };
    return typeMap[type] || type;
  }

  getGarbageTypeIcon(type: GarbageType): string {
    const iconMap: Record<GarbageType, string> = {
      [GarbageType.RECYCLABLE]: 'recycling',
      [GarbageType.KITCHEN]: 'restaurant',
      [GarbageType.HAZARDOUS]: 'warning',
      [GarbageType.OTHER]: 'delete'
    };
    return iconMap[type] || 'category';
  }

  getOrderStatusColor(status: OrderStatus): string {
    const colorMap: Record<OrderStatus, string> = {
      [OrderStatus.PENDING]: 'primary',
      [OrderStatus.ACCEPTED]: 'accent',
      [OrderStatus.IN_PROGRESS]: 'accent',
      [OrderStatus.COMPLETED]: 'success',
      [OrderStatus.CANCELLED]: 'warn'
    };
    return colorMap[status] || 'primary';
  }
}
