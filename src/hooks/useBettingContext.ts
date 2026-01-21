// useBettingContext.ts (O Hook Definitivo)

export const useBettingContext = (campId: string, rodada: number) => {
  // 1. Estados
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  // 2. Lógica de Persona (A que você revisou)
  const getPersona = () => {
    if (!auth.isLogged) return { type: 'VISITANTE', canBet: false, gridMode: 'CONSULTA' };
    
    if (user.isLinkedTo(campId)) {
      return { type: 'APOSTADOR_CAMPEONATO', canBet: true, gridMode: 'EDITAVEL' };
    }
    
    return { type: 'APOSTADOR_AVULSO', canBet: true, gridMode: 'CONSULTA' };
  };

  const persona = getPersona();

  // 3. Ações
  const saveAction = async (bets: any) => { /* lógica de save */ };

  return {
    ...persona, // Espalha type, canBet, gridMode
    saveAction,
    loading
  };
};