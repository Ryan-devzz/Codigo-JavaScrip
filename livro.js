import { Produto } from './index.js';

export class Livro extends Produto {
    constructor(nome, preco, autor) {
        super(nome, preco);
        this.autor = autor;
    }
    mostrarDetalhes() {
        console.log(`Nome: ${this.nome}, Preco: ${this.preco} reais, Autor: ${this.autor}`);
    }
}
