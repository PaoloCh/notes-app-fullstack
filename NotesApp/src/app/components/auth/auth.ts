import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';
import { AuthRequest } from '../../models/models';
import { NotificationService } from '../../services/notification.service'; // <-- Importar

@Component({
  selector: 'app-auth',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './auth.html',
  styleUrl: './auth.css'
})
export class AuthComponent {
  @Output() loginSuccess = new EventEmitter<void>();

  isRegistering = false;
  authData: AuthRequest = { username: '', password: '' };

  constructor(private api: ApiService, private notif: NotificationService) {} // <-- Inyectar

  authenticate() {
    if (this.isRegistering) {
      this.api.register(this.authData).subscribe({
        next: () => {
          this.notif.showAlert('¡Registro exitoso!', 'Ahora inicia sesión.', 'success'); // <-- Usar servicio
          this.isRegistering = false;
        },
        error: (err) => this.notif.showAlert('Error', err.error?.message || 'Error en registro', 'error')
      });
    } else {
      this.api.login(this.authData).subscribe({
        next: (res) => {          
          this.loginSuccess.emit(); 
          this.notif.showAlert('¡Bienvenido!', res.message, 'success');
        },
        error: (err) => this.notif.showAlert('Acceso Denegado', err.error?.message || 'Credenciales incorrectas', 'error')
      });
    }
  }
}