import React, { useState } from 'react';

const MainLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [menuAberto, setMenuAberto] = useState(false);

  return (
    // h-screen e overflow-hidden são vitais para o scroll funcionar só no conteúdo
    <div className="flex h-screen w-full bg-[#064e3b] overflow-hidden">
      
      {/* SIDEBAR - Fixa em 260px no desktop */}
      <aside className={`
        ${menuAberto ? 'translate-x-0' : '-translate-x-full'} 
        lg:translate-x-0 lg:static fixed inset-y-0 left-0 z-50
        w-[260px] bg-[#020617] p-6 flex flex-col transition-transform duration-300 border-r border-white/10
      `}>
        <div className="text-yellow-400 font-black text-2xl mb-10 italic">BOLÃO ON ⚽</div>
        <nav className="flex flex-col gap-4">
          {['DASHBOARD', 'APOSTAS', 'MEUS PONTOS', 'RANKING', 'CONFIGURAÇÕES'].map((item) => (
            <button key={item} className="text-left text-slate-400 font-bold hover:text-white text-sm">
              {item}
            </button>
          ))}
        </nav>
      </aside>

      {/* ÁREA DE CONTEÚDO - É aqui que o Verde Gramado volta! */}
      <main className="flex-1 h-full flex flex-col overflow-hidden bg-[#064e3b]">
        
        {/* Header Mobile (☰) */}
        <header className="lg:hidden p-4">
          <button onClick={() => setMenuAberto(true)} className="text-yellow-400 text-3xl">☰</button>
        </header>

        {/* Container do Scroll - Forçamos o fundo verde aqui também */}
        <div className="flex-1 overflow-y-auto bg-[#064e3b] p-4 lg:p-10">
          <div className="max-w-5xl mx-auto flex flex-col gap-8 pb-10">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
};

export default MainLayout;