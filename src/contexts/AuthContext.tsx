import React, { createContext, useState, useEffect, ReactNode } from 'react';
import axios from 'axios';

interface User {
  nome: string;
  email: string;
  saldo: number;
}

interface AuthContextData {
  signed: boolean;
  user: User | null;
  signIn(credentials: any): Promise<void>;
  signOut(): void;
  loading: boolean;
}

export const AuthContext = createContext<AuthContextData>({} as AuthContextData);

// Instância configurada para o Azure Container Apps
const api = axios.create({
  baseURL: 'https://env-bolao-qa.gentlerock-116715ed.brazilsouth.azurecontainerapps.io/api',
});

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storageUser = localStorage.getItem('@BolaoOn:user');
    const storageToken = localStorage.getItem('@BolaoOn:token');

    if (storageUser && storageToken) {
      api.defaults.headers.Authorization = `Bearer ${storageToken}`;
      setUser(JSON.parse(storageUser));
    }
    setLoading(false);
  }, []);

  async function signIn(credentials: any) {
    try {
      // O .NET espera JSON. Usamos as chaves em minúsculo (camelCase)
      // que é o padrão de desserialização do ASP.NET Core.
      const loginPayload = {
        email: credentials.Email.trim(),
        password: credentials.Password,
        isPersistent: true
      };

      console.log('🚀 Enviando Login (JSON):', loginPayload);

      // Enviando como objeto puro (o Axios transforma em JSON automaticamente)
      const response = await api.post('account/login', loginPayload, {
        headers: {
          'Content-Type': 'application/json'
        }
      });

      const result = response.data;

      // Tratando a resposta flexível (Success ou success)
      if (result.success || result.Success) {
        const apiData = result.data || result.Data;
        const token = apiData.token || apiData.Token;

        api.defaults.headers.Authorization = `Bearer ${token}`;

        const userData = {
          nome: apiData.apelido || apiData.Nome || 'Jogador',
          email: apiData.email || apiData.Email,
          saldo: apiData.saldo || 0
        };

        localStorage.setItem('@BolaoOn:token', token);
        localStorage.setItem('@BolaoOn:user', JSON.stringify(userData));

        setUser(userData);
        console.log('✅ Login realizado com sucesso!');
      } else {
        alert(result.message || "Erro: Verifique suas credenciais.");
      }

    } catch (error: any) {
      console.error("❌ Erro na requisição:");
      
      if (error.response) {
        // O servidor respondeu, mas com erro (aqui pegamos o motivo do 400)
        console.error("Dados do erro:", error.response.data);
        alert(`Erro ${error.response.status}: ${JSON.stringify(error.response.data)}`);
      } else {
        // Erro de rede ou CORS remanescente
        console.error("Mensagem de erro:", error.message);
        alert("Não foi possível conectar ao servidor. Verifique sua internet ou o CORS.");
      }
      throw error;
    }
  }

  function signOut() {
    localStorage.removeItem('@BolaoOn:token');
    localStorage.removeItem('@BolaoOn:user');
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ signed: !!user, user, signIn, signOut, loading }}>
      {children}
    </AuthContext.Provider>
  );
};