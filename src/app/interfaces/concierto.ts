import { Cancion } from "./cancion";

export interface Concierto {
    nombre: string,
    fechahora: string,
    lugar: string,
    canciones: Cancion[],
}