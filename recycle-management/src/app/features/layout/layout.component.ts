import { Component, OnInit } from '@angular/core';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { Observable } from 'rxjs';
import { map, shareReplay } from 'rxjs/operators';
import { Store } from '@ngrx/store';
import { selectCurrentUser, selectIsResident, selectIsCollector, selectIsAdmin } from '../../store/auth/auth.selectors';
import { User, UserRole } from '../../core/models/user.model';
import * as AuthActions from '../../store/auth/auth.actions';

@Component({
  selector: 'app-layout',
  templateUrl: './layout.component.html',
  styleUrls: ['./layout.component.css']
})
export class LayoutComponent implements OnInit {
  isHandset$: Observable<boolean> = this.breakpointObserver.observe(Breakpoints.Handset)
    .pipe(
      map(result => result.matches),
      shareReplay()
    );

  currentUser$!: Observable<User | null>;
  isResident$!: Observable<boolean>;
  isCollector$!: Observable<boolean>;
  isAdmin$!: Observable<boolean>;

  constructor(
    private breakpointObserver: BreakpointObserver,
    private store: Store
  ) {}

  ngOnInit(): void {
    this.currentUser$ = this.store.select(selectCurrentUser);
    this.isResident$ = this.store.select(selectIsResident);
    this.isCollector$ = this.store.select(selectIsCollector);
    this.isAdmin$ = this.store.select(selectIsAdmin);
  }

  getRoleName(role: UserRole | undefined): string {
    if (!role) return '';
    const roleMap: Record<UserRole, string> = {
      [UserRole.RESIDENT]: '居民',
      [UserRole.COLLECTOR]: '回收人员',
      [UserRole.ADMIN]: '管理员'
    };
    return roleMap[role] || role;
  }

  logout(): void {
    this.store.dispatch(AuthActions.logout());
  }
}
