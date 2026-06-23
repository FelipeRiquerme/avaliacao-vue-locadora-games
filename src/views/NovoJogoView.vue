<template>
  <div class="row justify-content-center">
    <div class="col-md-8">
      <h2 class="mb-4">Cadastrar Novo Jogo</h2>
      <form @submit.prevent="cadastrarJogo">
        <div class="mb-4">
          <label class="form-label">Título</label>
          <input
            type="text"
            class="form-control"
            placeholder="Ex: God of War Ragnarok"
            v-model="form.titulo"
            required
          />
        </div>
        <div class="mb-3">
          <label class="form-label">Plataforma</label>
          <select class="form-select" v-model="form.plataforma" required>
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
            v-model="form.genero"
            required
          />
        </div>
        <div class="mb-4">
          <label class="form-label">Título</label>
          <input
            type="text"
            class="form-control"
            v-model="form.anoLancamento"
            required
          />
        </div>
        <div class="mb-3">
          <label class="form-label">Disponibilidade</label>
          <select class="form-select" v-model="form.disponivel" required>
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
import { ref } from "vue";
import { useRouter } from "vue-router";
import axios from "axios";
import type Jogo from "@/interfaces/Jogo";
import { postJogo } from "@/services/api";

const router = useRouter();
const API_URL = "http://localhost:3000/jogos";
const jogos = ref<Jogo[]>([]);
const form = ref({} as Jogo);

const novoJogo = ref<Omit<Jogo, "id">>({
  titulo: "",
  plataforma: "",
  genero: "",
  anoLancamento: 2026,
  disponivel: false,
});
async function cadastrarJogo(): Promise<void> {
  await postJogo({
    titulo: form.value.titulo,
    plataforma: form.value.plataforma,
    genero: form.value.genero,
    anoLancamento: form.value.anoLancamento,
    disponivel: form.value.disponivel,
  });
}
router.push("/jogos");
</script>
