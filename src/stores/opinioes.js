import { defineStore } from 'pinia';

const CHAVE = 'cell-phone-opinioes';

const INICIAIS = [
  {
    nome: 'João Silva',
    modelo: 'S25 Ultra',
    nota: 5,
    data: '12 nov 2026',
    comentario:
      'O S25 Ultra é incrível, a bateria dura o dia todo e a tela não reflete quase nada no sol.',
  },
  {
    nome: 'Maria Souza',
    modelo: 'iPhone 17 Pro Max',
    nota: 5,
    data: '08 nov 2026',
    comentario:
      'A câmera do iPhone 17 Pro Max não tem comparação em vídeos. A estabilização é absurda.',
  },
  {
    nome: 'Carlos Lima',
    modelo: 'S25 Ultra',
    nota: 4,
    data: '03 nov 2026',
    comentario:
      'A câmera de 200 MP entrega muito detalhe, mas o app ainda demora um pouco para abrir.',
  },
  {
    nome: 'Ana Beatriz',
    modelo: 'iPhone 17 Pro Max',
    nota: 5,
    data: '28 out 2026',
    comentario:
      'Vim de um iPhone 13 e a diferença na tela de 3.000 nits é gritante. Vale cada centavo.',
  },
  {
    nome: 'Rafael Nunes',
    modelo: 'S25 Ultra',
    nota: 5,
    data: '21 out 2026',
    comentario:
      'O Snapdragon 8 Elite roda tudo no máximo sem esquentar. Excelente para jogos.',
  },
  {
    nome: 'Juliana Alves',
    modelo: 'iPhone 17 Pro Max',
    nota: 4,
    data: '15 out 2026',
    comentario: 'Bateria ótima, mas senti falta de um carregador na caixa.',
  },
  {
    nome: 'Pedro Santos',
    modelo: 'S25 Ultra',
    nota: 3,
    data: '09 out 2026',
    comentario:
      'A S Pen continua sendo o diferencial para mim, mas achei o aparelho um pouco pesado.',
  },
  {
    nome: 'Laura Ferreira',
    modelo: 'iPhone 17 Pro Max',
    nota: 5,
    data: '02 out 2026',
    comentario:
      'O resfriamento por câmara de vapor faz diferença em gravações longas. Não travou nenhuma vez.',
  },
].map((avaliacao, indice) => ({ ...avaliacao, id: `inicial-${indice}` }));

const MESES = [
  'jan',
  'fev',
  'mar',
  'abr',
  'mai',
  'jun',
  'jul',
  'ago',
  'set',
  'out',
  'nov',
  'dez',
];

function formatarData(data = new Date()) {
  const dia = String(data.getDate()).padStart(2, '0');
  return `${dia} ${MESES[data.getMonth()]} ${data.getFullYear()}`;
}

function carregarAvaliacoes() {
  const salvo = localStorage.getItem(CHAVE);

  if (!salvo) {
    return INICIAIS.map((avaliacao) => ({ ...avaliacao }));
  }

  try {
    const dados = JSON.parse(salvo);
    return Array.isArray(dados) && dados.length ? dados : INICIAIS.map((avaliacao) => ({ ...avaliacao }));
  } catch {
    return INICIAIS.map((avaliacao) => ({ ...avaliacao }));
  }
}

export const useOpinioesStore = defineStore('opinioes', {
  state: () => ({
    avaliacoes: carregarAvaliacoes(),
  }),

  getters: {
    modelos: (state) => [...new Set(state.avaliacoes.map((avaliacao) => avaliacao.modelo))],
    total: (state) => state.avaliacoes.length,
  },

  actions: {
    salvar() {
      localStorage.setItem(CHAVE, JSON.stringify(this.avaliacoes));
    },

    adicionar({ nome, modelo, comentario, nota }) {
      this.avaliacoes.unshift({
        id: `avaliacao-${Date.now()}`,
        nome,
        modelo,
        comentario,
        nota,
        data: formatarData(),
      });

      this.salvar();
    },
  },
});
