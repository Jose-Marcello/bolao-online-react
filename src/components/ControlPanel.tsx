import React from 'react';

interface ControlPanelProps {
  titulo: string;
  label1: string; valor1: number | string;
  label2: string; valor2: number | string;
  label3: string; valor3: number | string;
  corDestaque?: string;
  bgCor: string;
}

const ControlPanel: React.FC<ControlPanelProps> = ({ 
  titulo, label1, valor1, label2, valor2, label3, valor3, corDestaque = '#FFF', bgCor 
}) => {
  return (
    <div 
      className="rounded-xl p-3 border border-white/5 mb-1.5 shadow-sm"
      style={{ backgroundColor: bgCor }} // Mantemos o dinâmico aqui
    >
      {/* Header do Painel */}
      <div className="text-[10px] font-black text-slate-400 border-b border-white/10 pb-1 mb-2 text-center uppercase tracking-widest">
        {titulo}
      </div>
      
      {/* Grid de Valores */}
      <div className="flex justify-around text-center">
        {/* Coluna 1 */}
        <div className="flex flex-col">
          <small className="text-[9px] text-slate-500 font-bold uppercase">{label1}</small>
          <strong className="text-white text-sm font-extrabold">{valor1}</strong>
        </div>

        {/* Coluna 2 */}
        <div className="flex flex-col">
          <small className="text-[9px] text-slate-500 font-bold uppercase">{label2}</small>
          <strong className="text-white text-sm font-extrabold">
            {typeof valor2 === 'number' ? `R$ ${valor2.toLocaleString('pt-BR')}` : valor2}
          </strong>
        </div>

        {/* Coluna 3 (Destaque) */}
        <div className="flex flex-col">
          <small className="text-[9px] text-slate-500 font-bold uppercase">{label3}</small>
          <strong 
            className="text-[15px] font-extrabold"
            style={{ color: corDestaque }}
          >
            {typeof valor3 === 'number' ? `R$ ${valor3.toLocaleString('pt-BR')}` : valor3}
          </strong>
        </div>
      </div>
    </div>
  );
};

export default ControlPanel;