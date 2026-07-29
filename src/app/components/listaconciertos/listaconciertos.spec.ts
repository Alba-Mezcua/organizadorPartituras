import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Listaconciertos } from './listaconciertos';

describe('Listaconciertos', () => {
  let component: Listaconciertos;
  let fixture: ComponentFixture<Listaconciertos>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Listaconciertos]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Listaconciertos);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
