import { createFeatureSelector, createSelector } from '@ngrx/store';
import { OrdersState } from './orders.reducer';
import { OrderStatus } from '../../core/models/order.model';

export const selectOrdersState = createFeatureSelector<OrdersState>('orders');

export const selectAllOrders = createSelector(
  selectOrdersState,
  (state: OrdersState) => state.orders
);

export const selectSelectedOrder = createSelector(
  selectOrdersState,
  (state: OrdersState) => state.selectedOrder
);

export const selectSelectedOrderId = createSelector(
  selectOrdersState,
  (state: OrdersState) => state.selectedOrderId
);

export const selectOrdersLoading = createSelector(
  selectOrdersState,
  (state: OrdersState) => state.loading
);

export const selectOrdersError = createSelector(
  selectOrdersState,
  (state: OrdersState) => state.error
);

export const selectOrdersSuccessMessage = createSelector(
  selectOrdersState,
  (state: OrdersState) => state.successMessage
);

export const selectPendingOrders = createSelector(
  selectAllOrders,
  (orders) => orders.filter(o => o.status === OrderStatus.PENDING)
);

export const selectAcceptedOrders = createSelector(
  selectAllOrders,
  (orders) => orders.filter(o => o.status === OrderStatus.ACCEPTED)
);

export const selectInProgressOrders = createSelector(
  selectAllOrders,
  (orders) => orders.filter(o => o.status === OrderStatus.IN_PROGRESS)
);

export const selectCompletedOrders = createSelector(
  selectAllOrders,
  (orders) => orders.filter(o => o.status === OrderStatus.COMPLETED)
);

export const selectCancelledOrders = createSelector(
  selectAllOrders,
  (orders) => orders.filter(o => o.status === OrderStatus.CANCELLED)
);

export const selectOrderById = (orderId: string) => createSelector(
  selectAllOrders,
  (orders) => orders.find(o => o.id === orderId)
);

export const selectOrdersByStatus = (status: OrderStatus) => createSelector(
  selectAllOrders,
  (orders) => orders.filter(o => o.status === status)
);

export const selectOrdersSortedByDate = createSelector(
  selectAllOrders,
  (orders) => [...orders].sort((a, b) => 
    new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  )
);
