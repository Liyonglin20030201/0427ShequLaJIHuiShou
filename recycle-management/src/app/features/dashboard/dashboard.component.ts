import { Component, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { selectCurrentUser, selectIsResident, selectIsCollector, selectIsAdmin } from '../../store/auth/auth.selectors';
import { selectAllOrders } from '../../store/orders/orders.selectors';
import * as OrdersActions from '../../store/orders/orders.actions';
import { User } from '../../core/models/user.model';
import { Order } from '../../core/models/order.model';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  currentUser$!: Observable<User | null>;
  isResident$!: Observable<boolean>;
  isCollector$!: Observable<boolean>;
  isAdmin$!: Observable<boolean>;
  orders$!: Observable<Order[]>;

  constructor(private store: Store) { }

  ngOnInit(): void {
    this.currentUser$ = this.store.select(selectCurrentUser);
    this.isResident$ = this.store.select(selectIsResident);
    this.isCollector$ = this.store.select(selectIsCollector);
    this.isAdmin$ = this.store.select(selectIsAdmin);
    this.orders$ = this.store.select(selectAllOrders);

    this.store.dispatch(OrdersActions.loadMyOrders());
  }
}
