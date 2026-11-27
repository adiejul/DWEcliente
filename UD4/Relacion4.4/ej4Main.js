function validarNombre(nombre) {
    const regex = /^[A-Za-z\s]+$/;
    return regex.test(nombre);
}

function validarApellido(apellido) {
    const regex = /^[A-Za-z\s]+$/;
    return regex.test(apellido);
}

function validarTelefono(telefono) {
    const regex = /^\d{3}-\d{3}-\d{4}$/;
    return regex.test(telefono);
}

function validarCorreo(correo) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(correo);
}

function validarPassword(password) {
    return password.length >= 8;
}

function validaFormulario(){
    const nombre = document.getElementById("nombre");
    const apellido = document.getElementById("apellido");
    const telefono = document.getElementById("telefono");
    const email = document.getElementById("email");
    const password = document.getElementById("password");
    const confirmPassword = document.getElementById("confirmPassword");
    const terminos = document.getElementById("terminos");

    let todoOk = true;

    const confirmOk = confirmPassword.value !== "" && confirmPassword.value === password.value;


    if (!validarNombre(nombre.value.trim())) {
        nombre.value = "";
        nombre.placeholder = "El formato no es correcto";
        nombre.classList.add("error");
        todoOk = false;
    } else {
        nombre.classList.remove("error");
        nombre.placeholder = "";
    }

    if (!validarApellido(apellido.value.trim())) {
        apellido.value = "";
        apellido.placeholder = "El formato no es correcto";
        apellido.classList.add("error");
        todoOk = false;
    } else {
        apellido.classList.remove("error");
        apellido.placeholder = "";
    }

    if (!validarTelefono(telefono.value.trim())) {
        telefono.value = "";
        telefono.placeholder = "Formato 949-867-5309";
        telefono.classList.add("error");
        todoOk = false;
    } else {
        telefono.classList.remove("error");
        telefono.placeholder = "";
    }

    if (!validarCorreo(email.value.trim())) {
        email.value = "";
        email.placeholder = "El formato no es correcto";
        email.classList.add("error");
        todoOk = false;
    } else {
        email.classList.remove("error");
        email.placeholder = "";
    }

    if (!validarPassword(password.value)) {
        password.value = "";
        password.placeholder = "Mínimo 8 caracteres";
        password.classList.add("error");
        todoOk = false;
    } else {
        password.classList.remove("error");
        password.placeholder = "";
    }

    if (!confirmOk) {
        confirmPassword.value = "";
        confirmPassword.placeholder = "La contraseña debe ser igual";
        confirmPassword.classList.add("error");
        todoOk = false;
    } else {
        confirmPassword.classList.remove("error");
        confirmPassword.placeholder = "";
    }

    //================TERMINOS==================

    const filaTerminos = terminos.closest(".check");
    if (!terminos.checked) {
        filaTerminos.classList.add("error");
        todoOk = false;
    } else {
        filaTerminos.classList.remove("error");
    }

    return todoOk;
}

    (function () {
    document.getElementById("registro").addEventListener("submit", (evento) => {
        evento.preventDefault();
        if (validaFormulario()) {
            alert("Registro correcto");
        }
    });
    
})();

