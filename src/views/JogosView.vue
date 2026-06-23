<template>
  <div>
    <div class="d-flex justify-content-between align-items-center mb-4">
      <h2>Acervo de Jogos</h2>
      <RouterLink to="/jogos/novo">
        <button type="button" class="btn btn-dark">+ Novo jogo</button>
      </RouterLink>
    </div>

    <div>
      <table class="table">
        <thead>
          <tr>
            <th scope="col">Título</th>
            <th scope="col">Plataforma</th>
            <th scope="col">Gênero</th>
            <th scope="col">Ano</th>
            <th scope="col">Dísponivel</th>
            <th scope="col">Ações</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="jogo in jogos" :key="jogo.id" class="list-group-item">
            <td>{{ jogo.titulo }}</td>
            <td>{{ jogo.plataforma }}</td>
            <td>{{ jogo.genero }}</td>
            <td>{{ jogo.anoLancamento }}</td>
            <td>
              <span
                :class="['badge', jogo.disponivel ? 'bg-success' : 'bg-danger']"
              >
                {{ jogo.disponivel ? "Disponível" : "Locado" }}
              </span>
            </td>
            <td>
              <button
                type="button"
                @click="EditarJogo(jogo.id)"
                class="btn btn-outline-dark"
              >
                Editar
              </button>
              <button
                type="button"
                @click="deletarJogo(jogo.id)"
                class="btn btn-outline-danger"
              >
                Excluir
              </button>
            </td>
            <td></td>
          </tr>
        </tbody>
      </table>
    </div>

    
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
import axios from "axios";
import type Jogo from "@/interfaces/Jogo";
import { getJogos } from "../services/api";
import { useRouter } from "vue-router";

const API_URL = "http://localhost:3000/jogos";
const jogos = ref([] as Jogo[]);

const router = useRouter();

async function buscarJogos() {
  const resposta = await getJogos();
  jogos.value = resposta;
}
async function deletarJogo(id: Number) {
  const resposta = window.confirm(
    "Você tem certeza que deseja excluir este arquivo?",
  );
  if (resposta) {
    const resposta = await getJogos();
    jogos.value = resposta;
    console.log("Arquivo excluído com sucesso!");
  } else {
    console.log("Arquivo não foi excluido!");

    buscarJogos();
  }
}
function EditarJogo(id: Number) {
  router.push(`/jogos/${id}/editar`);
}

onMounted(buscarJogos);
</script>
