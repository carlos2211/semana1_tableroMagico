import { Component, OnInit, DoCheck } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { NgIf } from '@angular/common';
import { LocalStorageService } from '../../services/local-storage.service';
import { CarritoService } from '../../services/carrito.service';

/**
* @description
* Componente del navbar de la aplicación.
*  
* Muestra enlaces de navegación y el estado del carrito de compras.
*/

@Component({
  selector: 'app-navbar',
  standalone: true,
  templateUrl: './navbar.html',
  styleUrls: ['./navbar.scss'],
  imports: [RouterLink, RouterLinkActive, NgIf],
})


export class NavbarComponent implements OnInit, DoCheck {

  cantidadCarrito = 0;
  usuarioLogeado: any = null;

  constructor(private ls: LocalStorageService, private carrito: CarritoService) {}

  ngOnInit(): void {
    if (typeof window === 'undefined') return;
    this.usuarioLogeado = this.ls.get('usuarioLogeado');
  }

  // 🔥 Se ejecuta cada vez que Angular detecta cambios
  ngDoCheck(): void {
     this.cantidadCarrito = this.carrito.obtenerCantidad();
    if (typeof window === 'undefined') return;

    const user = this.ls.get('usuarioLogeado');

    // Evita refrescos infinitos
    if (JSON.stringify(user) !== JSON.stringify(this.usuarioLogeado)) {
      this.usuarioLogeado = user;
    }
  }

  esAdmin(): boolean {
    return this.usuarioLogeado?.role === 'admin';
  }

  logout() {
    if (typeof window === 'undefined') return;

    this.ls.clear('usuarioLogeado');
    this.usuarioLogeado = null;
    window.location.href = '/login';
  }
}
