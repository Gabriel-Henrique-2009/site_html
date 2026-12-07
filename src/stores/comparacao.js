import { defineStore } from 'pinia';
import { useProdutosStore } from './produtos.js';

const CHAVE = 'cell-phone-comparacao';
const INICIAIS = ['s25-ultra', 'iphone-17-pro-max'];

function carregarSelecionados() {
  const salvo = localStorage.getItem(CHAVE);
  return salvo ? JSON.parse(salvo) : [...INICIAIS];
}

export const useComparacaoStore = defineStore('comparacao', {
  state: () => ({
    selecionados: carregarSelecionados(),
  }),

  getters: {
    celulares() {
      const produtos = useProdutosStore();
      return this.selecionados
        .map((id) => produtos.buscarPorId(id))
        .filter(Boolean);
    },
    quantidade: (state) => state.selecionados.length,
    cheio: (state) => state.selecionados.length >= 2,
  },

  actions: {
    salvar() {
      localStorage.setItem(CHAVE, JSON.stringify(this.selecionados));
    },

    selecionar(id) {
      const produtos = useProdutosStore();

      if (!produtos.buscarPorId(id) || this.selecionados.includes(id)) {
        return;
      }

      if (this.selecionados.length >= 2) {
        this.selecionados.shift();
      }

      this.selecionados.push(id);
      this.salvar();
    },

    remover(id) {
      this.selecionados = this.selecionados.filter((item) => item !== id);
      this.salvar();
    },

    alternar(id) {
      if (this.selecionados.includes(id)) {
        this.remover(id);
        return;
      }

      this.selecionar(id);
    },

    trocar(indice, id) {
      if (!id || id === this.selecionados[indice]) {
        return;
      }

      const outro = 1 - indice;

      if (this.selecionados[outro] === id) {
        this.selecionados[outro] = this.selecionados[indice];
      }

      this.selecionados[indice] = id;
      this.salvar();
    },

    definir(ids) {
      this.selecionados = [...ids];
      this.salvar();
    },

    limpar() {
      this.selecionados = [];
      this.salvar();
    },
  },
});
/* É bem basico por enquanto man, mas já serve para mostrar eu acho, é bem mais facil do que eu pensava XD  */
