import { Livro } from './livro.js';

export class LivroDigital extends Livro {
    constructor(nome, preco, autor, formato) {
        super(nome, preco, autor);
        this.formato = formato;
    }
    mostrarDetalhes() {
        console.log(`Nome: ${this.nome}, Preco: ${this.preco} reais, Autor: ${this.autor}, Formato: ${this.formato}`);
    }
}
