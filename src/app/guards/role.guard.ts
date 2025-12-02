import { CanActivateFn } from '@angular/router';
import { inject } from '@angular/core';
import { LocalStorageService } from '../services/local-storage.service';

export const roleGuard: CanActivateFn = (route, state) => {


  if (typeof window === 'undefined') return false;

  const ls = inject(LocalStorageService);

  const usuario = ls.get('usuarioLogeado'); 

  if (!usuario) return false;

  const rolRequerido = route.data?.['role'];

  return usuario.role === rolRequerido;
};
