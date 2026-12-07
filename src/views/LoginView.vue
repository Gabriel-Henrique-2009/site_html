<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import telefonesImagem from '../../imagem/image-removebg-preview.png';
import { useUsuarioStore } from '../stores/usuario.js';

const router = useRouter();
const sessao = useUsuarioStore();
const email = ref('');
const senha = ref('');
const erro = ref('');

function entrar() {
  if (!sessao.login(email.value, senha.value)) {
    erro.value = 'Preencha o e-mail e a senha.';
    return;
  }

  router.push('/inicio');
}

function sair() {
  sessao.logout();
  email.value = '';
  senha.value = '';
  erro.value = '';
}
</script>

<template>
  <main id="coluna" class="pagina-login">
    <div class="login-layout">
      <figure class="login-figura">
        <img :src="telefonesImagem" alt="Samsung Galaxy S25 Ultra e iPhone 17 Pro Max" />
      </figure>

      <section class="login-painel">
        <template v-if="!sessao.logado">
          <h1>Entrar</h1>
          <p class="login-subtitulo">Use seu e-mail e senha para acessar.</p>

          <form class="login-form" @submit.prevent="entrar">
            <div class="login-campo">
              <label for="email">E-mail</label>
              <input id="email" v-model="email" type="email" autocomplete="email" placeholder="voce@email.com" @input="erro = ''" />
            </div>

            <div class="login-campo">
              <label for="senha">Senha</label>
              <input id="senha" v-model="senha" type="password" autocomplete="current-password" placeholder="Sua senha" @input="erro = ''" />
            </div>

            <p v-if="erro" class="login-erro" role="alert">{{ erro }}</p>

            <button class="login-botao" type="submit">Entrar</button>
          </form>

          <p class="login-voltar">
            <RouterLink to="/inicio">Voltar para o início</RouterLink>
          </p>
        </template>

        <div v-else class="login-conta">
          <h1>Você está logado</h1>
          <p>{{ sessao.usuario.email }}</p>
          <button class="login-botao secundario" type="button" @click="sair">Sair</button>
        </div>
      </section>
    </div>
  </main>
</template>
