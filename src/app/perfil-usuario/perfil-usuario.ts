import { Component, OnInit } from '@angular/core';
import { NgIf } from '@angular/common';
import { RouterLink } from '@angular/router';
import { LocalStorageService } from '../services/local-storage.service';

/**
* @description
* Componente de perfil de usuario de la aplicación.
*  
* Muestra la información del usuario y permite cerrar sesión.
*/

@Component({
  selector: 'app-perfil-usuario',
  standalone: true,
  templateUrl: './perfil-usuario.html',
  styleUrls: ['./perfil-usuario.scss'],
  imports: [NgIf, RouterLink]
})
export class PerfilUsuarioComponent implements OnInit {

  usuario: any = null;

  constructor(private ls: LocalStorageService) {}

  ngOnInit(): void {
    if (typeof window !== 'undefined') {
      this.usuario = this.ls.get('usuarioLogeado');
    }
  }

  cerrarSesion() {
    if (typeof window === 'undefined') return;

    this.ls.clear('usuarioLogeado');
    window.location.href = '/login';
  }
}
