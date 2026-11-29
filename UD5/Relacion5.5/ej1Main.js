import db from './recetas_daw.json' with {type: 'json'};

const fRecetaCompleta = (receta)=>{
    const ventana = document.getElementById("detalle");

    ventana.innerHTML= "" ;

    const titulo = document.createElement("h2");
    titulo.textContent = receta.nombre;

    const raciones = document.createElement("p");
    raciones.textContent = "Raciones: "+ receta.raciones;

    const alergenos = document.createElement("p");
    alergenos.textContent = "Alérgenos: " + receta.alergenos.join(", ");

    const tituloIngredientes = document.createElement("h3");
    tituloIngredientes.textContent = "Ingredientes";

    const listaIngredientes = document.createElement("ul");
    receta.ingredientes.forEach(ingrediente => {
        const li = document.createElement("li");
        li.textContent = ingrediente.cantidad + " " + ingrediente.unidad + " de " + ingrediente.nombre;
        listaIngredientes.appendChild(li);
    });

    const tituloPasos = document.createElement("h3");
    tituloPasos.textContent = "Pasos";

    const listaPasos = document.createElement("ol");
    receta.pasos.forEach(paso => {
        const li = document.createElement("li");
        li.textContent = paso;
        listaPasos.appendChild(li);
    });

    const botonCerrar = document.createElement("button");
    botonCerrar.type = "button";
    botonCerrar.textContent = "Cerrar";
    botonCerrar.addEventListener("click", () => ventana.close());

    ventana.appendChild(titulo);
    ventana.appendChild(raciones);
    ventana.appendChild(alergenos);
    ventana.appendChild(tituloIngredientes);
    ventana.appendChild(listaIngredientes);
    ventana.appendChild(tituloPasos);
    ventana.appendChild(listaPasos);
    ventana.appendChild(botonCerrar);

    ventana.showModal();
}

const fBuscaReceta = ()=>{
    const textoBuscar = document.getElementById("buscar").value.toLowerCase();

    const resultado = db.recetas.filter( receta => 

        receta.nombre.toLowerCase().includes(textoBuscar)
    );

    fPintaRecetas(resultado);

}

const botonBuscar = ()=>{
    const btn = document.getElementById("enviar");

    btn.addEventListener("click", fBuscaReceta);
}

const fPintaRecetas = (recetas)=>{

    const divprincipal = document.getElementById("principal");
    divprincipal.innerHTML=""

    recetas.forEach(receta => {
        const divReceta = document.createElement("div");
        divReceta.classList="divReceta";

        const nombreReceta = document.createElement("p");
        nombreReceta.textContent = receta.nombre;

        const descripcionReceta = document.createElement("p");
        descripcionReceta.textContent = receta.descripcion;

        const btn = document.createElement("button");
        btn.type="button";
        btn.classList="recetaCompleta";
        btn.textContent="Ir a la receta completa";
        btn.addEventListener("click", () => fRecetaCompleta(receta));

        divReceta.appendChild(nombreReceta);
        divReceta.appendChild(descripcionReceta);
        divReceta.appendChild(btn);

        divprincipal.appendChild(divReceta);
        
    });

    botonBuscar();



}





(function(){
    console.log("texto prueba")
    fPintaRecetas(db.recetas);
})();