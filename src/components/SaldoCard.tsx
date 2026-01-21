import React from 'react';

const SaldoCard: React.FC<{ saldo?: number }> = ({ saldo = 0 }) => (
  <div className="bg-slate-800/80 backdrop-blur-sm rounded-2xl p-6 flex flex-col md:flex-row justify-between items-center border border-white/10 mb-6 shadow-xl gap-4">
    <div>
      <span className="text-slate-400 text-xs font-bold uppercase tracking-wider">
        Saldo Disponível
      </span>
      <div className="text-green-400 text-4xl font-black mt-1">
        R$ {saldo.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
      </div>
    </div>
    
    <div className="flex gap-3 w-full md:w-auto">
      {/* Botão de Saque - Estilo secundário/outline para contraste */}
      <button className="flex-1 md:flex-none border border-slate-600 hover:bg-slate-700 active:scale-95 text-white px-5 py-2.5 rounded-xl font-bold transition-all flex items-center justify-center gap-2">
        🏦 SACAR
      </button>

      {/* Botão de PIX - Estilo primário/destaque */}
      <button className="flex-1 md:flex-none bg-blue-600 hover:bg-blue-500 active:scale-95 text-white px-5 py-2.5 rounded-xl font-bold transition-all shadow-lg shadow-blue-900/20 flex items-center justify-center gap-2">
        <span>⚡</span> PIX
      </button>
    </div>
  </div>
);

export default SaldoCard;