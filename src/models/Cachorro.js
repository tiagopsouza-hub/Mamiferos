import Mamifero from "./Mamifero.js";

class Cachorro extends Mamifero {
    
    rolarChao;

    constructor(nome, idade, peso, rolarChao) {
        super(nome, idade, peso);
        this.rolarChao = rolarChao
    }

    emitirSom () {
        console.log("Au! Au!");
    }
}

export default Cachorro;