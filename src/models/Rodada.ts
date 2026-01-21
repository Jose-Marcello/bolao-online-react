// src/models/Rodada.ts
import type { Jogo } from './Jogo'; // Mantenha o 'type' aqui porque Jogo é uma interface

export const StatusRodada = {
  NaoIniciada: 0,
  EmAposta: 1,
  Corrente: 2,
  Finalizada: 3
} as const;


export type StatusRodadaType = typeof StatusRodada[keyof typeof StatusRodada];

export interface Rodada {
  id?: string;      
  campeonatoId?: string;
  nome?: string; 
  numeroRodada: number;
  dataInicio: string; 
  dataFim: string; 
  status?: StatusRodadaType; // Agora ele aceita o Enum sem erros
  jogos?: Jogo[]; 
  numJogos?: number; 
  custoApostaRodada?: number; 
  campeonato?: { id: string, nome: string }; 
}