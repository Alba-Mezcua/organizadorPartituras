import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Visorpdf } from './visorpdf';

describe('Visorpdf', () => {
  let component: Visorpdf;
  let fixture: ComponentFixture<Visorpdf>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Visorpdf]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Visorpdf);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
