import Mamifero from "./Mamifero.js";

class Gato extends Mamifero {
    
    unhar;

    constructor(nome, idade, peso, unhar) {
        super(nome, idade, peso);
        this.unhar = unhar;
    };

    emitirSom () {
        console.log("Miau");
    }
}

export default Gato;