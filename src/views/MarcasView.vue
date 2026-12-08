<script setup>
import samsungLogo from '../../imagem/Samsung_Orig_Wordmark_BLACK_RGB.png';
import appleLogo from '../../imagem/Apple_logo_black.svg';
import nothingLogo from '../../imagem/Nothing_logo.svg';
import onePlusLogo from '../../imagem/OnePlus_logo.svg';

const marcas = [
  {
    nome: 'Samsung',
    logo: samsungLogo,
    className: 'samsung',
    descricao:
      'Líder em inovação de telas e câmeras, com a linha Galaxy S25 apostando em inteligência artificial e alta performance.',
    destaque: 'Galaxy S25 Ultra',
  },
  {
    nome: 'Apple',
    logo: appleLogo,
    className: 'apple',
    descricao:
      'Referência em ecossistema e performance, o iPhone 17 Pro Max chega com o chip A19 Pro e câmeras totalmente de 48 MP.',
    destaque: 'iPhone 17 Pro Max',
  },
  {
    nome: 'Nothing',
    logo: nothingLogo,
    className: 'nothing',
    descricao:
      'Design transparente e interface Glyph marcam a identidade da Nothing, que aposta em software limpo e visual único.',
    destaque: 'Nothing Phone (2)',
  },
  {
    nome: 'OnePlus',
    logo: onePlusLogo,
    className: 'oneplus',
    descricao:
      'Conhecida pelo alto desempenho e carregamento rápido, a OnePlus entrega aparelhos equilibrados com câmeras Hasselblad.',
    destaque: 'OnePlus 12',
  },
];
</script>

<template>
  <main class="main_marcas">
    <div class="marcas">
      <div class="marcas-topo">
        <h1>Marcas em destaque</h1>
      </div>

      <section class="marcas-grade">
        <article v-for="marca in marcas" :key="marca.nome" class="marca-card">
          <figure class="marca-logo">
            <RouterLink
              to="/comparativo"
              class="marca-logo-link"
              :aria-label="`Comparar modelos ${marca.nome}`"
            >
              <img :src="marca.logo" :alt="marca.nome" :class="marca.className" />
            </RouterLink>
          </figure>

          <div class="marca-info">
            <h2>{{ marca.nome }}</h2>
            <p>{{ marca.descricao }}</p>

            <span class="marca-destaque">{{ marca.destaque }}</span>

            <RouterLink class="comparativo-botao escuro" to="/comparativo">
              Ver modelos
            </RouterLink>
          </div>
        </article>
      </section>
    </div>
  </main>
</template>
