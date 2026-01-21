import React from 'react';

interface ActionMenuProps {
  onApostar: () => void;
  onResultados: () => void;
  onHistorico: () => void;
}

const ActionMenu: React.FC<ActionMenuProps> = ({ onApostar, onResultados, onHistorico }) => {
  return (
    <div className="flex justify-around bg-[#111827] p-5 rounded-[32px] border border-slate-800 shadow-2xl mb-8">
      
      {/* Botão Apostar */}
      <button onClick={onApostar} className="group flex flex-col items-center gap-2 outline-none">
        <div className="w-16 h-16 rounded-full flex items-center justify-center text-3xl bg-emerald-900 border-2 border-emerald-500 shadow-lg shadow-emerald-900/40 group-hover:scale-110 group-active:scale-95 transition-all">
          ⚽
        </div>
        <span className="text-[10px] font-black text-slate-400 tracking-widest uppercase group-hover:text-emerald-400 transition-colors">APOSTAR</span>
      </button>
      
      {/* Botão Resultados */}
      <button onClick={onResultados} className="group flex flex-col items-center gap-2 outline-none">
        <div className="w-16 h-16 rounded-full flex items-center justify-center text-3xl bg-slate-800 border-2 border-slate-700 shadow-lg group-hover:scale-110 group-active:scale-95 transition-all">
          📊
        </div>
        <span className="text-[10px] font-black text-slate-400 tracking-widest uppercase group-hover:text-white transition-colors">RESULTADOS</span>
      </button>

      {/* Botão Histórico */}
      <button onClick={onHistorico} className="group flex flex-col items-center gap-2 outline-none">
        <div className="w-16 h-16 rounded-full flex items-center justify-center text-3xl bg-slate-800 border-2 border-slate-700 shadow-lg group-hover:scale-110 group-active:scale-95 transition-all">
          🕒
        </div>
        <span className="text-[10px] font-black text-slate-400 tracking-widest uppercase group-hover:text-white transition-colors">HISTÓRICO</span>
      </button>

    </div>
  );
};

export default ActionMenu;