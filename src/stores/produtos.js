import { defineStore } from 'pinia';
import { celulares } from '../data/celulares.js';

export const useProdutosStore = defineStore('produtos', {
  state: () => ({
    celulares,
  }),

  getters: {
    total: (state) => state.celulares.length,
    marcas: (state) => [...new Set(state.celulares.map((celular) => celular.marca))],
  },

  actions: {
    buscarPorId(id) {
      return this.celulares.find((celular) => celular.id === id);
    },

    buscarPorMarca(marca) {
      return this.celulares.filter((celular) => celular.marca === marca);
    },
  },
});
/* É bem basico por enquanto man, mas já serve para mostrar eu acho, é bem mais facil do que eu pensava XD  */
