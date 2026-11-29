export default class ListaLibros{

    constructor(){
        this.arLibros=[]
        this.LibrosLeidos = 0
        this.LibrosPendientes = 0
    }

    getLibrosLeidos(){
        return this.arLibros.filter(x => x.leido).length
    }

    getLibrosPendientes(){
        return this.arLibros.filter(x=> !x.leido).length
    }

    addLibro(libro){
        this.arLibros.push(libro)
    }





}