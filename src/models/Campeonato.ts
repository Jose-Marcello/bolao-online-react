import type { Rodada } from "./Rodada"; 
import type { ApostasAvulsasTotais } from './ApostasAvulsasTotais';

// DTO detalhado para o Painel de Controle (Os 3 Setores)
export interface ApostasCampeonatoTotaisDto {
  // Setor 1: Resumo do Campeonato (Geral)
  quantVinculados: number;
  arrecadacaoVinculados: number;
  premioFinalCampeonato: number;

  // Setor 2: Dinâmica da Rodada Corrente
  rodadaCorrenteId: string; 
  quantApostasCorrentes: number;
  arrecadacaoCorrente: number;
  premioCorrente: number;

  // Setor 3: Dinâmica das Rodadas em Aberto (Apostas)
  rodadasEmApostaIds: string;
  quantApostasAvulsas: number;
  arrecadacaoAvulsaRodada: number;
  premioLiquidoRodada: number;
}

export interface Campeonato {
  id: string;
  nome: string;
  dataInicio: string; 
  dataFim: string;   
  numRodadas: number;
  tipo: 'PontosCorridos' | 'Copa'; 
  ativo: boolean;
  custoAdesao: number;
  aderidoPeloUsuario: boolean; 

  // Navegação
  rodadasEmAposta?: Rodada[];
  rodadasCorrentes?: Rodada[]; 
  rodadasFinalizadas?: Rodada[];

  // 🚀 O NOVO PAINEL DE CONTROLE UNIFICADO
  painelControle?: ApostasCampeonatoTotaisDto;

  // Mantemos estes se você ainda precisar deles individualmente
  totaisRodadaEmAposta?: ApostasAvulsasTotais;
  totaisRodadaCorrente?: ApostasAvulsasTotais;
}