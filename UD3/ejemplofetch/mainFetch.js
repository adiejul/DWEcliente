function getProductos(url, analizaResultado){
    fetch(url)
  .then(response => response.json())
  .then(data => {
    console.log(data);
    console.log("muestra productos");
    analizaResultado(data);
    
  });
}

function muestraProductos(data){
    document.getElementById("main").innerHTML =  data.map( item => `<div>${item.id} - ${item.title}</div>`).join(" ")
}

function muestraUsuarios(data){
    document.getElementById("usuarios").innerHTML =  data.map( item => `<div>${item.id} - ${item.username}</div>`).join(" ")
}

(function(){
    console.log(`Ejecutando mainFecth`);
    getProductos('https://fakestoreapi.com/products', muestraProductos);
    getProductos('https://fakestoreapi.com/users', muestraUsuarios);
})()

