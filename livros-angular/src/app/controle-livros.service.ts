import { Injectable } from '@angular/core';
import { Livro } from './livro';

@Injectable({
  providedIn: 'root',
})
export class ControleLivrosService {
  livros: Array<Livro> = [
    {
      codigo: 1,
      codEditora: 1,
      titulo: 'a menina que roubava livros',
      resumo: 'ela roubava livros',
      autores: ['Alice'],
    },
    {
      codigo: 2,
      codEditora: 2,
      titulo: 'como eu era antes de você',
      resumo: 'se apaixona por um cara que vai fazer eutanasia',
      autores: ['Jojo'],
    },
    {
      codigo: 3,
      codEditora: 3,
      titulo: 'a volta ao mundo em 80 dias',
      resumo: 'ele viaja demais',
      autores: ['Julio Verne'],
    },
  ];

  constructor() {}

  obterLivros() {
    return this.livros;
  }

  incluir(novoLivro: Livro) {
    const codigoMaior = this.livros.reduce(
      (max, livro) => Math.max(max, livro.codigo),
      0
    );
    novoLivro.codigo = codigoMaior + 1;
    this.livros.push(novoLivro);
  }

  excluir(codigo: number) {
    const indice = this.livros.findIndex((livro) => livro.codigo === codigo);
    if (indice !== -1) {
      this.livros.splice(indice, 1);
    }
  }
}
