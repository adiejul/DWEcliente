export default class Receta{

    constructor(id, nombre, elaboracion){
        this.id = id
        this.nombre = nombre
        this.elaboracion = elaboracion
        this.arIngredientes = []
    }

    addIngrediente(ingrediente){
        return this.buscaIngrediente(ingrediente.nombre) ? "El ingrediente ya existe" : this.arIngredientes.push(ingrediente)
    }

    buscaIngrediente(ingrediente){
        return this.arIngredientes.find(ingr =>ingr.nombre === ingrediente)
    }

    deleteIngrediente(ingrediente){
        const indice = this.arIngredientes.indexOf(ingrediente)

        if(indice !== -1){
            this.arIngredientes.splice(indice, 1)
        }
    }

    show(){

        const recetas = this.arIngredientes.map(ingrediente => `

            <p> ${ingrediente.nombre}  ${ingrediente.cantidad}  ${ingrediente.unidades} </p>

        `).join("");

        return ` 
        <div class="receta">
        <p>${this.id}   -  ${this.nombre}</p>
        
        ${recetas}
        
        elaboración:
        <p>${this.elaboracion}</p>  
        </div>
        `

    }

}