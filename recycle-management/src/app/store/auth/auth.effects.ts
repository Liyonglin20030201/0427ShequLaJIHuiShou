import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
import { map, mergeMap, catchError, tap } from 'rxjs/operators';
import * as AuthActions from './auth.actions';
import { AuthService } from '../../core/services/auth.service';
import { Router } from '@angular/router';

@Injectable()
export class AuthEffects {

  login$ = createEffect(() => 
    this.actions$.pipe(
      ofType(AuthActions.login),
      mergeMap((action) => 
        this.authService.login(action.loginRequest).pipe(
          map((response) => AuthActions.loginSuccess({ response })),
          catchError((error) => of(AuthActions.loginFailure({ error: error.message })))
        )
      )
    )
  );

  loginSuccess$ = createEffect(() => 
    this.actions$.pipe(
      ofType(AuthActions.loginSuccess),
      tap(() => this.router.navigate(['/dashboard']))
    ),
    { dispatch: false }
  );

  register$ = createEffect(() => 
    this.actions$.pipe(
      ofType(AuthActions.register),
      mergeMap((action) => 
        this.authService.register(action.registerRequest).pipe(
          map((user) => AuthActions.registerSuccess({ user })),
          catchError((error) => of(AuthActions.registerFailure({ error: error.message })))
        )
      )
    )
  );

  registerSuccess$ = createEffect(() => 
    this.actions$.pipe(
      ofType(AuthActions.registerSuccess),
      tap(() => this.router.navigate(['/login']))
    ),
    { dispatch: false }
  );

  logout$ = createEffect(() => 
    this.actions$.pipe(
      ofType(AuthActions.logout),
      tap(() => this.authService.logout()),
      map(() => AuthActions.logoutSuccess())
    )
  );

  logoutSuccess$ = createEffect(() => 
    this.actions$.pipe(
      ofType(AuthActions.logoutSuccess),
      tap(() => this.router.navigate(['/login']))
    ),
    { dispatch: false }
  );

  checkAuthStatus$ = createEffect(() => 
    this.actions$.pipe(
      ofType(AuthActions.checkAuthStatus),
      map(() => {
        const user = this.authService.getCurrentUser();
        return AuthActions.checkAuthStatusSuccess({ user });
      })
    )
  );

  updateUser$ = createEffect(() => 
    this.actions$.pipe(
      ofType(AuthActions.updateUser),
      mergeMap((action) => 
        this.authService.updateCurrentUser(action.updates).pipe(
          map((user) => AuthActions.updateUserSuccess({ user })),
          catchError((error) => of(AuthActions.updateUserFailure({ error: error.message })))
        )
      )
    )
  );

  constructor(
    private actions$: Actions,
    private authService: AuthService,
    private router: Router
  ) {}
}
