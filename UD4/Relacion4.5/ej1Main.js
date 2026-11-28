import { crearCookie, leerCookie, borrarCookie } from "./funcionesCookie.js";


const saludar = ()=>{
    let nombre  = leerCookie("nombre");

    if(nombre === null){
        nombre = prompt("Cual es tu nombre de usuario?")
        crearCookie("nombre", nombre, 300);
    }

    document.getElementById("saludo").textContent= ` Hola ${nombre} `;
}

const aplicarConfig = () => {
    const fondo = leerCookie("colorFondo");
    const colorParrafo = leerCookie("colorParrafo");
    const letra = leerCookie("letra");

    if (fondo !== null) {
        document.body.style.backgroundColor = fondo;
        document.getElementById("colorFondo").value = fondo;
    }
    if (colorParrafo !== null) {
        document.getElementById("parrafo").style.color = colorParrafo;
        document.getElementById("colorParrafo").value = colorParrafo;
    }
    if (letra !== null) {
        document.getElementById("parrafo").style.fontSize = letra + "px";
        document.getElementById("letra").value = letra;
    }
};

const borrar = evento =>{
    evento.preventDefault()
    borrarCookie("nombre")
    borrarCookie("colorParrafo")
    borrarCookie("colorFondo")
    borrarCookie("letra")
}

(function(){
    
    saludar();
    document.getElementById("cerrar").addEventListener("click", borrar)

    aplicarConfig();

    document.getElementById("colorFondo").addEventListener("input", (evento)=> {
                document.body.style.backgroundColor = evento.target.value;
                crearCookie("colorFondo", evento.target.value)
            });

    document.getElementById("colorParrafo").addEventListener("input", (evento)=> {
                document.getElementById("parrafo").style.backgroundColor = evento.target.value;
                crearCookie("colorParrafo", evento.target.value)
            });

    document.getElementById("letra").addEventListener("input", (evento)=> {
                document.getElementById("parrafo").style.fontSize= evento.target.value+"px";
                crearCookie("letra", evento.target.value)
            });

})();