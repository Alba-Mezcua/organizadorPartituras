import { Component, signal, ChangeDetectionStrategy } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navegacion } from "./components/navegacion/navegacion";
import { Piepagina } from './components/piepagina/piepagina';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navegacion, Piepagina],
  templateUrl: './app.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('proyectocoro');
}
