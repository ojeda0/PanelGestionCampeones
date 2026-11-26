class Campeon {

    constructor(nombre, posicion, region, dificultad, victorias) {

        this.nombre = nombre;
        this.posicion = posicion;
        this.region = region;
        this.dificultad = dificultad;
        this.victorias = victorias;

    }

    toString() {

        return `Nombre del campeón: ${this.nombre},
        Posición: ${this.posicion}
        Región: ${this.region}
        Dificultad: ${this.dificultad}
        Victorias: ${this.victorias}`

    }

}