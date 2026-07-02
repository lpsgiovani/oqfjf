"use client";

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function AdminHub() {
  const router = useRouter();
  const [userEmail, setUserEmail] = useState("admin@oquefazeremjf.com.br");

  useEffect(() => {
    if (localStorage.getItem('admin_logged_in') !== 'true') {
      router.push('/admin/login');
    } else {
      setUserEmail(localStorage.getItem('admin_user') || 'admin@oquefazeremjf.com.br');
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('admin_logged_in');
    localStorage.removeItem('admin_user');
    router.push('/admin/login');
  };

  return (
    <div className="font-body text-marrom min-h-screen flex flex-col justify-between selection:bg-rosa selection:text-azul bg-[#efefef] bg-radial w-full" style={{ backgroundImage: "radial-gradient(rgba(5, 81, 167, 0.05) 1.5px, transparent 1.5px)", backgroundSize: "24px 24px" }}>
      {/* Header */}
      <header className="glass-header sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 h-20 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <img src="/assets/oqfjf_logo.svg" alt="O Que Fazer em JF Logo" className="h-10 w-auto" />
            <div className="h-6 w-px bg-marrom/10"></div>
            <span className="text-sm font-semibold uppercase tracking-wider text-azul">Portal Admin</span>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="text-right hidden sm:block">
              <p className="text-xs text-marrom/50">Logado como</p>
              <p className="text-xs font-semibold text-marrom">{userEmail}</p>
            </div>
            <button onClick={handleLogout} className="flex items-center gap-1.5 py-2 px-3.5 bg-marrom/5 hover:bg-red-500/10 hover:text-red-600 rounded-xl text-xs font-semibold tracking-wide transition-colors">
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
          <span className="text-[11px] font-bold uppercase tracking-widest text-azul bg-azul/5 px-3.5 py-1.5 rounded-full">Painel Multi-Concursos</span>
          <h2 className="text-4xl sm:text-5xl font-slab uppercase tracking-tight mt-4 text-marrom">Escolha o Concurso para Gerenciar</h2>
          <p className="text-base text-marrom/60 max-w-xl mx-auto mt-3">Acesse painéis estatísticos, gerencie estabelecimentos cadastrados e audite a votação ativa de cada edição.</p>
        </div>

        {/* Contest Selector Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
          {/* Contest: Pé de Cacau */}
          <div className="contest-card bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-xl flex flex-col justify-between border border-azul/5">
            <div className="p-8">
              <div className="w-14 h-14 rounded-2xl bg-rosa/30 flex items-center justify-center text-marrom mb-6">
                <span className="material-symbols-outlined text-3xl">cookie</span>
              </div>
              
              <h3 className="text-2xl font-slab uppercase tracking-wider text-marrom mb-2">Pé de Cacau</h3>
              <p className="text-xs font-semibold tracking-wider uppercase text-azul mb-4">Edição Sobremesas</p>
              <p className="text-sm text-marrom/60 leading-relaxed mb-6">Administre as 26 cafeterias participantes, controle a moderação de votos das melhores sobremesas e visualize o ranking em tempo real.</p>
              
              <div className="grid grid-cols-2 gap-4 border-t border-marrom/5 pt-5 text-left">
                <div>
                  <span className="text-[10px] uppercase font-bold tracking-wider text-marrom/40">Votos Totais</span>
                  <p class="text-lg font-bold text-marrom mt-0.5">8.492</p>
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold tracking-wider text-marrom/40">Status</span>
                  <div className="flex items-center gap-1.5 mt-1">
                    <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                    <span className="text-xs font-semibold text-green-600">Ativo</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="p-6 bg-creme border-t border-marrom/5">
              <Link href="/admin/dashboard?contest=pedecacau" className="w-full bg-azul hover:bg-azul/90 text-white font-semibold py-3 px-4 rounded-xl text-center flex items-center justify-center gap-2 group transition-all">
                <span>Acessar Painel</span>
                <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform text-lg">arrow_forward</span>
              </Link>
            </div>
          </div>

          {/* Contest: Massa a Massa */}
          <div className="contest-card bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-xl flex flex-col justify-between border border-red-500/5">
            <div className="p-8">
              <div className="w-14 h-14 rounded-2xl bg-red-100 flex items-center justify-center text-red-600 mb-6">
                <span className="material-symbols-outlined text-3xl">local_pizza</span>
              </div>
              
              <h3 className="text-2xl font-slab uppercase tracking-wider text-marrom mb-2">Massa a Massa</h3>
              <p className="text-xs font-semibold tracking-wider uppercase text-red-600 mb-4">Edição Pizzarias</p>
              <p className="text-sm text-marrom/60 leading-relaxed mb-6">Gerencie estabelecimentos participantes, acompanhe a votação do público para as melhores pizzas e massas da cidade.</p>
              
              <div className="grid grid-cols-2 gap-4 border-t border-marrom/5 pt-5 text-left">
                <div>
                  <span className="text-[10px] uppercase font-bold tracking-wider text-marrom/40">Votos Totais</span>
                  <p class="text-lg font-bold text-marrom mt-0.5">12.104</p>
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold tracking-wider text-marrom/40">Status</span>
                  <div className="flex items-center gap-1.5 mt-1">
                    <span className="w-2 h-2 rounded-full bg-slate-400"></span>
                    <span className="text-xs font-semibold text-slate-500">Concluído</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="p-6 bg-creme border-t border-marrom/5">
              <Link href="/admin/dashboard?contest=massamassa" className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-3 px-4 rounded-xl text-center flex items-center justify-center gap-2 group transition-all">
                <span>Acessar Painel</span>
                <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform text-lg">arrow_forward</span>
              </Link>
            </div>
          </div>

          {/* Contest: Pé de Café */}
          <div className="contest-card bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-xl flex flex-col justify-between border border-amber-600/5">
            <div className="p-8">
              <div className="w-14 h-14 rounded-2xl bg-amber-100 flex items-center justify-center text-amber-700 mb-6">
                <span className="material-symbols-outlined text-3xl">coffee</span>
              </div>
              
              <h3 className="text-2xl font-slab uppercase tracking-wider text-marrom mb-2">Pé de Café</h3>
              <p className="text-xs font-semibold tracking-wider uppercase text-amber-700 mb-4">Edição Cafeterias</p>
              <p className="text-sm text-marrom/60 leading-relaxed mb-6">Controle as cafeterias cadastradas, audite os votos e notas de café coado, espresso e atendimento recebidos do público.</p>
              
              <div className="grid grid-cols-2 gap-4 border-t border-marrom/5 pt-5 text-left">
                <div>
                  <span className="text-[10px] uppercase font-bold tracking-wider text-marrom/40">Votos Totais</span>
                  <p class="text-lg font-bold text-marrom mt-0.5">--</p>
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold tracking-wider text-marrom/40">Status</span>
                  <div className="flex items-center gap-1.5 mt-1">
                    <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></span>
                    <span className="text-xs font-semibold text-amber-600">Planejado</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="p-6 bg-creme border-t border-marrom/5">
              <Link href="/admin/dashboard?contest=pedecafe" className="w-full bg-amber-700 hover:bg-amber-800 text-white font-semibold py-3 px-4 rounded-xl text-center flex items-center justify-center gap-2 group transition-all">
                <span>Acessar Painel</span>
                <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform text-lg">arrow_forward</span>
              </Link>
            </div>
          </div>

        </div>

      </main>

      {/* Footer */}
      <footer className="py-6 border-t border-marrom/5 bg-white/40">
        <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-marrom/40">
          <p>&copy; 2026 O Que Fazer em JF. Todos os direitos reservados.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-azul transition-colors">Privacidade</a>
            <span>&bull;</span>
            <span className="font-medium text-marrom/60">v1.1.0</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
