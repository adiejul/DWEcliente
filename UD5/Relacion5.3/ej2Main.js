
const arFijo = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 0];
const arPiezas = [6, 9, 5, 14, 3, 1, 7, 15, 2, 10, 0, 12, 13, 4, 8, 11];

let terminado = false;
const LADO = 4;



const vecinas = (posicion) => {
    const fila = Math.floor(posicion / LADO);
    const columna = posicion % LADO;
    const resultado = [];

    if (fila > 0) resultado.push(posicion - LADO);          // arriba
    if (fila < LADO - 1) resultado.push(posicion + LADO);   // abajo
    if (columna > 0) resultado.push(posicion - 1);          // izquierda
    if (columna < LADO - 1) resultado.push(posicion + 1);   // derecha

    return resultado;
};





const fComprobar = (arFijo, arPiezas) => {
    for (let i = 0; i < arFijo.length; i++) {
        if (arFijo[i] !== arPiezas[i]) {
            return false;
        }
    }
    return true;
};

const fMueveFicha = (posicion) => {
    if (terminado) return;

    const hueco = arPiezas.indexOf(0);

    if (vecinas(hueco).includes(posicion)) {
        arPiezas[hueco] = arPiezas[posicion];
        arPiezas[posicion] = 0;

        dibujaTablero(arPiezas);

        if (fComprobar(arFijo, arPiezas)) {
            terminado = true;
            document.getElementById("mensaje").textContent = "Enhorabuena, puzzle resuelto!";
        }
    }
};

const dibujaTablero = (arPiezas) => {
    const tablero = document.getElementById("principal");
    tablero.innerHTML = "";

    arPiezas.forEach((numero, posicion) => {
        const casilla = document.createElement("div");
        casilla.classList.add("casilla");

        if (numero === 0) {
            casilla.classList.add("hueco");
        } else {
            const imagen = document.createElement("img");
            imagen.src = "img/pieza_" + numero + ".png";
            imagen.alt = "Pieza " + numero;
            casilla.appendChild(imagen);
        }

        casilla.addEventListener("click", () => fMueveFicha(posicion));
        tablero.appendChild(casilla);
    });
};

(function () {
    dibujaTablero(arPiezas);
})();