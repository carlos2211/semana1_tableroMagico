import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LoginComponent } from './login';
import { LocalStorageService } from '../services/local-storage.service';
import Swal from 'sweetalert2';

describe('LoginComponent', () => {
  let component: LoginComponent;
  let fixture: ComponentFixture<LoginComponent>;
  let localStorageSpy: jasmine.SpyObj<LocalStorageService>;

  beforeEach(async () => {

    const spy = jasmine.createSpyObj('LocalStorageService', ['get', 'save', 'clear']);
    spy.get.and.returnValue(null);

    // Mock de SweetAlert2
    const swalMock = {
      isConfirmed: false,
      isDenied: false,
      isDismissed: false,
      value: null,
    };
    spyOn(Swal, 'fire').and.returnValue(Promise.resolve(swalMock as any));

    await TestBed.configureTestingModule({
      imports: [LoginComponent],  
      providers: [
        { provide: LocalStorageService, useValue: spy }  
      ],
    }).compileComponents();


    fixture = TestBed.createComponent(LoginComponent);
    component = fixture.componentInstance;

    localStorageSpy = TestBed.inject(LocalStorageService) as jasmine.SpyObj<LocalStorageService>;

    fixture.detectChanges();
  });

  // TEST 1 — El componente se crea correctamente
  it('should create', () => {
    expect(component).toBeTruthy();
  });

  // TEST 2 — El formulario debe ser inválido si email y password están vacíos
  it('should be invalid when fields are empty', () => {
    component.loginForm.setValue({
      email: '',
      password: '',
    });

    expect(component.loginForm.invalid).toBeTrue();
  });

  // TEST 3 — Si las credenciales existen en LocalStorage, debe logear correctamente
  it('should save usuarioLogeado when credentials are correct', () => {

    const fakeUser = {
      nombre: 'Carlos',
      apellido: 'Orrego',
      email: 'orrego@test.com',
      password: '123123',
    };

    localStorageSpy.get.and.returnValue([fakeUser]);

    component.loginForm.setValue({
      email: 'orrego@test.com',
      password: '123123',
    });

    component.onSubmit();

    expect(localStorageSpy.save).toHaveBeenCalledWith('usuarioLogeado', fakeUser);
  });
});
