import { Component, OnInit, ViewChild } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { selectAllOrders, selectOrdersLoading, selectOrdersError, selectOrdersSortedByDate } from '../../store/orders/orders.selectors';
import { selectCurrentUser, selectIsResident, selectIsCollector, selectIsAdmin } from '../../store/auth/auth.selectors';
import * as OrdersActions from '../../store/orders/orders.actions';
import { Order, OrderStatus, GarbageType } from '../../core/models/order.model';
import { OrderService } from '../../core/services/order.service';
import { PointsService } from '../../core/services/points.service';
import { MatDialog } from '@angular/material/dialog';
import { OrderDetailDialogComponent } from './order-detail-dialog/order-detail-dialog.component';
import { User } from '../../core/models/user.model';

@Component({
  selector: 'app-orders',
  templateUrl: './orders.component.html',
  styleUrls: ['./orders.component.css']
})
export class OrdersComponent implements OnInit {
  orders$!: Observable<Order[]>;
  loading$!: Observable<boolean>;
  error$!: Observable<string | null>;
  currentUser$!: Observable<User | null>;
  isResident$!: Observable<boolean>;
  isCollector$!: Observable<boolean>;
  isAdmin$!: Observable<boolean>;

  displayedColumns: string[] = ['orderNumber', 'userName', 'garbageType', 'estimatedWeight', 'scheduledDate', 'status', 'actions'];
  dataSource!: MatTableDataSource<Order>;

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  statusFilter = '';
  orderStatuses = [
    { value: '', label: '全部状态' },
    { value: OrderStatus.PENDING, label: '待接单' },
    { value: OrderStatus.ACCEPTED, label: '已接单' },
    { value: OrderStatus.IN_PROGRESS, label: '进行中' },
    { value: OrderStatus.COMPLETED, label: '已完成' },
    { value: OrderStatus.CANCELLED, label: '已取消' }
  ];

  constructor(
    private store: Store,
    private orderService: OrderService,
    private pointsService: PointsService,
    private dialog: MatDialog
  ) { }

  ngOnInit(): void {
    this.orders$ = this.store.select(selectOrdersSortedByDate);
    this.loading$ = this.store.select(selectOrdersLoading);
    this.error$ = this.store.select(selectOrdersError);
    this.currentUser$ = this.store.select(selectCurrentUser);
    this.isResident$ = this.store.select(selectIsResident);
    this.isCollector$ = this.store.select(selectIsCollector);
    this.isAdmin$ = this.store.select(selectIsAdmin);

    this.store.dispatch(OrdersActions.loadMyOrders());

    this.orders$.subscribe(orders => {
      this.dataSource = new MatTableDataSource(orders);
      this.dataSource.paginator = this.paginator;
      this.dataSource.sort = this.sort;
    });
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

  applyFilter(event: Event): void {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();

    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }

  applyStatusFilter(): void {
    if (this.statusFilter) {
      this.orders$.subscribe(orders => {
        const filtered = orders.filter(o => o.status === this.statusFilter);
        this.dataSource = new MatTableDataSource(filtered);
        this.dataSource.paginator = this.paginator;
        this.dataSource.sort = this.sort;
      });
    } else {
      this.orders$.subscribe(orders => {
        this.dataSource = new MatTableDataSource(orders);
        this.dataSource.paginator = this.paginator;
        this.dataSource.sort = this.sort;
      });
    }
  }

  viewDetail(order: Order): void {
    this.dialog.open(OrderDetailDialogComponent, {
      width: '600px',
      data: {
        order,
        isResident: false,
        isCollector: false,
        isAdmin: false
      }
    });
  }

  acceptOrder(order: Order): void {
    this.store.dispatch(OrdersActions.acceptOrder({ orderId: order.id }));
  }

  completeOrder(order: Order): void {
    const actualWeight = prompt('请输入实际重量 (kg):');
    if (actualWeight && !isNaN(parseFloat(actualWeight)) && parseFloat(actualWeight) > 0) {
      const weight = parseFloat(actualWeight);
      this.store.dispatch(OrdersActions.updateOrderStatus({
        request: {
          orderId: order.id,
          status: OrderStatus.COMPLETED,
          actualWeight: weight
        }
      }));
      
      const points = Math.floor(weight * 10);
      const garbageTypeName = this.orderService.getGarbageTypeName(order.garbageType);
      const description = `回收${garbageTypeName} ${weight}kg，获得积分`;
      this.pointsService.addPoints(order.userId, points, description, order.id).subscribe();
    }
  }

  cancelOrder(order: Order): void {
    if (confirm('确定要取消这个订单吗？')) {
      this.store.dispatch(OrdersActions.cancelOrder({ orderId: order.id }));
    }
  }

  canAcceptOrder(order: Order): boolean {
    return order.status === OrderStatus.PENDING;
  }

  canCompleteOrder(order: Order): boolean {
    return order.status === OrderStatus.ACCEPTED || order.status === OrderStatus.IN_PROGRESS;
  }

  canCancelOrder(order: Order): boolean {
    return order.status === OrderStatus.PENDING || order.status === OrderStatus.ACCEPTED;
  }
}
