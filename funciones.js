//funcion que pinta y rellena la tabla por primera vez
function imprimir_tabla(array) {

    const cuerpoTabla = document.getElementById("cuerpoTabla");
    vaciar_tabla();

    array.forEach(campeon => {

        const tr = document.createElement("tr");
        cuerpoTabla.appendChild(tr);

        Object.values(campeon).forEach(dato => {

            const td = document.createElement("td");
            td.textContent = dato;
            cuerpoTabla.appendChild(td);

        });

    });

}


//funcion para resetear tabla
function vaciar_tabla() {
    
    const cuerpoTabla = document.getElementById("cuerpoTabla");
    cuerpoTabla.textContent = "";

}


//funcion para filtrar por nombre
function filtrar_nombre() {

    const nombre = window.prompt("Introduce un nombre para filtrar:").toUpperCase().trim();
    
    if(nombre && isNaN(nombre)) {

        imprimir_tabla(campeones.filter(campeon => campeon.nombre.toUpperCase().trim() === nombre));

    }else {

        window.alert("Debes introducir un nombre válido.");

    }


}


//limpiar el filtro
function limpiar_filtro() {

    imprimir_tabla(campeones);

}


//mostrar el máximo y el mínimo de victorias
function mostrar_maximo_minimo(array) {

    const maximoMinimo = [];

    const maximo = array.reduce((maximo, campeon) => 
        campeon.victorias > maximo.victorias ? campeon : maximo);

    maximoMinimo.push(maximo);

    const minimo = array.reduce((minimo, campeon) => 
        campeon.victorias < minimo.victorias ? campeon : minimo);

    maximoMinimo.push(minimo);

    imprimir_tabla(maximoMinimo);

}