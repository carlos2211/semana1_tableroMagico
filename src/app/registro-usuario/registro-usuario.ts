import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { LocalStorageService } from '../services/local-storage.service';
import { NgClass, NgIf } from '@angular/common';
import Swal from 'sweetalert2';

/**
* @description
* Componente de registro de usuario de la aplicación.
*  
* Muestra un formulario para que los nuevos usuarios se registren.
*/

/**
* @usageNotes
* 1. Importar el componente en el módulo correspondiente.
* 2. Incluir el selector `<app-registro-usuario></app-registro-usuario>` en la plantilla HTML donde se desee mostrar el formulario de registro.  
* 3. Configurar el servicio `LocalStorageService` para almacenar y recuperar datos del usuario.
*/

@Component({
  selector: 'app-registro-usuario',
  standalone: true,
  templateUrl: './registro-usuario.html',
  styleUrls: ['./registro-usuario.scss'],
  imports: [ReactiveFormsModule, RouterLink, NgIf, NgClass],
})
export class RegistroUsuarioComponent implements OnInit {
  registroForm!: FormGroup;
  mostrarPass1 = false;
  mostrarPass2 = false;

  constructor(private fb: FormBuilder, private ls: LocalStorageService) {}

  ngOnInit(): void {
    this.ls.clear('registro');
    this.registroForm = this.fb.group(
      {
        nombre: ['', [Validators.required, Validators.minLength(3)]],
        apellido: ['', Validators.required],
        email: ['', [Validators.required, Validators.email]],
        telefono: ['', [Validators.required, Validators.pattern('^[0-9]{8,12}$')]],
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

        password2: ['', [Validators.required, Validators.minLength(6), Validators.maxLength(12)]],
      },
      { validators: this.passwordsIgualesValidator }
    );

    // Recuperar del LocalStorage
    const saved = this.ls.get('registro');
    if (saved) this.registroForm.patchValue(saved);

    // Guardar cada cambio en LocalStorage
    this.registroForm.valueChanges.subscribe((value) => {
      this.ls.save('registro', value);
    });
  }

  //  GETTERS
  get nombre() {
    return this.registroForm.get('nombre');
  }
  get apellido() {
    return this.registroForm.get('apellido');
  }
  get email() {
    return this.registroForm.get('email');
  }
  get telefono() {
    return this.registroForm.get('telefono');
  }
  get password() {
    return this.registroForm.get('password');
  }
  get password2() {
    return this.registroForm.get('password2');
  }
  get passwordsNoCoinciden() {
    return this.registroForm.errors?.['passwordsNoCoinciden'];
  }
  get emailRepetido() {
    return this.registroForm.get('email')?.errors?.['emailRepetido'];
  }

  // VALIDACIONES

  // --- DE CONTRASEÑAS 1 Y 2 IGUALES
  passwordsIgualesValidator(form: FormGroup) {
    const pass1 = form.get('password')?.value;
    const pass2 = form.get('password2')?.value;

    return pass1 === pass2 ? null : { passwordsNoCoinciden: true };
  }

  // --- DE EMAIL YA REGISTRADO
  emailExiste(email: string): boolean {
    const usuarios = this.ls.get('usuariosRegistrados') || [];
    return usuarios.some((u: any) => u.email.toLowerCase() === email.toLowerCase());
  }

  onSubmit(): void {
    if (this.registroForm.invalid || this.passwordsNoCoinciden) {
      this.registroForm.markAllAsTouched();
      return;
    }

    /** 
    * Se revisa si el email ya está registrado.
    *
    * @param {string} email - El email a verificar
    * @returns {boolean} - true si el email ya existe, false en caso contrario
    */

    // VALIDAR EMAIL REPETIDO
    if (this.emailExiste(this.email?.value)) {
      this.registroForm.get('email')?.setErrors({ emailRepetido: true });
      this.registroForm.markAllAsTouched();

      // SWEET ALERT PARA EMAIL EXISTENTE
      Swal.fire({
        title: 'Correo ya registrado',
        text: 'Este email ya tiene una cuenta creada.',
        icon: 'error',
        confirmButtonText: 'Entendido',
        confirmButtonColor: '#b82c2c',
        customClass: {
          popup: 'tm-swal-popup',
        },
      });

      return;
    }

    // GUARDAR USUARIO NUEVO
    const usuarios = this.ls.get('usuariosRegistrados') || [];
    // Crear copia del usuario sin password2
    const nuevoUsuario = { ...this.registroForm.value };
    delete nuevoUsuario.password2;

    // rol por defecto
    nuevoUsuario.role = 'usuario';
    
    // Guardar el usuario
    usuarios.push(nuevoUsuario);

    /** 
    * Se revisa si guarda el usuario nuevo en LocalStorage.
    *
    * @param {string} nuevoUsuario - El objeto usuario a guardar 
    * @returns {string} - devuelve el usuario guardado
    */

    this.ls.save('usuariosRegistrados', usuarios);

    // SWEET ALERT DE ÉXITO
    Swal.fire({
      title: 'Usuario creado con éxito',
      text: 'Tu cuenta ha sido registrada correctamente.',
      icon: 'success',
      confirmButtonText: 'Continuar',
      confirmButtonColor: '#b82c2c',
      customClass: {
        popup: 'tm-swal-popup',
      },
    }).then(() => {
      window.location.href = '/login';
    });
  }
}
