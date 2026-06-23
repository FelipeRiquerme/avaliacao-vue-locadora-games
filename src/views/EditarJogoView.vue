<template>
  <div class="row justify-content-center">
    <div class="col-md-8">
      <h2 class="mb-4">Editar Jogo</h2>
      <form @submit.prevent="atualizarJogo">
        <div class="mb-4">
          <label class="form-label">Título</label>
          <input
            type="text"
            class="form-control"
            placeholder="Ex: God of War Ragnarok"
            v-model="jogo.titulo"
            required
          />
        </div>
        <div class="mb-3">
          <label class="form-label">Plataforma</label>
          <select class="form-select" v-model="jogo.plataforma" required>
            <option value="" disabled>Selecione a plataforma</option>
            <option>Steam</option>
            <option>Epic games</option>
          </select>
        </div>
        <div class="mb-4">
          <label class="form-label">Gênero</label>
          <input
            type="text"
            class="form-control"
            placeholder="Ex: RPG,Ação,Esporte"
            v-model="jogo.genero"
            required
          />
        </div>
        <div class="mb-4">
          <label class="form-label">Título</label>
          <input
            type="text"
            class="form-control"
            v-model="jogo.anoLancamento"
            required
          />
        </div>
        <div class="mb-3">
          <label class="form-label">Disponibilidade</label>
          <select class="form-select" v-model="jogo.disponivel" required>
            <option value="" disabled>Selecione o status</option>
            <option>Disponível</option>
            <option>Locado</option>
            =
          </select>
        </div>

        <

        <div class="d-flex gap-2">
          <button type="submit" class="btn btn-dark">Salvar</button>
          <RouterLink to="/jogos" class="btn btn-outline-secondary">
            Cancelar
          </RouterLink>
        </div>
      </form>
     
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
import { useRouter, useRoute } from "vue-router";
import axios from "axios";
import type Jogo from "@/interfaces/Jogo";
import { getJogos } from "../services/api";
import { putJogos } from "../services/api";

const router = useRouter();
const route = useRoute();
const API_URL = "http://localhost:3000/jogos";
const id = Number(route.params.id);

const jogo = ref<Jogo>({
  id: 0,
  titulo: "",
  plataforma: "",
  genero: "",
  anoLancamento: 0,
  disponivel: false,
});

async function buscarJogo() {
  const resposta = await getJogos();
  jogo.value = resposta.data;
}

async function atualizarJogo() {
  await putJogos(id, jogo.value);
  router.push("/jogos");
}
onMounted(buscarJogo);
</script>
