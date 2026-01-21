import React from 'react';
import type { Campeonato } from '../models/Campeonato';
import ControlPanel from './ControlPanel';

interface Props { 
  camp: Campeonato; 
  onVerRodadas: any; 
  selecionado?: boolean; 
}

const CampeonatoCard: React.FC<Props> = ({ camp, onVerRodadas, selecionado }) => {
  return (
    // bg-[#0f172a] = Cor Grafite Base
    // rounded-2xl = borderRadius 16px
    // shadow-2xl = Sombra pesada
    <div className={`
      bg-[#0f172a] rounded-2xl p-4 min-w-[300px] flex-1 shadow-2xl transition-all duration-300
      ${selecionado ? 'border-2 border-yellow-400' : 'border border-slate-700'}
    `}>
      <div className="text-center mb-4">
        <div className="text-4xl">🏆</div>
        <h3 className="text-white text-xl font-bold mt-2">{camp.nome}</h3>
      </div>

      {/* Note como o componente ControlPanel também deve receber classes do Tailwind se você o refatorar */}
      <div className="space-y-3">
        <ControlPanel 
          bgCor="#374151" 
          titulo="Geral / Campeonato" 
          label1="VINCULADOS" valor1={camp.painelControle?.quantVinculados || 0} 
          label2="ARRECADAÇÃO" valor2={camp.painelControle?.arrecadacaoVinculados || 0} 
          label3="PRÊMIO FINAL" valor3={camp.painelControle?.premioFinalCampeonato || 0} 
          corDestaque="#fbbf24" 
        />
        
        <ControlPanel 
          bgCor="#1f2937" 
          titulo="Rodada Corrente" 
          label1="APOSTAS" valor1={camp.painelControle?.quantApostasCorrentes || 0} 
          label2="ARRECADAÇÃO" valor2={camp.painelControle?.arrecadacaoCorrente || 0} 
          label3="PRÊMIO" valor3={camp.painelControle?.premioCorrente || 0} 
          corDestaque="#4ade80" 
        />
        
        <ControlPanel 
          bgCor="#111827" 
          titulo="Rodadas em Aposta" 
          label1="AVULSAS" valor1={camp.painelControle?.quantApostasAvulsas || 0} 
          label2="ARRECADAÇÃO" valor2={camp.painelControle?.arrecadacaoAvulsaRodada || 0} 
          label3="LÍQUIDO" valor3={camp.painelControle?.premioLiquidoRodada || 0} 
          corDestaque="#60a5fa" 
        />
      </div>

      <button className={`
        w-full mt-4 p-3 rounded-lg font-bold text-white transition-colors duration-200
        ${camp.aderidoPeloUsuario ? 'bg-green-700 cursor-default' : 'bg-green-600 hover:bg-green-500 active:scale-95'}
      `}>
        {camp.aderidoPeloUsuario ? '✅ INSCRITO' : 'ADERIR AGORA ⚽'}
      </button>
    </div>
  );
};

export default CampeonatoCard;