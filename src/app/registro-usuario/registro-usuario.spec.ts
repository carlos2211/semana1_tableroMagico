import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RegistroUsuarioComponent } from './registro-usuario';
import { LocalStorageService } from '../services/local-storage.service';

import { ReactiveFormsModule } from '@angular/forms';
import { RouterTestingModule } from '@angular/router/testing';

describe('RegistroUsuarioComponent', () => {
  let component: RegistroUsuarioComponent;
  let fixture: ComponentFixture<RegistroUsuarioComponent>;
  let localStorageSpy: jasmine.SpyObj<LocalStorageService>;

  beforeEach(async () => {
    const spy = jasmine.createSpyObj('LocalStorageService', ['get', 'save', 'clear']);

    await TestBed.configureTestingModule({
      imports: [
        RegistroUsuarioComponent,  // standalone
        ReactiveFormsModule,       // NECESARIO para forms
        RouterTestingModule        // NECESARIO para ActivatedRoute/RouterLink
      ],
      providers: [
        { provide: LocalStorageService, useValue: spy }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(RegistroUsuarioComponent);
    component = fixture.componentInstance;
    localStorageSpy = TestBed.inject(LocalStorageService) as jasmine.SpyObj<LocalStorageService>;
    fixture.detectChanges();
  });

  // TEST 1 — Componente se crea correctamente
  it('should create', () => {
    expect(component).toBeTruthy();
  });

  // TEST 2 — Formulario inválido si faltan campos
  it('should be invalid when required fields are empty', () => {
    component.registroForm.setValue({
      nombre: '',
      apellido: '',
      email: '',
      telefono: '',
      password: '',
      password2: ''
    });

    expect(component.registroForm.invalid).toBeTrue();
  });

  // TEST 3 — Debe guardar usuario en LocalStorage cuando es válido
  it('should save a user in localStorage when form is valid', () => {
    localStorageSpy.get.and.returnValue([]);

    component.registroForm.setValue({
      nombre: 'Carlos',
      apellido: 'Orrego',
      email: 'test@correo.com',
      telefono: '99999999',
      password: '123456',
      password2: '123456'
    });

    component.onSubmit();

    expect(localStorageSpy.save).toHaveBeenCalled();
  });
});
