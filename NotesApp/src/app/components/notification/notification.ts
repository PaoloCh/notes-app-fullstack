import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { NotificationService, ModalConfig } from '../../services/notification.service';

@Component({
  selector: 'app-notification',
  standalone: true,
  templateUrl: './notification.html',
  styleUrl: './notification.css'
})
export class NotificationComponent implements OnInit {
  config: ModalConfig | null = null;

  constructor(
    private notifService: NotificationService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.notifService.modalState$.subscribe(state => {
      this.config = state;
      this.cdr.detectChanges();
    });
  }

  confirm() {
    if (this.config?.onConfirm) {
      this.config.onConfirm();
    }
    this.close();
  }

  close() {
    this.notifService.close();
  }
}