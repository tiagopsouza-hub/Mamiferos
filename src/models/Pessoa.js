import Mamifero from "./Mamifero.js";

class Pessoa extends Mamifero {
    
    apontar;

    constructor(nome, idade, peso, apontar) {
        super(nome, idade, peso);
        this.apontar = apontar;
    };

    emitirSom () {
        console.log("Assoviando");
    }
}

export default Pessoa;