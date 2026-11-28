import db from './recetas_daw.json' with {type: 'json'};

const fRecetaCompleta = (event)=>{
    console.log("hola");
}

const fBuscaReceta = ()=>{
    const textoBuscar = document.getElementById("buscar").value;

    const resultado = db.recetas.filter( receta => 

        receta.nombre.includes(textoBuscar)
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
        btn.addEventListener("click", fRecetaCompleta);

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