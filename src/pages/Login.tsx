import React, { useState, useContext } from 'react';
import { AuthContext } from '../contexts/AuthContext';

const Login: React.FC = () => {
  const [email, setEmail] = useState('josemarcellogardeldealeamar@gmail.com');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false); // Estado para o olho
  const { signIn } = useContext(AuthContext);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await signIn({
      Email: email,        // 'Email' com E maiúsculo
      Password: password,  // 'Password' com P maiúsculo
      IsPersistent: true   // 'IsPersistent' com I maiúsculo
    });
    } catch (err) {
      alert("Erro ao acessar! Verifique suas credenciais.");
    }
  };

  const handleResendEmail = () => {
    // Aqui você chamará seu endpoint de reenvio no futuro
    alert("Solicitação de reenvio enviada para: " + email);
  };

  return (
    <div className="h-screen w-screen bg-[#064e3b] flex items-center justify-center p-4 overflow-hidden relative">
      
      {/* Efeito de luz no fundo */}
      <div className="absolute top-[-10%] right-[-5%] w-96 h-96 bg-white/5 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="bg-[#020617]/95 backdrop-blur-md p-8 rounded-[32px] border border-white/10 shadow-2xl w-full max-w-[420px] z-10 text-center">
        
        {/* Logo e Título conforme a imagem */}
        <div className="mb-10">
          <div className="text-4xl mb-2">⚽</div>
          <h1 className="text-yellow-400 font-black text-3xl italic tracking-tighter uppercase">
            BOLÃO ON
          </h1>
          <p className="text-slate-500 text-[10px] font-bold uppercase tracking-[0.2em] mt-2">Plataforma de Apostas</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 text-left">
          {/* E-mail */}
          <div>
            <label className="text-slate-400 text-[10px] font-black uppercase tracking-widest ml-1 mb-2 block">E-mail de Acesso</label>
            <input 
              type="email" 
              className="w-full bg-[#0f172a] border border-white/5 rounded-2xl p-4 text-white outline-none focus:border-emerald-500 transition-all shadow-inner"
              value={email}
              onChange={e => setEmail(e.target.value)}
            />
          </div>

          {/* Senha com o OLHO */}
          <div>
            <label className="text-slate-400 text-[10px] font-black uppercase tracking-widest ml-1 mb-2 block">Sua Senha</label>
            <div className="relative">
              <input 
                type={showPassword ? "text" : "password"} 
                className="w-full bg-[#0f172a] border border-white/5 rounded-2xl p-4 text-white outline-none focus:border-emerald-500 transition-all shadow-inner"
                value={password}
                onChange={e => setPassword(e.target.value)}
              />
              <button 
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-emerald-400 transition-colors"
              >
                {showPassword ? "👁️‍🗨️" : "👁️"}
              </button>
            </div>
          </div>

          <button 
            type="submit" 
            className="w-full bg-[#10b981] hover:bg-[#059669] active:scale-[0.98] text-[#020617] font-black py-4 rounded-2xl mt-4 transition-all uppercase tracking-widest shadow-lg shadow-emerald-900/20"
          >
            ENTRAR NO CAMPO
          </button>
        </form>

        {/* Links Adicionais conforme solicitado */}
        <div className="mt-8 pt-6 border-t border-white/5 space-y-4">
          <button className="w-full bg-white/5 hover:bg-white/10 text-slate-400 font-bold py-3 rounded-xl text-[10px] transition-all uppercase tracking-widest flex items-center justify-center gap-2">
            🚀 Entrar como Visitante
          </button>
          
          <div className="flex flex-col gap-3">
            {/* Botão de Reenvio de E-mail */}
            <button 
              onClick={handleResendEmail}
              className="text-emerald-400 text-[10px] font-black uppercase hover:underline tracking-tighter"
            >
              Não recebeu a confirmação? Reenviar e-mail
            </button>
            
            <a href="#" className="text-slate-500 text-[10px] font-black uppercase hover:text-slate-300">Esqueceu sua senha?</a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;