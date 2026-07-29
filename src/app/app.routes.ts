import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: 'conciertos',
        loadComponent: () => import('./components/listaconciertos/listaconciertos'),
    },
    {
        path: 'canciones/:id',
        loadComponent: () => import("./components/cancion/cancion")
    }
];
