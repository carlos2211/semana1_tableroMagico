import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RecuperarContraseniaComponent } from './recuperar-contrasenia';
import { LocalStorageService } from '../services/local-storage.service';

import { ReactiveFormsModule } from '@angular/forms';
import { RouterTestingModule } from '@angular/router/testing';
import Swal from 'sweetalert2';

describe('RecuperarContraseniaComponent', () => {
  let component: RecuperarContraseniaComponent;
  let fixture: ComponentFixture<RecuperarContraseniaComponent>;
  let localStorageSpy: jasmine.SpyObj<LocalStorageService>;

  beforeEach(async () => {
    localStorageSpy = jasmine.createSpyObj('LocalStorageService', ['get', 'save', 'clear']);
    localStorageSpy.get.and.returnValue(null);

    // Mock SweetAlert2 estable
    spyOn(Swal, 'fire').and.returnValue(
      Promise.resolve({
        isConfirmed: true,
        isDenied: false,
        isDismissed: false,
        value: null,
      } as any)
    );

    await TestBed.configureTestingModule({
      imports: [
        RecuperarContraseniaComponent, // standalone component
        ReactiveFormsModule, // formulario reactivo
        RouterTestingModule, // evita errores de ActivatedRoute / RouterLink
      ],
      providers: [{ provide: LocalStorageService, useValue: localStorageSpy }],
    }).compileComponents();

    fixture = TestBed.createComponent(RecuperarContraseniaComponent);
    component = fixture.componentInstance;

    fixture.detectChanges();
  });

  // TEST 1 — Componente creado
  it('should create', () => {
    expect(component).toBeTruthy();
  });

  // TEST 2 — Formulario inválido con email o password incorrectos
  it('should be invalid if email or password are wrong', () => {
    component.recuperarForm.setValue({
      email: 'correo-invalido',
      password: '12',
    });

    expect(component.recuperarForm.invalid).toBeTrue();
  });

  // TEST 3 — Debe actualizar la contraseña del usuario si existe en LocalStorage
  it('should update password when email exists', () => {
    const usuario = {
      nombre: 'Carlos',
      apellido: 'Orrego',
      email: 'test@test.com',
      telefono: '99999999',
      password: 'vieja123',
    };

    localStorageSpy.get.and.returnValue([usuario]);

    component.recuperarForm.setValue({
      email: 'test@test.com',
      password: 'nueva456',
    });

    component.onSubmit();

    const [key, data] = localStorageSpy.save.calls.mostRecent().args;

    expect(key).toBe('recuperar');

    expect(data.password).toBe('nueva456');
  });
});
