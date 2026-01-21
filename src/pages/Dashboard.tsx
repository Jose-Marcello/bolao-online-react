import React, { useState, useEffect, useContext } from 'react';
import MainLayout from '../layouts/MainLayout'; // Importação do Layout vital
import SaldoCard from '../components/SaldoCard';
import CampeonatoCard from '../components/CampeonatoCard';
import ActionMenu from '../components/ActionMenu';
import type { Campeonato } from '../models/Campeonato';
import { campeonatoService } from '../services/campeonatoService';
import { AuthContext } from '../contexts/AuthContext';

const Dashboard: React.FC = () => {
  const [campeonatos, setCampeonatos] = useState<Campeonato[]>([]);
  const [campSelecionado, setCampSelecionado] = useState<Campeonato | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const { user } = useContext(AuthContext);

  useEffect(() => {
    const loadFromDatabase = async () => {
      try {
        setLoading(true);
        const available = await campeonatoService.getAvailable();
        const fullData = await Promise.all(available.map(async (camp) => {
          try {
            const totais = await campeonatoService.getTotais(camp.id);
            return { ...camp, painelControle: totais };
          } catch (e) {
            return camp;
          }
        }));

        setCampeonatos(fullData);
        if (fullData.length > 0) setCampSelecionado(fullData[0]);
      } catch (error) {
        console.error("Falha na conexão com a API C#:", error);
      } finally {
        setLoading(false);
      }
    };
    loadFromDatabase();
  }, []);

  if (loading) {
    return (
      <div className="h-screen w-full flex flex-col items-center justify-center bg-[#064e3b] text-white">
        <div className="animate-bounce text-5xl mb-4">⚽</div>
        <p className="font-black tracking-widest">FETCHING DATA FROM SQL SERVER...</p>
      </div>
    );
  }

  return (
    <MainLayout> {/* Envolvemos tudo no Layout para ter a Sidebar e o Scroll */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '25px' }}>
        
        {/* AQUI ESTAVA O ERRO: Adicionei o "/>" para fechar o componente */}
        <SaldoCard saldo={user?.saldo || 0} />

        {/* BANNER AMARELO REFORÇADO */}
        <div style={{
          backgroundColor: '#facc15', 
          padding: '15px 20px', 
          borderRadius: '12px',
          border: '3px solid #000', 
          display: 'flex', 
          justifyContent: 'space-between',
          alignItems: 'center', 
          boxShadow: '0 8px 0 #000'
        }}>
          <span style={{ fontWeight: '900', color: '#000' }}>🔥 APOSTAS: CAMPEONATO E AVULSAS</span>
          <button style={{ backgroundColor: '#000', color: '#fff', padding: '5px 15px', borderRadius: '8px', fontWeight: 'bold' }}>REGRAS 📋</button>
        </div>

        <ActionMenu 
          onApostar={() => console.log("Navegar para Apostas")} 
          onResultados={() => console.log("Navegar para Resultados")} 
          onHistorico={() => console.log("Navegar para Histórico")} 
        />

        {/* SLIDER HORIZONTAL */}
        <section>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px' }}>
            <h2 style={{ color: 'white', fontSize: '16px', fontWeight: '900' }}>MEUS CAMPEONATOS</h2>
            <span style={{ color: '#facc15', fontSize: '10px', fontWeight: 'bold' }}>DESLIZE PARA VER MAIS →</span>
          </div>

          <div style={{ 
            display: 'flex', 
            gap: '20px', 
            overflowX: 'auto', 
            paddingBottom: '20px',
            scrollbarWidth: 'none'
          }}>
            {campeonatos.map(c => (
              <div 
                key={c.id} 
                onClick={() => setCampSelecionado(c)} 
                style={{ flexShrink: 0, width: '320px', cursor: 'pointer' }}
              >
                <CampeonatoCard 
                  camp={c} 
                  selecionado={campSelecionado?.id === c.id} 
                  onVerRodadas={() => {}} 
                />
              </div>
            ))}
          </div>
        </section>

        {/* FOOTER DE SELEÇÃO */}
        {campSelecionado && (
          <div style={{ 
            textAlign: 'center', padding: '20px', borderRadius: '16px', 
            backgroundColor: 'rgba(0,0,0,0.4)', border: '2px solid #facc15',
            marginTop: '10px'
          }}>
             <small style={{ color: '#94a3b8', fontWeight: 'bold' }}>VOCÊ ESTÁ ATUANDO EM:</small>
             <div style={{ color: '#facc15', fontWeight: '900', fontSize: '1.5rem', marginTop: '5px' }}>
               {campSelecionado.nome.toUpperCase()}
             </div>
          </div>
        )}
      </div>
    </MainLayout>
  );
};

export default Dashboard;