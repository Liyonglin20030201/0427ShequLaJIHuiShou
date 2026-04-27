import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { HttpClientModule } from '@angular/common/http';
import { StoreModule } from '@ngrx/store';
import { EffectsModule } from '@ngrx/effects';
import { StoreDevtoolsModule } from '@ngrx/store-devtools';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { SharedModule } from './shared/shared.module';
import { LayoutComponent } from './features/layout/layout.component';
import { HomeComponent } from './features/home/home.component';
import { BookingComponent } from './features/booking/booking.component';
import { LoginComponent } from './features/auth/login/login.component';
import { RegisterComponent } from './features/auth/register/register.component';
import { OrdersComponent } from './features/orders/orders.component';
import { OrderDetailDialogComponent } from './features/orders/order-detail-dialog/order-detail-dialog.component';
import { PointsComponent } from './features/points/points.component';
import { StatisticsComponent } from './features/statistics/statistics.component';
import { AuthService } from './core/services/auth.service';
import { OrderService } from './core/services/order.service';
import { PointsService } from './core/services/points.service';
import { StatisticsService } from './core/services/statistics.service';
import { MockDataService } from './core/services/mock-data.service';
import { AuthGuard } from './core/guards/auth.guard';
import * as fromAuth from './store/auth/auth.reducer';
import * as fromOrders from './store/orders/orders.reducer';
import { AuthEffects } from './store/auth/auth.effects';
import { OrdersEffects } from './store/orders/orders.effects';
import { environment } from '../environments/environment';

@NgModule({
  declarations: [
    AppComponent,
    LayoutComponent,
    HomeComponent,
    BookingComponent,
    LoginComponent,
    RegisterComponent,
    OrdersComponent,
    OrderDetailDialogComponent,
    PointsComponent,
    StatisticsComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    HttpClientModule,
    AppRoutingModule,
    SharedModule,
    StoreModule.forRoot({
      auth: fromAuth.reducer,
      orders: fromOrders.reducer
    }, {}),
    EffectsModule.forRoot([
      AuthEffects,
      OrdersEffects
    ]),
    StoreDevtoolsModule.instrument({
      maxAge: 25,
      logOnly: environment.production
    })
  ],
  providers: [
    AuthService,
    OrderService,
    PointsService,
    StatisticsService,
    MockDataService,
    AuthGuard
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
