import { useContext } from 'react';
import { AuthContext } from './contexts/AuthContext';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';

function App() {
  const { signed, loading } = useContext(AuthContext);

  // Enquanto verifica se tem token no localStorage, mostra um carregando
  if (loading) {
    return (
      <div className="h-screen w-screen bg-[#064e3b] flex items-center justify-center">
        <div className="animate-spin text-4xl text-yellow-400">⚽</div>
      </div>
    );
  }

  // Se estiver logado, vai pro Dashboard. Se não, tela de Login Verde/Grafite.
  return signed ? <Dashboard /> : <Login />;
}

export default App;