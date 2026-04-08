import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { AuthComponent } from './components/auth/auth';
import { BoardComponent } from './components/board/board';
import { NotificationComponent } from './components/notification/notification';
import { ApiService } from './services/api.service';
import { NotificationService } from './services/notification.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [AuthComponent, BoardComponent, NotificationComponent], 
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent implements OnInit {
  isLoggedIn = false;

  constructor(
    private api: ApiService,
    private notif: NotificationService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() { 
    this.checkSession(); 
  }

  checkSession() {
    this.api.checkSessionStatus().subscribe({
      next: () => this.isLoggedIn = true,
      error: () => this.isLoggedIn = false    
    });
  }

  handleLoginSuccess() {
    this.isLoggedIn = true; 
  }

  logout() {
    this.api.logout().subscribe({
      next: () => {
        this.isLoggedIn = false;

        setTimeout(() => {
          this.notif.showAlert('Sesión Cerrada', 'Has salido de tu cuenta.', 'success');
          this.cdr.detectChanges();
        }, 0);        
      }
    });
  }
}