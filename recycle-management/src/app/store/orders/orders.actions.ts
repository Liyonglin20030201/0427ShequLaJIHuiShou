import { createAction, props } from '@ngrx/store';
import { Order, CreateOrderRequest, UpdateOrderStatusRequest, OrderFilter } from '../../core/models/order.model';

export const loadMyOrders = createAction('[Orders] Load My Orders');

export const loadMyOrdersSuccess = createAction(
  '[Orders] Load My Orders Success',
  props<{ orders: Order[] }>()
);

export const loadMyOrdersFailure = createAction(
  '[Orders] Load My Orders Failure',
  props<{ error: string }>()
);

export const loadOrderById = createAction(
  '[Orders] Load Order By Id',
  props<{ orderId: string }>()
);

export const loadOrderByIdSuccess = createAction(
  '[Orders] Load Order By Id Success',
  props<{ order: Order | undefined }>()
);

export const loadOrderByIdFailure = createAction(
  '[Orders] Load Order By Id Failure',
  props<{ error: string }>()
);

export const createOrder = createAction(
  '[Orders] Create Order',
  props<{ request: CreateOrderRequest }>()
);

export const createOrderSuccess = createAction(
  '[Orders] Create Order Success',
  props<{ order: Order }>()
);

export const createOrderFailure = createAction(
  '[Orders] Create Order Failure',
  props<{ error: string }>()
);

export const acceptOrder = createAction(
  '[Orders] Accept Order',
  props<{ orderId: string }>()
);

export const acceptOrderSuccess = createAction(
  '[Orders] Accept Order Success',
  props<{ order: Order }>()
);

export const acceptOrderFailure = createAction(
  '[Orders] Accept Order Failure',
  props<{ error: string }>()
);

export const updateOrderStatus = createAction(
  '[Orders] Update Order Status',
  props<{ request: UpdateOrderStatusRequest }>()
);

export const updateOrderStatusSuccess = createAction(
  '[Orders] Update Order Status Success',
  props<{ order: Order }>()
);

export const updateOrderStatusFailure = createAction(
  '[Orders] Update Order Status Failure',
  props<{ error: string }>()
);

export const cancelOrder = createAction(
  '[Orders] Cancel Order',
  props<{ orderId: string }>()
);

export const cancelOrderSuccess = createAction(
  '[Orders] Cancel Order Success',
  props<{ order: Order }>()
);

export const cancelOrderFailure = createAction(
  '[Orders] Cancel Order Failure',
  props<{ error: string }>()
);

export const selectOrder = createAction(
  '[Orders] Select Order',
  props<{ orderId: string | null }>()
);

export const clearSelectedOrder = createAction('[Orders] Clear Selected Order');
