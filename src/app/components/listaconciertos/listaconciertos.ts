import { Component, inject, signal, WritableSignal } from '@angular/core';
import { Conciertoservice } from '../../services/conciertoservice';
import { Concierto } from '../../interfaces/concierto';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-listaconciertos',
  imports: [RouterLink],
  templateUrl: './listaconciertos.html',
  styleUrl: './listaconciertos.css',
})
export default class Listaconciertos {
  ServicioConciertos = inject(Conciertoservice)
  conciertos: WritableSignal<Concierto[]> = signal(this.ServicioConciertos.buscar())
}
