import JogosView from "@/views/JogosView.vue";
import { createRouter, createWebHistory } from "vue-router";
import HomeView from "@/views/HomeView.vue";
import NovoJogoView from "@/views/NovoJogoView.vue";
import EditarJogoView from "@/views/EditarJogoView.vue";

// TODO 2 — Importe as views necessárias para configurar as rotas.
// Você precisará importar: HomeView, JogosView, NovoJogoView e EditarJogoView

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: "/", component: HomeView },
    { path: "/jogos/:id/editar", component: EditarJogoView },
    { path: "/jogos", component: JogosView },
    { path: "/jogos/novo", component: NovoJogoView },
  ],
});

export default router;
