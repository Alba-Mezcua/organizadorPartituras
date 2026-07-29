import { TestBed } from '@angular/core/testing';

import { Conciertoservice } from './conciertoservice';

describe('Conciertoservice', () => {
  let service: Conciertoservice;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Conciertoservice);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
