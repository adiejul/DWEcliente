import db from "./db.json" with { type:"json"};

function mostrarEstudiantes(arEstudiantes, queFiltro, valorFiltro ){
    return filtraGenerica(arEstudiantes, queFiltro, valorFiltro).
    sort((a, b) => a.name.localeCompare(b.name)).
    map( estudiante => `
        <div class="recuadro">
        ${mostrarEstudiante(estudiante)}
        </div>
    `).join("");
}

function filtraGenerica(arEstudiantes, filtro, valor){
    return filtro(arEstudiantes, valor);
}

function filtraId(arEstudiantes, id){
    return arEstudiantes.filter(estudiante => estudiante.id < id);
}

function filtraLevel(arEstudiantes, level){
    return arEstudiantes.filter(estudiante => estudiante.level === level);
}

function mostrarEstudiante(objEstudiante){
    return `
    <p> ID: ${objEstudiante.id} </p>
    <p> Nombre: ${objEstudiante.name} </p>
    <p> Nivel: ${objEstudiante.level} </p>
    <p> Email: ${objEstudiante.email} </p>
    `
}

(function (){

    document.getElementById("contenidos").innerHTML=mostrarEstudiantes(db.students, filtraLevel, "advanced")
   
})();