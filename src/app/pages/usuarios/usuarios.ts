import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService, User } from '../../services/api';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-usuarios',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './usuarios.html',
  styleUrl: './usuarios.scss'
})
export class UsuariosComponent {
  private api = inject(ApiService);
  users$: Observable<User[]> = this.api.getUsers();
}