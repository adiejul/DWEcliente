export default class Receta {

    constructor(id, nombre, elaboracion) {
        this.id = id
        this.nombre = nombre
        this.elaboracion = elaboracion
        this.arIngredientes = []
    }

    buscaIngrediente(ingrediente) {
        return this.arIngredientes.find(ingr => ingr.nombre === ingrediente)
    }

    addIngrediente(ingrediente) {
        if (this.buscaIngrediente(ingrediente.nombre)) {
            return false
        }
        this.arIngredientes.push(ingrediente)
        return true
    }

    deleteIngrediente(nombre) {
        const indice = this.arIngredientes.findIndex(ingr => ingr.nombre === nombre)

        if (indice === -1) {
            return false
        }
        this.arIngredientes.splice(indice, 1)
        return true
    }

    show() {
        const filas = this.arIngredientes.map(ingrediente => `
            <tr>
                <td>${ingrediente.nombre}</td>
                <td>${ingrediente.cantidad}</td>
                <td>${ingrediente.unidades}</td>
            </tr>
        `).join("");

        return `

            <table border="1">

            <caption id="${this.nombre}">${this.nombre}</caption>

                <tr>
                    <th>Ingrediente</th>
                    <th>Cantidad</th>
                    <th>Unidad</th>
                </tr>
                
                ${filas}
           
            <tr>
                <td colspan="3">${this.elaboracion}</td>
            </tr>

            </table>

            `
    }
}