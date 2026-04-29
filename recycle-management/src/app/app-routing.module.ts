import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuard } from './core/guards/auth.guard';
import { LayoutComponent } from './features/layout/layout.component';
import { HomeComponent } from './features/home/home.component';
import { BookingComponent } from './features/booking/booking.component';
import { OrdersComponent } from './features/orders/orders.component';
import { PointsComponent } from './features/points/points.component';
import { StatisticsComponent } from './features/statistics/statistics.component';
import { KnowledgeListComponent } from './features/knowledge/knowledge-list.component';
import { KnowledgeDetailComponent } from './features/knowledge/knowledge-detail.component';
import { RecyclingMapComponent } from './features/map/recycling-map.component';
import { LoginComponent } from './features/auth/login/login.component';
import { RegisterComponent } from './features/auth/register/register.component';

const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  {
    path: '',
    component: LayoutComponent,
    canActivate: [AuthGuard],
    children: [
      { path: 'home', component: HomeComponent },
      { path: 'booking', component: BookingComponent },
      { path: 'orders', component: OrdersComponent },
      { path: 'points', component: PointsComponent },
      { path: 'knowledge', component: KnowledgeListComponent },
      { path: 'knowledge/:id', component: KnowledgeDetailComponent },
      { path: 'map', component: RecyclingMapComponent },
      { path: 'statistics', component: StatisticsComponent },
      { path: 'dashboard', redirectTo: '/home', pathMatch: 'full' }
    ]
  },
  { path: '**', redirectTo: '/login' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
