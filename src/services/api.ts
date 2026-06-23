import axios from "axios";
import type Jogo from "../interfaces/Jogo";
import type { J } from "vue-router/dist/index-BQLwgiyK.js";

const api = axios.create({
  baseURL: "http://localhost:3001",
});
export async function getJogos() {
  const response = await api.get("/jogos");
  return response.data;
}
export async function getJogoById(id: string | number) {
  const response = await api.get(`/jogos/${id}`);
  return response.data;
}
export async function deleteJogoById(id: string | number) {
  const response = await api.delete(`/jogos/${id}`);
  return response.data;
}
export async function postJogo(jogos: Omit<Jogo, "id">) {
  await api.post<Jogo>("/jogos", jogos);
}
export async function putJogos(id: string | number, jogos: Omit<Jogo, "id">) {
  const response = await api.put(`/jogos/${id}`, jogos);
  return response.data;
}
