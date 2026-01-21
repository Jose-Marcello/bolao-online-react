// src/services/campeonatoService.ts
import api from './api';
import type { Campeonato } from '../models/Campeonato';

export const campeonatoService = {
  getAvailable: async (): Promise<Campeonato[]> => {
    try {
      // O Axios coloca o corpo da resposta em .data
      // O seu C# coloca os dados reais dentro de outra propriedade .data
      const response = await api.get('/campeonato/available');
      
      // Acessamos response.data (do Axios) e depois .data (do seu C#)
      return response.data.data || []; 
    } catch (error) {
      console.error("Erro ao buscar campeonatos:", error);
      return [];
    }
  },
  
  // Faça o mesmo para os totais se o formato for igual!
  getTotais: async (id: string) => {
    const response = await api.get(`/campeonato/${id}/totais`);
    return response.data.data; // Desembrulhando o objeto de sucesso do C#
  },

  // Fetch rounds currently open for betting
  getRodadasEmAposta: async (campeonatoId: string) => {
    const response = await api.get(`/campeonato/${campeonatoId}/rodadasemapostas`); //
    return response.data;
  }

};