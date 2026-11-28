import db from "./db.json" with { type: "json" };

/**
 * 
 */
function muestraEstudiantes(arStudents, id){
    let estudiante ="";
   for (const obestudiante of arStudents) {
    
           estudiante += muestraEstudiante(obestudiante)
        }
    return `
    <table>
        ${estudiante}
    </table>
    `
}

/**
 * @param {*} obestudiante  
 * @description funcion que devuelve los datos de un estudiante
 * @returns codigo html para mostrar un estudiante (card)
 */
function muestraEstudiante(obestudiante){

    return ` <tr>
        <td>${obestudiante.id}</td>
        <td>${obestudiante.name}</td>
        <td>${obestudiante.level}</td>
    </tr>`
}

(function main(){
    console.log(db);
    console.log(db.students[1]);
    console.log(db.courses);
    document.getElementById("contenidos").innerHTML= muestraEstudiantes(db.students, 3)
})();