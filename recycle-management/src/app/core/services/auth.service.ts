import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, throwError } from 'rxjs';
import { map, catchError, tap } from 'rxjs/operators';
import { User, LoginRequest, LoginResponse, RegisterRequest, UserRole } from '../models/user.model';
import { MockDataService } from './mock-data.service';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private currentUserKey = 'currentUser';
  private tokenKey = 'authToken';

  constructor(
    private http: HttpClient,
    private mockDataService: MockDataService
  ) { }

  login(loginRequest: LoginRequest): Observable<LoginResponse> {
    const user = this.mockDataService.getUserByUsername(loginRequest.username);
    
    if (!user || user.password !== loginRequest.password) {
      return throwError(() => new Error('用户名或密码错误'));
    }

    if (!user.isActive) {
      return throwError(() => new Error('账户已被禁用'));
    }

    const token = this.generateToken();
    const response: LoginResponse = {
      user,
      token,
      message: '登录成功'
    };

    localStorage.setItem(this.currentUserKey, JSON.stringify(user));
    localStorage.setItem(this.tokenKey, token);

    return of(response);
  }

  register(registerRequest: RegisterRequest): Observable<User> {
    if (registerRequest.password !== registerRequest.confirmPassword) {
      return throwError(() => new Error('两次密码输入不一致'));
    }

    const existingUserByUsername = this.mockDataService.getUserByUsername(registerRequest.username);
    if (existingUserByUsername) {
      return throwError(() => new Error('用户名已存在'));
    }

    const existingUserByEmail = this.mockDataService.getUserByEmail(registerRequest.email);
    if (existingUserByEmail) {
      return throwError(() => new Error('邮箱已被注册'));
    }

    const newUser = this.mockDataService.createUser({
      username: registerRequest.username,
      email: registerRequest.email,
      password: registerRequest.password,
      role: registerRequest.role,
      name: registerRequest.name,
      phone: registerRequest.phone,
      address: registerRequest.address
    });

    return of(newUser);
  }

  logout(): void {
    localStorage.removeItem(this.currentUserKey);
    localStorage.removeItem(this.tokenKey);
  }

  getCurrentUser(): User | null {
    const userJson = localStorage.getItem(this.currentUserKey);
    return userJson ? JSON.parse(userJson) : null;
  }

  getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  isLoggedIn(): boolean {
    return this.getCurrentUser() !== null && this.getToken() !== null;
  }

  isResident(): boolean {
    const user = this.getCurrentUser();
    return user !== null && user.role === UserRole.RESIDENT;
  }

  isCollector(): boolean {
    const user = this.getCurrentUser();
    return user !== null && user.role === UserRole.COLLECTOR;
  }

  isAdmin(): boolean {
    const user = this.getCurrentUser();
    return user !== null && user.role === UserRole.ADMIN;
  }

  updateCurrentUser(updates: Partial<User>): Observable<User> {
    const currentUser = this.getCurrentUser();
    if (!currentUser) {
      return throwError(() => new Error('用户未登录'));
    }

    const updatedUser = this.mockDataService.updateUser(currentUser.id, updates);
    if (!updatedUser) {
      return throwError(() => new Error('更新用户信息失败'));
    }

    localStorage.setItem(this.currentUserKey, JSON.stringify(updatedUser));
    return of(updatedUser);
  }

  private generateToken(): string {
    return 'token_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
  }
}
