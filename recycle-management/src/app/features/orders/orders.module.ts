import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { StoreModule } from '@ngrx/store';
import { EffectsModule } from '@ngrx/effects';
import { SharedModule } from '../../shared/shared.module';
import { OrdersComponent } from './orders.component';
import { OrderDetailDialogComponent } from './order-detail-dialog/order-detail-dialog.component';
import * as fromOrders from '../../store/orders/orders.reducer';
import { OrdersEffects } from '../../store/orders/orders.effects';
import { AuthGuard } from '../../core/guards/auth.guard';

const routes: Routes = [
  { path: 'orders', component: OrdersComponent, canActivate: [AuthGuard] }
];

@NgModule({
  declarations: [
    OrdersComponent,
    OrderDetailDialogComponent
  ],
  imports: [
    CommonModule,
    SharedModule,
    RouterModule.forChild(routes),
    StoreModule.forFeature('orders', fromOrders.reducer),
    EffectsModule.forFeature([OrdersEffects])
  ],
  exports: [
    OrdersComponent
  ]
})
export class OrdersModule { }
