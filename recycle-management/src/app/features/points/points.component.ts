import { Component, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { selectCurrentUser } from '../../store/auth/auth.selectors';
import { User } from '../../core/models/user.model';
import { PointsService } from '../../core/services/points.service';
import { Product, PointsTransaction, PointsTransactionType } from '../../core/models/points.model';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-points',
  templateUrl: './points.component.html',
  styleUrls: ['./points.component.css']
})
export class PointsComponent implements OnInit {
  currentUser$!: Observable<User | null>;
  products$!: Observable<Product[]>;
  transactions$!: Observable<PointsTransaction[]>;
  
  currentTab = 0;
  displayedColumns: string[] = ['type', 'description', 'productName', 'amount', 'balance', 'createdAt'];

  constructor(
    private store: Store,
    private pointsService: PointsService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar
  ) { }

  ngOnInit(): void {
    this.currentUser$ = this.store.select(selectCurrentUser);
    this.products$ = this.pointsService.getProducts();
    this.transactions$ = this.pointsService.getMyTransactions();
  }

  getTransactionTypeName(type: PointsTransactionType): string {
    return this.pointsService.getTransactionTypeName(type);
  }

  getTransactionTypeIcon(type: PointsTransactionType): string {
    return this.pointsService.getTransactionTypeIcon(type);
  }

  getTransactionTypeColor(type: PointsTransactionType): string {
    return this.pointsService.getTransactionTypeColor(type);
  }

  isPositiveAmount(type: PointsTransactionType): boolean {
    return type === PointsTransactionType.EARNED;
  }

  exchangeProduct(product: Product): void {
    const currentUser = this.store.select(selectCurrentUser);
    currentUser.subscribe(user => {
      if (!user) {
        this.snackBar.open('请先登录', '关闭', { duration: 3000 });
        return;
      }

      if (user.points < product.pointsRequired) {
        this.snackBar.open(`积分不足！需要 ${product.pointsRequired} 分，当前 ${user.points} 分`, '关闭', { duration: 3000 });
        return;
      }

      if (confirm(`确定要用 ${product.pointsRequired} 积分兑换 ${product.name} 吗？`)) {
        this.pointsService.exchangeProduct(product.id, 1).subscribe({
          next: () => {
            this.snackBar.open('兑换成功！', '关闭', { duration: 3000 });
            this.transactions$ = this.pointsService.getMyTransactions();
          },
          error: (err) => {
            this.snackBar.open(err.message || '兑换失败，请稍后重试', '关闭', { duration: 3000 });
          }
        });
      }
    });
  }

  canExchange(product: Product, user: User | null): boolean {
    if (!user) return false;
    return user.points >= product.pointsRequired && product.stock > 0;
  }

  getProductNameFromDescription(transaction: PointsTransaction): string {
    if (transaction.type !== PointsTransactionType.SPENT) {
      return '-';
    }
    const match = transaction.description.match(/^兑换\s+(.+?)\s+x\d+$/);
    if (match) {
      return match[1];
    }
    return '-';
  }
}
