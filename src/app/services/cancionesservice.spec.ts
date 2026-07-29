import { TestBed } from '@angular/core/testing';

import { Cancionesservice } from './cancionesservice';

describe('Cancionesservice', () => {
  let service: Cancionesservice;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Cancionesservice);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
