import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { Store } from '@ngrx/store';
import { Order, OrderStatus, GarbageType } from '../../../core/models/order.model';
import { OrderService } from '../../../core/services/order.service';
import * as OrdersActions from '../../../store/orders/orders.actions';

@Component({
  selector: 'app-order-detail-dialog',
  templateUrl: './order-detail-dialog.component.html',
  styleUrls: ['./order-detail-dialog.component.css']
})
export class OrderDetailDialogComponent implements OnInit {
  order!: Order;
  isResident!: boolean;
  isCollector!: boolean;
  isAdmin!: boolean;
  actualWeight: number = 0;

  constructor(
    public dialogRef: MatDialogRef<OrderDetailDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { order: Order; isResident: boolean; isCollector: boolean; isAdmin: boolean },
    private orderService: OrderService,
    private store: Store
  ) { }

  ngOnInit(): void {
    this.order = this.data.order;
    this.isResident = this.data.isResident;
    this.isCollector = this.data.isCollector;
    this.isAdmin = this.data.isAdmin;
    this.actualWeight = this.order.actualWeight || this.order.estimatedWeight;
  }

  getStatusName(status: OrderStatus): string {
    return this.orderService.getOrderStatusName(status);
  }

  getGarbageTypeName(type: GarbageType): string {
    return this.orderService.getGarbageTypeName(type);
  }

  getStatusColor(status: OrderStatus): string {
    return this.orderService.getOrderStatusColor(status);
  }

  getGarbageTypeIcon(type: GarbageType): string {
    return this.orderService.getGarbageTypeIcon(type);
  }

  getGarbageTypeColor(type: GarbageType): string {
    const colorMap: Record<GarbageType, string> = {
      [GarbageType.RECYCLABLE]: '#2196f3',
      [GarbageType.KITCHEN]: '#4caf50',
      [GarbageType.HAZARDOUS]: '#ff9800',
      [GarbageType.OTHER]: '#9e9e9e'
    };
    return colorMap[type] || '#9e9e9e';
  }

  canAcceptOrder(): boolean {
    return this.isCollector && this.order.status === OrderStatus.PENDING;
  }

  canCompleteOrder(): boolean {
    return this.isCollector && (this.order.status === OrderStatus.ACCEPTED || this.order.status === OrderStatus.IN_PROGRESS);
  }

  canCancelOrder(): boolean {
    return this.order.status === OrderStatus.PENDING || this.order.status === OrderStatus.ACCEPTED;
  }

  acceptOrder(): void {
    this.store.dispatch(OrdersActions.acceptOrder({ orderId: this.order.id }));
    this.dialogRef.close();
  }

  completeOrder(): void {
    if (this.actualWeight <= 0) {
      alert('请输入有效的实际重量');
      return;
    }
    this.store.dispatch(OrdersActions.updateOrderStatus({
      request: {
        orderId: this.order.id,
        status: OrderStatus.COMPLETED,
        actualWeight: this.actualWeight
      }
    }));
    this.dialogRef.close();
  }

  cancelOrder(): void {
    if (confirm('确定要取消这个订单吗？')) {
      this.store.dispatch(OrdersActions.cancelOrder({ orderId: this.order.id }));
      this.dialogRef.close();
    }
  }

  close(): void {
    this.dialogRef.close();
  }
}
