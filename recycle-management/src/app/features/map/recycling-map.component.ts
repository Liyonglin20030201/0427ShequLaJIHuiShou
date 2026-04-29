import { Component, OnInit, AfterViewInit, OnDestroy, ViewChild, ElementRef } from '@angular/core';
import { Subscription, interval } from 'rxjs';
import { switchMap } from 'rxjs/operators';
import { RecyclingPoint, RecyclingPointType, CrowdingLevel, RecyclingPointRanking } from '../../core/models/recycling-point.model';
import { RecyclingPointService } from '../../core/services/recycling-point.service';

@Component({
  selector: 'app-recycling-map',
  templateUrl: './recycling-map.component.html',
  styleUrls: ['./recycling-map.component.css']
})
export class RecyclingMapComponent implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild('mapContainer') mapContainer!: ElementRef;

  recyclingPoints: RecyclingPoint[] = [];
  rankings: RecyclingPointRanking[] = [];
  selectedPoint: RecyclingPoint | null = null;
  isLoading = true;
  currentTab = 0;

  private subscriptions: Subscription[] = [];
  private map: any = null;
  private markers: any[] = [];
  private infoWindow: any = null;

  constructor(
    private recyclingPointService: RecyclingPointService
  ) { }

  ngOnInit(): void {
    this.loadData();
    this.setupCrowdingUpdates();
  }

  ngAfterViewInit(): void {
    setTimeout(() => {
      this.initMap();
    }, 100);
  }

  ngOnDestroy(): void {
    this.subscriptions.forEach(sub => sub.unsubscribe());
  }

  loadData(): void {
    this.isLoading = true;
    this.recyclingPointService.getAllPoints().subscribe({
      next: (points) => {
        this.recyclingPoints = points;
        this.isLoading = false;
        if (this.map) {
          this.updateMapMarkers();
        }
      }
    });

    this.recyclingPointService.getRankings().subscribe({
      next: (rankings) => {
        this.rankings = rankings;
      }
    });
  }

  setupCrowdingUpdates(): void {
    const crowdingSub = this.recyclingPointService.crowdingUpdates$.subscribe({
      next: (points) => {
        points.forEach(updatedPoint => {
          const index = this.recyclingPoints.findIndex(p => p.id === updatedPoint.id);
          if (index !== -1) {
            this.recyclingPoints[index] = { ...this.recyclingPoints[index], ...updatedPoint };
          }
        });
      }
    });
    this.subscriptions.push(crowdingSub);
  }

  initMap(): void {
    if (typeof (window as any).AMap !== 'undefined') {
      this.createAmap();
    } else {
      this.createMockMap();
    }
  }

  private createAmap(): void {
    const AMap = (window as any).AMap;
    this.map = new AMap.Map(this.mapContainer.nativeElement, {
      zoom: 14,
      center: [116.4074, 39.9042]
    });

    this.infoWindow = new AMap.InfoWindow({
      offset: new AMap.Pixel(0, -30),
      showShadow: false
    });

    this.updateMapMarkers();
  }

  private createMockMap(): void {
    const container = this.mapContainer.nativeElement;
    container.innerHTML = `
      <div class="mock-map">
        <div class="mock-map-header">
          <mat-icon>map</mat-icon>
          <span>回收点分布图</span>
          <span class="map-hint">(点击下方列表查看详情)</span>
        </div>
        <div class="mock-map-content">
          <div class="map-points">
            <div *ngFor="let point of recyclingPoints; let i = index" 
                 class="map-point-marker"
                 [class.selected]="selectedPoint?.id === point.id"
                 [style.left]="(20 + i * 15) + '%'"
                 [style.top]="(20 + (i % 3) * 25) + '%'"
                 (click)="selectPoint(point)">
              <mat-icon [style.color]="getPointColor(point.type)">location_on</mat-icon>
              <div class="point-tooltip">{{ point.name }}</div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  private updateMapMarkers(): void {
    if (!this.map) return;

    this.markers.forEach(marker => marker.setMap(null));
    this.markers = [];

    const AMap = (window as any).AMap;

    this.recyclingPoints.forEach(point => {
      const marker = new AMap.Marker({
        position: [point.longitude, point.latitude],
        title: point.name,
        icon: this.getMarkerIcon(point.type, point.crowdingLevel)
      });

      marker.on('click', () => {
        this.selectPoint(point);
        this.showInfoWindow(point, marker);
      });

      marker.setMap(this.map);
      this.markers.push(marker);
    });

    if (this.markers.length > 0) {
      this.map.setFitView(this.markers);
    }
  }

  private getMarkerIcon(type: RecyclingPointType, crowding: CrowdingLevel): any {
    const colors: Record<CrowdingLevel, string> = {
      [CrowdingLevel.LOW]: '#4caf50',
      [CrowdingLevel.MEDIUM]: '#ff9800',
      [CrowdingLevel.HIGH]: '#f44336'
    };

    const icons: Record<RecyclingPointType, string> = {
      [RecyclingPointType.FIXED]: '🏢',
      [RecyclingPointType.SMART]: '🤖',
      [RecyclingPointType.COMMUNITY]: '🏘️'
    };

    return {
      content: `<div style="
        background: ${colors[CrowdingLevel.LOW]};
        color: white;
        padding: 8px;
        border-radius: 50%;
        font-size: 20px;
        box-shadow: 0 2px 8px rgba(0,0,0,0.3);
        border: 2px solid white;
      ">${icons[type]}</div>`
    };
  }

  private showInfoWindow(point: RecyclingPoint, marker: any): void {
    if (!this.infoWindow) return;

    const content = `
      <div style="padding: 12px; min-width: 200px;">
        <h4 style="margin: 0 0 8px 0; color: #2e7d32;">${point.name}</h4>
        <p style="margin: 4px 0; font-size: 13px;">
          <strong>地址：</strong>${point.address}
        </p>
        <p style="margin: 4px 0; font-size: 13px;">
          <strong>开放时间：</strong>${point.openingHours}
        </p>
        <p style="margin: 4px 0; font-size: 13px;">
          <strong>联系电话：</strong>${point.phone}
        </p>
      </div>
    `;

    this.infoWindow.setContent(content);
    this.infoWindow.open(this.map, marker);
  }

  selectPoint(point: RecyclingPoint): void {
    this.selectedPoint = point;
    this.currentTab = 1;
  }

  clearSelection(): void {
    this.selectedPoint = null;
    this.currentTab = 0;
  }

  getPointColor(type: RecyclingPointType): string {
    const colorMap: Record<RecyclingPointType, string> = {
      [RecyclingPointType.FIXED]: '#2196f3',
      [RecyclingPointType.SMART]: '#9c27b0',
      [RecyclingPointType.COMMUNITY]: '#4caf50'
    };
    return colorMap[type] || '#9e9e9e';
  }

  getPointIcon(type: RecyclingPointType): string {
    return this.recyclingPointService.getTypeIcon(type);
  }

  getPointTypeName(type: RecyclingPointType): string {
    return this.recyclingPointService.getTypeName(type);
  }

  getCrowdingLevelName(level: CrowdingLevel): string {
    return this.recyclingPointService.getCrowdingLevelName(level);
  }

  getCrowdingLevelColor(level: CrowdingLevel): string {
    return this.recyclingPointService.getCrowdingLevelColor(level);
  }

  getTrendIcon(trend: 'up' | 'down' | 'same'): string {
    return this.recyclingPointService.getTrendIcon(trend);
  }

  getTrendColor(trend: 'up' | 'down' | 'same'): string {
    return this.recyclingPointService.getTrendColor(trend);
  }

  navigateTo(point: RecyclingPoint): void {
    this.recyclingPointService.navigateTo(point);
  }

  openAmapApp(point: RecyclingPoint): void {
    this.recyclingPointService.openAmapApp(point);
  }

  getDirectionsUrl(point: RecyclingPoint): string {
    return this.recyclingPointService.getDirectionsUrl(point);
  }

  getRankMedalClass(rank: number): string {
    if (rank === 1) return 'gold';
    if (rank === 2) return 'silver';
    if (rank === 3) return 'bronze';
    return '';
  }
}
