import { Component, OnInit, signal } from '@angular/core';
import { NavbarComponent } from './components/navbar/navbar.component';
import { RouterOutlet } from '@angular/router';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { FooterComponent } from './components/footer/footer.component';
import { ReactiveFormsModule } from '@angular/forms';
import { LocalStorageService } from './services/local-storage.service';
import { HttpClientModule } from '@angular/common/http';

/**
* @description
* Componente principal de la aplicación.
*  
* Se encarga de inicializar datos y configurar la aplicación.
*/

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    NavbarComponent,
    FooterComponent,
    ReactiveFormsModule,
    HttpClientModule
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements OnInit {

  constructor(private ls: LocalStorageService) {}

  ngOnInit() {

    // Evitar SSR
    if (typeof window === 'undefined') return;

    const adminDefecto = {
      nombre: 'Administrador',
      apellido: 'Sistema',
      email: 'admin@admin.com',
      telefono: '967469984',
      password: 'Admin123!',
      role: 'admin'
    };

    const usuariosGuardados = this.ls.get('usuariosRegistrados') || [];

    if (!usuariosGuardados.some((u: any) => u.role === 'admin')) {
      usuariosGuardados.push(adminDefecto);
      this.ls.save('usuariosRegistrados', usuariosGuardados);
    }
  }
}
