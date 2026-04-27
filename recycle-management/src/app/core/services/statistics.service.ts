import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { RecyclingStatistics, StatisticsFilter } from '../models/statistics.model';
import { MockDataService } from './mock-data.service';

@Injectable({
  providedIn: 'root'
})
export class StatisticsService {

  constructor(
    private http: HttpClient,
    private mockDataService: MockDataService
  ) { }

  getRecyclingStatistics(filter?: StatisticsFilter): Observable<RecyclingStatistics> {
    const statistics = this.mockDataService.getStatistics();
    return of(statistics);
  }

  getMonthlyTrendData(): Observable<{ labels: string[]; weights: number[]; points: number[]; orders: number[] }> {
    const statistics = this.mockDataService.getStatistics();
    
    const labels = statistics.monthlyTrend.map(t => t.month);
    const weights = statistics.monthlyTrend.map(t => t.weight);
    const points = statistics.monthlyTrend.map(t => t.points);
    const orders = statistics.monthlyTrend.map(t => t.orders);

    return of({ labels, weights, points, orders });
  }

  getGarbageTypeBreakdown(): Observable<{ labels: string[]; data: number[]; colors: string[] }> {
    const statistics = this.mockDataService.getStatistics();
    
    const labels = statistics.garbageTypeBreakdown.map(t => this.getGarbageTypeName(t.type));
    const data = statistics.garbageTypeBreakdown.map(t => t.weight);
    
    const colors = [
      'rgba(54, 162, 235, 0.8)',
      'rgba(75, 192, 192, 0.8)',
      'rgba(255, 99, 132, 0.8)',
      'rgba(255, 159, 64, 0.8)'
    ];

    return of({ labels, data, colors: colors.slice(0, labels.length) });
  }

  getSummaryStatistics(): Observable<{
    totalWeight: string;
    totalOrders: number;
    totalPoints: number;
    activeUsers: number;
  }> {
    const statistics = this.mockDataService.getStatistics();
    
    return of({
      totalWeight: statistics.totalWeight.toFixed(1) + ' kg',
      totalOrders: statistics.totalOrders,
      totalPoints: statistics.totalPointsEarned,
      activeUsers: statistics.activeUsers
    });
  }

  private getGarbageTypeName(type: string): string {
    const typeMap: Record<string, string> = {
      'recyclable': '可回收物',
      'kitchen': '厨余垃圾',
      'hazardous': '有害垃圾',
      'other': '其他垃圾'
    };
    return typeMap[type] || type;
  }
}
