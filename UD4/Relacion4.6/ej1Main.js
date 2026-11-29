import Libro from "./Libro.js";
import ListaLibros from "./ListaLibros.js";

const lista = new ListaLibros();

const pintarLista = () => {
    const ul = document.getElementById("lista");
    ul.innerHTML = "";

    lista.arLibros.forEach(libro => {
        const li = document.createElement("li");

        //parte izquierda de la derecha
        const izquierda = document.createElement("div");

        const titulo = document.createElement("strong");
        titulo.textContent = libro.titulo;

        const autor = document.createElement("small");
        autor.textContent = libro.autor + " · " + libro.genero;

        izquierda.appendChild(titulo);
        izquierda.appendChild(autor);


        // Parte derecha de la derecha
        const fecha = document.createElement("span");
        fecha.classList.add("fecha");
        fecha.textContent = libro.fecha();
        li.appendChild(izquierda);
        li.appendChild(fecha);

        li.addEventListener("click", () => {
            if (!libro.leido) {
                libro.marcarLeido();
                pintar();
            }
        });
        
        ul.appendChild(li);
    });

}

const pintaTotal = () => {
    document.getElementById("contador").textContent =
        ` Libros leidos : ${lista.getLibrosLeidos()} de ${lista.arLibros.length}`
}

const pintar = () => {
    pintarLista();
    pintaTotal();
};

const comprobarFormulario = () => {
    const completo = ["titulo", "autor", "genero"]
        .every(item => document.getElementById(item).value !== "")

    if (completo) {
        document.getElementById("addLibro").disabled = false;
    } else {
        document.getElementById("addLibro").disabled = true;
    }
}

const anadirLibro = (evento) => {
    evento.preventDefault();

    const addTitulo = document.getElementById("titulo").value;
    const addAutor = document.getElementById("autor").value;
    const addGenero = document.getElementById("genero").value;

    lista.addLibro(new Libro(addTitulo, addAutor, addGenero));

    document.getElementById("formulario").reset();
    comprobarFormulario();
    pintar();
};





(function () {
    document.getElementById("formulario").addEventListener("input", comprobarFormulario);
    document.getElementById("formulario").addEventListener("submit", anadirLibro);
    pintar()
})();