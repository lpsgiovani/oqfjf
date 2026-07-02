"use client";

import React, { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';

// Mock Database definition
const MOCK_DATABASE = {
  pedecacau: {
    establishments: [
      { id: 1, name: "Maria Cacau", desc: "Grand Gateau de Cacau Belga", score: 4.9, votes: 940, status: "Ativo", phone: "(32) 99888-1111", address: "R. Manoel Bernardino, 22 - Passos" },
      { id: 2, name: "Doce Arte", desc: "Torta Suprema de Chocolate e Pistache", score: 4.8, votes: 890, status: "Ativo", phone: "(32) 99111-2222", address: "Av. Rio Branco, 2500 - Centro" },
      { id: 3, name: "ChocoLover", desc: "Taça de Ganache com Waffles", score: 4.7, votes: 852, status: "Ativo", phone: "(32) 99222-3333", address: "R. Morais e Castro, 105 - Alto dos Passos" },
      { id: 4, name: "Café du Centre", desc: "Croissant de Cacau com Amêndoas", score: 4.5, votes: 610, status: "Ativo", phone: "(32) 98888-4444", address: "R. Halfeld, 782 - Centro" },
      { id: 5, name: "Cacau & Cia", desc: "Brownie Cremoso com Doce de Leite", score: 4.2, votes: 412, status: "Inativo", phone: "(32) 98777-5555", address: "R. São Mateus, 620 - São Mateus" }
    ],
    votes: [
      { id: 101, time: "02/07/2026 10:31", user: "187.64.2.110 (User-Agent Chrome)", candidate: "Maria Cacau", ratings: "Sabor: 5.0 | Atend: 5.0", status: "Aprovado" },
      { id: 102, time: "02/07/2026 10:29", user: "201.24.50.8 (User-Agent Safari)", candidate: "Doce Arte", ratings: "Sabor: 4.5 | Atend: 5.0", status: "Aprovado" },
      { id: 103, time: "02/07/2026 10:25", user: "187.64.2.110 (Votos Duplicados)", candidate: "Maria Cacau", ratings: "Sabor: 5.0 | Atend: 5.0", status: "Suspeito" },
      { id: 104, time: "02/07/2026 10:22", user: "45.160.8.2 (Robô Automático)", candidate: "ChocoLover", ratings: "Sabor: 1.0 | Atend: 1.0", status: "Suspeito" },
      { id: 105, time: "02/07/2026 09:58", user: "179.182.4.9 (User-Agent Firefox)", candidate: "Café du Centre", ratings: "Sabor: 4.0 | Atend: 5.0", status: "Aprovado" }
    ],
    stats: { total: "8.492", today: "342", active: "26", avg: "4.7 / 5.0" }
  },
  massamassa: {
    establishments: [
      { id: 1, name: "Forno D'Oro", desc: "Pizza Margherita com Borda recheada", score: 4.9, votes: 1240, status: "Ativo", phone: "(32) 99888-0000", address: "Av. Presidente Itamar Franco, 3000 - Cascatinha" },
      { id: 2, name: "Pizzaria da Serra", desc: "Pizza Calabresa Artesanal Defumada", score: 4.7, votes: 1120, status: "Ativo", phone: "(32) 99111-9999", address: "R. São Mateus, 800 - São Mateus" },
      { id: 3, name: "Napoli Mia", desc: "Pizza de Quatro Queijos com Mel de Trufa", score: 4.6, votes: 980, status: "Ativo", phone: "(32) 99222-8888", address: "Av. Deusdedit Salgado, 1200 - Teixeiras" }
    ],
    votes: [
      { id: 201, time: "02/07/2026 10:30", user: "187.64.2.112", candidate: "Forno D'Oro", ratings: "Massa: 5.0 | Recheio: 5.0", status: "Aprovado" },
      { id: 202, time: "02/07/2026 10:15", user: "201.24.50.9", candidate: "Pizzaria da Serra", ratings: "Massa: 4.5 | Recheio: 4.5", status: "Aprovado" },
      { id: 203, time: "02/07/2026 09:12", user: "187.64.2.112 (Limite Excedido)", candidate: "Forno D'Oro", ratings: "Massa: 5.0 | Recheio: 5.0", status: "Suspeito" }
    ],
    stats: { total: "12.104", today: "512", active: "18", avg: "4.6 / 5.0" }
  },
  pedecafe: {
    establishments: [
      { id: 1, name: "Café com Amor", desc: "Espresso Descafeinado com Raspas de Laranja", score: 4.8, votes: 310, status: "Ativo", phone: "(32) 99122-3344", address: "R. Halfeld, 400 - Centro" },
      { id: 2, name: "Grão Santo", desc: "V60 Microlote Especial Notas Florais", score: 4.6, votes: 290, status: "Ativo", phone: "(32) 99344-5566", address: "R. São Mateus, 321 - São Mateus" }
    ],
    votes: [
      { id: 301, time: "02/07/2026 10:40", user: "187.64.2.115", candidate: "Café com Amor", ratings: "Café: 5.0 | Atend: 5.0", status: "Aprovado" }
    ],
    stats: { total: "600", today: "42", active: "12", avg: "4.7 / 5.0" }
  }
};

const THEMES = {
  pedecacau: {
    title: "Pé de Cacau",
    subtitle: "Concurso de Sobremesas",
    icon: "cookie",
    primary: "#0551a7",
    primaryHover: "#034085",
    accent: "#f1c8df",
    bgClass: "from-azul to-azul/90",
    textClass: "text-azul",
    borderClass: "border-azul",
    badgeClass: "bg-rosa/30 text-azul",
    focusRing: "focus:ring-azul",
    descLabel: "Sobremesa Participante",
    descPlaceholder: "Ex: Torta Sublime de Cacau"
  },
  massamassa: {
    title: "Massa a Massa",
    subtitle: "Concurso de Pizzarias",
    icon: "local_pizza",
    primary: "#dc2626",
    primaryHover: "#b91c1c",
    accent: "#fef08a",
    bgClass: "from-red-600 to-red-800",
    textClass: "text-red-600",
    borderClass: "border-red-600",
    badgeClass: "bg-yellow-100 text-red-700",
    focusRing: "focus:ring-red-600",
    descLabel: "Pizza Concorrente",
    descPlaceholder: "Ex: Pizza de Marguerita Especial"
  },
  pedecafe: {
    title: "Pé de Café",
    subtitle: "Concurso de Cafeterias",
    icon: "coffee",
    primary: "#b45309",
    primaryHover: "#92400e",
    accent: "#fef3c7",
    bgClass: "from-amber-700 to-amber-900",
    textClass: "text-amber-700",
    borderClass: "border-amber-700",
    badgeClass: "bg-amber-100 text-amber-900",
    focusRing: "focus:ring-amber-700",
    descLabel: "Café Concorrente / Destaque",
    descPlaceholder: "Ex: Espresso Gourmet com Creme de Avelã"
  }
};

function DashboardContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const contest = searchParams.get('contest') || 'pedecacau';
  const theme = THEMES[contest] || THEMES.pedecacau;

  const [activeTab, setActiveTab] = useState("dashboard");
  const [db, setDb] = useState(MOCK_DATABASE[contest] || MOCK_DATABASE.pedecacau);
  const [userEmail, setUserEmail] = useState("admin@oquefazeremjf.com.br");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Search & Filters
  const [estSearch, setEstSearch] = useState("");
  const [estStatusFilter, setEstStatusFilter] = useState("all");

  // Modal State
  const [modalOpen, setModalOpen] = useState(false);
  const [modalData, setModalData] = useState({ id: "", name: "", desc: "", phone: "", status: "Ativo", address: "" });

  // Settings State
  const [settings, setSettings] = useState({
    startDate: "2026-07-01",
    endDate: "2026-07-31",
    validationMethod: "ip_phone",
    voteLimit: 3,
    status: "active"
  });

  // Toast
  const [toast, setToast] = useState({ show: false, text: "" });

  useEffect(() => {
    if (localStorage.getItem('admin_logged_in') !== 'true') {
      router.push('/admin/login');
    } else {
      setUserEmail(localStorage.getItem('admin_user') || 'admin@oquefazeremjf.com.br');
    }
  }, [router]);

  useEffect(() => {
    setDb(MOCK_DATABASE[contest] || MOCK_DATABASE.pedecacau);
  }, [contest]);

  const showToastMsg = (msg) => {
    setToast({ show: true, text: msg });
    setTimeout(() => setToast({ show: false, text: "" }), 3000);
  };

  const handleLogout = () => {
    localStorage.removeItem('admin_logged_in');
    localStorage.removeItem('admin_user');
    router.push('/admin/login');
  };

  // Moderate vote
  const handleModerateVote = (id, newStatus) => {
    const updatedVotes = db.votes.map(v => v.id === id ? { ...v, status: newStatus } : v);
    setDb({ ...db, votes: updatedVotes });
    showToastMsg(`Voto #${id} foi ${newStatus.toLowerCase()}!`);
  };

  const handleApproveAllSuspicious = () => {
    let approvedCount = 0;
    const updatedVotes = db.votes.map(v => {
      if (v.status === 'Suspeito') {
        approvedCount++;
        return { ...v, status: 'Aprovado' };
      }
      return v;
    });

    if (approvedCount > 0) {
      setDb({ ...db, votes: updatedVotes });
      showToastMsg(`${approvedCount} votos aprovados com sucesso!`);
    } else {
      showToastMsg("Não há votos suspeitos para aprovar.");
    }
  };

  // Toggle establishment status
  const handleToggleEstStatus = (id) => {
    const updated = db.establishments.map(est => {
      if (est.id === id) {
        const nextStatus = est.status === "Ativo" ? "Inativo" : "Ativo";
        showToastMsg(`Status alterado para ${nextStatus}!`);
        return { ...est, status: nextStatus };
      }
      return est;
    });
    setDb({ ...db, establishments: updated });
  };

  // Modal Submit
  const handleModalSubmit = (e) => {
    e.preventDefault();
    if (modalData.id) {
      // Edit
      const updated = db.establishments.map(est => est.id === modalData.id ? { ...est, ...modalData } : est);
      setDb({ ...db, establishments: updated });
      showToastMsg("Estabelecimento atualizado com sucesso!");
    } else {
      // Add
      const newId = db.establishments.length ? Math.max(...db.establishments.map(e => e.id)) + 1 : 1;
      const newEst = {
        id: newId,
        name: modalData.name,
        desc: modalData.desc,
        score: 0.0,
        votes: 0,
        status: modalData.status,
        phone: modalData.phone,
        address: modalData.address
      };
      setDb({ ...db, establishments: [...db.establishments, newEst] });
      showToastMsg("Estabelecimento cadastrado!");
    }
    setModalOpen(false);
  };

  const openEditModal = (est) => {
    setModalData({ id: est.id, name: est.name, desc: est.desc, phone: est.phone, status: est.status, address: est.address });
    setModalOpen(true);
  };

  const openAddModal = () => {
    setModalData({ id: "", name: "", desc: "", phone: "", status: "Ativo", address: "" });
    setModalOpen(true);
  };

  // Filter establishments
  const filteredEsts = db.establishments.filter(est => {
    const matchesSearch = est.name.toLowerCase().includes(estSearch.toLowerCase()) || est.desc.toLowerCase().includes(estSearch.toLowerCase());
    const matchesStatus = estStatusFilter === "all" || est.status === estStatusFilter;
    return matchesSearch && matchesStatus;
  });

  // Stats derived
  const suspiciousVotesCount = db.votes.filter(v => v.status === "Suspeito").length;
  const rejectedVotesCount = db.votes.filter(v => v.status === "Rejeitado").length;

  return (
    <div className="font-body text-marrom min-h-screen flex flex-col md:flex-row w-full bg-[#f8fafc]">
      
      {/* Mobile Navigation Bar */}
      <div className="md:hidden flex items-center justify-between px-6 h-16 bg-white border-b border-slate-200 z-30 sticky top-0 shadow-sm">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined" style={{ color: theme.primary }}>{theme.icon}</span>
          <span className="font-slab text-lg uppercase tracking-wider text-marrom">{theme.title}</span>
        </div>
        <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="p-2 text-marrom/70 hover:text-marrom focus:outline-none">
          <span className="material-symbols-outlined text-2xl">menu</span>
        </button>
      </div>

      {/* Sidebar Navigation */}
      <aside className={`fixed inset-y-0 left-0 w-64 bg-slate-900 text-white z-40 transform ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 md:static transition-transform duration-300 flex flex-col justify-between border-r border-slate-800`}>
        <div>
          {/* Sidebar Header / Logo */}
          <div className="p-6 flex flex-col items-start gap-1 border-b border-slate-800">
            <Link href="/admin/hub" className="flex items-center gap-1 text-[11px] font-semibold text-slate-400 hover:text-white mb-4 uppercase tracking-widest transition-colors">
              <span className="material-symbols-outlined text-xs">arrow_back</span>
              <span>Voltar ao Hub</span>
            </Link>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: theme.primary }}>
                <span className="material-symbols-outlined text-white text-xl">{theme.icon}</span>
              </div>
              <div>
                <h1 className="font-slab text-lg uppercase tracking-wider leading-none text-white">{theme.title}</h1>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">{theme.subtitle}</span>
              </div>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="p-4 space-y-1.5">
            <button onClick={() => { setActiveTab("dashboard"); setMobileMenuOpen(false); }} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${activeTab === 'dashboard' ? 'bg-white/10 text-white' : 'text-slate-300 hover:bg-white/5 hover:text-white'}`}>
              <span className="material-symbols-outlined text-lg">dashboard</span>
              <span>Visão Geral</span>
            </button>
            <button onClick={() => { setActiveTab("establishments"); setMobileMenuOpen(false); }} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${activeTab === 'establishments' ? 'bg-white/10 text-white' : 'text-slate-300 hover:bg-white/5 hover:text-white'}`}>
              <span className="material-symbols-outlined text-lg">storefront</span>
              <span>Estabelecimentos</span>
            </button>
            <button onClick={() => { setActiveTab("votes"); setMobileMenuOpen(false); }} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${activeTab === 'votes' ? 'bg-white/10 text-white' : 'text-slate-300 hover:bg-white/5 hover:text-white'}`}>
              <span className="material-symbols-outlined text-lg">rule</span>
              <span>Auditoria de Votos</span>
            </button>
            <button onClick={() => { setActiveTab("settings"); setMobileMenuOpen(false); }} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${activeTab === 'settings' ? 'bg-white/10 text-white' : 'text-slate-300 hover:bg-white/5 hover:text-white'}`}>
              <span className="material-symbols-outlined text-lg">settings</span>
              <span>Configurações</span>
            </button>
          </nav>
        </div>

        {/* Sidebar Footer */}
        <div className="p-4 border-t border-slate-800 bg-slate-950/40">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-xs font-semibold text-slate-300 uppercase">{userEmail.charAt(0).toUpperCase()}</div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold truncate text-white">{userEmail}</p>
              <button onClick={handleLogout} className="text-[10px] text-red-400 hover:text-red-300 font-semibold uppercase tracking-wider transition-colors mt-0.5">Fazer Logout</button>
            </div>
          </div>
        </div>
      </aside>

      {/* Overlay for mobile sidebar */}
      {mobileMenuOpen && (
        <div onClick={() => setMobileMenuOpen(false)} className="fixed inset-0 bg-black/50 z-30 md:hidden"></div>
      )}

      {/* Main Workspace Content */}
      <div className="flex-grow flex flex-col min-w-0">
        
        {/* Top Workspace Bar */}
        <header className="h-20 bg-white border-b border-slate-200 px-6 sm:px-8 hidden md:flex items-center justify-between">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Ecossistema OQFJF</span>
            <div className="flex items-center gap-2 mt-0.5">
              <span className="text-sm font-semibold text-slate-700">{theme.title} — {theme.subtitle}</span>
              <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">Painel Sincronizado</span>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 bg-slate-100 px-3 py-1.5 rounded-xl text-xs font-medium text-slate-600">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span>Moderação ativa</span>
            </div>
            <div className="h-6 w-px bg-slate-200"></div>
            <Link href="/" target="_blank" className="flex items-center gap-1.5 text-xs font-semibold transition-colors" style={{ color: theme.primary }}>
              <span className="material-symbols-outlined text-sm">open_in_new</span>
              <span>Visualizar Site</span>
            </Link>
          </div>
        </header>

        {/* Dynamic Content Workspace Container */}
        <main className="flex-grow p-6 sm:p-8 overflow-y-auto max-w-7xl w-full mx-auto">
          
          {/* TAB: Visão Geral (Dashboard) */}
          {activeTab === "dashboard" && (
            <section className="space-y-8 animate-fadeIn">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <h2 className="text-3xl font-slab uppercase tracking-tight text-marrom">Visão Geral</h2>
                  <p className="text-sm text-slate-500 mt-1">Acompanhe as métricas de participação e desempenho em tempo real.</p>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => showToastMsg("Dados atualizados!")} className="p-2.5 bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 rounded-xl transition-colors shadow-sm">
                    <span className="material-symbols-outlined text-lg block">refresh</span>
                  </button>
                  <button onClick={() => showToastMsg("Dados exportados com sucesso!")} className="flex items-center gap-2 py-2.5 px-4 text-white text-sm font-semibold rounded-xl transition-all shadow-md" style={{ backgroundColor: theme.primary }}>
                    <span className="material-symbols-outlined text-lg">download</span>
                    <span>Exportar Relatório</span>
                  </button>
                </div>
              </div>

              {/* Stats Grid Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="glass-card p-6 rounded-2xl relative overflow-hidden bg-white">
                  <div className="absolute top-0 left-0 w-1.5 h-full" style={{ backgroundColor: theme.primary }}></div>
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Total de Votos</span>
                      <h3 className="text-3xl font-bold font-slab text-marrom mt-1.5">{db.stats.total}</h3>
                      <p className="text-[11px] text-emerald-600 font-semibold mt-1 flex items-center gap-0.5">
                        <span className="material-symbols-outlined text-xs">trending_up</span>
                        <span>+14.2% esta semana</span>
                      </p>
                    </div>
                    <span className="material-symbols-outlined text-4xl" style={{ color: `${theme.primary}20` }}>how_to_vote</span>
                  </div>
                </div>

                <div className="glass-card p-6 rounded-2xl relative overflow-hidden bg-white">
                  <div className="absolute top-0 left-0 w-1.5 h-full bg-emerald-500"></div>
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Votos Auditados (Hoje)</span>
                      <h3 className="text-3xl font-bold font-slab text-marrom mt-1.5">{db.stats.today}</h3>
                      <p className="text-[11px] text-emerald-600 font-semibold mt-1 flex items-center gap-0.5">
                        <span className="material-symbols-outlined text-xs">done_all</span>
                        <span>98% válidos</span>
                      </p>
                    </div>
                    <span className="material-symbols-outlined text-emerald-500/20 text-4xl">check_circle</span>
                  </div>
                </div>

                <div className="glass-card p-6 rounded-2xl relative overflow-hidden bg-white">
                  <div className="absolute top-0 left-0 w-1.5 h-full bg-amber-500"></div>
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Participantes Ativos</span>
                      <h3 className="text-3xl font-bold font-slab text-marrom mt-1.5">{db.stats.active}</h3>
                      <p className="text-[11px] text-slate-500 mt-1">100% homologados</p>
                    </div>
                    <span className="material-symbols-outlined text-amber-500/20 text-4xl">storefront</span>
                  </div>
                </div>

                <div className="glass-card p-6 rounded-2xl relative overflow-hidden bg-white">
                  <div className="absolute top-0 left-0 w-1.5 h-full bg-purple-500"></div>
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Nota Média Geral</span>
                      <h3 className="text-3xl font-bold font-slab text-marrom mt-1.5">{db.stats.avg}</h3>
                      <p className="text-[11px] text-purple-600 font-semibold mt-1 flex items-center gap-0.5">
                        <span className="material-symbols-outlined text-xs">star</span>
                        <span>Alta aprovação</span>
                      </p>
                    </div>
                    <span className="material-symbols-outlined text-purple-500/20 text-4xl">grade</span>
                  </div>
                </div>
              </div>

              {/* Graphs & Leaderboard Row */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Voting Activity Graph */}
                <div className="glass-card p-6 rounded-2xl lg:col-span-2 space-y-6 bg-white">
                  <div className="flex justify-between items-center">
                    <div>
                      <h4 class="font-slab text-lg uppercase tracking-wide text-marrom">Atividade de Votação Recente</h4>
                      <p className="text-xs text-slate-400 mt-0.5">Distribuição do volume de votos nos últimos 5 dias.</p>
                    </div>
                    <span className="text-[10px] font-bold bg-slate-100 text-slate-600 px-2.5 py-1 rounded-md uppercase tracking-wider">Diário</span>
                  </div>

                  <div className="flex items-end justify-between h-48 pt-4 px-2 border-b border-slate-200">
                    <div className="flex flex-col items-center gap-2 w-12 group cursor-pointer">
                      <div className="w-full bg-slate-100 hover:bg-slate-200 rounded-t-lg h-24 transition-all relative flex flex-col justify-end">
                        <div className="rounded-t-lg h-12 w-full transition-all flex items-center justify-center" style={{ backgroundColor: `${theme.primary}80` }}></div>
                      </div>
                      <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wide">Seg</span>
                    </div>
                    <div className="flex flex-col items-center gap-2 w-12 group cursor-pointer">
                      <div className="w-full bg-slate-100 hover:bg-slate-200 rounded-t-lg h-32 transition-all relative flex flex-col justify-end">
                        <div className="rounded-t-lg h-20 w-full transition-all flex items-center justify-center" style={{ backgroundColor: `${theme.primary}80` }}></div>
                      </div>
                      <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wide">Ter</span>
                    </div>
                    <div className="flex flex-col items-center gap-2 w-12 group cursor-pointer">
                      <div className="w-full bg-slate-100 hover:bg-slate-200 rounded-t-lg h-36 transition-all relative flex flex-col justify-end">
                        <div className="rounded-t-lg h-24 w-full transition-all flex items-center justify-center" style={{ backgroundColor: `${theme.primary}80` }}></div>
                      </div>
                      <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wide">Qua</span>
                    </div>
                    <div className="flex flex-col items-center gap-2 w-12 group cursor-pointer">
                      <div className="w-full bg-slate-100 hover:bg-slate-200 rounded-t-lg h-44 transition-all relative flex flex-col justify-end">
                        <div className="rounded-t-lg h-38 w-full transition-all flex items-center justify-center" style={{ backgroundColor: `${theme.primary}80` }}></div>
                      </div>
                      <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wide">Qui</span>
                    </div>
                    <div className="flex flex-col items-center gap-2 w-12 group cursor-pointer">
                      <div className="w-full bg-slate-100 hover:bg-slate-200 rounded-t-lg h-48 transition-all relative flex flex-col justify-end">
                        <div className="rounded-t-lg h-42 w-full flex items-center justify-center animate-pulse" style={{ backgroundColor: theme.primary }}></div>
                      </div>
                      <span className="text-[11px] font-bold uppercase tracking-wide" style={{ color: theme.primary }}>Hoje</span>
                    </div>
                  </div>
                </div>

                {/* Leaderboard Preview */}
                <div className="glass-card p-6 rounded-2xl space-y-6 bg-white">
                  <div>
                    <h4 class="font-slab text-lg uppercase tracking-wide text-marrom">Top Liderança</h4>
                    <p className="text-xs text-slate-400 mt-0.5">Os 3 estabelecimentos mais votados até o momento.</p>
                  </div>

                  <div className="space-y-4">
                    {db.establishments.slice(0, 3).map((est, index) => (
                      <div key={est.id} className="flex justify-between items-center py-2 border-b border-slate-100 last:border-0">
                        <div className="flex items-center gap-3">
                          <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-white ${index === 0 ? 'bg-amber-400' : index === 1 ? 'bg-slate-300' : 'bg-amber-700'}`}>
                            {index + 1}
                          </span>
                          <div>
                            <p className="text-xs font-semibold text-marrom">{est.name}</p>
                            <p className="text-[10px] text-slate-400 truncate max-w-[150px]">{est.desc}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-xs font-bold text-marrom">{est.score.toFixed(1)} / 5.0</p>
                          <p className="text-[10px] text-slate-400">{est.votes} votos</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* TAB: Estabelecimentos */}
          {activeTab === "establishments" && (
            <section className="space-y-8 animate-fadeIn">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <h2 className="text-3xl font-slab uppercase tracking-tight text-marrom">Estabelecimentos Participantes</h2>
                  <p className="text-sm text-slate-500 mt-1">Adicione, edite ou desative os participantes cadastrados no concurso.</p>
                </div>
                <button onClick={openAddModal} className="flex items-center gap-2 py-2.5 px-4 text-white text-sm font-semibold rounded-xl transition-all shadow-md" style={{ backgroundColor: theme.primary }}>
                  <span className="material-symbols-outlined text-lg">add</span>
                  <span>Novo Estabelecimento</span>
                </button>
              </div>

              {/* Filters */}
              <div className="glass-card p-4 rounded-2xl flex flex-col sm:flex-row gap-4 items-center justify-between bg-white">
                <div className="relative w-full sm:max-w-xs">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-lg">search</span>
                  <input
                    type="text"
                    placeholder="Buscar estabelecimento..."
                    value={estSearch}
                    onChange={(e) => setEstSearch(e.target.value)}
                    className="w-full pl-9 pr-4 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:border-transparent"
                    style={{ focusRing: theme.focusRing }}
                  />
                </div>
                <div className="flex items-center gap-3 w-full sm:w-auto">
                  <select
                    value={estStatusFilter}
                    onChange={(e) => setEstStatusFilter(e.target.value)}
                    className="w-full sm:w-40 border border-slate-200 rounded-xl text-sm py-2 px-3 focus:outline-none focus:ring-2"
                  >
                    <option value="all">Todos os Status</option>
                    <option value="Ativo">Ativo</option>
                    <option value="Inativo">Inativo</option>
                  </select>
                </div>
              </div>

              {/* Table */}
              <div className="glass-card rounded-2xl overflow-hidden bg-white">
                <div className="overflow-x-auto custom-scrollbar">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-50 text-[10px] font-bold uppercase tracking-wider text-slate-400 border-b border-slate-100">
                        <th className="py-4 px-6">Estabelecimento</th>
                        <th className="py-4 px-6">Categoria/Destaque</th>
                        <th className="py-4 px-6">Média</th>
                        <th className="py-4 px-6">Votos</th>
                        <th className="py-4 px-6">Status</th>
                        <th className="py-4 px-6 text-right">Ações</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-sm">
                      {filteredEsts.map(est => (
                        <tr key={est.id} className="hover:bg-slate-50/60 transition-colors">
                          <td className="py-4 px-6 font-semibold text-slate-800">
                            <div>
                              <p className="text-sm font-semibold text-marrom">{est.name}</p>
                              <p className="text-[10px] text-slate-400 font-normal">{est.address}</p>
                            </div>
                          </td>
                          <td className="py-4 px-6 text-slate-600">{est.desc}</td>
                          <td className="py-4 px-6 font-bold text-slate-800">{est.score.toFixed(1)}</td>
                          <td className="py-4 px-6 text-slate-500">{est.votes}</td>
                          <td className="py-4 px-6">
                            <span className={`text-[11px] font-semibold border px-2 py-0.5 rounded-full ${est.status === "Ativo" ? "bg-green-50 text-green-700 border-green-200" : "bg-slate-100 text-slate-500 border-slate-200"}`}>{est.status}</span>
                          </td>
                          <td className="py-4 px-6 text-right space-x-1 whitespace-nowrap">
                            <button onClick={() => openEditModal(est)} className="p-1.5 hover:bg-slate-100 text-slate-500 rounded-lg transition-colors" title="Editar">
                              <span className="material-symbols-outlined text-lg block">edit</span>
                            </button>
                            <button onClick={() => handleToggleEstStatus(est.id)} className="p-1.5 hover:bg-slate-100 text-slate-500 rounded-lg transition-colors" title="Alternar status">
                              <span className="material-symbols-outlined text-lg block">{est.status === 'Ativo' ? 'visibility_off' : 'visibility'}</span>
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </section>
          )}

          {/* TAB: Auditoria de Votos */}
          {activeTab === "votes" && (
            <section className="space-y-8 animate-fadeIn">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <h2 className="text-3xl font-slab uppercase tracking-tight text-marrom">Auditoria & Moderação</h2>
                  <p className="text-sm text-slate-500 mt-1">Monitore e valide a legitimidade de cada voto submetido pelo público.</p>
                </div>
                <button onClick={handleApproveAllSuspicious} className="flex items-center gap-1.5 py-2 px-3 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 rounded-xl text-xs font-semibold transition-colors border border-emerald-200">
                  <span className="material-symbols-outlined text-base">done_all</span>
                  <span>Aprovar Suspeitos</span>
                </button>
              </div>

              {/* Audit Stats */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div className="bg-emerald-50/50 border border-emerald-100 p-5 rounded-2xl">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700">Votos Válidos</span>
                  <p className="text-2xl font-bold font-slab text-emerald-800 mt-1">{db.stats.total}</p>
                </div>
                <div className="bg-amber-50/50 border border-amber-100 p-5 rounded-2xl">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-amber-700">Suspeitos (Revisão)</span>
                  <p className="text-2xl font-bold font-slab text-amber-800 mt-1">{suspiciousVotesCount}</p>
                </div>
                <div className="bg-red-50/50 border border-red-100 p-5 rounded-2xl">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-red-700">Rejeitados/Fraudes</span>
                  <p className="text-2xl font-bold font-slab text-red-800 mt-1">{rejectedVotesCount}</p>
                </div>
              </div>

              {/* Table */}
              <div className="glass-card rounded-2xl overflow-hidden bg-white">
                <div className="overflow-x-auto custom-scrollbar">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-50 text-[10px] font-bold uppercase tracking-wider text-slate-400 border-b border-slate-100">
                        <th className="py-4 px-6">Data/Hora</th>
                        <th className="py-4 px-6">Eleitor (IP/Dispositivo)</th>
                        <th className="py-4 px-6">Candidato Votado</th>
                        <th className="py-4 px-6">Notas dadas</th>
                        <th className="py-4 px-6">Status do Voto</th>
                        <th className="py-4 px-6 text-right">Ações</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-sm">
                      {db.votes.map(vote => (
                        <tr key={vote.id} className="hover:bg-slate-50/60 transition-colors">
                          <td className="py-4 px-6 text-slate-500 text-xs">{vote.time}</td>
                          <td className="py-4 px-6">
                            <div className="text-xs">
                              <p className="font-semibold text-slate-700">{vote.user}</p>
                            </div>
                          </td>
                          <td className="py-4 px-6 text-slate-800 font-semibold text-xs">{vote.candidate}</td>
                          <td className="py-4 px-6 text-slate-500 text-xs font-mono">{vote.ratings}</td>
                          <td className="py-4 px-6">
                            <span className={`text-[11px] font-semibold border px-2 py-0.5 rounded-full ${vote.status === "Aprovado" ? "bg-green-50 text-green-700 border-green-200" : vote.status === "Suspeito" ? "bg-amber-50 text-amber-700 border-amber-200 animate-pulse" : "bg-red-50 text-red-700 border-red-200"}`}>{vote.status}</span>
                          </td>
                          <td className="py-4 px-6 text-right space-x-1 whitespace-nowrap">
                            <button onClick={() => handleModerateVote(vote.id, 'Aprovado')} className="p-1.5 hover:bg-emerald-50 text-slate-400 hover:text-emerald-600 rounded-lg transition-colors" title="Aprovar">
                              <span className="material-symbols-outlined text-lg block">check</span>
                            </button>
                            <button onClick={() => handleModerateVote(vote.id, 'Rejeitado')} className="p-1.5 hover:bg-red-50 text-slate-400 hover:text-red-600 rounded-lg transition-colors" title="Bloquear / Rejeitar">
                              <span className="material-symbols-outlined text-lg block">block</span>
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </section>
          )}

          {/* TAB: Configurações */}
          {activeTab === "settings" && (
            <section className="space-y-8 animate-fadeIn">
              <div>
                <h2 className="text-3xl font-slab uppercase tracking-tight text-marrom">Configurações do Concurso</h2>
                <p className="text-sm text-slate-500 mt-1">Ajuste os parâmetros operacionais, prazos e regras do concurso atual.</p>
              </div>

              <div className="glass-card p-6 sm:p-8 rounded-2xl max-w-2xl bg-white">
                <form onSubmit={(e) => { e.preventDefault(); showToastMsg("Configurações salvas!"); }} className="space-y-6">
                  <h3 className="text-lg font-semibold border-b border-slate-100 pb-3">Parâmetros do {theme.title}</h3>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">Data de Início</label>
                      <input
                        type="date"
                        value={settings.startDate}
                        onChange={(e) => setSettings({ ...settings, startDate: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 px-4 text-sm focus:outline-none focus:ring-2"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">Data de Término</label>
                      <input
                        type="date"
                        value={settings.endDate}
                        onChange={(e) => setSettings({ ...settings, endDate: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 px-4 text-sm focus:outline-none focus:ring-2"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">Método de Validação de Votos</label>
                    <select
                      value={settings.validationMethod}
                      onChange={(e) => setSettings({ ...settings, validationMethod: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 px-4 text-sm focus:outline-none focus:ring-2"
                    >
                      <option value="ip_phone">Verificação por IP + Número de WhatsApp (SMS)</option>
                      <option value="google">Autenticação com Google Account</option>
                      <option value="simple">Apenas Restrição de IP local</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">Limite de Votos (Por IP/Dia)</label>
                      <input
                        type="number"
                        min="1"
                        value={settings.voteLimit}
                        onChange={(e) => setSettings({ ...settings, voteLimit: parseInt(e.target.value) })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 px-4 text-sm focus:outline-none focus:ring-2"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">Status do Concurso</label>
                      <select
                        value={settings.status}
                        onChange={(e) => setSettings({ ...settings, status: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 px-4 text-sm focus:outline-none focus:ring-2"
                      >
                        <option value="active">Ativo (Permitir votações públicas)</option>
                        <option value="disabled">Pausado temporariamente</option>
                        <option value="closed">Concluído (Bloquear e exibir resultados)</option>
                      </select>
                    </div>
                  </div>

                  <div className="flex justify-end gap-3 border-t border-slate-100 pt-6">
                    <button type="button" onClick={() => setActiveTab("dashboard")} className="py-2.5 px-5 border border-slate-200 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-colors">Cancelar</button>
                    <button type="submit" className="py-2.5 px-6 text-white text-sm font-semibold rounded-xl transition-all shadow-md" style={{ backgroundColor: theme.primary }}>Salvar Alterações</button>
                  </div>
                </form>
              </div>
            </section>
          )}

        </main>
      </div>

      {/* Modal Form: Add/Edit Establishment */}
      {modalOpen && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl w-full max-w-lg shadow-2xl relative overflow-hidden animate-fadeIn max-h-[90vh] flex flex-col">
            <div className="absolute top-0 left-0 w-full h-1.5" style={{ backgroundColor: theme.primary }}></div>
            
            <div className="p-6 border-b border-slate-100 flex justify-between items-center">
              <h3 className="text-xl font-slab uppercase tracking-wide text-marrom">{modalData.id ? "Editar Estabelecimento" : "Novo Estabelecimento"}</h3>
              <button onClick={() => setModalOpen(false)} className="text-slate-400 hover:text-marrom">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <form onSubmit={handleModalSubmit} className="p-6 space-y-5 overflow-y-auto custom-scrollbar flex-grow">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">Nome do Estabelecimento</label>
                <input
                  type="text"
                  required
                  value={modalData.name}
                  onChange={(e) => setModalData({ ...modalData, name: e.target.value })}
                  placeholder="Ex: Café do Lado"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-sm focus:outline-none focus:ring-2"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">{theme.descLabel}</label>
                <input
                  type="text"
                  required
                  value={modalData.desc}
                  onChange={(e) => setModalData({ ...modalData, desc: e.target.value })}
                  placeholder={theme.descPlaceholder}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-sm focus:outline-none focus:ring-2"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">Telefone/WhatsApp</label>
                  <input
                    type="text"
                    value={modalData.phone}
                    onChange={(e) => setModalData({ ...modalData, phone: e.target.value })}
                    placeholder="(32) 99999-9999"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-sm focus:outline-none focus:ring-2"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">Status Inicial</label>
                  <select
                    value={modalData.status}
                    onChange={(e) => setModalData({ ...modalData, status: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-sm focus:outline-none focus:ring-2"
                  >
                    <option value="Ativo">Ativo</option>
                    <option value="Inativo">Inativo</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">Endereço Completo</label>
                <input
                  type="text"
                  value={modalData.address}
                  onChange={(e) => setModalData({ ...modalData, address: e.target.value })}
                  placeholder="Rua São Mateus, 120 - São Mateus"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-sm focus:outline-none focus:ring-2"
                />
              </div>

              <div className="flex justify-end gap-3 border-t border-slate-100 pt-5">
                <button type="button" onClick={() => setModalOpen(false)} className="py-2 px-4 border border-slate-200 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-50 transition-colors">Cancelar</button>
                <button type="submit" className="py-2 px-5 text-white text-xs font-semibold rounded-xl transition-all shadow-md" style={{ backgroundColor: theme.primary }}>Salvar</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toast.show && (
        <div className="fixed bottom-6 right-6 z-50 glass-card bg-slate-900 border-slate-800 text-white rounded-xl py-3 px-5 shadow-2xl flex items-center gap-3 toast-enter">
          <span className="material-symbols-outlined text-emerald-400 text-xl">check_circle</span>
          <span className="text-sm font-semibold tracking-wide">{toast.text}</span>
        </div>
      )}

    </div>
  );
}

export default function AdminDashboard() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center font-bold text-slate-500">Carregando painel...</div>}>
      <DashboardContent />
    </Suspense>
  );
}
