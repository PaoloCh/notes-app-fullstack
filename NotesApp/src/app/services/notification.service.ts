import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

export interface ModalConfig {
  title: string;
  message: string;
  type: 'success' | 'error' | 'warning';
  showCancel?: boolean;
  onConfirm?: () => void;
}

@Injectable({ providedIn: 'root' })
export class NotificationService {
  public modalState$ = new Subject<ModalConfig | null>();

  showAlert(title: string, message: string, type: 'success' | 'error' = 'success') {
    this.modalState$.next({ title, message, type });
  }

  showConfirm(title: string, message: string, onConfirm: () => void) {
    this.modalState$.next({ title, message, type: 'warning', showCancel: true, onConfirm });
  }

  close() {
    this.modalState$.next(null);
  }
}