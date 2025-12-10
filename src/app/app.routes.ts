import { Routes } from '@angular/router';
import { Inicio } from './pages/inicio/inicio';
import { UsuariosComponent } from './pages/usuarios/usuarios';
import { LoginComponent } from './pages/auth/login/login';
import { PanelComponent } from './pages/panel/panel';
import { authGuard } from './guards/auth-guard';

export const routes: Routes = [
  { path: '', component: Inicio },
  { path: 'usuarios', component: UsuariosComponent },
  { path: 'auth/login', component: LoginComponent },
  { 
    path: 'panel', 
    component: PanelComponent,
    canActivate: [authGuard]
  },
  { path: '**', redirectTo: '' }
];