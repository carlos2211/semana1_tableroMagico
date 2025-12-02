import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RecuperarContraseniaComponent } from './recuperar-contrasenia';
import { LocalStorageService } from '../services/local-storage.service';
import Swal from 'sweetalert2';

describe('RecuperarContraseniaComponent', () => {
  let component: RecuperarContraseniaComponent;
  let fixture: ComponentFixture<RecuperarContraseniaComponent>;
  let localStorageSpy: jasmine.SpyObj<LocalStorageService>;

  beforeEach(async () => {

    // MOCK LocalStorageService
    const spy = jasmine.createSpyObj('LocalStorageService', ['get', 'save', 'clear']);
    spy.get.and.returnValue(null);

    // MOCK SweetAlert2
    const swalMock = {
      isConfirmed: true,
      isDenied: false,
      isDismissed: false,
      value: null,
    };
    spyOn(Swal, 'fire').and.returnValue(Promise.resolve(swalMock as any));

    await TestBed.configureTestingModule({
      imports: [RecuperarContraseniaComponent],
      providers: [{ provide: LocalStorageService, useValue: spy }]
    }).compileComponents();

    fixture = TestBed.createComponent(RecuperarContraseniaComponent);
    component = fixture.componentInstance;
    localStorageSpy = TestBed.inject(LocalStorageService) as jasmine.SpyObj<LocalStorageService>;

    fixture.detectChanges();
  });

  // TEST 1 — El componente se crea correctamente
  it('should create', () => {
    expect(component).toBeTruthy();
  });

  // TEST 2 — El formulario debe ser inválido si campos son incorrectos
  it('should be invalid if email or password are wrong', () => {
    component.recuperarForm.setValue({
      email: 'correo-malo',
      password: '123'
    });

    expect(component.recuperarForm.invalid).toBeTrue();
  });

  // TEST 3 — Debe actualizar contraseña si usuario existe
  it('should update password when email exists', () => {

    const usuario = {
      nombre: 'Carlos',
      apellido: 'Orrego',
      email: 'test@test.com',
      telefono: '99999999',
      password: 'vieja123'
    };

    localStorageSpy.get.and.returnValue([usuario]);

    component.recuperarForm.setValue({
      email: 'test@test.com',
      password: 'nueva456'
    });

    component.onSubmit();

    const savedCall = localStorageSpy.save.calls.mostRecent().args;

    expect(savedCall[0]).toBe('usuariosRegistrados');
    expect(savedCall[1][0].password).toBe('nueva456');
  });

});
