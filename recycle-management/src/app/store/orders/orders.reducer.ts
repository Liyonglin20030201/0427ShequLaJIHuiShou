import { createReducer, on, Action } from '@ngrx/store';
import { Order } from '../../core/models/order.model';
import * as OrdersActions from './orders.actions';

export interface OrdersState {
  orders: Order[];
  selectedOrder: Order | null;
  selectedOrderId: string | null;
  loading: boolean;
  error: string | null;
  successMessage: string | null;
}

export const initialState: OrdersState = {
  orders: [],
  selectedOrder: null,
  selectedOrderId: null,
  loading: false,
  error: null,
  successMessage: null
};

const ordersReducer = createReducer(
  initialState,

  on(OrdersActions.loadMyOrders, (state) => ({
    ...state,
    loading: true,
    error: null,
    successMessage: null
  })),

  on(OrdersActions.loadMyOrdersSuccess, (state, { orders }) => ({
    ...state,
    orders,
    loading: false,
    error: null
  })),

  on(OrdersActions.loadMyOrdersFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error
  })),

  on(OrdersActions.loadOrderById, (state) => ({
    ...state,
    loading: true,
    error: null
  })),

  on(OrdersActions.loadOrderByIdSuccess, (state, { order }) => ({
    ...state,
    selectedOrder: order || null,
    loading: false,
    error: null
  })),

  on(OrdersActions.loadOrderByIdFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error
  })),

  on(OrdersActions.createOrder, (state) => ({
    ...state,
    loading: true,
    error: null,
    successMessage: null
  })),

  on(OrdersActions.createOrderSuccess, (state, { order }) => ({
    ...state,
    orders: [...state.orders, order],
    loading: false,
    error: null,
    successMessage: '预约创建成功！'
  })),

  on(OrdersActions.createOrderFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error
  })),

  on(OrdersActions.acceptOrder, (state) => ({
    ...state,
    loading: true,
    error: null,
    successMessage: null
  })),

  on(OrdersActions.acceptOrderSuccess, (state, { order }) => ({
    ...state,
    orders: state.orders.map(o => o.id === order.id ? order : o),
    selectedOrder: state.selectedOrder?.id === order.id ? order : state.selectedOrder,
    loading: false,
    error: null,
    successMessage: '接单成功！'
  })),

  on(OrdersActions.acceptOrderFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error
  })),

  on(OrdersActions.updateOrderStatus, (state) => ({
    ...state,
    loading: true,
    error: null,
    successMessage: null
  })),

  on(OrdersActions.updateOrderStatusSuccess, (state, { order }) => ({
    ...state,
    orders: state.orders.map(o => o.id === order.id ? order : o),
    selectedOrder: state.selectedOrder?.id === order.id ? order : state.selectedOrder,
    loading: false,
    error: null,
    successMessage: '订单状态更新成功！'
  })),

  on(OrdersActions.updateOrderStatusFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error
  })),

  on(OrdersActions.cancelOrder, (state) => ({
    ...state,
    loading: true,
    error: null,
    successMessage: null
  })),

  on(OrdersActions.cancelOrderSuccess, (state, { order }) => ({
    ...state,
    orders: state.orders.map(o => o.id === order.id ? order : o),
    selectedOrder: state.selectedOrder?.id === order.id ? order : state.selectedOrder,
    loading: false,
    error: null,
    successMessage: '订单已取消！'
  })),

  on(OrdersActions.cancelOrderFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error
  })),

  on(OrdersActions.selectOrder, (state, { orderId }) => ({
    ...state,
    selectedOrderId: orderId,
    selectedOrder: orderId ? state.orders.find(o => o.id === orderId) || null : null
  })),

  on(OrdersActions.clearSelectedOrder, (state) => ({
    ...state,
    selectedOrder: null,
    selectedOrderId: null
  }))
);

export function reducer(state: OrdersState | undefined, action: Action) {
  return ordersReducer(state, action);
}
