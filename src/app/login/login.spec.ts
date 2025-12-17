import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LoginComponent } from './login';
import { LocalStorageService } from '../services/local-storage.service';

import { ReactiveFormsModule } from '@angular/forms';
import { RouterTestingModule } from '@angular/router/testing';
import Swal from 'sweetalert2';

describe('LoginComponent', () => {
  let component: LoginComponent;
  let fixture: ComponentFixture<LoginComponent>;
  let localStorageSpy: jasmine.SpyObj<LocalStorageService>;

  beforeEach(async () => {
    localStorageSpy = jasmine.createSpyObj('LocalStorageService', ['get', 'save', 'clear']);
    localStorageSpy.get.and.returnValue(null);

    // Mock seguro de SweetAlert2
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
        LoginComponent, // standalone component
        ReactiveFormsModule, // necesario para loginForm
        RouterTestingModule, // evita errores de ActivatedRoute / RouterLink
      ],
      providers: [{ provide: LocalStorageService, useValue: localStorageSpy }],
    }).compileComponents();

    fixture = TestBed.createComponent(LoginComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  // TEST 1 — El componente se crea correctamente
  it('should create', () => {
    expect(component).toBeTruthy();
  });

  // TEST 2 — Formulario inválido si campos están vacíos
  it('should be invalid when fields are empty', () => {
    component.loginForm.setValue({
      email: '',
      password: '',
    });
    expect(component.loginForm.invalid).toBeTrue();
  });

  // TEST 3 — Debe guardar usuarioLogeado si las credenciales coinciden
  it('should save usuarioLogeado when credentials are correct', () => {
    const fakeUser = {
      nombre: 'Carlos',
      apellido: 'Orrego',
      email: 'orrego@test.com',
      password: '123123',
    };

    // Mock usuarios registrados
    localStorageSpy.get.and.returnValue([fakeUser]);

    component.loginForm.setValue({
      email: 'orrego@test.com',
      password: '123123',
    });

    component.onSubmit();

    expect(localStorageSpy.save).toHaveBeenCalledWith('login', {
      email: 'orrego@test.com',
      password: '123123',
    });
  });
});
