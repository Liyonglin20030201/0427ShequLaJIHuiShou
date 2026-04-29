import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, interval, BehaviorSubject } from 'rxjs';
import { map, switchMap } from 'rxjs/operators';
import {
  RecyclingPoint,
  RecyclingPointType,
  CrowdingLevel,
  RecyclingPointRanking,
  GarbageTypeInfo,
  GarbageTypeEnum
} from '../models/recycling-point.model';
import { MockDataService } from './mock-data.service';

@Injectable({
  providedIn: 'root'
})
export class RecyclingPointService {
  private crowdingUpdateSubject = new BehaviorSubject<RecyclingPoint[]>([]);
  crowdingUpdates$ = this.crowdingUpdateSubject.asObservable();

  constructor(
    private http: HttpClient,
    private mockDataService: MockDataService
  ) {
    this.startCrowdingUpdates();
  }

  getAllPoints(): Observable<RecyclingPoint[]> {
    return of(this.mockDataService.getRecyclingPoints());
  }

  getPointById(id: string): Observable<RecyclingPoint | undefined> {
    return of(this.mockDataService.getRecyclingPointById(id));
  }

  getPointsByType(type: RecyclingPointType): Observable<RecyclingPoint[]> {
    return of(this.mockDataService.getRecyclingPointsByType(type));
  }

  getRankings(): Observable<RecyclingPointRanking[]> {
    return of(this.mockDataService.getRecyclingPointRankings());
  }

  getNearbyPoints(lat: number, lng: number, radius: number = 5): Observable<RecyclingPoint[]> {
    return of(this.mockDataService.getNearbyPoints(lat, lng, radius));
  }

  navigateTo(point: RecyclingPoint): void {
    const url = `https://uri.amap.com/navigation?to=${point.longitude},${point.latitude},${encodeURIComponent(point.name)}&mode=car&coordinate=gaode&callnative=1`;
    window.open(url, '_blank');
  }

  openAmapApp(point: RecyclingPoint): void {
    const url = `androidamap://route?sourceApplication=recycle-app&dlat=${point.latitude}&dlon=${point.longitude}&dname=${encodeURIComponent(point.name)}&dev=0&m=0&t=0`;
    window.open(url, '_blank');
  }

  getDirectionsUrl(point: RecyclingPoint): string {
    return `https://ditu.amap.com/dir?from=&to=${point.longitude},${point.latitude}&toName=${encodeURIComponent(point.name)}&toPOIID=`;
  }

  getTypeIcon(type: RecyclingPointType): string {
    const iconMap: Record<RecyclingPointType, string> = {
      [RecyclingPointType.FIXED]: 'location_city',
      [RecyclingPointType.SMART]: 'smart_toy',
      [RecyclingPointType.COMMUNITY]: 'apartment'
    };
    return iconMap[type] || 'location_on';
  }

  getTypeName(type: RecyclingPointType): string {
    const nameMap: Record<RecyclingPointType, string> = {
      [RecyclingPointType.FIXED]: '固定回收点',
      [RecyclingPointType.SMART]: '智能回收箱',
      [RecyclingPointType.COMMUNITY]: '社区回收中心'
    };
    return nameMap[type] || type;
  }

  getCrowdingLevelName(level: CrowdingLevel): string {
    const nameMap: Record<CrowdingLevel, string> = {
      [CrowdingLevel.LOW]: '空闲',
      [CrowdingLevel.MEDIUM]: '适中',
      [CrowdingLevel.HIGH]: '拥挤'
    };
    return nameMap[level] || level;
  }

  getCrowdingLevelColor(level: CrowdingLevel): string {
    const colorMap: Record<CrowdingLevel, string> = {
      [CrowdingLevel.LOW]: '#4caf50',
      [CrowdingLevel.MEDIUM]: '#ff9800',
      [CrowdingLevel.HIGH]: '#f44336'
    };
    return colorMap[level] || '#9e9e9e';
  }

  getCrowdingStatusText(point: RecyclingPoint): string {
    return `${this.getCrowdingLevelName(point.crowdingLevel)} (${point.crowdingPercentage}%)`;
  }

  getTrendIcon(trend: 'up' | 'down' | 'same'): string {
    const iconMap: Record<string, string> = {
      'up': 'trending_up',
      'down': 'trending_down',
      'same': 'trending_flat'
    };
    return iconMap[trend] || 'trending_flat';
  }

  getTrendColor(trend: 'up' | 'down' | 'same'): string {
    const colorMap: Record<string, string> = {
      'up': '#4caf50',
      'down': '#f44336',
      'same': '#9e9e9e'
    };
    return colorMap[trend] || '#9e9e9e';
  }

  getGarbageTypeInfo(type: GarbageTypeEnum): GarbageTypeInfo {
    const typeMap: Record<GarbageTypeEnum, GarbageTypeInfo> = {
      [GarbageTypeEnum.RECYCLABLE]: { type: GarbageTypeEnum.RECYCLABLE, name: '可回收物', icon: 'recycling', color: '#2196f3' },
      [GarbageTypeEnum.KITCHEN]: { type: GarbageTypeEnum.KITCHEN, name: '厨余垃圾', icon: 'restaurant', color: '#4caf50' },
      [GarbageTypeEnum.HAZARDOUS]: { type: GarbageTypeEnum.HAZARDOUS, name: '有害垃圾', icon: 'warning', color: '#ff9800' },
      [GarbageTypeEnum.OTHER]: { type: GarbageTypeEnum.OTHER, name: '其他垃圾', icon: 'delete', color: '#9e9e9e' }
    };
    return typeMap[type];
  }

  private startCrowdingUpdates(): void {
    interval(30000).pipe(
      switchMap(() => this.updateCrowdingLevels())
    ).subscribe();
  }

  private updateCrowdingLevels(): Observable<RecyclingPoint[]> {
    const points = this.mockDataService.getRecyclingPoints();
    const updatedPoints: RecyclingPoint[] = [];
    
    points.forEach(point => {
      const change = (Math.random() - 0.5) * 20;
      let newPercentage = point.crowdingPercentage + change;
      newPercentage = Math.max(5, Math.min(95, newPercentage));
      
      const updatedPoint = this.mockDataService.updateCrowdingLevel(point.id, Math.round(newPercentage));
      if (updatedPoint) {
        updatedPoints.push(updatedPoint);
      }
    });

    this.crowdingUpdateSubject.next(updatedPoints);
    return of(updatedPoints);
  }
}
