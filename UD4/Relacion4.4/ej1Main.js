
function validaExpresionRegular(scadena, sexpresion){
    const expR = new RegExp(sexpresion);
    return  expR.test(scadena);
}



const fMayusculas = (texto)=>{
    return validaExpresionRegular(texto, "[A-Z]");
}

const fvalidarCaracteresEspeciales = (texto)=>{
    return validaExpresionRegular(texto, "[!@#$%^&]" )
}

const fvalidaCorreo = (texto)=>{
    return validaExpresionRegular(texto, "^[^\\s@]+@[^\\s@]+\\.[a-zA-Z]{2,}$" )
}

const fValidarTarjetaCredito = (texto)=>{
    return validaExpresionRegular(texto, "^[0-9]{4}[ -]?[0-9]{4}[ -]?[0-9]{4}[ -]?[0-9]{4}$")
}

const fValidarLongitud = (texto)=>{
    return validaExpresionRegular(texto, "^.{8,}$")
} 

const fValidarNumero = (texto)=>{
    return validaExpresionRegular(texto, "[0-9]")
}




(function () {

    console.log("texto de prueba");
    console.log("A:");
    console.log(`funcion que combrueba mayuscula: introduzco "texto": ${fMayusculas("texto")}`);
    console.log(`funcion que combrueba mayuscula: introduzco "Texto": ${fMayusculas("Texto")}`);
    console.log(`funcion que combrueba mayuscula: introduzco "textO": ${fMayusculas("textO")}`);
    console.log("B:");
    console.log(`funcion que combrueba si contiene "!@#$%^&": ${fvalidarCaracteresEspeciales("texto")}`);
    console.log(`funcion que combrueba si contiene "!@#$%^&": ${fvalidarCaracteresEspeciales("texto@")}`);
    console.log("C:");
    console.log(`funcion que combrueba el formato de correo: ${fvalidaCorreo("texto")}`);
    console.log(`funcion que combrueba el formato de correo: ${fvalidaCorreo("texto@texto.com")}`);
    console.log("D:");
    console.log(`funcion que comprueba tarjeta de credito: ${fValidarTarjetaCredito("444 2522 4545 1515")}`);
    console.log(`funcion que comprueba tarjeta de credito: ${fValidarTarjetaCredito("4444 2522 4545 1515")}`);
    console.log("E:");
    console.log(`funcion que comprueba la longitud del parametro: ${fValidarLongitud("1234567")}`);
    console.log(`funcion que comprueba la longitud del parametro: ${fValidarLongitud("12345678")}`);
    console.log("F:");
    console.log(`funcion que comprueba que contiene al menos 1 numero: ${fValidarNumero("abcdef")}`);
    console.log(`funcion que comprueba que contiene al menos 1 numero: ${fValidarNumero("abcdef1")}`);


})();