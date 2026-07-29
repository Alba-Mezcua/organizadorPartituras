import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Cancionesservice } from '../../services/cancionesservice';
import { Visorpdf } from '../visorpdf/visorpdf';

@Component({
  selector: 'app-cancion',
  imports: [Visorpdf],
  templateUrl: './cancion.html',
  styleUrl: './cancion.css',
})
export default class Cancion {
  private activatedRoute = inject(ActivatedRoute);
  private serviciosCanciones = inject(Cancionesservice);

  id: number = Number(this.activatedRoute.snapshot.paramMap.get('id'));
  cancion = this.serviciosCanciones.getCancion(this.id);
}
