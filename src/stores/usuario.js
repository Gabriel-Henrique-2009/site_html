import { defineStore } from 'pinia';

const CHAVE = 'cell-phone-usuario';

function carregarUsuario() {
  const salvo = localStorage.getItem(CHAVE);
  return salvo ? JSON.parse(salvo) : null;
}

export const useUsuarioStore = defineStore('usuario', {
  state: () => ({
    usuario: carregarUsuario(),
  }),

  getters: {
    logado: (state) => Boolean(state.usuario),
    nome: (state) => state.usuario?.nome || '',
  },

  actions: {
    login(email, senha) {
      if (!email || !senha) {
        return false;
      }

      this.usuario = { nome: email.split('@')[0], email };

      localStorage.setItem(CHAVE, JSON.stringify(this.usuario));
      return true;
    },

    logout() {
      this.usuario = null;
      localStorage.removeItem(CHAVE);
    },
  },
});
/* É bem basico por enquanto man, mas já serve para mostrar eu acho, é bem mais facil do que eu pensava XD  */
