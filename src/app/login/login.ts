import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { LocalStorageService } from '../services/local-storage.service';
import { NgIf } from '@angular/common';
import Swal from 'sweetalert2';
import { Router } from '@angular/router';

/**
* @description
* Componente de login de la aplicación.
*  
* Muestra un formulario para que los usuarios inicien sesión.
*/

@Component({
  selector: 'app-login',
  standalone: true,
  templateUrl: './login.html',
  styleUrls: ['./login.scss'],
  imports: [ReactiveFormsModule, RouterLink, NgIf],
})
export class LoginComponent implements OnInit {
  loginForm!: FormGroup;
  mostrarLoginPass = false;

  constructor(private fb: FormBuilder, private ls: LocalStorageService, private router: Router) {}

  ngOnInit(): void {
    this.ls.clear('login');
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(5)]],
    });

    const saved = this.ls.get('login');
    if (saved) this.loginForm.patchValue(saved);

    this.loginForm.valueChanges.subscribe((value) => {
      this.ls.save('login', value);
    });
  }

  // Getters
  get email() {
    return this.loginForm.get('email');
  }
  get password() {
    return this.loginForm.get('password');
  }

  onSubmit(): void {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    const email = this.email?.value;
    const password = this.password?.value;

    const usuarios = this.ls.get('usuariosRegistrados') || [];

    const usuarioEncontrado = usuarios.find(
      (u: any) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    );

    if (!usuarioEncontrado) {
      Swal.fire({
        title: 'Datos incorrectos',
        text: 'El email o la contraseña no coinciden.',
        icon: 'error',
        confirmButtonText: 'Reintentar',
        confirmButtonColor: '#b82c2c',
      });

      return;
    }

    // LOGIN EXITOSO
    Swal.fire({
      title: 'Bienvenido',
      text: `Hola ${usuarioEncontrado.nombre}, has iniciado sesión correctamente.`,
      icon: 'success',
      confirmButtonText: 'Continuar',
      confirmButtonColor: '#b82c2c',
    }).then(() => {
      // Guardar usuario en sesión
      this.ls.save('usuarioLogeado', usuarioEncontrado);

      // ⚠️ PROTECCIÓN SSR — no usar window en servidor
      if (typeof window === 'undefined') return;

      this.router.navigate([usuarioEncontrado.role === 'admin' ? '/admin' : '/']);
    });
  }
}
