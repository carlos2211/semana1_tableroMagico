import { Routes } from '@angular/router';

import { HomeComponent } from './pages/home/home.component';
import { CategoriasComponent } from './pages/categorias/categorias.component';
import { LoginComponent } from './login/login';
import { RecuperarContraseniaComponent } from './recuperar-contrasenia/recuperar-contrasenia';
import { RegistroUsuarioComponent } from './registro-usuario/registro-usuario';
import { AdminDashboardComponent } from './admin/admin-dashboard/admin-dashboard';
import { roleGuard } from './guards/role.guard';
import { PerfilUsuarioComponent } from './perfil-usuario/perfil-usuario';
import { CarritoComponent } from './carrito/carrito';
import { AdminProductosComponent } from './admin/admin-productos/admin-productos';
import { CompraExitosaComponent } from './pages/compra-exitosa/compra-exitosa';


export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'categorias/:slug', component: CategoriasComponent },
  { path: 'login', component: LoginComponent },
  { path: 'recuperar-contrasenia', component: RecuperarContraseniaComponent },
  { path: 'registro', component: RegistroUsuarioComponent },
  { path: 'perfil', component: PerfilUsuarioComponent }, 
  { path: 'carrito', component: CarritoComponent },
  { path: 'admin-productos', component: AdminProductosComponent },
  { path: 'compra-exitosa', component: CompraExitosaComponent },
  



  {
    path: 'admin',
    component: AdminDashboardComponent,
    canActivate: [roleGuard],
    data: { role: 'admin' },
  },
];
