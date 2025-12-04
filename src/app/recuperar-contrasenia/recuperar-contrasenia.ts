import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { LocalStorageService } from '../services/local-storage.service';
import { NgIf } from '@angular/common';
import Swal from 'sweetalert2';

/**
* @description
* Componente de recuperar contraseña de la aplicación.
*  
* Muestra un formulario para que los usuarios recuperen su contraseña.
*/

@Component({
  selector: 'app-recuperar-contrasenia',
  standalone: true,
  templateUrl: './recuperar-contrasenia.html',
  styleUrls: ['./recuperar-contrasenia.scss'],
  imports: [ReactiveFormsModule, RouterLink, NgIf],
})
export class RecuperarContraseniaComponent implements OnInit {

  recuperarForm!: FormGroup;
  mostrarRecPass = false;

  constructor(
    private fb: FormBuilder,
    private ls: LocalStorageService,
    private router: Router  
  ) {}

  ngOnInit(): void {

    if (typeof window !== 'undefined') {
      this.ls.clear('recuperar');
    }

    this.recuperarForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: [
        '',
        [
          Validators.required,
          Validators.minLength(6),
          Validators.maxLength(12),
          Validators.pattern(
            /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_\-\[\]{}])[A-Za-z\d!@#$%^&*()_\-\[\]{}]{6,12}$/
          ),
        ],
      ],
    });

    this.recuperarForm.valueChanges.subscribe((value) => {
      this.ls.save('recuperar', value);
    });
  }

  get email() { return this.recuperarForm.get('email'); }
  get password() { return this.recuperarForm.get('password'); }

  onSubmit(): void {
    if (this.recuperarForm.invalid) {
      this.recuperarForm.markAllAsTouched();
      return;
    }

    const email = this.email?.value;
    const nuevaPassword = this.password?.value;

    const usuarios = this.ls.get('usuariosRegistrados') || [];

    const usuarioIndex = usuarios.findIndex(
      (u: any) => u.email.toLowerCase() === email.toLowerCase()
    );

    if (usuarioIndex === -1) {
      Swal.fire({
        title: 'Correo no encontrado',
        text: 'No existe un usuario registrado con este email.',
        icon: 'error',
        confirmButtonText: 'Reintentar',
        confirmButtonColor: '#b82c2c',
      });
      return;
    }

    // Guardar nueva contraseña
    usuarios[usuarioIndex].password = nuevaPassword;
    this.ls.save('usuariosRegistrados', usuarios);

    Swal.fire({
      title: 'Contraseña actualizada',
      text: 'Tu contraseña ha sido modificada correctamente.',
      icon: 'success',
      confirmButtonText: 'Ir al Login',
      confirmButtonColor: '#b82c2c',
    }).then(() => {

      
      if (typeof window === 'undefined') return;

     
      this.router.navigate(['/login']);
    });
  }
}
