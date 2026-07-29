import { Service } from '@angular/core';
import { Concierto } from '../interfaces/concierto';

@Service()
export class Conciertoservice {
    private conciertosMockup: Concierto[] = [
        {
            nombre: "Concierto1",
            fechahora: "25-07-26 10:51",
            lugar: "Teatro",
            canciones: [
                {id:1, orden:1, nombre:"cancion1"},
                {id:2, orden:2, nombre:"cancion2"},
                {id:5, orden:3, nombre:"cancion3"},
            ],
        },
        {
            nombre: "Concierto2",
            fechahora: "25-07-26 11:19",
            lugar: "Auditorio",
            canciones: [
                {id:1, orden:1, nombre:"cancion1"},
                {id:2, orden:2, nombre:"cancion2"},
                {id:3, orden:3, nombre:"cancion3"},
            ],
        },
        {
            nombre: "Concierto3",
            fechahora: "25-07-26 15:12",
            lugar: "Iglesia",
            canciones: [
                {id:1, orden:1, nombre:"cancion1"},
                {id:2, orden:2, nombre:"cancion2"},
                {id:3, orden:3, nombre:"cancion3"},
            ],
        },
        {
            nombre: "Concierto4",
            fechahora: "25-07-26 15:12",
            lugar: "Nos sacan del pueblo",
            canciones: [
                {id:1, orden:1, nombre:"cancion1"},
                {id:2, orden:2, nombre:"cancion2"},
                {id:3, orden:3, nombre:"cancion3"},
            ],
        },
    ]

    private buscarLocalStorage() {

    }

    private async buscarBBDD() {
        setInterval(() => { }, 5000)
    }

    public buscar(): Concierto[] {
        return this.conciertosMockup
    }

}

