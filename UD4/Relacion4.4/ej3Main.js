function validaExpresionRegular(scadena, sexpresion){
    const expR = new RegExp(sexpresion);
    return  expR.test(scadena);
}

const reglas = [
    { id: "lowercase", expresion: "[a-z]" },
    { id: "uppercase", expresion: "[A-Z]" },
    { id: "min",       expresion: "^.{6,}$" }
];


const fCompruebaUsuario = ()=>{
    let username = document.getElementById("username").value;

    let cont = 0;

    reglas.forEach(regla => {
        const li = document.getElementById(regla.id);
        if(validaExpresionRegular(username, regla.expresion)){
            li.classList.add("ok");
            cont= cont +1;
        }else{
            li.classList.remove("ok");
        }
    });

    document.getElementById("enviar").disabled = (cont !== 3);

}



(function(){
    console.log("texto de prueba");

    let usuario = document.getElementById("username")
    usuario.addEventListener("input", fCompruebaUsuario);

})();