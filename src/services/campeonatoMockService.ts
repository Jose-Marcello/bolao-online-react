import axios from 'axios';
import type { Campeonato } from '../models/Campeonato';
import { StatusRodada } from '../models/Rodada'; // Importamos o valor real do status

export const getCampeonatosAtivos = async (): Promise<Campeonato[]> => {
  try {
    // No futuro, aqui será sua chamada real:
    // const response = await axios.get<Campeonato[]>('/api/campeonatos/dashboard');
    // return response.data;

    // Simulando o delay de rede do backend
    await new Promise(resolve => setTimeout(resolve, 1200));

    return [
      {
        id: '101',
        nome: 'Brasileirão 2026',
        dataInicio: '2026-04-01T00:00:00Z',
        dataFim: '2026-12-05T00:00:00Z',
        numRodadas: 38,
        tipo: 'PontosCorridos',
        ativo: true,
        custoAdesao: 50.00,
        aderidoPeloUsuario: true,
        rodadasEmAposta: [
          {
            id: 'r1',
            numeroRodada: 1,
            dataInicio: '2026-04-10T15:00:00Z',
            dataFim: '2026-04-12T20:00:00Z',
            status: StatusRodada.EmAposta // Usando o objeto que criamos!
          }
        ]
      }
    ];
  } catch (error) {
    console.error("Erro na service de campeonatos:", error);
    throw error;
  }
};