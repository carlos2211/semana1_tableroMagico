import { TestBed } from '@angular/core/testing';
import { JsonService } from './json';
import { HttpClientTestingModule } from '@angular/common/http/testing';

describe('JsonService', () => {
  let service: JsonService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule]   // <- NECESARIO
    });

    service = TestBed.inject(JsonService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
