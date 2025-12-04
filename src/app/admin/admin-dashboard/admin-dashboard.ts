import { Component, OnInit } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { RouterLink } from '@angular/router';
import { LocalStorageService } from '../../services/local-storage.service';

/**
* @description
* Componente del panel de administración para gestionar usuarios.
* 
* Permite visualizar y eliminar usuarios registrados.
*/

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [NgFor, NgIf, RouterLink],
  templateUrl: './admin-dashboard.html',
  styleUrl: './admin-dashboard.scss'
})
export class AdminDashboardComponent implements OnInit {

  usuarios: any[] = [];

  constructor(private ls: LocalStorageService) {}

  ngOnInit(): void {

    // Evitar ejecución en SSR
    if (typeof window === 'undefined') {
      this.usuarios = [];
      return;
    }

    const guardados = this.ls.get('usuariosRegistrados') || [];
    this.usuarios = guardados.filter((u: any) => u.role !== 'admin');
  }

  eliminarUsuario(email: string) {

    if (typeof window === 'undefined') return;

    let lista = this.ls.get('usuariosRegistrados') || [];

    lista = lista.filter((u: any) => u.email !== email);

    this.ls.save('usuariosRegistrados', lista);

    this.usuarios = lista;
  }
}
