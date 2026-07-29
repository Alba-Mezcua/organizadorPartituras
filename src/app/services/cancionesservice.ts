import { Service } from '@angular/core';

@Service()
export class Cancionesservice {
    private cancionesMockup = [{
        id: 1,
        nombre: "cancion1",
        autor: "Alguien",
        anio: 1234,
        genero: "habanera",
        partituras: ["CoroCampanasLeoncavallo.pdf"],
        audios: []
    },
    {
        id: 2,
        nombre: "cancion2",
        autor: "Alguien",
        anio: 1234,
        genero: "habanera",
        partituras: [],
        audios: []
    },
    {
        id: 3,
        nombre: "cancion3",
        autor: "Alguien",
        anio: 1234,
        genero: "habanera",
        partituras: [],
        audios: []
    }]
    public getCancion(id: number) {
        return this.cancionesMockup[id-1]
    }
}
