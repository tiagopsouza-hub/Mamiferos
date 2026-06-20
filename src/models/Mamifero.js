class Mamifero {
    nome;
    idade;
    peso;

    constructor(nome, idade, peso) {
        this.nome = nome;
        this.idade = idade;
        this.peso = peso;
    };

    comer() {
        console.log("Estou comendo");
    };

    dormir() {
        console.log("Estou dormindo");
    };

    emitirSom() {
        throw new Error("Não foi possivel emitir som");
    };
};

export default Mamifero;