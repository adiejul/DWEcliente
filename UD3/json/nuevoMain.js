<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>JSON</title>
    <script type="module" src="./js/main.js"></script>
    <style>
        .flex-container {
            display: flex;
            flex-direction: row;
            flex-wrap: wrap;
            gap: 20px;  
        }

        .student-card {
            flex: 0 0 calc(30% - 14px);
            background-color: rgb(255 232 224 / 0.3);
            border: 1px solid black;
            border-radius: 10px;
            padding-left: 25px;
        }
    </style>
</head>
<body>
    <div id="contenido"></div>
</body>
</html>
---
import db from '../json/db.json' with { type: 'json' };

function mostrarEstudiante(objEstudiante) {
    return `
        <p>${objEstudiante.id} - ${objEstudiante.name}</p>
        <p>${objEstudiante.email}</p>
        <p>${objEstudiante.enrollmentDate}</p>
        <p>${objEstudiante.active ? 'Activo' : 'De Baja'}</p>
        <p>${objEstudiante.level}</p>
    `;
}

function mostrarEstudiantes(arrEstudiantes, filtro) {
    const tarjetas = arrEstudiantes
        .filter(es => es.id < filtro)
        .map(estudiante => <div class="student-card">${mostrarEstudiante(estudiante)}</div>)
        .join('');
        
    return <div class="flex-container">${tarjetas}</div>;
}

(function () {
    document.getElementById('contenido').innerHTML = mostrarEstudiantes(db.students,5);
})();