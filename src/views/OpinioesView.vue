<script setup>
import { computed, ref } from 'vue';
import { useOpinioesStore } from '../stores/opinioes.js';
import { useProdutosStore } from '../stores/produtos.js';
import { useUsuarioStore } from '../stores/usuario.js';

const opinioes = useOpinioesStore();
const produtos = useProdutosStore();
const usuario = useUsuarioStore();

const filtroAtivo = ref('Todos');

const filtros = computed(() => ['Todos', ...opinioes.modelos]);

const avaliacoesFiltradas = computed(() => {
  if (filtroAtivo.value === 'Todos') {
    return opinioes.avaliacoes;
  }
  return opinioes.avaliacoes.filter(
    (avaliacao) => avaliacao.modelo === filtroAtivo.value
  );
});

const nome = ref(usuario.nome);
const modelo = ref('');
const comentario = ref('');
const nota = ref(0);
const erro = ref('');
const enviado = ref(false);

const rotulosNota = {
  1: 'Muito ruim',
  2: 'Ruim',
  3: 'Regular',
  4: 'Bom',
  5: 'Muito bom',
};

const rotuloNota = computed(() =>
  nota.value ? rotulosNota[nota.value] : 'Selecione uma nota'
);

function escolherNota(valor) {
  nota.value = valor;
}

function enviarAvaliacao() {
  erro.value = '';
  enviado.value = false;

  if (!nome.value.trim() || !modelo.value || !comentario.value.trim() || !nota.value) {
    erro.value = 'Preencha o nome, o aparelho, o comentário e selecione as estrelas.';
    return;
  }

  opinioes.adicionar({
    nome: nome.value.trim(),
    modelo: modelo.value,
    comentario: comentario.value.trim(),
    nota: nota.value,
  });

  comentario.value = '';
  nota.value = 0;
  filtroAtivo.value = 'Todos';
  enviado.value = true;
}
</script>

<template>
  <main class="main_opinioes">
    <div class="opinioes">
      <div class="opinioes-topo">
        <div>
          <h1>Opiniões</h1>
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
          :key="avaliacao.id || avaliacao.nome + avaliacao.data"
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

      <section class="opinioes-formulario">
        <h2>Deixe seu comentário</h2>
        <p class="opinioes-formulario-texto">
          Conte como está sendo a sua experiência com o seu celular.
        </p>

        <form class="opinioes-form" @submit.prevent="enviarAvaliacao">
          <div class="opinioes-form-linha">
            <div class="login-campo">
              <label for="avaliacao-nome">Nome</label>
              <input
                id="avaliacao-nome"
                v-model="nome"
                type="text"
                autocomplete="name"
                placeholder="Seu nome"
                @input="erro = ''"
              />
            </div>

            <div class="login-campo">
              <label for="avaliacao-aparelho">Aparelho</label>
              <select id="avaliacao-aparelho" v-model="modelo" @change="erro = ''">
                <option value="" disabled>Escolha o aparelho</option>
                <option
                  v-for="celular in produtos.celulares"
                  :key="celular.id"
                  :value="celular.apelido"
                >
                  {{ celular.apelido }}
                </option>
              </select>
            </div>
          </div>

          <div class="login-campo">
            <span class="opinioes-form-rotulo">Sua nota</span>
            <div class="opinioes-form-nota-linha">
              <div class="opinioes-form-estrelas" role="radiogroup" aria-label="Nota de 1 a 5 estrelas">
                <button
                  v-for="n in 5"
                  :key="n"
                  class="opiniao-estrela"
                  :class="{ ativa: n <= nota }"
                  type="button"
                  :aria-label="`${n} estrela${n > 1 ? 's' : ''}`"
                  :aria-pressed="n <= nota"
                  @click="escolherNota(n)"
                >
                  ☆
                </button>
              </div>
              <span class="opinioes-form-nota-texto">{{ rotuloNota }}</span>
            </div>
          </div>

          <div class="login-campo">
            <label for="avaliacao-comentario">Comentário</label>
            <textarea
              id="avaliacao-comentario"
              v-model="comentario"
              rows="5"
              maxlength="500"
              placeholder="Fale sobre bateria, câmera, desempenho, o que mais te chamou atenção..."
              @input="erro = ''"
            ></textarea>
            <span class="opinioes-form-contador">{{ comentario.length }}/500</span>
          </div>

          <p v-if="erro" class="login-erro" role="alert">{{ erro }}</p>
          <p v-if="enviado" class="opinioes-form-sucesso" role="status">
            Comentário publicado com sucesso!
          </p>

          <button class="login-botao" type="submit">Publicar comentário</button>
        </form>
      </section>
    </div>
  </main>
</template>
