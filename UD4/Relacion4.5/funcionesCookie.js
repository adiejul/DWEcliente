export const crearCookie = (identificador, valor, fechaExpiracion) => {
    let cookie= `${encodeURIComponent(identificador)}=${encodeURIComponent(valor)}; max-age=${fechaExpiracion}`
    
    document.cookie = cookie;
}

export const leerCookie = (identificador) => {

    const busca = encodeURIComponent(identificador)+"=";

    const cookies = document.cookie
                    .split("; ")
                    .find( c => c.startsWith(busca));

    if (cookies === undefined) return null;
                
    return decodeURIComponent(cookies.substring(busca.length));

}

export const borrarCookie = (identificador) => {
    document.cookie = `${encodeURIComponent(identificador)}=; max-age=0;`
    location.reload(); 
}