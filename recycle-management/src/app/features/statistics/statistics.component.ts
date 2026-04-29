import { Component, OnInit } from '@angular/core';
import { ChartConfiguration, ChartType } from 'chart.js';
import { StatisticsService } from '../../core/services/statistics.service';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-statistics',
  templateUrl: './statistics.component.html',
  styleUrls: ['./statistics.component.css']
})
export class StatisticsComponent implements OnInit {
  summary$!: Observable<{
    totalWeight: string;
    totalOrders: number;
    totalPoints: number;
    activeUsers: number;
  }>;

  public lineChartType: ChartType = 'line';
  public lineChartData: ChartConfiguration['data'] = {
    datasets: [
      {
        data: [],
        label: '回收重量 (kg)',
        backgroundColor: 'rgba(103, 58, 183, 0.2)',
        borderColor: 'rgba(103, 58, 183, 1)',
        borderWidth: 2,
        fill: true,
        tension: 0.4
      },
      {
        data: [],
        label: '获得积分',
        backgroundColor: 'rgba(76, 175, 80, 0.2)',
        borderColor: 'rgba(76, 175, 80, 1)',
        borderWidth: 2,
        fill: true,
        tension: 0.4
      }
    ],
    labels: []
  };

  public lineChartOptions: ChartConfiguration['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: true,
        position: 'top'
      },
      title: {
        display: true,
        text: '月度回收趋势'
      }
    },
    scales: {
      y: {
        beginAtZero: true
      }
    }
  };

  public pieChartType: ChartType = 'pie';
  public pieChartData: ChartConfiguration['data'] = {
    datasets: [
      {
        data: [],
        backgroundColor: [
          'rgba(33, 150, 243, 0.8)',
          'rgba(76, 175, 80, 0.8)',
          'rgba(255, 152, 0, 0.8)',
          'rgba(158, 158, 158, 0.8)'
        ],
        borderColor: [
          'rgba(33, 150, 243, 1)',
          'rgba(76, 175, 80, 1)',
          'rgba(255, 152, 0, 1)',
          'rgba(158, 158, 158, 1)'
        ],
        borderWidth: 1
      }
    ],
    labels: []
  };

  public pieChartOptions: ChartConfiguration['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: true,
        position: 'right'
      },
      title: {
        display: true,
        text: '垃圾类型分布'
      }
    }
  };

  public barChartType: ChartType = 'bar';
  public barChartData: ChartConfiguration['data'] = {
    datasets: [
      {
        data: [],
        label: '订单数量',
        backgroundColor: 'rgba(103, 58, 183, 0.7)',
        borderColor: 'rgba(103, 58, 183, 1)',
        borderWidth: 1
      }
    ],
    labels: []
  };

  public barChartOptions: ChartConfiguration['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false
      },
      title: {
        display: true,
        text: '月度订单数量'
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          stepSize: 1
        }
      }
    }
  };

  constructor(private statisticsService: StatisticsService) { }

  ngOnInit(): void {
    this.summary$ = this.statisticsService.getSummaryStatistics();

    this.statisticsService.getMonthlyTrendData().subscribe(data => {
      this.lineChartData.labels = data.labels;
      this.lineChartData.datasets[0].data = data.weights;
      this.lineChartData.datasets[1].data = data.points;

      this.barChartData.labels = data.labels;
      this.barChartData.datasets[0].data = data.orders;
    });

    this.statisticsService.getGarbageTypeBreakdown().subscribe(data => {
      this.pieChartData.labels = data.labels;
      this.pieChartData.datasets[0].data = data.data;
    });
  }
}
