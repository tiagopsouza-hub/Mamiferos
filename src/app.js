import Mamifero from "./models/Mamifero.js";
import Cachorro from "./models/Cachorro.js";
import Pessoa from "./models/Pessoa.js";
import Gato from "./models/Gato.js";

const cachorro1 = new Cachorro("Doguinho", "15", "20", "Rola no chão");

const pessoa1 = new Pessoa("Tiago", "20", "90", "Apontando para o céu");

const gato1 = new Gato("Simba", "11", "12", "Unhando o sofá");

cachorro1.emitirSom();
console.log(cachorro1.rolarChao);


pessoa1.emitirSom();
console.log(pessoa1.apontar);

gato1.emitirSom()
console.log(gato1.unhar);

