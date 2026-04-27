import { Component, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { selectCurrentUser, selectIsResident, selectIsCollector, selectIsAdmin } from '../../store/auth/auth.selectors';
import { User } from '../../core/models/user.model';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  currentUser$!: Observable<User | null>;
  isResident$!: Observable<boolean>;
  isCollector$!: Observable<boolean>;
  isAdmin$!: Observable<boolean>;
  today = new Date();

  constructor(private store: Store) { }

  ngOnInit(): void {
    this.currentUser$ = this.store.select(selectCurrentUser);
    this.isResident$ = this.store.select(selectIsResident);
    this.isCollector$ = this.store.select(selectIsCollector);
    this.isAdmin$ = this.store.select(selectIsAdmin);
  }
}
