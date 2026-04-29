import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, throwError } from 'rxjs';
import { PointsTransaction, PointsTransactionType, Product, PointsStatistics } from '../models/points.model';
import { MockDataService } from './mock-data.service';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class PointsService {

  constructor(
    private http: HttpClient,
    private mockDataService: MockDataService,
    private authService: AuthService
  ) { }

  getMyPoints(): Observable<number> {
    const currentUser = this.authService.getCurrentUser();
    if (!currentUser) {
      return throwError(() => new Error('用户未登录'));
    }

    const user = this.mockDataService.getUserById(currentUser.id);
    return of(user?.points || 0);
  }

  getMyTransactions(): Observable<PointsTransaction[]> {
    const currentUser = this.authService.getCurrentUser();
    if (!currentUser) {
      return throwError(() => new Error('用户未登录'));
    }

    const transactions = this.mockDataService.getPointsTransactionsByUserId(currentUser.id);
    return of(transactions.sort((a, b) => 
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    ));
  }

  getProducts(): Observable<Product[]> {
    const products = this.mockDataService.getProducts().filter(p => p.isActive && p.stock > 0);
    return of(products);
  }

  getProductById(id: string): Observable<Product | undefined> {
    const product = this.mockDataService.getProductById(id);
    return of(product);
  }

  exchangeProduct(productId: string, quantity: number = 1): Observable<boolean> {
    const currentUser = this.authService.getCurrentUser();
    if (!currentUser) {
      return throwError(() => new Error('用户未登录'));
    }

    const product = this.mockDataService.getProductById(productId);
    if (!product) {
      return throwError(() => new Error('商品不存在'));
    }

    if (!product.isActive || product.stock < quantity) {
      return throwError(() => new Error('商品库存不足'));
    }

    const totalPoints = product.pointsRequired * quantity;
    const user = this.mockDataService.getUserById(currentUser.id);
    
    if (!user || user.points < totalPoints) {
      return throwError(() => new Error('积分不足'));
    }

    const updatedUser = this.mockDataService.updateUser(currentUser.id, {
      points: user.points - totalPoints
    });

    if (!updatedUser) {
      return throwError(() => new Error('兑换失败'));
    }

    this.mockDataService.updateProductStock(productId, quantity);

    this.mockDataService.createPointsTransaction({
      userId: currentUser.id,
      orderId: null,
      type: PointsTransactionType.SPENT,
      amount: -totalPoints,
      balance: updatedUser.points,
      description: `兑换 ${product.name} x${quantity}`,
      createdAt: new Date()
    });

    const userFromStorage = this.authService.getCurrentUser();
    if (userFromStorage) {
      userFromStorage.points = updatedUser.points;
      localStorage.setItem('currentUser', JSON.stringify(userFromStorage));
    }

    return of(true);
  }

  getPointsStatistics(): Observable<PointsStatistics> {
    const currentUser = this.authService.getCurrentUser();
    if (!currentUser) {
      return throwError(() => new Error('用户未登录'));
    }

    const transactions = this.mockDataService.getPointsTransactionsByUserId(currentUser.id);
    const user = this.mockDataService.getUserById(currentUser.id);

    const totalEarned = transactions
      .filter(t => t.type === PointsTransactionType.EARNED)
      .reduce((sum, t) => sum + t.amount, 0);

    const totalSpent = transactions
      .filter(t => t.type === PointsTransactionType.SPENT)
      .reduce((sum, t) => sum + Math.abs(t.amount), 0);

    const stats: PointsStatistics = {
      totalEarned,
      totalSpent,
      currentBalance: user?.points || 0,
      transactions: transactions.sort((a, b) => 
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      )
    };

    return of(stats);
  }

  getTransactionTypeName(type: PointsTransactionType): string {
    const typeMap: Record<PointsTransactionType, string> = {
      [PointsTransactionType.EARNED]: '获得',
      [PointsTransactionType.SPENT]: '消费',
      [PointsTransactionType.ADJUSTMENT]: '调整'
    };
    return typeMap[type] || type;
  }

  getTransactionTypeIcon(type: PointsTransactionType): string {
    const iconMap: Record<PointsTransactionType, string> = {
      [PointsTransactionType.EARNED]: 'trending_up',
      [PointsTransactionType.SPENT]: 'trending_down',
      [PointsTransactionType.ADJUSTMENT]: 'adjust'
    };
    return iconMap[type] || 'info';
  }

  getTransactionTypeColor(type: PointsTransactionType): string {
    const colorMap: Record<PointsTransactionType, string> = {
      [PointsTransactionType.EARNED]: 'success',
      [PointsTransactionType.SPENT]: 'warn',
      [PointsTransactionType.ADJUSTMENT]: 'primary'
    };
    return colorMap[type] || 'primary';
  }

  addPoints(userId: string, points: number, description: string, orderId: string | null = null): Observable<boolean> {
    const user = this.mockDataService.getUserById(userId);
    if (!user) {
      return throwError(() => new Error('用户不存在'));
    }

    const newBalance = user.points + points;
    const updatedUser = this.mockDataService.updateUser(userId, {
      points: newBalance
    });

    if (!updatedUser) {
      return throwError(() => new Error('添加积分失败'));
    }

    this.mockDataService.createPointsTransaction({
      userId,
      orderId,
      type: PointsTransactionType.EARNED,
      amount: points,
      balance: newBalance,
      description,
      createdAt: new Date()
    });

    const currentUser = this.authService.getCurrentUser();
    if (currentUser && currentUser.id === userId) {
      currentUser.points = newBalance;
      localStorage.setItem('currentUser', JSON.stringify(currentUser));
    }

    return of(true);
  }
}
