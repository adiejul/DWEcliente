export default class Libro {

    constructor(titulo, autor, genero){
        this.titulo = titulo
        this.autor = autor
        this.genero = genero
        this.leido = false
        this.fechaLectura = null
    }



    marcarLeido(){
        this.leido = true
        this.fechaLectura= new Date(Date.now())
    }

    fecha(){
        if(!this.leido){
            return "No leido"
        }else{
            return ` Leido el ${this.fechaLectura}`
        }
    }

    toString(){
        return `${this.titulo} - ${this.autor}`
    }

}