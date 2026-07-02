"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function AdminLogin() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    // Simulate server-side delay
    setTimeout(() => {
      if (email && password) {
        localStorage.setItem('admin_logged_in', 'true');
        localStorage.setItem('admin_user', email);
        setSuccess(true);
        setLoading(false);
        
        setTimeout(() => {
          router.push('/admin/hub');
        }, 800);
      } else {
        setLoading(false);
        setError("Credenciais inválidas. Tente novamente.");
      }
    }, 1200);
  };

  return (
    <div className="admin-login-body font-body text-white min-h-screen flex flex-col justify-between relative overflow-hidden w-full">
      {/* Background overlay patterns */}
      <div className="absolute inset-0 diamond-pattern pointer-events-none z-0"></div>

      {/* Circular glows */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-azul/30 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-rosa/20 rounded-full blur-3xl pointer-events-none"></div>

      {/* Header */}
      <header className="relative z-10 p-6 flex justify-center sm:justify-start">
        <a href="/" className="flex items-center gap-2 group transition-all duration-300">
          <span className="material-symbols-outlined text-white/60 group-hover:text-rosa transition-colors">arrow_back</span>
          <span className="text-xs uppercase tracking-widest font-semibold text-white/60 group-hover:text-white transition-colors">Voltar ao site</span>
        </a>
      </header>

      {/* Content */}
      <main className="relative z-10 flex-grow flex items-center justify-center p-4">
        <div className="w-full max-w-md">
            
          {/* Logo Section */}
          <div className="text-center mb-8 flex flex-col items-center">
            <img src="/assets/oqfjf_logo.svg" alt="O Que Fazer em JF Logo" className="h-16 w-auto mb-3 opacity-95 filter drop-shadow" />
            <h1 className="text-2xl font-slab uppercase tracking-wider text-white">Painel Administrativo</h1>
            <p className="text-sm text-white/60 mt-1">Gerenciador de Concursos do Ecossistema</p>
          </div>

          {/* Login Card */}
          <div className="glass-panel rounded-3xl p-8 sm:p-10 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-rosa via-azul to-rosa"></div>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="email" className="block text-xs font-semibold uppercase tracking-wider text-white/80 mb-2">E-mail de Acesso</label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-white/40 text-lg">mail</span>
                  <input
                    type="email"
                    id="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-11 pr-4 text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-rosa focus:border-transparent transition-all"
                    placeholder="nome@oquefazeremjf.com.br"
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <label htmlFor="password" className="block text-xs font-semibold uppercase tracking-wider text-white/80">Senha</label>
                  <a href="#" className="text-xs text-rosa hover:underline">Esqueceu?</a>
                </div>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-white/40 text-lg">lock</span>
                  <input
                    type="password"
                    id="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-11 pr-4 text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-rosa focus:border-transparent transition-all"
                    placeholder="••••••••"
                  />
                </div>
              </div>

              {/* Remember me */}
              <div className="flex items-center">
                <input type="checkbox" id="remember" className="rounded bg-white/5 border-white/10 text-azul focus:ring-0 focus:ring-offset-0 w-4 h-4 cursor-pointer" />
                <label htmlFor="remember" className="ml-2 text-xs text-white/70 select-none cursor-pointer">Lembrar minha sessão neste dispositivo</label>
              </div>

              {/* Error Alert */}
              {error && (
                <div className="bg-red-500/20 border border-red-500/30 text-red-200 text-xs rounded-xl p-3.5 flex items-center gap-2.5 animate-fadeIn">
                  <span className="material-symbols-outlined text-lg">error</span>
                  <span>{error}</span>
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading || success}
                className={`w-full font-semibold py-3.5 px-4 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 group shadow-lg hover:shadow-xl ${
                  success
                    ? 'bg-green-500 text-white'
                    : 'bg-white text-marrom hover:bg-rosa hover:text-azul'
                }`}
              >
                {loading ? (
                  <>
                    <svg className="animate-spin h-5 w-5 text-current" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <span>Autenticando...</span>
                  </>
                ) : success ? (
                  <>
                    <span className="material-symbols-outlined text-lg">done</span>
                    <span>Sucesso! Entrando...</span>
                  </>
                ) : (
                  <>
                    <span>Acessar Painel</span>
                    <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform text-lg">arrow_forward</span>
                  </>
                )}
              </button>
            </form>
          </div>
            
          {/* Meta information */}
          <p className="text-center text-xs text-white/40 mt-8">
            &copy; 2026 O Que Fazer em JF. Todos os direitos reservados.
          </p>
        </div>
      </main>

      {/* Footer decoration spacer */}
      <div className="h-6"></div>
    </div>
  );
}
