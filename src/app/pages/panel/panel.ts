import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-panel',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './panel.html',
  styleUrl: './panel.scss'
})
export class PanelComponent {
  private router = inject(Router);

  logout() {
    localStorage.removeItem('access_token');
    alert('Sesión cerrada exitosamente');
    this.router.navigate(['/auth/login']);
  }
}