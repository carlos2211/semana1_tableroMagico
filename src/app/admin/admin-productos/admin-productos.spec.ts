import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AdminProductosComponent } from './admin-productos';

import { HttpClientTestingModule } from '@angular/common/http/testing';
import { RouterTestingModule } from '@angular/router/testing';

describe('AdminProductosComponent', () => {
  let component: AdminProductosComponent;
  let fixture: ComponentFixture<AdminProductosComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        AdminProductosComponent,   // componente standalone
        HttpClientTestingModule,   // evita error de _HttpClient
        RouterTestingModule        // evita error de ActivatedRoute o RouterLink
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(AdminProductosComponent);
    component = fixture.componentInstance;

    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
