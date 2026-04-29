import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { selectOrdersLoading, selectOrdersError, selectOrdersSuccessMessage } from '../../store/orders/orders.selectors';
import * as OrdersActions from '../../store/orders/orders.actions';
import { GarbageType } from '../../core/models/order.model';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';

@Component({
  selector: 'app-booking',
  templateUrl: './booking.component.html',
  styleUrls: ['./booking.component.css']
})
export class BookingComponent implements OnInit {
  bookingForm!: FormGroup;
  loading$!: Observable<boolean>;
  error$!: Observable<string | null>;
  successMessage$!: Observable<string | null>;

  minDate = new Date();
  timeSlots = [
    '08:00-10:00',
    '09:00-11:00',
    '10:00-12:00',
    '14:00-16:00',
    '15:00-17:00',
    '16:00-18:00'
  ];

  garbageTypes = [
    { value: GarbageType.RECYCLABLE, label: '可回收物', icon: 'recycling', color: '#2196f3' },
    { value: GarbageType.KITCHEN, label: '厨余垃圾', icon: 'restaurant', color: '#4caf50' },
    { value: GarbageType.HAZARDOUS, label: '有害垃圾', icon: 'warning', color: '#ff9800' },
    { value: GarbageType.OTHER, label: '其他垃圾', icon: 'delete', color: '#9e9e9e' }
  ];

  constructor(
    private fb: FormBuilder,
    private store: Store,
    private snackBar: MatSnackBar,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.bookingForm = this.fb.group({
      garbageType: [null, [Validators.required]],
      estimatedWeight: [null, [Validators.required, Validators.min(0.1)]],
      address: ['', [Validators.required, Validators.minLength(5)]],
      scheduledDate: [null, [Validators.required]],
      scheduledTime: [null, [Validators.required]],
      notes: ['']
    });

    this.loading$ = this.store.select(selectOrdersLoading);
    this.error$ = this.store.select(selectOrdersError);
    this.successMessage$ = this.store.select(selectOrdersSuccessMessage);
  }

  onSubmit(): void {
    if (this.bookingForm.valid) {
      const formValue = this.bookingForm.value;
      this.store.dispatch(OrdersActions.createOrder({
        request: {
          garbageType: formValue.garbageType,
          estimatedWeight: formValue.estimatedWeight,
          scheduledDate: formValue.scheduledDate,
          scheduledTime: formValue.scheduledTime,
          notes: formValue.notes
        }
      }));
    }
  }

  get garbageType() {
    return this.bookingForm.get('garbageType');
  }

  get estimatedWeight() {
    return this.bookingForm.get('estimatedWeight');
  }

  get scheduledDate() {
    return this.bookingForm.get('scheduledDate');
  }

  get scheduledTime() {
    return this.bookingForm.get('scheduledTime');
  }

  get address() {
    return this.bookingForm.get('address');
  }

  getTypeDescription(type: GarbageType): string {
    const descriptions: Record<GarbageType, string> = {
      [GarbageType.RECYCLABLE]: '废纸、塑料、玻璃、金属等',
      [GarbageType.KITCHEN]: '剩菜剩饭、菜根菜叶等',
      [GarbageType.HAZARDOUS]: '电池、灯管、药品等',
      [GarbageType.OTHER]: '砖瓦陶瓷、渣土等'
    };
    return descriptions[type] || '';
  }

  resetForm(): void {
    this.bookingForm.reset();
  }
}
