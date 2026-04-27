import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
import { map, mergeMap, catchError, tap } from 'rxjs/operators';
import * as OrdersActions from './orders.actions';
import { OrderService } from '../../core/services/order.service';
import { Router } from '@angular/router';

@Injectable()
export class OrdersEffects {

  loadMyOrders$ = createEffect(() => 
    this.actions$.pipe(
      ofType(OrdersActions.loadMyOrders),
      mergeMap(() => 
        this.orderService.getMyOrders().pipe(
          map((orders) => OrdersActions.loadMyOrdersSuccess({ orders })),
          catchError((error) => of(OrdersActions.loadMyOrdersFailure({ error: error.message })))
        )
      )
    )
  );

  loadOrderById$ = createEffect(() => 
    this.actions$.pipe(
      ofType(OrdersActions.loadOrderById),
      mergeMap((action) => 
        this.orderService.getOrderById(action.orderId).pipe(
          map((order) => OrdersActions.loadOrderByIdSuccess({ order })),
          catchError((error) => of(OrdersActions.loadOrderByIdFailure({ error: error.message })))
        )
      )
    )
  );

  createOrder$ = createEffect(() => 
    this.actions$.pipe(
      ofType(OrdersActions.createOrder),
      mergeMap((action) => 
        this.orderService.createOrder(action.request).pipe(
          map((order) => OrdersActions.createOrderSuccess({ order })),
          catchError((error) => of(OrdersActions.createOrderFailure({ error: error.message })))
        )
      )
    )
  );

  createOrderSuccess$ = createEffect(() => 
    this.actions$.pipe(
      ofType(OrdersActions.createOrderSuccess),
      tap(() => this.router.navigate(['/orders']))
    ),
    { dispatch: false }
  );

  acceptOrder$ = createEffect(() => 
    this.actions$.pipe(
      ofType(OrdersActions.acceptOrder),
      mergeMap((action) => 
        this.orderService.acceptOrder(action.orderId).pipe(
          map((order) => OrdersActions.acceptOrderSuccess({ order })),
          catchError((error) => of(OrdersActions.acceptOrderFailure({ error: error.message })))
        )
      )
    )
  );

  updateOrderStatus$ = createEffect(() => 
    this.actions$.pipe(
      ofType(OrdersActions.updateOrderStatus),
      mergeMap((action) => 
        this.orderService.updateOrderStatus(action.request).pipe(
          map((order) => OrdersActions.updateOrderStatusSuccess({ order })),
          catchError((error) => of(OrdersActions.updateOrderStatusFailure({ error: error.message })))
        )
      )
    )
  );

  cancelOrder$ = createEffect(() => 
    this.actions$.pipe(
      ofType(OrdersActions.cancelOrder),
      mergeMap((action) => 
        this.orderService.cancelOrder(action.orderId).pipe(
          map((order) => OrdersActions.cancelOrderSuccess({ order })),
          catchError((error) => of(OrdersActions.cancelOrderFailure({ error: error.message })))
        )
      )
    )
  );

  constructor(
    private actions$: Actions,
    private orderService: OrderService,
    private router: Router
  ) {}
}
