<script setup>
import { computed, ref } from 'vue';

const avaliacoes = [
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
];

const filtros = ['Todos', 'S25 Ultra', 'iPhone 17 Pro Max'];
const filtroAtivo = ref('Todos');

const avaliacoesFiltradas = computed(() => {
  if (filtroAtivo.value === 'Todos') {
    return avaliacoes;
  }
  return avaliacoes.filter((avaliacao) => avaliacao.modelo === filtroAtivo.value);
});

</script>

<template>
  <main class="main_opinioes">
    <div class="opinioes">
      <div class="opinioes-topo">
        <div>
          <h1>Opiniões</h1>
          <p>Comentários sobre os celulares.</p>
        </div>
      </div>

      <div class="opinioes-filtros">
        <button
          v-for="filtro in filtros"
          :key="filtro"
          class="comparativo-chip"
          :class="{ ativo: filtroAtivo === filtro }"
          type="button"
          @click="filtroAtivo = filtro"
        >
          {{ filtro }}
        </button>
      </div>

      <section class="opinioes-grade">
        <article
          v-for="avaliacao in avaliacoesFiltradas"
          :key="avaliacao.nome + avaliacao.data"
          class="opiniao-card"
        >
          <div class="opiniao-cabecalho">
            <div>
              <strong>{{ avaliacao.nome }}</strong>
              <small>{{ avaliacao.modelo }} · {{ avaliacao.data }}</small>
            </div>
          </div>

          <div class="opiniao-estrelas" :aria-label="`${avaliacao.nota} de 5 estrelas`">
            <span
              v-for="n in 5"
              :key="n"
              class="opiniao-estrela"
              :class="{ ativa: n <= avaliacao.nota }"
              aria-hidden="true"
            >
              ★
            </span>
          </div>

          <p>{{ avaliacao.comentario }}</p>
        </article>
      </section>

      <p v-if="!avaliacoesFiltradas.length" class="opinioes-vazio">
        Ainda não há avaliações para este modelo.
      </p>

    </div>
  </main>
</template>
