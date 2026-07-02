"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';

export default function AdminLogin() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [isDark, setIsDark] = useState(true);

  React.useEffect(() => {
    const savedTheme = localStorage.getItem('admin_theme');
    if (savedTheme) {
      setIsDark(savedTheme === 'dark');
    }
  }, []);

  const toggleTheme = () => {
    const nextTheme = !isDark;
    setIsDark(nextTheme);
    localStorage.setItem('admin_theme', nextTheme ? 'dark' : 'light');
  };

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
    <div className={`${isDark ? 'dark' : ''}`}>
      <div className="min-h-screen bg-background-light dark:bg-ink flex font-body text-ink dark:text-white transition-colors duration-500">
        {/* Left Side - Visual Presentation */}
        <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-zinc-100 dark:bg-zinc-900 justify-center items-center transition-colors duration-500">
          {/* Dynamic Abstract Background Elements */}
          <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] animate-pulse pointer-events-none"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-retro-teal/20 rounded-full blur-[150px] pointer-events-none"></div>
          <div className="absolute top-[40%] right-[20%] w-[300px] h-[300px] bg-accent-pink/20 rounded-full blur-[100px] pointer-events-none"></div>

          <div className="relative z-10 p-12 max-w-xl text-center flex flex-col items-center">
            <img src="/assets/logo_oqfjf.svg" alt="O Que Fazer em JF Logo" className="h-24 w-auto drop-shadow-xl mb-8" />
            <h1 className="text-4xl font-display text-ink dark:text-white mb-4 leading-tight tracking-wide transition-colors duration-500">Painel Administrativo</h1>
            <p className="text-lg text-ink/70 dark:text-white/70 font-title font-light transition-colors duration-500">
              Bem-vindo(a) ao painel administrativo do O Que Fazer em JF! Faça login com suas credenciais para acessar e gerenciar as informações do portal.
            </p>
          </div>

          {/* Decorative Grid */}
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.05] dark:opacity-20 mix-blend-overlay pointer-events-none"></div>
        </div>

        {/* Right Side - Form Section */}
        <div className="w-full lg:w-1/2 flex flex-col justify-center items-center p-8 sm:p-12 relative bg-background-light dark:bg-ink transition-colors duration-500">

          {/* Top Actions */}
          <div className="absolute top-8 right-8 flex justify-end items-center">
            {/* Toggle Theme Button */}
            <button
              onClick={toggleTheme}
              className="p-2.5 rounded-full bg-ink/5 dark:bg-white/5 hover:bg-ink/10 dark:hover:bg-white/10 transition-all text-ink/60 dark:text-white/60 hover:text-primary"
              title="Alternar Tema"
            >
              <span className="material-symbols-outlined text-xl">{isDark ? 'light_mode' : 'dark_mode'}</span>
            </button>
          </div>

          <div className="w-full max-w-md mt-16 lg:mt-0">
            <div className="mb-10 lg:hidden text-center flex flex-col items-center">
              <img src="/assets/logo_oqfjf.svg" alt="O Que Fazer em JF Logo" className="h-16 w-auto mb-4 opacity-90" />
            </div>

            <div className="mb-10 text-left hidden lg:block">
              <h2 className="text-3xl font-display text-ink dark:text-white mb-2 transition-colors duration-500">Acesso Restrito</h2>
              <p className="text-ink/60 dark:text-white/60 font-body transition-colors duration-500">Insira suas credenciais para continuar.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="email" className="block text-xs font-title font-semibold uppercase tracking-widest text-ink/80 dark:text-white/80 mb-2 transition-colors duration-500">E-mail</label>
                <div className="flex items-center bg-ink/5 dark:bg-white/5 border border-ink/10 dark:border-white/10 rounded-2xl px-4 py-4 focus-within:ring-2 focus-within:ring-primary focus-within:border-transparent transition-all backdrop-blur-sm shadow-inner group">
                  <span className="material-symbols-outlined text-ink/40 dark:text-white/40 text-xl group-focus-within:text-primary transition-colors mr-3">mail</span>
                  <input
                    type="email"
                    id="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-transparent border-0 p-0 text-ink dark:text-white placeholder-ink/40 dark:placeholder-white/30 focus:outline-none focus:ring-0"
                    placeholder="admin@oqfjf.com"
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <label htmlFor="password" className="block text-xs font-title font-semibold uppercase tracking-widest text-ink/80 dark:text-white/80 transition-colors duration-500">Senha</label>
                  <a href="#" className="text-xs font-title text-primary hover:text-retro-teal transition-colors">Esqueceu sua senha?</a>
                </div>
                <div className="flex items-center bg-ink/5 dark:bg-white/5 border border-ink/10 dark:border-white/10 rounded-2xl px-4 py-4 focus-within:ring-2 focus-within:ring-primary focus-within:border-transparent transition-all backdrop-blur-sm shadow-inner group">
                  <span className="material-symbols-outlined text-ink/40 dark:text-white/40 text-xl group-focus-within:text-primary transition-colors mr-3">lock</span>
                  <input
                    type="password"
                    id="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-transparent border-0 p-0 text-ink dark:text-white placeholder-ink/40 dark:placeholder-white/30 focus:outline-none focus:ring-0"
                    placeholder="••••••••"
                  />
                </div>
              </div>

              <div className="flex items-center pt-2">
                <input type="checkbox" id="remember" className="rounded-md bg-ink/10 dark:bg-white/10 border-ink/20 dark:border-white/20 text-primary focus:ring-primary focus:ring-offset-background-light dark:focus:ring-offset-ink w-5 h-5 cursor-pointer transition-colors" />
                <label htmlFor="remember" className="ml-3 text-sm font-body text-ink/70 dark:text-white/70 select-none cursor-pointer transition-colors duration-500">Lembrar minha sessão neste dispositivo</label>
              </div>

              {error && (
                <div className="bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-300 text-sm rounded-2xl p-4 flex items-center gap-3 animate-[pulse_0.5s_ease-in-out]">
                  <span className="material-symbols-outlined text-xl">error</span>
                  <span>{error}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={loading || success}
                className={`w-full font-title font-semibold text-lg py-4 px-6 rounded-2xl transition-all duration-300 flex items-center justify-center gap-3 group mt-4 ${success
                  ? 'bg-retro-teal text-white dark:text-ink shadow-[0_0_20px_rgba(20,184,166,0.4)]'
                  : 'bg-primary text-white dark:text-ink hover:opacity-90 hover:shadow-[0_0_30px_rgba(244,140,37,0.3)]'
                  }`}
              >
                {loading ? (
                  <>
                    <svg className="animate-spin h-6 w-6 text-current" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <span>Verificando...</span>
                  </>
                ) : success ? (
                  <>
                    <span className="material-symbols-outlined text-2xl">check_circle</span>
                    <span>Acesso Concedido</span>
                  </>
                ) : (
                  <>
                    <span>Entrar no Painel</span>
                    <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform text-2xl">login</span>
                  </>
                )}
              </button>
            </form>

            <p className="text-center text-xs font-body text-ink/30 dark:text-white/30 mt-12 transition-colors duration-500">
              &copy; {new Date().getFullYear()} O Que Fazer em JF. Todos os direitos reservados.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

