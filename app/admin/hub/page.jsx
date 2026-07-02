"use client";

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function AdminHub() {
  const router = useRouter();
  const [userEmail, setUserEmail] = useState("admin@oqfjf.com");
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    // Auth Check
    if (localStorage.getItem('admin_logged_in') !== 'true') {
      router.push('/admin/login');
    } else {
      setUserEmail(localStorage.getItem('admin_user') || 'admin@oqfjf.com');
    }

    // Load Theme Preference
    const savedTheme = localStorage.getItem('admin_theme');
    if (savedTheme) {
      setIsDark(savedTheme === 'dark');
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('admin_logged_in');
    localStorage.removeItem('admin_user');
    router.push('/admin/login');
  };

  const toggleTheme = () => {
    const nextTheme = !isDark;
    setIsDark(nextTheme);
    localStorage.setItem('admin_theme', nextTheme ? 'dark' : 'light');
  };

  return (
    <div className={`${isDark ? 'dark' : ''}`}>
      <div className="font-body min-h-screen flex flex-col justify-between bg-background-light dark:bg-ink text-ink dark:text-white transition-colors duration-500">

        {/* Header */}
        <header className="sticky top-0 z-50 bg-white/80 dark:bg-ink/80 border-b border-ink/5 dark:border-white/5 backdrop-blur-md transition-colors duration-500">
          <div className="max-w-6xl mx-auto px-6 h-20 flex justify-between items-center">
            <div className="flex items-center gap-3">
              <img src="/assets/logo_oqfjf.svg" alt="O Que Fazer em JF Logo" className="h-10 w-auto" />
              <div className="h-6 w-px bg-ink/10 dark:bg-white/10 transition-colors duration-500"></div>
              <span className="text-xs font-bold uppercase tracking-widest text-primary">Portal OQFJF</span>
            </div>

            <div className="flex items-center gap-5">
              {/* Theme Toggle */}
              <button
                onClick={toggleTheme}
                className="p-2 rounded-full bg-ink/5 dark:bg-white/5 hover:bg-ink/10 dark:hover:bg-white/10 transition-all text-ink/60 dark:text-white/60 hover:text-primary"
                title="Alternar Tema"
              >
                <span className="material-symbols-outlined text-lg">{isDark ? 'light_mode' : 'dark_mode'}</span>
              </button>

              <div className="text-right hidden sm:block">
                <p className="text-[10px] uppercase font-bold tracking-wider text-ink/40 dark:text-white/40">Logado como</p>
                <p className="text-xs font-semibold text-ink/80 dark:text-white/80">{userEmail}</p>
              </div>
              <button onClick={handleLogout} className="flex items-center gap-1.5 py-2 px-3.5 bg-ink/5 dark:bg-white/5 hover:bg-red-500/10 hover:text-red-600 dark:hover:text-red-400 rounded-xl text-xs font-semibold tracking-wide transition-all">
                <span className="material-symbols-outlined text-sm">logout</span>
                <span>Sair</span>
              </button>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-grow max-w-6xl w-full mx-auto px-6 py-12 flex flex-col justify-center">

          {/* Welcome Section */}
          <div className="text-center mb-12 sm:mb-16">
            <span className="text-[11px] font-bold uppercase tracking-widest text-primary bg-primary/10 px-3.5 py-1.5 rounded-full">Painel Administrativo</span>
            <h2 className="text-3xl sm:text-4xl font-display uppercase tracking-tight mt-6 text-ink dark:text-white transition-colors duration-500">Escolha o Concurso</h2>
          </div>
          {/* Contest Selector Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

            {/* Contest: Pé de Cacau */}
            <div className="group bg-[#0551a7] text-white dark:bg-white/5 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl border border-white/10 dark:border-white/10 transition-all duration-300 flex flex-col justify-between">
              <div className="p-8">
                <div className="h-16 w-full mb-6 flex items-center justify-center">
                  <img src="/assets/concursos/logo_pedecacau.svg" alt="Pé de Cacau" className="h-11 object-contain invert" />
                </div>

                <div className="grid grid-cols-2 gap-4 border-t border-white/10 dark:border-white/5 pt-5 text-center transition-colors duration-500">
                  <div>
                    <span className="text-[10px] uppercase font-bold tracking-wider text-white/60 dark:text-white/40">Votos Totais</span>
                    <p className="text-lg font-bold text-white mt-0.5 transition-colors duration-500">8.492</p>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold tracking-wider text-white/60 dark:text-white/40">Status</span>
                    <div className="flex items-center justify-center gap-1.5 mt-1.5">
                      <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
                      <span className="text-xs font-bold text-green-200 dark:text-green-400">Ativo</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-6 bg-black/15 dark:bg-zinc-900/50 border-t border-white/10 dark:border-white/5 transition-colors duration-500">
                <Link href="/admin/dashboard?contest=pedecacau" className="w-full bg-white hover:bg-white/90 text-ink dark:text-ink font-semibold py-3 px-4 rounded-xl text-center flex items-center justify-center gap-2 transition-all">
                  <span>Acessar Painel</span>
                  <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform text-lg">arrow_forward</span>
                </Link>
              </div>
            </div>

            {/* Contest: Massa a Massa */}
            <div className="group bg-[#1D371D] text-white dark:bg-white/5 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl border border-white/10 dark:border-white/10 transition-all duration-300 flex flex-col justify-between">
              <div className="p-8">
                <div className="h-16 w-full mb-6 flex items-center justify-center">
                  <img src="/assets/concursos/logo_massamassa.svg" alt="Massa a Massa" className="h-14 object-contain invert" />
                </div>

                <div className="grid grid-cols-2 gap-4 border-t border-white/10 dark:border-white/5 pt-5 text-center transition-colors duration-500">
                  <div>
                    <span className="text-[10px] uppercase font-bold tracking-wider text-white/60 dark:text-white/40">Votos Totais</span>
                    <p className="text-lg font-bold text-white mt-0.5 transition-colors duration-500">12.104</p>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold tracking-wider text-white/60 dark:text-white/40">Status</span>
                    <div className="flex items-center justify-center gap-1.5 mt-1.5">
                      <span className="w-2 h-2 rounded-full bg-zinc-300 dark:bg-zinc-600"></span>
                      <span className="text-xs font-bold text-zinc-200 dark:text-zinc-400">Concluído</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-6 bg-black/15 dark:bg-zinc-900/50 border-t border-white/10 dark:border-white/5 transition-colors duration-500">
                <Link href="/admin/dashboard?contest=massamassa" className="w-full bg-white hover:bg-white/90 text-ink dark:text-ink font-semibold py-3 px-4 rounded-xl text-center flex items-center justify-center gap-2 transition-all">
                  <span>Acessar Painel</span>
                  <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform text-lg">arrow_forward</span>
                </Link>
              </div>
            </div>

            {/* Contest: Pé de Café */}
            <div className="group bg-[#0551a7] text-white dark:bg-white/5 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl border border-white/10 dark:border-white/10 transition-all duration-300 flex flex-col justify-between">
              <div className="p-8">
                <div className="h-16 w-full mb-6 flex items-center justify-center">
                  <img src="/assets/concursos/logo_pedecafe.png" alt="Pé de Café" className="h-14 object-contain" />
                </div>

                <div className="grid grid-cols-2 gap-4 border-t border-white/10 dark:border-white/5 pt-5 text-center transition-colors duration-500">
                  <div>
                    <span className="text-[10px] uppercase font-bold tracking-wider text-white/60 dark:text-white/40">Votos Totais</span>
                    <p className="text-lg font-bold text-white mt-0.5 transition-colors duration-500">--</p>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold tracking-wider text-white/60 dark:text-white/40">Status</span>
                    <div className="flex items-center justify-center gap-1.5 mt-1.5">
                      <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse"></span>
                      <span className="text-xs font-bold text-amber-200 dark:text-amber-400">Planejado</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-6 bg-black/15 dark:bg-zinc-900/50 border-t border-white/10 dark:border-white/5 transition-colors duration-500">
                <Link href="/admin/dashboard?contest=pedecafe" className="w-full bg-white hover:bg-white/90 text-ink dark:text-ink font-semibold py-3 px-4 rounded-xl text-center flex items-center justify-center gap-2 transition-all">
                  <span>Acessar Painel</span>
                  <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform text-lg">arrow_forward</span>
                </Link>
              </div>
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer className="py-6 border-t border-ink/5 dark:border-white/5 bg-white/40 dark:bg-ink/40 transition-colors duration-500">
          <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-ink/40 dark:text-white/40">
            <p>&copy; {new Date().getFullYear()} O Que Fazer em JF. Todos os direitos reservados.</p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-primary transition-colors">Privacidade</a>
              <span>&bull;</span>
              <span className="font-medium text-ink/60 dark:text-white/60">v1.2.0</span>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
