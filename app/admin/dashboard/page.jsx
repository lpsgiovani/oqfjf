"use client";

import React, { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';

// Mock Database definition with enhanced fields for Branches (Filiais), Criteria, and Instagram
const MOCK_DATABASE = {
  pedecacau: {
    establishments: [
      {
        id: 1,
        name: "Maria Cacau",
        instagram: "@mariacacau",
        dishName: "Grand Gateau",
        desc: "Grand Gateau de Cacau Belga com morangos e sorvete",
        score: 4.9,
        scoresByCriteria: { "Sabor": 4.9, "Apresentação": 4.9, "Atendimento": 4.9 },
        votes: 940,
        status: "Ativo",
        phone: "(32) 99888-1111",
        branches: [
          { address: "R. Manoel Bernardino, 22 - Passos", hours: "14h às 22h" },
          { address: "Av. Rio Branco, 2500 - Centro", hours: "10h às 19h" }
        ]
      },
      {
        id: 2,
        name: "Doce Arte",
        instagram: "@doceartejf",
        dishName: "Torta Suprema",
        desc: "Torta Suprema de Chocolate e Pistache",
        score: 4.8,
        scoresByCriteria: { "Sabor": 4.7, "Apresentação": 4.9, "Atendimento": 4.8 },
        votes: 890,
        status: "Ativo",
        phone: "(32) 99111-2222",
        branches: [
          { address: "Av. Rio Branco, 2500 - Centro", hours: "11h às 20h" }
        ]
      },
      {
        id: 3,
        name: "ChocoLover",
        instagram: "@chocolover_jf",
        dishName: "Taça Ganache",
        desc: "Taça de Ganache com Waffles crocantes",
        score: 4.7,
        scoresByCriteria: { "Sabor": 4.8, "Apresentação": 4.6, "Atendimento": 4.7 },
        votes: 852,
        status: "Ativo",
        phone: "(32) 99222-3333",
        branches: [
          { address: "R. Morais e Castro, 105 - Alto dos Passos", hours: "13h às 22h" }
        ]
      },
      {
        id: 4,
        name: "Café du Centre",
        instagram: "@cafeducentrejf",
        dishName: "Croissant de Cacau",
        desc: "Croissant de Cacau com Amêndoas fatiadas",
        score: 4.5,
        scoresByCriteria: { "Sabor": 4.5, "Apresentação": 4.7, "Atendimento": 4.3 },
        votes: 610,
        status: "Ativo",
        phone: "(32) 98888-4444",
        branches: [
          { address: "R. Halfeld, 782 - Centro", hours: "09h às 19h" }
        ]
      },
      {
        id: 5,
        name: "Cacau & Cia",
        instagram: "@cacacia_jf",
        dishName: "Brownie Cremoso",
        desc: "Brownie Cremoso com Doce de Leite caseiro",
        score: 4.2,
        scoresByCriteria: { "Sabor": 4.1, "Apresentação": 4.2, "Atendimento": 4.3 },
        votes: 412,
        status: "Inativo",
        phone: "(32) 98777-5555",
        branches: [
          { address: "R. São Mateus, 620 - São Mateus", hours: "12h às 20h" }
        ]
      }
    ],
    votes: [
      { id: 101, time: "02/07/2026 10:31", user: "187.64.2.110 (User-Agent Chrome)", candidate: "Maria Cacau", ratings: "Sabor: 5.0 | Apres: 5.0 | Atend: 5.0", status: "Aprovado" },
      { id: 102, time: "02/07/2026 10:29", user: "201.24.50.8 (User-Agent Safari)", candidate: "Doce Arte", ratings: "Sabor: 4.5 | Apres: 5.0 | Atend: 5.0", status: "Aprovado" },
      { id: 103, time: "02/07/2026 10:25", user: "187.64.2.110 (Votos Duplicados)", candidate: "Maria Cacau", ratings: "Sabor: 5.0 | Apres: 5.0 | Atend: 5.0", status: "Suspeito" },
      { id: 104, time: "02/07/2026 10:22", user: "45.160.8.2 (Robô Automático)", candidate: "ChocoLover", ratings: "Sabor: 1.0 | Apres: 1.0 | Atend: 1.0", status: "Suspeito" },
      { id: 105, time: "02/07/2026 09:58", user: "179.182.4.9 (User-Agent Firefox)", candidate: "Café du Centre", ratings: "Sabor: 4.0 | Apres: 5.0 | Atend: 4.0", status: "Aprovado" }
    ],
    stats: { total: "8.492", today: "342", active: "26", avg: "4.7" }
  },
  massamassa: {
    establishments: [
      {
        id: 1,
        name: "Forno D'Oro",
        instagram: "@fornodoro_jf",
        dishName: "Pizza Margherita",
        desc: "Pizza Margherita tradicional com borda recheada",
        score: 4.9,
        scoresByCriteria: { "Massa": 5.0, "Recheio": 4.9, "Atendimento": 4.8 },
        votes: 1240,
        status: "Ativo",
        phone: "(32) 99888-0000",
        branches: [
          { address: "Av. Presidente Itamar Franco, 3000 - Cascatinha", hours: "18h às 23h30" }
        ]
      },
      {
        id: 2,
        name: "Pizzaria da Serra",
        instagram: "@pizzariadaserrajf",
        dishName: "Calabresa Artesanal",
        desc: "Pizza Calabresa Artesanal Defumada",
        score: 4.7,
        scoresByCriteria: { "Massa": 4.6, "Recheio": 4.8, "Atendimento": 4.7 },
        votes: 1120,
        status: "Ativo",
        phone: "(32) 99111-9999",
        branches: [
          { address: "R. São Mateus, 800 - São Mateus", hours: "18h às 23h" }
        ]
      },
      {
        id: 3,
        name: "Napoli Mia",
        instagram: "@napolimia_jf",
        dishName: "Quatro Queijos Trufada",
        desc: "Pizza de Quatro Queijos com Mel de Trufa",
        score: 4.6,
        scoresByCriteria: { "Massa": 4.5, "Recheio": 4.7, "Atendimento": 4.6 },
        votes: 980,
        status: "Ativo",
        phone: "(32) 99222-8888",
        branches: [
          { address: "Av. Deusdedit Salgado, 1200 - Teixeiras", hours: "18h30 às 23h30" }
        ]
      }
    ],
    votes: [
      { id: 201, time: "02/07/2026 10:30", user: "187.64.2.112", candidate: "Forno D'Oro", ratings: "Massa: 5.0 | Recheio: 5.0 | Atend: 5.0", status: "Aprovado" },
      { id: 202, time: "02/07/2026 10:15", user: "201.24.50.9", candidate: "Pizzaria da Serra", ratings: "Massa: 4.5 | Recheio: 4.5 | Atend: 5.0", status: "Aprovado" },
      { id: 203, time: "02/07/2026 09:12", user: "187.64.2.112 (Limite Excedido)", candidate: "Forno D'Oro", ratings: "Massa: 5.0 | Recheio: 5.0 | Atend: 5.0", status: "Suspeito" }
    ],
    stats: { total: "12.104", today: "512", active: "18", avg: "4.6" }
  },
  pedecafe: {
    establishments: [
      {
        id: 1,
        name: "Café com Amor",
        instagram: "@cafecomamor_jf",
        dishName: "Espresso Citrus",
        desc: "Espresso Descafeinado com Raspas de Laranja",
        score: 4.8,
        scoresByCriteria: { "Café": 4.9, "Atendimento": 4.7, "Ambiente": 4.8 },
        votes: 310,
        status: "Ativo",
        phone: "(32) 99122-3344",
        branches: [
          { address: "R. Halfeld, 400 - Centro", hours: "08h às 19h" }
        ]
      },
      {
        id: 2,
        name: "Grão Santo",
        instagram: "@graosanto_jf",
        dishName: "V60 Microlote",
        desc: "V60 Microlote Especial Notas Florais",
        score: 4.6,
        scoresByCriteria: { "Café": 4.5, "Atendimento": 4.7, "Ambiente": 4.6 },
        votes: 290,
        status: "Ativo",
        phone: "(32) 99344-5566",
        branches: [
          { address: "R. São Mateus, 321 - São Mateus", hours: "09h às 20h" }
        ]
      }
    ],
    votes: [
      { id: 301, time: "02/07/2026 10:40", user: "187.64.2.115", candidate: "Café com Amor", ratings: "Café: 5.0 | Atend: 5.0 | Amb: 5.0", status: "Aprovado" }
    ],
    stats: { total: "600", today: "42", active: "12", avg: "4.7" }
  }
};

const THEMES = {
  pedecacau: {
    title: "Pé de Cacau",
    subtitle: "Concurso de Sobremesas",
    icon: "cookie",
    primary: "#f48c25", // matching brand
    criteria: ["Sabor", "Apresentação", "Atendimento"],
    logo: "/assets/concursos/logo_pedecacau.svg",
    logoClass: "dark:invert"
  },
  massamassa: {
    title: "Massa a Massa",
    subtitle: "Concurso de Pizzarias",
    icon: "local_pizza",
    primary: "#dc2626",
    criteria: ["Massa", "Recheio", "Atendimento"],
    logo: "/assets/concursos/logo_massamassa.svg",
    logoClass: "dark:invert"
  },
  pedecafe: {
    title: "Pé de Café",
    subtitle: "Concurso de Cafeterias",
    icon: "coffee",
    primary: "#b45309",
    criteria: ["Café", "Atendimento", "Ambiente"],
    logoLight: "/assets/concursos/Logotipo_pedecafe_azul.png",
    logoDark: "/assets/concursos/logo_pedecafe.png"
  }
};

function DashboardContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const contest = searchParams.get('contest') || 'pedecacau';
  const theme = THEMES[contest] || THEMES.pedecacau;

  const [activeTab, setActiveTab] = useState("dashboard");
  const [db, setDb] = useState(null);
  const [userEmail, setUserEmail] = useState("admin@oqfjf.com");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isDark, setIsDark] = useState(true);

  const logoSrc = theme.logoLight && !isDark ? theme.logoLight : (theme.logoDark || theme.logo);
  const logoClass = theme.logoLight && !isDark ? "" : (theme.logoClass || "");
  const [expandedEstId, setExpandedEstId] = useState(null);
  const [expandedCrudEstId, setExpandedCrudEstId] = useState(null);
  const [expandedInviteId, setExpandedInviteId] = useState(null);
  const [expandedReviewId, setExpandedReviewId] = useState(null);

  // Search filter for physical places
  const [placeSearch, setPlaceSearch] = useState("");

  // Review modal state
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [reviewParticipantData, setReviewParticipantData] = useState(null);

  // Magic Link Invitation States
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [inviteContactName, setInviteContactName] = useState("");
  const [inviteCompanyName, setInviteCompanyName] = useState("");
  const [inviteWhatsapp, setInviteWhatsapp] = useState("");
  const [inviteEmail, setInviteEmail] = useState("");
  const [invitePlaceId, setInvitePlaceId] = useState("");
  const [inviteDeadline, setInviteDeadline] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 7);
    return d.toISOString().split('T')[0];
  });
  const [generatedInviteLink, setGeneratedInviteLink] = useState("");
  const [generatedInviteMsg, setGeneratedInviteMsg] = useState("");

  // Helper: update in-memory state AND persist to localStorage atomically
  const updateDb = (newContestDb) => {
    setDb(newContestDb);
    try {
      const saved = localStorage.getItem('oqfjf_db');
      const fullDb = saved ? JSON.parse(saved) : {};
      fullDb[contest] = newContestDb;
      localStorage.setItem('oqfjf_db', JSON.stringify(fullDb));
    } catch (e) { /* ignore */ }
  };

  // Sync db with localStorage
  useEffect(() => {
    // Build the complete mock data with participants, places and invites derived from establishments
    const buildFresh = () => {
      const fresh = JSON.parse(JSON.stringify(MOCK_DATABASE));
      Object.keys(fresh).forEach(key => {
        const ests = fresh[key].establishments || [];
        fresh[key].participants = ests.map(est => ({
          id: est.id, placeId: est.id, name: est.name, dishName: est.dishName,
          desc: est.desc, instagram: est.instagram, phone: est.phone,
          score: est.score, scoresByCriteria: est.scoresByCriteria,
          votes: est.votes, status: "Aprovado", branches: est.branches || []
        }));
        fresh[key].places = ests.map(est => ({
          id: est.id,
          name: est.name,
          instagram: est.instagram || "",
          phone: est.phone || "",
          active: true,
          branches: est.branches || []
        }));
        fresh[key].invites = [];
      });
      return fresh;
    };

    let fullDb;
    try {
      const saved = localStorage.getItem('oqfjf_db');
      fullDb = saved ? JSON.parse(saved) : buildFresh();
    } catch (e) {
      fullDb = buildFresh();
    }

    // For each contest, ensure mock data is present. Never erase user data.
    const mockFull = buildFresh();
    Object.keys(mockFull).forEach(key => {
      if (!fullDb[key]) {
        fullDb[key] = mockFull[key];
        return;
      }
      // If establishments or participants are missing/empty, fill from mock
      if (!fullDb[key].establishments || fullDb[key].establishments.length === 0) {
        fullDb[key].establishments = mockFull[key].establishments;
      }
      if (!fullDb[key].participants || fullDb[key].participants.length === 0) {
        fullDb[key].participants = mockFull[key].participants;
      }
      if (!fullDb[key].places || fullDb[key].places.length === 0) {
        fullDb[key].places = mockFull[key].places;
      }
      if (!fullDb[key].votes || fullDb[key].votes.length === 0) {
        fullDb[key].votes = mockFull[key].votes;
      }
      if (!fullDb[key].stats) {
        fullDb[key].stats = mockFull[key].stats;
      }
      // invites: keep ALL user invites as-is (never overwrite)
      if (!fullDb[key].invites) {
        fullDb[key].invites = [];
      }
    });

    localStorage.setItem('oqfjf_db', JSON.stringify(fullDb));
    setDb(fullDb[contest]);
  }, [contest]);

  // Search & Filters
  const [estSearch, setEstSearch] = useState("");
  const [estStatusFilter, setEstStatusFilter] = useState("all");

  // Modal State for CRUD
  const [modalOpen, setModalOpen] = useState(false);
  const [modalData, setModalData] = useState({
    id: "",
    name: "",
    instagram: "",
    dishName: "",
    desc: "",
    phone: "",
    status: "Ativo",
    branches: [{ address: "", hours: "" }]
  });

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
    // Auth Check
    try {
      if (localStorage.getItem('admin_logged_in') !== 'true') {
        router.push('/admin/login');
      } else {
        setUserEmail(localStorage.getItem('admin_user') || 'admin@oqfjf.com');
      }
    } catch (err) {
      console.error("Erro ao verificar login no localStorage, redirecionando:", err);
      router.push('/admin/login');
    }

    // Load Theme Preference
    try {
      const savedTheme = localStorage.getItem('admin_theme');
      if (savedTheme) {
        setIsDark(savedTheme === 'dark');
      }
    } catch (err) {
      console.warn("Não foi possível carregar a preferência de tema:", err);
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

  const toggleTheme = () => {
    const nextTheme = !isDark;
    setIsDark(nextTheme);
    localStorage.setItem('admin_theme', nextTheme ? 'dark' : 'light');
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

  const [modalType, setModalType] = useState("place"); // "place" | "participant"

  // Toggle place/participant active status
  const handleToggleEstStatus = (id, type = "place") => {
    if (type === "place") {
      const updated = (db.places || []).map(pl => {
        if (pl.id === id) {
          const nextActive = !pl.active;
          showToastMsg(`Status alterado para ${nextActive ? "Ativo" : "Inativo"}!`);
          return { ...pl, active: nextActive };
        }
        return pl;
      });
      updateDb({ ...db, places: updated });
    } else {
      const updated = (db.participants || []).map(p => {
        if (p.id === id) {
          const nextStatus = p.status === "Aprovado" ? "Inativo" : "Aprovado";
          showToastMsg(`Status alterado para ${nextStatus}!`);
          return { ...p, status: nextStatus };
        }
        return p;
      });
      updateDb({ ...db, participants: updated });
    }
  };

  // Modal Submit (CRUD)
  const handleModalSubmit = (e) => {
    e.preventDefault();
    if (modalType === "place") {
      if (modalData.id) {
        // Edit place
        const updated = (db.places || []).map(pl => pl.id === modalData.id ? {
          ...pl,
          name: modalData.name,
          instagram: modalData.instagram,
          phone: modalData.phone,
          active: modalData.status === "Ativo",
          branches: modalData.branches
        } : pl);
        updateDb({ ...db, places: updated });
        showToastMsg("Estabelecimento atualizado com sucesso!");
      } else {
        // Add place
        const newId = (db.places || []).length ? Math.max(...(db.places || []).map(p => p.id)) + 1 : Date.now();
        const newPlace = {
          id: newId,
          name: modalData.name,
          instagram: modalData.instagram,
          phone: modalData.phone,
          active: modalData.status === "Ativo",
          branches: modalData.branches
        };
        updateDb({ ...db, places: [...(db.places || []), newPlace] });
        showToastMsg("Estabelecimento cadastrado!");
      }
    } else {
      // Participant CRUD
      if (modalData.id) {
        // Edit participant
        const updated = (db.participants || []).map(p => p.id === modalData.id ? {
          ...p,
          name: modalData.name,
          dishName: modalData.dishName,
          desc: modalData.desc,
          instagram: modalData.instagram,
          phone: modalData.phone,
          status: modalData.status,
          branches: modalData.branches
        } : p);
        updateDb({ ...db, participants: updated });
        showToastMsg("Participante atualizado com sucesso!");
      } else {
        // Add participant manually
        const newId = (db.participants || []).length ? Math.max(...(db.participants || []).map(p => p.id)) + 1 : Date.now();
        const scoresByCriteria = {};
        theme.criteria.forEach(crit => {
          scoresByCriteria[crit] = 0.0;
        });
        const newPart = {
          id: newId,
          placeId: modalData.placeId || Date.now(),
          name: modalData.name,
          dishName: modalData.dishName,
          desc: modalData.desc,
          instagram: modalData.instagram,
          phone: modalData.phone,
          score: 0.0,
          scoresByCriteria,
          votes: 0,
          status: modalData.status || "Aprovado",
          branches: modalData.branches
        };
        updateDb({ ...db, participants: [...(db.participants || []), newPart] });
        showToastMsg("Participante cadastrado com sucesso!");
      }
    }
    setModalOpen(false);
  };

  const openEditModal = (item, type = "place") => {
    setModalType(type);
    if (type === "place") {
      setModalData({
        id: item.id,
        name: item.name,
        instagram: item.instagram || "",
        dishName: "",
        desc: "",
        phone: item.phone || "",
        status: item.active ? "Ativo" : "Inativo",
        branches: item.branches && item.branches.length > 0 ? item.branches : [{ address: "", hours: "" }]
      });
    } else {
      setModalData({
        id: item.id,
        placeId: item.placeId,
        name: item.name,
        instagram: item.instagram || "",
        dishName: item.dishName || "",
        desc: item.desc || "",
        phone: item.phone || "",
        status: item.status || "Aprovado",
        branches: item.branches && item.branches.length > 0 ? item.branches : [{ address: "", hours: "" }]
      });
    }
    setModalOpen(true);
  };

  const openAddModal = (type = "place") => {
    setModalType(type);
    setModalData({
      id: "",
      name: "",
      instagram: "",
      dishName: "",
      desc: "",
      phone: "",
      status: "Ativo",
      branches: [{ address: "", hours: "" }]
    });
    setModalOpen(true);
  };

  const handleDeletePlace = (id) => {
    if (!confirm("Tem certeza que deseja excluir este estabelecimento da base permanente? Isso não pode ser desfeito.")) return;
    const updated = (db.places || []).filter(pl => pl.id !== id);
    updateDb({ ...db, places: updated });
    showToastMsg("Estabelecimento excluído com sucesso!");
  };

  const handleDeleteParticipant = (id) => {
    if (!confirm("Tem certeza que deseja remover este participante do concurso?")) return;
    const updated = (db.participants || []).filter(p => p.id !== id);
    updateDb({ ...db, participants: updated });
    showToastMsg("Participante removido do concurso!");
  };

  // Branch CRUD helper actions
  const handleAddBranchField = () => {
    setModalData({
      ...modalData,
      branches: [...modalData.branches, { address: "", hours: "" }]
    });
  };

  const handleRemoveBranchField = (index) => {
    const updated = modalData.branches.filter((_, i) => i !== index);
    setModalData({
      ...modalData,
      branches: updated
    });
  };

  const handleUpdateBranchField = (index, field, value) => {
    const updated = modalData.branches.map((b, i) => i === index ? { ...b, [field]: value } : b);
    setModalData({
      ...modalData,
      branches: updated
    });
  };

  if (!db) {
    return (
      <div className="min-h-screen flex items-center justify-center font-bold text-slate-500 bg-background-light dark:bg-ink">
        <span className="material-symbols-outlined text-4xl text-primary animate-spin mr-2">sync</span>
        Carregando painel...
      </div>
    );
  }

  // Filter places (physical establishments)
  const filteredPlaces = (db.places || []).filter(place => {
    const matchesSearch = place.name.toLowerCase().includes(placeSearch.toLowerCase()) ||
      (place.instagram && place.instagram.toLowerCase().includes(placeSearch.toLowerCase())) ||
      (place.phone && place.phone.toLowerCase().includes(placeSearch.toLowerCase()));
    return matchesSearch;
  });

  // Filter participants (active contest entries)
  const filteredParticipants = (db.participants || []).filter(part => {
    const matchesSearch = part.name.toLowerCase().includes(estSearch.toLowerCase()) ||
      (part.dishName && part.dishName.toLowerCase().includes(estSearch.toLowerCase())) ||
      (part.desc && part.desc.toLowerCase().includes(estSearch.toLowerCase()));
    const matchesStatus = estStatusFilter === "all" || part.status === estStatusFilter;
    return matchesSearch && matchesStatus;
  });

  // Filter establishments (legacy fallback)
  const filteredEsts = (db.participants || db.establishments || []).filter(est => {
    const matchesSearch = est.name.toLowerCase().includes(estSearch.toLowerCase()) ||
      (est.dishName && est.dishName.toLowerCase().includes(estSearch.toLowerCase())) ||
      (est.desc && est.desc.toLowerCase().includes(estSearch.toLowerCase()));
    const matchesStatus = estStatusFilter === "all" || est.status === estStatusFilter;
    return matchesSearch && matchesStatus;
  });

  // Sort approved establishments by score (Ranking)
  const rankedEsts = [...(db.participants || db.establishments || [])]
    .filter(est => est.status === "Aprovado" || est.status === "Ativo")
    .sort((a, b) => b.score - a.score);

  // Stats derived
  const suspiciousVotesCount = db.votes.filter(v => v.status === "Suspeito").length;
  const rejectedVotesCount = db.votes.filter(v => v.status === "Rejeitado").length;

  // Get all unique places across all contests in the system
  const getAllGlobalPlaces = () => {
    try {
      const saved = typeof window !== 'undefined' ? localStorage.getItem('oqfjf_db') : null;
      if (!saved) return [];
      const fullDb = JSON.parse(saved);
      const uniquePlacesMap = new Map();

      Object.keys(fullDb).forEach(key => {
        const places = fullDb[key].places || [];
        places.forEach(p => {
          uniquePlacesMap.set(p.id, p);
        });
      });

      return Array.from(uniquePlacesMap.values());
    } catch (e) {
      console.warn("Erro ao obter locais globais:", e);
      return [];
    }
  };

  const globalPlaces = getAllGlobalPlaces();

  // Invite Management Handlers
  const handleCreateInviteSubmit = (e) => {
    e.preventDefault();
    if (!inviteContactName.trim()) return;

    const token = "token_" + inviteContactName.toLowerCase().replace(/\s+/g, '_') + "_" + Math.floor(Math.random() * 10000);
    const origin = window.location.origin;
    const magicLink = `${origin}/admin/convite?token=${token}`;
    let placeIdVal = invitePlaceId ? parseInt(invitePlaceId) : null;
    let updatedPlaces = db.places || [];

    if (!placeIdVal) {
      // Auto-create a base place for this contact if none is linked
      placeIdVal = Date.now();
      const newPlace = {
        id: placeIdVal,
        name: inviteCompanyName || inviteContactName,
        branches: []
      };
      updatedPlaces = [...updatedPlaces, newPlace];
    } else {
      const exists = (db.places || []).some(p => p.id === placeIdVal);
      if (!exists) {
        const globalPlace = globalPlaces.find(p => p.id === placeIdVal);
        if (globalPlace) {
          updatedPlaces = [...updatedPlaces, globalPlace];
        }
      }
    }

    const newInvite = {
      id: Date.now(),
      token,
      placeId: placeIdVal,
      contactName: inviteContactName,
      companyName: inviteCompanyName,
      whatsapp: inviteWhatsapp,
      email: inviteEmail,
      status: "Pendente",
      sentAt: new Date().toISOString(),
      openedAt: null,
      submittedAt: null,
      deadline: inviteDeadline
    };

    const updatedInvites = [...(db.invites || []), newInvite];
    updateDb({ ...db, invites: updatedInvites, places: updatedPlaces });

    // Generate messaging templates
    const whatsappMsg = `Olá *${inviteContactName}*, aqui é da organização do *${theme.title}*! 🏆%0A%0ASegue o seu link de acesso exclusivo para preencher ou revisar as informações de inscrição do seu estabelecimento no concurso:%0A%0A👉 ${magicLink}%0A%0APrazo máximo para preenchimento: *${inviteDeadline.split('-').reverse().join('/')}*.`;

    setGeneratedInviteLink(magicLink);
    setGeneratedInviteMsg(whatsappMsg);
    setShowInviteModal(true);

    // Reset inputs
    setInviteContactName("");
    setInviteCompanyName("");
    setInviteWhatsapp("");
    setInviteEmail("");
    setInvitePlaceId("");
  };

  const handleRevokeInvite = (id) => {
    if (!confirm("Tem certeza que deseja revogar este convite? O link atual se tornará inválido imediatamente.")) return;
    const updatedInvites = (db.invites || []).map(inv => {
      if (inv.id === id) {
        return { ...inv, status: "Revogado" };
      }
      return inv;
    });
    updateDb({ ...db, invites: updatedInvites });
    showToastMsg("Convite revogado com sucesso!");
  };

  const handleResendInvite = (inv) => {
    const origin = window.location.origin;
    const magicLink = `${origin}/admin/convite?token=${inv.token}`;
    const whatsappMsg = `Olá *${inv.contactName}*, aqui é da organização do *${theme.title}*! 🏆%0A%0ALembramos que o preenchimento da inscrição do seu estabelecimento no concurso deve ser concluído pelo link:%0A%0A👉 ${magicLink}%0A%0APrazo limite: *${inv.deadline.split('-').reverse().join('/')}*.`;

    setGeneratedInviteLink(magicLink);
    setGeneratedInviteMsg(whatsappMsg);
    setShowInviteModal(true);
  };

  const handleCopyInviteLink = (inv) => {
    const origin = window.location.origin;
    const magicLink = `${origin}/admin/convite?token=${inv.token}`;
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(magicLink)
        .then(() => {
          showToastMsg("Link do convite copiado com sucesso!");
        })
        .catch((err) => {
          console.error("Erro ao copiar link:", err);
          showToastMsg("Não foi possível copiar o link.");
        });
    } else {
      showToastMsg("Clipboard não suportado neste navegador.");
    }
  };

  const handleReviewParticipant = (participantId, newStatus) => {
    // Lock/Unlock the participant
    const updatedParticipants = (db.participants || []).map(p => {
      if (p.id === participantId) {
        return { ...p, status: newStatus };
      }
      return p;
    });

    // Update invite status if applicable
    const participantObj = (db.participants || []).find(p => p.id === participantId);
    let updatedInvites = db.invites || [];
    if (participantObj) {
      updatedInvites = (db.invites || []).map(inv => {
        if (inv.placeId === participantObj.placeId) {
          return { ...inv, status: newStatus === 'Aprovado' ? 'Aprovado' : 'Ajustes' };
        }
        return inv;
      });
    }

    // Sync to places database if approved
    let updatedPlaces = db.places || [];
    if (participantObj && newStatus === 'Aprovado') {
      const placeIndex = updatedPlaces.findIndex(pl => pl.id === participantObj.placeId);
      if (placeIndex > -1) {
        updatedPlaces = updatedPlaces.map(pl => pl.id === participantObj.placeId ? {
          ...pl,
          name: participantObj.name,
          instagram: participantObj.instagram || pl.instagram,
          phone: participantObj.phone || pl.phone,
          branches: participantObj.branches || pl.branches
        } : pl);
      } else {
        const newPlace = {
          id: participantObj.placeId,
          name: participantObj.name,
          instagram: participantObj.instagram || "",
          phone: participantObj.phone || "",
          active: true,
          branches: participantObj.branches || []
        };
        updatedPlaces = [...updatedPlaces, newPlace];
      }
    }

    updateDb({
      ...db,
      participants: updatedParticipants,
      establishments: updatedParticipants,
      invites: updatedInvites,
      places: updatedPlaces
    });
    showToastMsg(`Inscrição foi marcada como: ${newStatus === 'Aprovado' ? 'Aprovada (Homologada)' : 'Ajustes Solicitados'}`);
  };



  return (
    <div className={`${isDark ? 'dark' : ''}`}>
      <div className="font-body h-screen overflow-hidden flex flex-col md:flex-row w-full bg-background-light dark:bg-ink text-ink dark:text-white transition-colors duration-500">

        {/* Mobile Navigation Bar */}
        <div className="md:hidden flex items-center justify-between px-4 h-16 bg-white dark:bg-zinc-900 border-b border-ink/5 dark:border-white/5 z-30 sticky top-0 shadow-sm transition-colors duration-500 relative">
          <Link href="/admin/hub" className="p-2 text-ink/50 dark:text-white/40 hover:text-primary transition-colors flex items-center z-10" title="Voltar ao Hub">
            <span className="material-symbols-outlined text-xl">arrow_back</span>
          </Link>
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center pointer-events-none">
            <img src={logoSrc} alt={theme.title} className={`h-8 w-auto object-contain ${logoClass}`} />
          </div>
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="p-2 text-ink/75 dark:text-white/75 hover:text-primary focus:outline-none z-10">
            <span className="material-symbols-outlined text-2xl">menu</span>
          </button>
        </div>

        {/* Sidebar Navigation */}
        <aside className={`fixed inset-y-0 left-0 w-64 bg-zinc-100 dark:bg-zinc-950 text-ink dark:text-white z-40 transform ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 md:static transition-transform duration-300 flex flex-col justify-between border-r border-ink/5 dark:border-white/5`}>
          <div>
            {/* Sidebar Header / Logo */}
            <div className="p-6 flex flex-col items-start gap-1 border-b border-ink/5 dark:border-white/5">
              <div className="flex justify-between items-center w-full mb-3">
                <Link href="/admin/hub" className="flex items-center gap-1 text-[10px] font-bold text-ink/50 dark:text-white/40 hover:text-primary uppercase tracking-widest transition-colors">
                  <span className="material-symbols-outlined text-xs">arrow_back</span>
                  <span>Voltar ao Hub</span>
                </Link>
                {/* Close Button only for mobile */}
                <button onClick={() => setMobileMenuOpen(false)} className="md:hidden p-1 text-ink/50 dark:text-white/40 hover:text-primary">
                  <span className="material-symbols-outlined text-lg">close</span>
                </button>
              </div>
              <div className="w-full flex justify-center py-2">
                <img src={logoSrc} alt={theme.title} className={`h-14 w-auto object-contain ${logoClass}`} />
              </div>
            </div>

            {/* Navigation Links */}
            <nav className="p-4 space-y-1.5">
              <button onClick={() => { setActiveTab("dashboard"); setMobileMenuOpen(false); }} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${activeTab === 'dashboard' ? 'bg-primary/10 text-primary' : 'text-ink/70 dark:text-white/70 hover:bg-ink/5 dark:hover:bg-white/5 hover:text-primary'}`}>
                <span className="material-symbols-outlined text-lg">dashboard</span>
                <span>Visão Geral</span>
              </button>
              <button onClick={() => { setActiveTab("establishments"); setMobileMenuOpen(false); }} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${activeTab === 'establishments' ? 'bg-primary/10 text-primary' : 'text-ink/70 dark:text-white/70 hover:bg-ink/5 dark:hover:bg-white/5 hover:text-primary'}`}>
                <span className="material-symbols-outlined text-lg">storefront</span>
                <span>Banco de Dados</span>
              </button>
              <button onClick={() => { setActiveTab("participants"); setMobileMenuOpen(false); }} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${activeTab === 'participants' ? 'bg-primary/10 text-primary' : 'text-ink/70 dark:text-white/70 hover:bg-ink/5 dark:hover:bg-white/5 hover:text-primary'}`}>
                <span className="material-symbols-outlined text-lg">stars</span>
                <span>Participantes</span>
              </button>
              <button onClick={() => { setActiveTab("invites"); setMobileMenuOpen(false); }} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${activeTab === 'invites' ? 'bg-primary/10 text-primary' : 'text-ink/70 dark:text-white/70 hover:bg-ink/5 dark:hover:bg-white/5 hover:text-primary'}`}>
                <span className="material-symbols-outlined text-lg">mail</span>
                <span>Convites & Inscrições</span>
              </button>
              <button onClick={() => { setActiveTab("votes"); setMobileMenuOpen(false); }} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${activeTab === 'votes' ? 'bg-primary/10 text-primary' : 'text-ink/70 dark:text-white/70 hover:bg-ink/5 dark:hover:bg-white/5 hover:text-primary'}`}>
                <span className="material-symbols-outlined text-lg">rule</span>
                <span>Auditoria de Votos</span>
              </button>
              <button onClick={() => { setActiveTab("settings"); setMobileMenuOpen(false); }} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${activeTab === 'settings' ? 'bg-primary/10 text-primary' : 'text-ink/70 dark:text-white/70 hover:bg-ink/5 dark:hover:bg-white/5 hover:text-primary'}`}>
                <span className="material-symbols-outlined text-lg">settings</span>
                <span>Configurações</span>
              </button>
            </nav>
          </div>

          {/* Sidebar Footer */}
          <div className="p-4 border-t border-ink/5 dark:border-white/5 bg-zinc-200/50 dark:bg-zinc-900/30 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-xs font-bold text-primary uppercase shrink-0">{userEmail.charAt(0)}</div>
              <div className="min-w-0">
                <p className="text-xs font-semibold truncate text-ink dark:text-white">{userEmail}</p>
                <button onClick={handleLogout} className="text-[10px] text-red-500 hover:text-red-600 dark:hover:text-red-400 font-bold uppercase tracking-wider transition-colors mt-0.5">Logout</button>
              </div>
            </div>
            {/* Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-xl bg-ink/5 dark:bg-white/5 hover:bg-ink/10 dark:hover:bg-white/10 transition-all text-ink/60 dark:text-white/60 hover:text-primary shrink-0"
              title="Alternar Tema"
            >
              <span className="material-symbols-outlined text-lg block">{isDark ? 'light_mode' : 'dark_mode'}</span>
            </button>
          </div>
        </aside>

        {/* Overlay for mobile sidebar */}
        {mobileMenuOpen && (
          <div onClick={() => setMobileMenuOpen(false)} className="fixed inset-0 bg-black/55 z-30 md:hidden"></div>
        )}

        {/* Main Workspace Content */}
        <div className="flex-grow flex flex-col min-w-0 h-[calc(100vh-128px)] md:h-screen overflow-y-auto bg-background-light dark:bg-ink transition-colors duration-500">

          {/* Dynamic Content Workspace Container */}
          <main className="p-4 sm:p-8 max-w-7xl w-full mx-auto">

            {/* TAB: Visão Geral (Dashboard) */}
            {activeTab === "dashboard" && (
              <section className="space-y-8 animate-fadeIn">


                {/* Stats Grid Cards - Shadcn UI Style */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                  {/* Card 1: Total de Votos */}
                  <div className="border border-ink/5 dark:border-white/10 rounded-2xl p-6 bg-white dark:bg-white/5 shadow-sm">
                    <div className="flex justify-between items-start">
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-ink/40 dark:text-white/40">Total de Votos</span>
                        <h3 className="text-3xl font-bold font-staatliches mt-2 text-ink dark:text-white">{db.stats.total}</h3>
                        <p className="text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold mt-1 flex items-center gap-0.5">
                          <span className="material-symbols-outlined text-xs">trending_up</span>
                          <span>+14.2% esta semana</span>
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Card 2: Votos Auditados Hoje */}
                  <div className="border border-ink/5 dark:border-white/10 rounded-2xl p-6 bg-white dark:bg-white/5 shadow-sm">
                    <div className="flex justify-between items-start">
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-ink/40 dark:text-white/40">Auditados Hoje</span>
                        <h3 className="text-3xl font-bold font-staatliches mt-2 text-ink dark:text-white">{db.stats.today}</h3>
                        <p className="text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold mt-1 flex items-center gap-0.5">
                          <span className="material-symbols-outlined text-xs">done_all</span>
                          <span>98% válidos</span>
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Card 3: Participantes Ativos */}
                  <div className="border border-ink/5 dark:border-white/10 rounded-2xl p-6 bg-white dark:bg-white/5 shadow-sm">
                    <div className="flex justify-between items-start">
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-ink/40 dark:text-white/40">Participantes Ativos</span>
                        <h3 className="text-3xl font-bold font-staatliches mt-2 text-ink dark:text-white">{db.stats.active}</h3>
                        <p className="text-[10px] text-ink/50 dark:text-white/40 mt-1">100% homologados</p>
                      </div>
                    </div>
                  </div>

                  {/* Card 4: Queridinho do Dia */}
                  <div className="border border-ink/5 dark:border-white/10 rounded-2xl p-6 bg-white dark:bg-white/5 shadow-sm">
                    <div className="flex justify-between items-start">
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-primary">Queridinho do Dia</span>
                        <h3 className="text-xl font-bold font-staatliches mt-2 text-ink dark:text-white truncate max-w-[170px]">{rankedEsts.length > 0 ? rankedEsts[0].name : "-"}</h3>
                        <p className="text-[10px] text-ink/50 dark:text-white/40 mt-1 flex items-center gap-0.5">
                          <span className="material-symbols-outlined text-xs text-ink/45 dark:text-white/40">star</span>
                          <span>{rankedEsts.length > 0 ? `${rankedEsts[0].score.toFixed(1)} (${rankedEsts[0].votes} votos)` : "0.0"}</span>
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Graphs & Ranking Section */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  {/* Voting Activity Graph */}
                  <div className="border border-ink/5 dark:border-white/10 p-6 rounded-2xl lg:col-span-2 space-y-6 bg-white dark:bg-white/5 shadow-sm">
                    <div className="flex justify-between items-center">
                      <div>
                        <h4 className="font-display text-lg text-ink dark:text-white">Atividade</h4>
                      </div>
                      <span className="text-[9px] font-bold bg-ink/5 dark:bg-white/10 text-ink/60 dark:text-white/60 px-2.5 py-1 rounded-md uppercase tracking-wider">Diário</span>
                    </div>

                    <div className="flex items-end justify-between h-48 pt-4 px-2 border-b border-ink/10 dark:border-white/10">
                      <div className="flex flex-col items-center w-10 group cursor-pointer">
                        <div className="w-full h-36 flex flex-col justify-end">
                          <span className="text-[9px] font-bold text-ink/70 dark:text-white/70 text-center mb-1 transition-colors">45</span>
                          <div className="rounded-t-md h-10 w-full bg-primary/85 dark:bg-primary/90 group-hover:bg-primary transition-all duration-300"></div>
                        </div>
                        <span className="text-[10px] font-bold text-ink/50 dark:text-white/50 uppercase tracking-wide mt-2">Seg</span>
                      </div>
                      <div className="flex flex-col items-center w-10 group cursor-pointer">
                        <div className="w-full h-36 flex flex-col justify-end">
                          <span className="text-[9px] font-bold text-ink/70 dark:text-white/70 text-center mb-1 transition-colors">68</span>
                          <div className="rounded-t-md h-16 w-full bg-primary/85 dark:bg-primary/90 group-hover:bg-primary transition-all duration-300"></div>
                        </div>
                        <span className="text-[10px] font-bold text-ink/50 dark:text-white/50 uppercase tracking-wide mt-2">Ter</span>
                      </div>
                      <div className="flex flex-col items-center w-10 group cursor-pointer">
                        <div className="w-full h-36 flex flex-col justify-end">
                          <span className="text-[9px] font-bold text-ink/70 dark:text-white/70 text-center mb-1 transition-colors">84</span>
                          <div className="rounded-t-md h-20 w-full bg-primary/85 dark:bg-primary/90 group-hover:bg-primary transition-all duration-300"></div>
                        </div>
                        <span className="text-[10px] font-bold text-ink/50 dark:text-white/50 uppercase tracking-wide mt-2">Qua</span>
                      </div>
                      <div className="flex flex-col items-center w-10 group cursor-pointer">
                        <div className="w-full h-36 flex flex-col justify-end">
                          <span className="text-[9px] font-bold text-ink/70 dark:text-white/70 text-center mb-1 transition-colors">112</span>
                          <div className="rounded-t-md h-26 w-full bg-primary/85 dark:bg-primary/90 group-hover:bg-primary transition-all duration-300"></div>
                        </div>
                        <span className="text-[10px] font-bold text-ink/50 dark:text-white/50 uppercase tracking-wide mt-2">Qui</span>
                      </div>
                      <div className="flex flex-col items-center w-10 group cursor-pointer">
                        <div className="w-full h-36 flex flex-col justify-end">
                          <span className="text-[9px] font-bold text-ink/70 dark:text-white/70 text-center mb-1 transition-colors">135</span>
                          <div className="rounded-t-md h-30 w-full bg-primary/85 dark:bg-primary/90 group-hover:bg-primary transition-all duration-300"></div>
                        </div>
                        <span className="text-[10px] font-bold text-ink/50 dark:text-white/50 uppercase tracking-wide mt-2">Sex</span>
                      </div>
                      <div className="flex flex-col items-center w-10 group cursor-pointer">
                        <div className="w-full h-36 flex flex-col justify-end">
                          <span className="text-[9px] font-bold text-ink/70 dark:text-white/70 text-center mb-1 transition-colors">160</span>
                          <div className="rounded-t-md h-36 w-full bg-primary/85 dark:bg-primary/90 group-hover:bg-primary transition-all duration-300"></div>
                        </div>
                        <span className="text-[10px] font-bold text-ink/50 dark:text-white/50 uppercase tracking-wide mt-2">Sáb</span>
                      </div>
                      <div className="flex flex-col items-center w-10 group cursor-pointer">
                        <div className="w-full h-36 flex flex-col justify-end">
                          <span className="text-[9px] font-bold text-ink/70 dark:text-white/70 text-center mb-1 transition-colors">120</span>
                          <div className="rounded-t-md h-28 w-full bg-primary/85 dark:bg-primary/90 group-hover:bg-primary transition-all duration-300"></div>
                        </div>
                        <span className="text-[10px] font-bold text-ink/50 dark:text-white/50 uppercase tracking-wide mt-2">Dom</span>
                      </div>
                    </div>
                  </div>

                  {/* Leaderboard Preview (Top 3) */}
                  <div className="border border-ink/5 dark:border-white/10 p-6 rounded-2xl space-y-6 bg-white dark:bg-white/5 shadow-sm">
                    <div>
                      <h4 className="font-display text-lg text-ink dark:text-white">Melhores Notas</h4>
                    </div>

                    <div className="space-y-4">
                      {rankedEsts.slice(0, 3).map((est, index) => (
                        <div key={est.id} className="flex justify-between items-center py-2.5 border-b border-ink/5 dark:border-white/5 last:border-0 transition-colors duration-500">
                          <div className="flex items-center gap-3">
                            <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-white ${index === 0 ? 'bg-yellow-500' : index === 1 ? 'bg-zinc-400' : 'bg-amber-600'}`}>
                              {index + 1}
                            </span>
                            <div>
                              <p className="text-xs font-semibold text-ink dark:text-white">{est.name}</p>
                              <p className="text-[10px] text-ink/55 dark:text-white/55">{est.dishName}</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-xs font-bold text-ink dark:text-white">{est.score.toFixed(1)} / 5.0</p>
                            <p className="text-[9px] text-ink/40 dark:text-white/40">{est.votes} votos</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Detailed Ranking Table with Criteria */}
                <div className="border border-ink/5 dark:border-white/10 rounded-2xl overflow-hidden bg-white dark:bg-white/5 shadow-sm">
                  <div className="p-6 border-b border-ink/5 dark:border-white/5">
                    <h4 className="font-display text-lg text-ink dark:text-white">Ranking</h4>
                  </div>
                  <div className="overflow-x-auto custom-scrollbar">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-zinc-50 dark:bg-zinc-900/50 text-[10px] font-bold uppercase tracking-wider text-ink/50 dark:text-white/40 border-b border-ink/5 dark:border-white/5 transition-colors duration-500">
                          <th className="py-4 px-6">Posição & Estabelecimento</th>
                          {theme.criteria.map(crit => (
                            <th key={crit} className="py-4 px-6 hidden md:table-cell">{crit}</th>
                          ))}
                          <th className="py-4 px-6 text-right">Média Final</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-ink/5 dark:divide-white/5 text-sm transition-colors duration-500">
                        {rankedEsts.map((est, index) => (
                          <React.Fragment key={est.id}>
                            <tr
                              onClick={() => {
                                if (window.innerWidth < 768) {
                                  setExpandedEstId(expandedEstId === est.id ? null : est.id);
                                }
                              }}
                              className="hover:bg-zinc-50/50 dark:hover:bg-white/5 transition-colors cursor-pointer md:cursor-default"
                            >
                              <td className="py-4 px-6 font-semibold text-ink dark:text-white">
                                <div className="flex items-center gap-3">
                                  <span className="text-xs font-bold text-ink/50 dark:text-white/50 w-4">{index + 1}º</span>
                                  <div>
                                    <div className="flex items-center gap-1.5">
                                      <p className="text-xs font-bold text-ink dark:text-white">{est.name}</p>
                                      <span className={`material-symbols-outlined text-[16px] text-ink/40 dark:text-white/40 block md:hidden transition-transform duration-200 ${expandedEstId === est.id ? 'rotate-180' : ''}`}>
                                        keyboard_arrow_down
                                      </span>
                                    </div>
                                    <p className="text-[10px] text-ink/40 dark:text-white/40 font-normal">{est.dishName}</p>
                                  </div>
                                </div>
                              </td>
                              {theme.criteria.map(crit => (
                                <td key={crit} className="py-4 px-6 text-ink/80 dark:text-white/80 font-semibold hidden md:table-cell">
                                  {est.scoresByCriteria && est.scoresByCriteria[crit] ? est.scoresByCriteria[crit].toFixed(1) : "0.0"}
                                </td>
                              ))}
                              <td className="py-4 px-6 text-right font-bold text-primary">
                                {est.score.toFixed(1)}
                              </td>
                            </tr>
                            {expandedEstId === est.id && (
                              <tr className="md:hidden bg-zinc-50/45 dark:bg-white/5 transition-colors">
                                <td colSpan={theme.criteria.length + 2} className="py-3 px-6">
                                  <div className="grid grid-cols-3 gap-2.5">
                                    {theme.criteria.map(crit => (
                                      <div key={crit} className="bg-zinc-100/50 dark:bg-zinc-800/40 p-2 rounded-lg text-center">
                                        <span className="text-[9px] uppercase font-bold text-ink/40 dark:text-white/40 tracking-wider block">{crit}</span>
                                        <span className="text-xs font-bold text-ink/85 dark:text-white/85">{est.scoresByCriteria && est.scoresByCriteria[crit] ? est.scoresByCriteria[crit].toFixed(1) : "0.0"}</span>
                                      </div>
                                    ))}
                                  </div>
                                </td>
                              </tr>
                            )}
                          </React.Fragment>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </section>
            )}

            {/* TAB: Base de Estabelecimentos (Places CRUD) */}
            {activeTab === "establishments" && (
              <section className="space-y-8 animate-fadeIn">
                {/* Search Filters & Action Bar */}
                <div className="border border-ink/5 dark:border-white/10 p-4 rounded-2xl flex flex-col sm:flex-row gap-4 items-center justify-between bg-white dark:bg-white/5 shadow-sm">
                  <div className="relative w-full sm:max-w-xs group">
                    <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-ink/40 dark:text-white/40 text-lg group-focus-within:text-primary transition-colors">search</span>
                    <input
                      type="text"
                      placeholder="Buscar estabelecimento por nome..."
                      value={placeSearch}
                      onChange={(e) => setPlaceSearch(e.target.value)}
                      className="w-full pl-9 pr-4 py-2 bg-ink/5 dark:bg-white/5 border border-ink/10 dark:border-white/10 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-ink dark:text-white"
                    />
                  </div>
                  <button
                    onClick={() => openAddModal("place")}
                    className="flex items-center justify-center gap-2 py-2.5 px-4 bg-primary hover:opacity-90 text-white text-sm font-semibold rounded-xl transition-all shadow-md w-full sm:w-auto shrink-0"
                  >
                    <span className="material-symbols-outlined text-lg">add</span>
                    <span>Novo Estabelecimento</span>
                  </button>
                </div>

                {/* Establishments Table */}
                <div className="border border-ink/5 dark:border-white/10 rounded-2xl overflow-hidden bg-white dark:bg-white/5 shadow-sm">
                  <div className="overflow-x-auto custom-scrollbar">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-zinc-50 dark:bg-zinc-900/50 text-[10px] font-bold uppercase tracking-wider text-ink/50 dark:text-white/40 border-b border-ink/5 dark:border-white/5 transition-colors duration-500">
                          <th className="py-4 px-3 sm:px-6 md:w-1/3">Estabelecimento</th>
                          <th className="py-4 px-3 sm:px-6 hidden md:table-cell md:w-1/6">Instagram</th>
                          <th className="py-4 px-3 sm:px-6 hidden md:table-cell md:w-1/6">WhatsApp</th>
                          <th className="py-4 px-3 sm:px-6 hidden md:table-cell md:w-1/4">Filiais Cadastradas</th>
                          <th className="py-4 px-3 sm:px-6 md:w-24">Status</th>
                          <th className="py-4 px-3 sm:px-6 text-right md:w-32">Ações</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-ink/5 dark:divide-white/5 text-sm transition-colors duration-500">
                        {filteredPlaces.map(place => (
                          <React.Fragment key={place.id}>
                            <tr className="hover:bg-zinc-50/50 dark:hover:bg-white/5 transition-colors">
                              <td className="py-4 px-3 sm:px-6">
                                <span className="font-bold text-ink dark:text-white">{place.name}</span>
                              </td>
                              <td className="py-4 px-3 sm:px-6 text-primary font-semibold hidden md:table-cell">{place.instagram || "-"}</td>
                              <td className="py-4 px-3 sm:px-6 text-ink/70 dark:text-white/70 hidden md:table-cell">{place.phone || "-"}</td>
                              <td className="py-4 px-3 sm:px-6 hidden md:table-cell">
                                <div className="space-y-1">
                                  {place.branches && place.branches.map((branch, idx) => (
                                    <p key={idx} className="text-xs text-ink/75 dark:text-white/75 truncate border-l-2 border-primary/20 pl-2">
                                      {branch.name || "Matriz"}{branch.neighborhood ? ` (${branch.neighborhood})` : branch.address ? ` - ${branch.address}` : ""}
                                    </p>
                                  ))}
                                  {(!place.branches || place.branches.length === 0) && (
                                    <span className="text-xs text-ink/40 dark:text-white/40 italic">Sem filiais</span>
                                  )}
                                </div>
                              </td>
                              <td className="py-4 px-3 sm:px-6">
                                <span className={`text-[10px] font-bold border px-2.5 py-0.5 rounded-full ${place.active ? "bg-green-500/10 text-green-600 dark:text-green-400 border-green-500/20" : "bg-zinc-500/10 text-zinc-500 dark:text-zinc-400 border-zinc-500/20"}`}>
                                  {place.active ? "Ativo" : "Inativo"}
                                </span>
                              </td>
                              <td className="py-4 px-3 sm:px-6 text-right space-x-1 whitespace-nowrap">
                                <button onClick={() => openEditModal(place, "place")} className="p-1.5 hover:bg-ink/5 dark:hover:bg-white/10 text-ink/50 dark:text-white/50 hover:text-primary dark:hover:text-primary rounded-lg transition-colors" title="Editar">
                                  <span className="material-symbols-outlined text-lg block">edit</span>
                                </button>
                                <button onClick={() => handleToggleEstStatus(place.id, "place")} className="p-1.5 hover:bg-ink/5 dark:hover:bg-white/10 text-ink/50 dark:text-white/50 hover:text-primary dark:hover:text-primary rounded-lg transition-colors" title="Alternar status">
                                  <span className="material-symbols-outlined text-lg block">{place.active ? 'visibility_off' : 'visibility'}</span>
                                </button>
                                <button onClick={() => handleDeletePlace(place.id)} className="p-1.5 hover:bg-red-500/10 text-red-500 rounded-lg transition-colors" title="Excluir">
                                  <span className="material-symbols-outlined text-lg block">delete</span>
                                </button>
                              </td>
                            </tr>
                          </React.Fragment>
                        ))}
                        {filteredPlaces.length === 0 && (
                          <tr>
                            <td colSpan={6} className="py-8 text-center text-ink/40 dark:text-white/40 italic">
                              Nenhum estabelecimento encontrado na base permanente.
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </section>
            )}

            {/* TAB: Participantes do Concurso */}
            {activeTab === "participants" && (
              <section className="space-y-8 animate-fadeIn">
                {/* Search Filters & Action Bar */}
                <div className="border border-ink/5 dark:border-white/10 p-4 rounded-2xl flex flex-col md:flex-row gap-4 items-center justify-between bg-white dark:bg-white/5 shadow-sm">
                  <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto flex-grow md:max-w-2xl">
                    <div className="relative flex-grow">
                      <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-ink/40 dark:text-white/40 text-lg">search</span>
                      <input
                        type="text"
                        placeholder="Buscar participante ou prato concorrente..."
                        value={estSearch}
                        onChange={(e) => setEstSearch(e.target.value)}
                        className="w-full pl-9 pr-4 py-2 bg-ink/5 dark:bg-white/5 border border-ink/10 dark:border-white/10 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-ink dark:text-white"
                      />
                    </div>
                    <select
                      value={estStatusFilter}
                      onChange={(e) => setEstStatusFilter(e.target.value)}
                      className="bg-ink/5 dark:bg-white/5 border border-ink/10 dark:border-white/10 rounded-xl py-2 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary text-ink dark:text-white sm:w-44"
                    >
                      <option className="bg-white dark:bg-zinc-900 text-ink dark:text-white" value="all">Todos os Status</option>
                      <option className="bg-white dark:bg-zinc-900 text-ink dark:text-white" value="Aprovado">Aprovado</option>
                      <option className="bg-white dark:bg-zinc-900 text-ink dark:text-white" value="Submetido">Submetido (Aguardando)</option>
                      <option className="bg-white dark:bg-zinc-900 text-ink dark:text-white" value="Ajustes">Ajustes Solicitados</option>
                      <option className="bg-white dark:bg-zinc-900 text-ink dark:text-white" value="Rascunho">Rascunho</option>
                      <option className="bg-white dark:bg-zinc-900 text-ink dark:text-white" value="Inativo">Inativo</option>
                    </select>
                  </div>
                  <button
                    onClick={() => openAddModal("participant")}
                    className="flex items-center justify-center gap-2 py-2.5 px-4 bg-primary hover:opacity-90 text-white text-sm font-semibold rounded-xl transition-all shadow-md w-full md:w-auto shrink-0"
                  >
                    <span className="material-symbols-outlined text-lg">add</span>
                    <span>Novo Participante</span>
                  </button>
                </div>

                {/* Participants Table */}
                <div className="border border-ink/5 dark:border-white/10 rounded-2xl overflow-hidden bg-white dark:bg-white/5 shadow-sm">
                  <div className="overflow-x-auto custom-scrollbar">
                    <table className="w-full text-left border-collapse table-auto md:table-fixed">
                      <thead>
                        <tr className="bg-zinc-50 dark:bg-zinc-900/50 text-[10px] font-bold uppercase tracking-wider text-ink/50 dark:text-white/40 border-b border-ink/5 dark:border-white/5 transition-colors duration-500">
                          <th className="py-4 px-3 sm:px-6 md:w-1/3">Participante & Prato</th>
                          <th className="py-4 px-3 sm:px-6 hidden md:table-cell md:w-1/6">Instagram</th>
                          <th className="py-4 px-3 sm:px-6 hidden md:table-cell md:w-20">Votos</th>
                          <th className="py-4 px-3 sm:px-6 hidden md:table-cell md:w-24">Nota Média</th>
                          <th className="py-4 px-3 sm:px-6 md:w-28">Status</th>
                          <th className="py-4 px-3 sm:px-6 text-right md:w-36">Ações</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-ink/5 dark:divide-white/5 text-sm transition-colors duration-500">
                        {filteredParticipants.map(part => (
                          <React.Fragment key={part.id}>
                            <tr className="hover:bg-zinc-50/50 dark:hover:bg-white/5 transition-colors">
                              <td className="py-4 px-3 sm:px-6">
                                <div>
                                  <p className="font-bold text-ink dark:text-white">{part.name}</p>
                                  {part.dishName && (
                                    <p className="text-[10px] text-primary/80 font-bold uppercase tracking-wider mt-0.5">{part.dishName}</p>
                                  )}
                                </div>
                              </td>
                              <td className="py-4 px-3 sm:px-6 text-primary font-semibold hidden md:table-cell">{part.instagram || "-"}</td>
                              <td className="py-4 px-3 sm:px-6 hidden md:table-cell text-ink/60 dark:text-white/50 font-medium">{part.votes || 0}</td>
                              <td className="py-4 px-3 sm:px-6 hidden md:table-cell font-bold text-ink dark:text-white">{part.score ? part.score.toFixed(1) : "0.0"}</td>
                              <td className="py-4 px-3 sm:px-6">
                                <span className={`text-[9px] font-bold border px-2.5 py-0.5 rounded-full ${part.status === "Aprovado" ? "bg-green-500/10 text-green-600 dark:text-green-400 border-green-500/20" :
                                  part.status === "Submetido" ? "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20 animate-pulse" :
                                    part.status === "Ajustes" ? "bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20" :
                                      "bg-zinc-500/10 text-zinc-500 dark:text-zinc-400 border-zinc-500/20"
                                  }`}>
                                  {part.status}
                                </span>
                              </td>
                              <td className="py-4 px-3 sm:px-6 text-right space-x-1.5 whitespace-nowrap">
                                {(part.status === "Submetido" || part.status === "Ajustes") && (
                                  <button
                                    onClick={() => { setReviewParticipantData(part); setShowReviewModal(true); }}
                                    className="py-1 px-2.5 bg-amber-500 hover:bg-amber-650 text-white rounded-lg font-bold text-[10px] shadow-sm"
                                  >
                                    Revisar
                                  </button>
                                )}
                                <button onClick={() => openEditModal(part, "participant")} className="p-1.5 hover:bg-ink/5 dark:hover:bg-white/10 text-ink/50 dark:text-white/50 hover:text-primary dark:hover:text-primary rounded-lg transition-colors" title="Editar">
                                  <span className="material-symbols-outlined text-lg block">edit</span>
                                </button>
                                <button onClick={() => handleToggleEstStatus(part.id, "participant")} className="p-1.5 hover:bg-ink/5 dark:hover:bg-white/10 text-ink/50 dark:text-white/50 hover:text-primary dark:hover:text-primary rounded-lg transition-colors" title="Alternar status">
                                  <span className="material-symbols-outlined text-lg block">{part.status === 'Aprovado' ? 'visibility_off' : 'visibility'}</span>
                                </button>
                                <button onClick={() => handleDeleteParticipant(part.id)} className="p-1.5 hover:bg-red-500/10 text-red-500 rounded-lg transition-colors" title="Remover do concurso">
                                  <span className="material-symbols-outlined text-lg block">delete</span>
                                </button>
                              </td>
                            </tr>
                          </React.Fragment>
                        ))}
                        {filteredParticipants.length === 0 && (
                          <tr>
                            <td colSpan={6} className="py-8 text-center text-ink/40 dark:text-white/40 italic">
                              Nenhum participante correspondente ao filtro.
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </section>
            )}

            {/* TAB: Convites & Inscrições */}
            {activeTab === "invites" && (
              <section className="space-y-8 animate-fadeIn">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  {/* Left Column: Create Invite Form */}
                  <div className="bg-white dark:bg-white/5 border border-ink/5 dark:border-white/10 p-6 rounded-2xl shadow-sm h-fit">
                    <h3 className="text-md font-bold uppercase tracking-wide border-b border-ink/5 dark:border-white/5 pb-3 mb-4 flex items-center gap-2">
                      <span className="material-symbols-outlined text-primary text-lg">send</span>
                      <span>Novo Convite</span>
                    </h3>

                    <form onSubmit={handleCreateInviteSubmit} className="space-y-4 text-ink dark:text-white">
                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-wider text-ink/40 dark:text-white/40 mb-1.5">Nome do Responsável/Contato</label>
                        <input
                          type="text"
                          required
                          value={inviteContactName}
                          onChange={(e) => setInviteContactName(e.target.value)}
                          className="w-full bg-ink/5 dark:bg-white/5 border border-ink/10 dark:border-white/10 rounded-xl py-2 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary text-ink dark:text-white"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-wider text-ink/40 dark:text-white/40 mb-1.5">Nome da Empresa</label>
                        <input
                          type="text"
                          value={inviteCompanyName}
                          onChange={(e) => setInviteCompanyName(e.target.value)}
                          className="w-full bg-ink/5 dark:bg-white/5 border border-ink/10 dark:border-white/10 rounded-xl py-2 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary text-ink dark:text-white"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-[10px] font-bold uppercase tracking-wider text-ink/40 dark:text-white/40 mb-1.5">WhatsApp</label>
                          <input
                            type="text"
                            value={inviteWhatsapp}
                            onChange={(e) => setInviteWhatsapp(e.target.value)}
                            className="w-full bg-ink/5 dark:bg-white/5 border border-ink/10 dark:border-white/10 rounded-xl py-2 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary text-ink dark:text-white"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold uppercase tracking-wider text-ink/40 dark:text-white/40 mb-1.5">E-mail (Opcional)</label>
                          <input
                            type="email"
                            value={inviteEmail}
                            onChange={(e) => setInviteEmail(e.target.value)}
                            className="w-full bg-ink/5 dark:bg-white/5 border border-ink/10 dark:border-white/10 rounded-xl py-2 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary text-ink dark:text-white"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-wider text-ink/40 dark:text-white/40 mb-1.5">Vincular Estabelecimento Base</label>
                        <select
                          value={invitePlaceId}
                          onChange={(e) => setInvitePlaceId(e.target.value)}
                          className="w-full bg-ink/5 dark:bg-white/5 border border-ink/10 dark:border-white/10 rounded-xl py-2 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary text-ink dark:text-white"
                        >
                          <option value="">Sem local vinculado</option>
                          {globalPlaces.map(p => (
                            <option key={p.id} value={p.id}>{p.name}</option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-wider text-ink/40 dark:text-white/40 mb-1.5">Prazo de Preenchimento</label>
                        <input
                          type="date"
                          required
                          value={inviteDeadline}
                          onChange={(e) => setInviteDeadline(e.target.value)}
                          className="w-full bg-ink/5 dark:bg-white/5 border border-ink/10 dark:border-white/10 rounded-xl py-2 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary text-ink dark:text-white"
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full py-2.5 bg-primary hover:opacity-90 text-white text-xs font-semibold rounded-xl transition-all shadow-md mt-2 flex items-center justify-center gap-1.5"
                      >
                        <span className="material-symbols-outlined text-sm">link</span>
                        <span>Gerar Link & Enviar</span>
                      </button>
                    </form>
                  </div>

                  {/* Right Column: Invites List & Moderation Queue */}
                  <div className="lg:col-span-2 space-y-8">
                    {/* Submissions Pending Moderation */}
                    <div className="bg-white dark:bg-white/5 border border-ink/5 dark:border-white/10 p-6 rounded-2xl shadow-sm">
                      <h3 className="text-md font-bold uppercase tracking-wide border-b border-ink/5 dark:border-white/5 pb-3 mb-4 flex items-center gap-2">
                        <span className="material-symbols-outlined text-amber-500 text-lg">rate_review</span>
                        <span>Moderação de Inscrições</span>
                      </h3>

                      <div className="overflow-x-auto custom-scrollbar">
                        <table className="w-full text-left border-collapse table-auto md:table-fixed">
                          <thead>
                            <tr className="border-b border-ink/5 dark:border-white/5 text-[10px] font-bold uppercase tracking-wider text-ink/45 dark:text-white/40">
                              <th className="pb-3 px-2">Participante</th>
                              <th className="pb-3 px-2 hidden md:table-cell">Prato/Sobremesa</th>
                              <th className="pb-3 px-2 hidden md:table-cell">Status</th>
                              <th className="pb-3 px-2 text-right hidden md:table-cell">Ações</th>
                            </tr>
                          </thead>
                          <tbody>
                            {(db.participants || []).filter(p => p.status === 'Submetido' || p.status === 'Ajustes').map(p => (
                              <React.Fragment key={p.id}>
                                <tr
                                  onClick={() => {
                                    if (window.innerWidth < 768) {
                                      setExpandedReviewId(expandedReviewId === p.id ? null : p.id);
                                    }
                                  }}
                                  className="border-b border-ink/5 dark:border-white/5 text-xs text-ink/80 dark:text-white/80 hover:bg-zinc-50/50 dark:hover:bg-white/5 transition-colors cursor-pointer md:cursor-default"
                                >
                                  <td className="py-3 px-2">
                                    <div className="flex items-center gap-1.5">
                                      <span className="font-bold text-ink dark:text-white">{p.name}</span>
                                      <span className={`material-symbols-outlined text-[16px] text-ink/40 dark:text-white/40 block md:hidden transition-transform duration-200 ${expandedReviewId === p.id ? 'rotate-180' : ''}`}>
                                        keyboard_arrow_down
                                      </span>
                                    </div>
                                    <p className="text-[10px] text-ink/40 dark:text-white/40 font-semibold uppercase tracking-wider mt-0.5 md:hidden">
                                      {p.dishName || 'Sem prato'} • {p.status}
                                    </p>
                                  </td>
                                  <td className="py-3 px-2 italic hidden md:table-cell">{p.dishName || "-"}</td>
                                  <td className="py-3 px-2 hidden md:table-cell">
                                    <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${p.status === 'Submetido' ? 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20' : 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20'
                                      }`}>
                                      {p.status}
                                    </span>
                                  </td>
                                  <td className="py-3 px-2 text-right space-x-2 hidden md:table-cell">
                                    <button
                                      onClick={(e) => { e.stopPropagation(); handleReviewParticipant(p.id, 'Aprovado'); }}
                                      className="py-1 px-2.5 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg font-bold text-[10px]"
                                    >
                                      Aprovar
                                    </button>
                                    <button
                                      onClick={(e) => { e.stopPropagation(); handleReviewParticipant(p.id, 'Ajustes'); }}
                                      className="py-1 px-2.5 border border-red-500/20 text-red-500 hover:bg-red-500/5 rounded-lg font-bold text-[10px]"
                                    >
                                      Pedir Ajustes
                                    </button>
                                  </td>
                                </tr>

                                {/* Collapsible Row detail for Mobile */}
                                {expandedReviewId === p.id && (
                                  <tr className="bg-zinc-50/50 dark:bg-white/5 border-b border-ink/5 dark:border-white/5 md:hidden">
                                    <td colSpan="2" className="py-3 px-4 text-xs space-y-3">
                                      <div>
                                        <p className="text-[10px] uppercase font-bold text-ink/40 dark:text-white/40 mb-0.5">Prato Participante</p>
                                        <p className="font-medium italic text-ink/80 dark:text-white/80">{p.dishName || "Não informado"}</p>
                                      </div>
                                      <div>
                                        <p className="text-[10px] uppercase font-bold text-ink/40 dark:text-white/40 mb-0.5">Descrição</p>
                                        <p className="text-ink/70 dark:text-white/70 leading-relaxed font-light">{p.desc || "Sem descrição"}</p>
                                      </div>
                                      <div>
                                        <p className="text-[10px] uppercase font-bold text-ink/40 dark:text-white/40 mb-0.5">Status</p>
                                        <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${p.status === 'Submetido' ? 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20' : 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20'
                                          }`}>
                                          {p.status}
                                        </span>
                                      </div>
                                      <div className="flex gap-2 pt-2 border-t border-ink/5 dark:border-white/5">
                                        <button
                                          onClick={(e) => { e.stopPropagation(); handleReviewParticipant(p.id, 'Aprovado'); }}
                                          className="flex-grow py-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl font-bold text-xs"
                                        >
                                          Aprovar Inscrição
                                        </button>
                                        <button
                                          onClick={(e) => { e.stopPropagation(); handleReviewParticipant(p.id, 'Ajustes'); }}
                                          className="flex-grow py-2 border border-red-500/20 text-red-500 hover:bg-red-500/5 rounded-xl font-bold text-xs"
                                        >
                                          Pedir Ajustes
                                        </button>
                                      </div>
                                    </td>
                                  </tr>
                                )}
                              </React.Fragment>
                            ))}
                            {(db.participants || []).filter(p => p.status === 'Submetido' || p.status === 'Ajustes').length === 0 && (
                              <tr>
                                <td colSpan="4" className="py-4 text-center text-xs italic text-ink/40 dark:text-white/40">Nenhuma inscrição aguardando moderação no momento.</td>
                              </tr>
                            )}
                          </tbody>
                        </table>
                      </div>
                    </div>

                    {/* Invites Log */}
                    <div className="bg-white dark:bg-white/5 border border-ink/5 dark:border-white/10 p-6 rounded-2xl shadow-sm">
                      <h3 className="text-md font-bold uppercase tracking-wide border-b border-ink/5 dark:border-white/5 pb-3 mb-4 flex items-center gap-2">
                        <span className="material-symbols-outlined text-primary text-lg">history</span>
                        <span>Histórico de Convites</span>
                      </h3>

                      <div className="overflow-x-auto custom-scrollbar">
                        <table className="w-full text-left border-collapse table-auto md:table-fixed">
                          <thead>
                            <tr className="border-b border-ink/5 dark:border-white/5 text-[10px] font-bold uppercase tracking-wider text-ink/45 dark:text-white/40">
                              <th className="pb-3 px-2">Responsável</th>
                              <th className="pb-3 px-2 hidden md:table-cell">Contato</th>
                              <th className="pb-3 px-2 hidden md:table-cell">Status</th>
                              <th className="pb-3 px-2 hidden md:table-cell">Rastreamento</th>
                              <th className="pb-3 px-2 text-right hidden md:table-cell">Ações</th>
                            </tr>
                          </thead>
                          <tbody>
                            {(db.invites || []).map(inv => (
                              <React.Fragment key={inv.id}>
                                <tr
                                  onClick={() => {
                                    if (window.innerWidth < 768) {
                                      setExpandedInviteId(expandedInviteId === inv.id ? null : inv.id);
                                    }
                                  }}
                                  className="border-b border-ink/5 dark:border-white/5 text-xs text-ink/80 dark:text-white/80 hover:bg-zinc-50/50 dark:hover:bg-white/5 transition-colors cursor-pointer md:cursor-default"
                                >
                                  <td className="py-3 px-2">
                                    <div className="flex items-center gap-1.5">
                                      <div>
                                        <p className="font-bold text-ink dark:text-white">{inv.contactName}</p>
                                        <p className="text-[10px] text-ink/40 dark:text-white/40">
                                          {(db.places || []).find(pl => pl.id === inv.placeId)?.name || 'Sem local pré-vinculado'}
                                        </p>
                                      </div>
                                      <span className={`material-symbols-outlined text-[16px] text-ink/40 dark:text-white/40 block md:hidden transition-transform duration-200 ${expandedInviteId === inv.id ? 'rotate-180' : ''}`}>
                                        keyboard_arrow_down
                                      </span>
                                    </div>
                                    <p className="text-[10px] text-ink/40 dark:text-white/40 font-semibold uppercase tracking-wider mt-0.5 md:hidden">
                                      {inv.whatsapp} • {inv.status}
                                    </p>
                                  </td>
                                  <td className="py-3 px-2 hidden md:table-cell">
                                    <p>{inv.whatsapp}</p>
                                    <p className="text-[10px] text-ink/40 dark:text-white/40">{inv.email || ""}</p>
                                  </td>
                                  <td className="py-3 px-2 hidden md:table-cell">
                                    <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${inv.status === 'Aprovado' ? 'bg-green-500/10 text-green-600 dark:text-green-400 border border-green-500/20' :
                                      inv.status === 'Submetido' ? 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20' :
                                        inv.status === 'Aberto' ? 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20' :
                                          inv.status === 'Revogado' ? 'bg-red-500/10 text-red-600 dark:text-red-400 border border-red-500/20' :
                                            'bg-zinc-500/10 text-zinc-600 dark:text-zinc-400 border border-zinc-500/20'
                                      }`}>
                                      {inv.status}
                                    </span>
                                  </td>
                                  <td className="py-3 px-2 space-y-0.5 text-[9px] font-semibold text-ink/50 dark:text-white/40 hidden md:table-cell">
                                    {inv.sentAt && <p>Enviado: {new Date(inv.sentAt).toLocaleDateString()}</p>}
                                    {inv.openedAt && <p>Aberto: {new Date(inv.openedAt).toLocaleDateString()}</p>}
                                    {inv.submittedAt && <p>Entregue: {new Date(inv.submittedAt).toLocaleDateString()}</p>}
                                  </td>
                                  <td className="py-3 px-2 text-right space-x-1.5 whitespace-nowrap hidden md:table-cell">
                                    {inv.status !== 'Revogado' && (
                                      <>
                                        <button
                                          onClick={(e) => { e.stopPropagation(); handleCopyInviteLink(inv); }}
                                          className="p-1 text-ink/60 dark:text-white/60 hover:text-primary rounded hover:bg-ink/5 dark:hover:bg-white/5 transition-colors"
                                          title="Copiar Link do Convite"
                                        >
                                          <span className="material-symbols-outlined text-base">content_copy</span>
                                        </button>
                                        <button
                                          onClick={(e) => { e.stopPropagation(); handleResendInvite(inv); }}
                                          className="p-1 text-primary hover:bg-primary/5 rounded"
                                          title="Reenviar Convite"
                                        >
                                          <span className="material-symbols-outlined text-base">forward</span>
                                        </button>
                                        <button
                                          onClick={(e) => { e.stopPropagation(); handleRevokeInvite(inv.id); }}
                                          className="p-1 text-red-500 hover:bg-red-500/5 rounded"
                                          title="Revogar Link"
                                        >
                                          <span className="material-symbols-outlined text-base">block</span>
                                        </button>
                                      </>
                                    )}
                                  </td>
                                </tr>

                                {/* Collapsible Row detail for Mobile */}
                                {expandedInviteId === inv.id && (
                                  <tr className="bg-zinc-50/50 dark:bg-white/5 border-b border-ink/5 dark:border-white/5 md:hidden">
                                    <td colSpan="2" className="py-3 px-4 text-xs space-y-3">
                                      <div className="grid grid-cols-2 gap-4">
                                        <div>
                                          <p className="text-[10px] uppercase font-bold text-ink/40 dark:text-white/40 mb-0.5">WhatsApp</p>
                                          <p className="font-semibold text-ink/80 dark:text-white/80">{inv.whatsapp}</p>
                                        </div>
                                        <div>
                                          <p className="text-[10px] uppercase font-bold text-ink/40 dark:text-white/40 mb-0.5">E-mail</p>
                                          <p className="font-semibold text-ink/80 dark:text-white/80">{inv.email || "Não informado"}</p>
                                        </div>
                                      </div>
                                      <div>
                                        <p className="text-[10px] uppercase font-bold text-ink/40 dark:text-white/40 mb-0.5">Rastreamento</p>
                                        <div className="space-y-0.5 text-[10px] font-semibold text-ink/65 dark:text-white/60">
                                          {inv.sentAt && <p>• Enviado: {new Date(inv.sentAt).toLocaleString('pt-BR')}</p>}
                                          {inv.openedAt && <p>• Aberto: {new Date(inv.openedAt).toLocaleString('pt-BR')}</p>}
                                          {inv.submittedAt && <p>• Entregue: {new Date(inv.submittedAt).toLocaleString('pt-BR')}</p>}
                                          {inv.deadline && <p>• Prazo Limite: {inv.deadline.split('-').reverse().join('/')}</p>}
                                        </div>
                                      </div>
                                      <div>
                                        <p className="text-[10px] uppercase font-bold text-ink/40 dark:text-white/40 mb-1">Ações</p>
                                        {inv.status !== 'Revogado' ? (
                                          <div className="flex gap-2">
                                            <button
                                              onClick={(e) => { e.stopPropagation(); handleCopyInviteLink(inv); }}
                                              className="flex-grow py-2 border border-ink/10 dark:border-white/10 hover:bg-ink/5 dark:hover:bg-white/5 rounded-xl font-bold text-xs flex items-center justify-center gap-1 text-ink/80 dark:text-white/80"
                                            >
                                              <span className="material-symbols-outlined text-sm">content_copy</span>
                                              <span>Copiar Link</span>
                                            </button>
                                            <button
                                              onClick={(e) => { e.stopPropagation(); handleResendInvite(inv); }}
                                              className="flex-grow py-2 bg-primary hover:opacity-90 text-white rounded-xl font-bold text-xs flex items-center justify-center gap-1"
                                            >
                                              <span className="material-symbols-outlined text-sm">forward</span>
                                              <span>Reenviar</span>
                                            </button>
                                            <button
                                              onClick={(e) => { e.stopPropagation(); handleRevokeInvite(inv.id); }}
                                              className="flex-grow py-2 border border-red-500/20 text-red-500 hover:bg-red-500/5 rounded-xl font-bold text-xs flex items-center justify-center gap-1"
                                            >
                                              <span className="material-symbols-outlined text-sm">block</span>
                                              <span>Revogar</span>
                                            </button>
                                          </div>
                                        ) : (
                                          <p className="text-[10px] italic text-red-500 font-semibold">Convite Revogado/Inválido</p>
                                        )}
                                      </div>
                                    </td>
                                  </tr>
                                )}
                              </React.Fragment>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            )}

            {/* TAB: Auditoria de Votos */}
            {activeTab === "votes" && (
              <section className="space-y-8 animate-fadeIn">
                <div className="flex justify-end">
                  <button onClick={handleApproveAllSuspicious} className="flex items-center gap-1.5 py-2 px-3 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/20 rounded-xl text-xs font-semibold transition-colors border border-emerald-500/20">
                    <span className="material-symbols-outlined text-base">done_all</span>
                    <span>Aprovar Suspeitos</span>
                  </button>
                </div>

                {/* Audit Stats */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  <div className="bg-emerald-500/5 border border-emerald-500/10 p-5 rounded-2xl">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">Votos Válidos</span>
                    <p className="text-2xl font-bold font-staatliches text-emerald-700 dark:text-emerald-500 mt-1">{db.stats.total}</p>
                  </div>
                  <div className="bg-amber-500/5 border border-amber-500/10 p-5 rounded-2xl">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">Suspeitos (Revisão)</span>
                    <p className="text-2xl font-bold font-staatliches text-amber-700 dark:text-amber-500 mt-1">{suspiciousVotesCount}</p>
                  </div>
                  <div className="bg-red-500/5 border border-red-500/10 p-5 rounded-2xl">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-red-600 dark:text-red-400">Rejeitados/Fraudes</span>
                    <p className="text-2xl font-bold font-staatliches text-red-700 dark:text-red-500 mt-1">{rejectedVotesCount}</p>
                  </div>
                </div>

                {/* Table */}
                <div className="border border-ink/5 dark:border-white/10 rounded-2xl overflow-hidden bg-white dark:bg-white/5 shadow-sm">
                  <div className="overflow-x-auto custom-scrollbar">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-zinc-50 dark:bg-zinc-900/50 text-[10px] font-bold uppercase tracking-wider text-ink/50 dark:text-white/40 border-b border-ink/5 dark:border-white/5 transition-colors duration-500">
                          <th className="py-4 px-6">Data/Hora</th>
                          <th className="py-4 px-6">Eleitor (IP/Dispositivo)</th>
                          <th className="py-4 px-6">Candidato Votado</th>
                          <th className="py-4 px-6">Notas dadas</th>
                          <th className="py-4 px-6">Status do Voto</th>
                          <th className="py-4 px-6 text-right">Ações</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-ink/5 dark:divide-white/5 text-sm transition-colors duration-500">
                        {db.votes.map(vote => (
                          <tr key={vote.id} className="hover:bg-zinc-50/50 dark:hover:bg-white/5 transition-colors">
                            <td className="py-4 px-6 text-ink/50 dark:text-white/50 text-xs">{vote.time}</td>
                            <td className="py-4 px-6">
                              <div className="text-xs">
                                <p className="font-semibold text-ink/80 dark:text-white/80">{vote.user}</p>
                              </div>
                            </td>
                            <td className="py-4 px-6 text-ink dark:text-white font-semibold text-xs">{vote.candidate}</td>
                            <td className="py-4 px-6 text-ink/50 dark:text-white/50 text-xs font-mono">{vote.ratings}</td>
                            <td className="py-4 px-6">
                              <span className={`text-[10px] font-bold border px-2 py-0.5 rounded-full ${vote.status === "Aprovado" ? "bg-green-500/10 text-green-600 dark:text-green-400 border-green-500/20" : vote.status === "Suspeito" ? "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20 animate-pulse" : "bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20"}`}>{vote.status}</span>
                            </td>
                            <td className="py-4 px-6 text-right space-x-1 whitespace-nowrap">
                              <button onClick={() => handleModerateVote(vote.id, 'Aprovado')} className="p-1.5 hover:bg-emerald-500/10 text-ink/40 dark:text-white/40 hover:text-emerald-600 dark:hover:text-emerald-400 rounded-lg transition-colors" title="Aprovar">
                                <span className="material-symbols-outlined text-lg block">check</span>
                              </button>
                              <button onClick={() => handleModerateVote(vote.id, 'Rejeitado')} className="p-1.5 hover:bg-red-500/10 text-ink/40 dark:text-white/40 hover:text-red-600 dark:hover:text-red-400 rounded-lg transition-colors" title="Bloquear / Rejeitar">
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


                <div className="border border-ink/5 dark:border-white/10 p-6 sm:p-8 rounded-2xl max-w-2xl bg-white dark:bg-white/5 shadow-sm">
                  <form onSubmit={(e) => { e.preventDefault(); showToastMsg("Configurações salvas!"); }} className="space-y-6">
                    <h3 className="text-lg font-bold border-b border-ink/5 dark:border-white/5 pb-3">Parâmetros do {theme.title}</h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-xs font-title font-semibold uppercase tracking-wider text-ink/65 dark:text-white/60 mb-2">Data de Início</label>
                        <input
                          type="date"
                          value={settings.startDate}
                          onChange={(e) => setSettings({ ...settings, startDate: e.target.value })}
                          className="w-full bg-ink/5 dark:bg-white/5 border border-ink/10 dark:border-white/10 rounded-xl py-2.5 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary text-ink dark:text-white"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-title font-semibold uppercase tracking-wider text-ink/65 dark:text-white/60 mb-2">Data de Término</label>
                        <input
                          type="date"
                          value={settings.endDate}
                          onChange={(e) => setSettings({ ...settings, endDate: e.target.value })}
                          className="w-full bg-ink/5 dark:bg-white/5 border border-ink/10 dark:border-white/10 rounded-xl py-2.5 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary text-ink dark:text-white"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-title font-semibold uppercase tracking-wider text-ink/65 dark:text-white/60 mb-2">Status da Votação</label>
                      <select
                        value={settings.status}
                        onChange={(e) => setSettings({ ...settings, status: e.target.value })}
                        className="w-full bg-ink/5 dark:bg-white/5 border border-ink/10 dark:border-white/10 rounded-xl py-2.5 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary text-ink dark:text-white"
                      >
                        <option className="bg-white dark:bg-ink text-ink dark:text-white" value="active">Aberta (Permitir votos)</option>
                        <option className="bg-white dark:bg-ink text-ink dark:text-white" value="disabled">Pausada (Bloquear votos temporariamente)</option>
                      </select>
                    </div>

                    <div className="flex justify-end gap-3 border-t border-ink/5 dark:border-white/5 pt-6">
                      <button type="button" onClick={() => setActiveTab("dashboard")} className="py-2.5 px-5 border border-ink/10 dark:border-white/10 rounded-xl text-sm font-semibold text-ink/60 dark:text-white/60 hover:bg-ink/5 dark:hover:bg-white/10 transition-all">Cancelar</button>
                      <button type="submit" className="py-2.5 px-6 bg-primary hover:opacity-90 text-white text-sm font-semibold rounded-xl transition-all shadow-md">Salvar Alterações</button>
                    </div>
                  </form>
                </div>
              </section>
            )}

          </main>
        </div>

        {/* Modal Form (CRUD): Add/Edit Establishment */}
        {modalOpen && (
          <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4">
            <div className="w-full max-w-lg relative">

              {/* Close button ABOVE/OUTSIDE the modal box */}
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="absolute -top-9 right-1 text-white/70 hover:text-white flex items-center gap-1 text-[11px] font-semibold bg-black/45 py-1 px-3 rounded-full hover:bg-black/60 transition-all cursor-pointer z-10"
                title="Fechar"
              >
                <span className="material-symbols-outlined text-sm block">close</span>
                <span>FECHAR</span>
              </button>

              <div className="bg-white dark:bg-zinc-900 rounded-3xl w-full shadow-2xl overflow-hidden animate-fadeIn max-h-[85vh] flex flex-col border border-ink/5 dark:border-white/10">
                <div className="absolute top-0 left-0 w-full h-1.5 bg-primary"></div>

                <form onSubmit={handleModalSubmit} className="p-4 sm:p-6 space-y-5 overflow-y-auto custom-scrollbar flex-grow text-ink dark:text-white">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-ink/60 dark:text-white/50 mb-1.5">Nome do Estabelecimento</label>
                    <input
                      type="text"
                      required
                      value={modalData.name}
                      onChange={(e) => setModalData({ ...modalData, name: e.target.value })}
                      placeholder="Ex: Cacau Gourmet"
                      className="w-full bg-ink/5 dark:bg-white/5 border border-ink/10 dark:border-white/10 rounded-xl py-2 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary text-ink dark:text-white"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-ink/60 dark:text-white/50 mb-1.5">Instagram</label>
                      <input
                        type="text"
                        value={modalData.instagram}
                        onChange={(e) => setModalData({ ...modalData, instagram: e.target.value })}
                        placeholder="Ex: @cacaugourmet"
                        className="w-full bg-ink/5 dark:bg-white/5 border border-ink/10 dark:border-white/10 rounded-xl py-2 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary text-ink dark:text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-ink/60 dark:text-white/50 mb-1.5">WhatsApp / Contato</label>
                      <input
                        type="text"
                        value={modalData.phone}
                        onChange={(e) => setModalData({ ...modalData, phone: e.target.value })}
                        placeholder="(32) 99999-9999"
                        className="w-full bg-ink/5 dark:bg-white/5 border border-ink/10 dark:border-white/10 rounded-xl py-2 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary text-ink dark:text-white"
                      />
                    </div>
                  </div>

                  {modalType !== "place" && (
                    <>
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-ink/60 dark:text-white/50 mb-1.5">Nome do Prato</label>
                        <input
                          type="text"
                          required
                          value={modalData.dishName}
                          onChange={(e) => setModalData({ ...modalData, dishName: e.target.value })}
                          placeholder="Nome da sobremesa, pizza ou café concorrente"
                          className="w-full bg-ink/5 dark:bg-white/5 border border-ink/10 dark:border-white/10 rounded-xl py-2 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary text-ink dark:text-white"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-ink/60 dark:text-white/50 mb-1.5">Descrição do Prato</label>
                        <textarea
                          required
                          value={modalData.desc}
                          onChange={(e) => setModalData({ ...modalData, desc: e.target.value })}
                          placeholder="Descreva brevemente o prato concorrente"
                          rows="3"
                          className="w-full bg-ink/5 dark:bg-white/5 border border-ink/10 dark:border-white/10 rounded-xl py-2 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary text-ink dark:text-white resize-none"
                        />
                      </div>
                    </>
                  )}

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-ink/60 dark:text-white/50 mb-1.5">Status Inicial</label>
                    <select
                      value={modalData.status}
                      onChange={(e) => setModalData({ ...modalData, status: e.target.value })}
                      className="w-full bg-ink/5 dark:bg-white/5 border border-ink/10 dark:border-white/10 rounded-xl py-2 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary text-ink dark:text-white"
                    >
                      <option className="bg-white dark:bg-zinc-900 text-ink dark:text-white" value="Ativo">Ativo</option>
                      <option className="bg-white dark:bg-zinc-900 text-ink dark:text-white" value="Inativo">Inativo</option>
                    </select>
                  </div>

                  {/* Branches Dynamic Form Section */}
                  <div className="space-y-4 pt-3 border-t border-ink/5 dark:border-white/5">
                    <div className="flex justify-between items-center">
                      <label className="block text-xs font-bold uppercase tracking-wider text-primary">Filiais & Horários</label>
                      <button
                        type="button"
                        onClick={handleAddBranchField}
                        className="text-xs font-semibold text-primary hover:underline flex items-center gap-1"
                      >
                        <span className="material-symbols-outlined text-xs">add</span> Adicionar Filial
                      </button>
                    </div>

                    <div className="space-y-3.5">
                      {modalData.branches.map((branch, idx) => (
                        <div key={idx} className="p-3 bg-ink/5 dark:bg-white/5 rounded-xl border border-ink/10 dark:border-white/10 relative space-y-2.5 animate-fadeIn">
                          {modalData.branches.length > 1 && (
                            <button
                              type="button"
                              onClick={() => handleRemoveBranchField(idx)}
                              className="absolute top-2.5 right-2.5 text-red-500 hover:text-red-600 transition-colors"
                            >
                              <span className="material-symbols-outlined text-base">delete</span>
                            </button>
                          )}
                          <div>
                            <label className="block text-[9px] font-bold uppercase tracking-wider text-ink/40 dark:text-white/40 mb-1">Endereço da Filial #{idx + 1}</label>
                            <input
                              type="text"
                              required
                              value={branch.address}
                              onChange={(e) => handleUpdateBranchField(idx, 'address', e.target.value)}
                              placeholder="R. Manoel Bernardino, 22 - Passos"
                              className="w-full bg-transparent border-b border-ink/20 dark:border-white/20 py-1 text-sm focus:outline-none focus:border-primary text-ink dark:text-white"
                            />
                          </div>
                          <div>
                            <label className="block text-[9px] font-bold uppercase tracking-wider text-ink/40 dark:text-white/40 mb-1">Horário de Funcionamento</label>
                            <textarea
                              required
                              rows="2"
                              value={branch.hours}
                              onChange={(e) => handleUpdateBranchField(idx, 'hours', e.target.value)}
                              placeholder="Ex:&#10;Seg a Sex: 14h às 22h&#10;Sáb e Dom: 10h às 19h"
                              className="w-full bg-transparent border-b border-ink/20 dark:border-white/20 py-1 text-sm focus:outline-none focus:border-primary text-ink dark:text-white resize-none"
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex justify-end gap-3 border-t border-ink/5 dark:border-white/5 pt-5">
                    <button type="button" onClick={() => setModalOpen(false)} className="py-2 px-4 border border-ink/10 dark:border-white/10 rounded-xl text-xs font-semibold text-ink/60 dark:text-white/60 hover:bg-ink/5 dark:hover:bg-white/10 transition-all">Cancelar</button>
                    <button type="submit" className="py-2 px-5 bg-primary hover:opacity-90 text-white text-xs font-semibold rounded-xl transition-all shadow-md">Salvar</button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}
        {/* Modal: Generated Magic Link & Invitation Message */}
        {showInviteModal && (
          <div className="fixed inset-0 bg-black/75 z-50 flex items-center justify-center p-4">
            <div className="w-full max-w-md relative">
              <button
                type="button"
                onClick={() => setShowInviteModal(false)}
                className="absolute -top-9 right-1 text-white/70 hover:text-white flex items-center gap-1 text-[11px] font-semibold bg-black/45 py-1 px-3 rounded-full hover:bg-black/60 transition-all cursor-pointer z-10"
              >
                <span className="material-symbols-outlined text-sm block">close</span>
                <span>FECHAR</span>
              </button>

              <div className="bg-white dark:bg-zinc-900 rounded-3xl w-full p-6 shadow-2xl overflow-hidden animate-fadeIn flex flex-col border border-ink/5 dark:border-white/10 text-ink dark:text-white space-y-5">
                <div className="text-center space-y-1">
                  <span className="material-symbols-outlined text-primary text-4xl">link</span>
                  <h3 className="text-lg font-bold uppercase tracking-wide">Convite Criado!</h3>
                  <p className="text-xs text-ink/50 dark:text-white/50">Compartilhe o link de acesso exclusivo com o responsável.</p>
                </div>

                <div className="space-y-4">
                  {/* Link Copy Box */}
                  <div className="space-y-1.5">
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-ink/40 dark:text-white/40">Link Mágico de Inscrição</label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        readOnly
                        value={generatedInviteLink}
                        className="flex-grow bg-ink/5 dark:bg-white/5 border border-ink/10 dark:border-white/10 rounded-xl px-3 py-2 text-xs focus:outline-none select-all font-mono"
                      />
                      <button
                        onClick={() => {
                          navigator.clipboard.writeText(generatedInviteLink);
                          showToastMsg("Link copiado para a área de transferência!");
                        }}
                        className="p-2 bg-primary hover:opacity-90 text-white rounded-xl flex items-center justify-center shrink-0"
                        title="Copiar Link"
                      >
                        <span className="material-symbols-outlined text-sm">content_copy</span>
                      </button>
                    </div>
                  </div>

                  {/* Messaging Copy Box */}
                  <div className="space-y-1.5">
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-ink/40 dark:text-white/40">Mensagem Pronta (WhatsApp)</label>
                    <div className="bg-ink/5 dark:bg-white/5 border border-ink/10 dark:border-white/10 rounded-xl p-3 text-xs leading-relaxed max-h-36 overflow-y-auto whitespace-pre-wrap select-all font-sans">
                      {decodeURIComponent(generatedInviteMsg)}
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>
        )}

        {/* Modal: Review/Homologation of Participant Submission */}
        {showReviewModal && reviewParticipantData && (
          <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4">
            <div className="w-full max-w-2xl relative">
              <button
                type="button"
                onClick={() => { setShowReviewModal(false); setReviewParticipantData(null); }}
                className="absolute -top-9 right-1 text-white/70 hover:text-white flex items-center gap-1 text-[11px] font-semibold bg-black/45 py-1 px-3 rounded-full hover:bg-black/60 transition-all cursor-pointer z-10"
              >
                <span className="material-symbols-outlined text-sm block">close</span>
                <span>FECHAR</span>
              </button>

              <div className="bg-white dark:bg-zinc-900 rounded-3xl w-full shadow-2xl overflow-hidden animate-fadeIn max-h-[85vh] flex flex-col border border-ink/5 dark:border-white/10 text-ink dark:text-white">
                <div className="absolute top-0 left-0 w-full h-1.5 bg-amber-500"></div>

                <div className="p-6 border-b border-ink/5 dark:border-white/5 flex items-center gap-2">
                  <span className="material-symbols-outlined text-amber-500 text-2xl">rate_review</span>
                  <div>
                    <h3 className="text-md font-bold uppercase tracking-wide">Revisar Inscrição</h3>
                    <p className="text-[10px] text-ink/50 dark:text-white/50">Avalie os dados e as filiais enviados pelo participante.</p>
                  </div>
                </div>

                <div className="p-6 overflow-y-auto custom-scrollbar space-y-6 flex-grow">
                  {/* Grid 1: Basic Info */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="bg-ink/5 dark:bg-white/5 p-3 rounded-xl">
                      <span className="text-[9px] font-bold uppercase tracking-wider text-ink/40 dark:text-white/40 block mb-0.5">Nome Comercial</span>
                      <span className="text-sm font-semibold">{reviewParticipantData.name}</span>
                    </div>
                    <div className="bg-ink/5 dark:bg-white/5 p-3 rounded-xl">
                      <span className="text-[9px] font-bold uppercase tracking-wider text-ink/40 dark:text-white/40 block mb-0.5">Contato / WhatsApp</span>
                      <span className="text-sm font-semibold">{reviewParticipantData.phone || "-"}</span>
                    </div>
                    <div className="bg-ink/5 dark:bg-white/5 p-3 rounded-xl">
                      <span className="text-[9px] font-bold uppercase tracking-wider text-ink/40 dark:text-white/40 block mb-0.5">Instagram</span>
                      <span className="text-sm font-semibold text-primary">{reviewParticipantData.instagram || "-"}</span>
                    </div>
                    <div className="bg-ink/5 dark:bg-white/5 p-3 rounded-xl">
                      <span className="text-[9px] font-bold uppercase tracking-wider text-ink/40 dark:text-white/40 block mb-0.5">Prato Concorrente</span>
                      <span className="text-sm font-bold text-amber-600 dark:text-amber-400 italic">"{reviewParticipantData.dishName}"</span>
                    </div>
                  </div>

                  {/* Description */}
                  <div className="bg-ink/5 dark:bg-white/5 p-4 rounded-xl space-y-1">
                    <span className="text-[9px] font-bold uppercase tracking-wider text-ink/40 dark:text-white/40 block">Descrição do Prato / Combo</span>
                    <p className="text-xs font-light leading-relaxed whitespace-pre-wrap">{reviewParticipantData.desc || "Sem descrição informada."}</p>
                  </div>

                  {/* Branches & Schedules */}
                  <div className="space-y-3">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-ink/40 dark:text-white/40 block">Filiais & Horários Informados</span>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {reviewParticipantData.branches && reviewParticipantData.branches.map((br, bIdx) => {
                        const isNew = br.openingHours && Array.isArray(br.openingHours);
                        return (
                          <div key={bIdx} className="border border-ink/10 dark:border-white/10 p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-900/50 space-y-3">
                            <div className="border-b border-ink/5 dark:border-white/5 pb-2">
                              <span className="text-[8px] font-bold text-primary uppercase tracking-wider block mb-0.5">Filial #{bIdx + 1}</span>
                              <p className="text-xs font-bold">{isNew ? br.name : br.address}</p>
                              {isNew && br.neighborhood && (
                                <p className="text-[10px] text-ink/50 dark:text-white/50 mt-0.5">{br.neighborhood}</p>
                              )}
                            </div>
                            <div className="space-y-1">
                              {isNew ? (
                                br.openingHours.map((hour, hIdx) => (
                                  <div key={hIdx} className="flex justify-between items-center text-[10px] text-ink/70 dark:text-white/70">
                                    <span className="font-semibold">{hour.displayLabel}:</span>
                                    {hour.closed ? (
                                      <span className="text-red-500 font-bold">Fechado</span>
                                    ) : (
                                      <span>{hour.opensAt} às {hour.closesAt}</span>
                                    )}
                                  </div>
                                ))
                              ) : (
                                <p className="text-[10px] text-ink/60 dark:text-white/60 whitespace-pre-wrap leading-relaxed">{br.hours}</p>
                              )}
                            </div>
                          </div>
                        );
                      })}
                      {(!reviewParticipantData.branches || reviewParticipantData.branches.length === 0) && (
                        <p className="text-xs text-ink/40 dark:text-white/40 italic">Nenhuma filial cadastrada pelo participante.</p>
                      )}
                    </div>
                  </div>
                </div>

                <div className="p-6 border-t border-ink/5 dark:border-white/5 bg-zinc-50 dark:bg-zinc-900/40 flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      handleReviewParticipant(reviewParticipantData.id, 'Ajustes');
                      setShowReviewModal(false);
                      setReviewParticipantData(null);
                    }}
                    className="py-2 px-4 border border-red-500/20 text-red-500 hover:bg-red-500/5 rounded-xl text-xs font-semibold transition-all"
                  >
                    Recusar & Pedir Ajustes
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      handleReviewParticipant(reviewParticipantData.id, 'Aprovado');
                      setShowReviewModal(false);
                      setReviewParticipantData(null);
                    }}
                    className="py-2 px-5 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl text-xs font-bold shadow-md transition-all"
                  >
                    Aprovar Participante
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Toast Notification */}
        {toast.show && (
          <div className="fixed bottom-6 right-6 z-50 border border-ink/10 dark:border-white/10 bg-slate-900 dark:bg-white text-white dark:text-ink rounded-xl py-3 px-5 shadow-2xl flex items-center gap-3 animate-fadeIn">
            <span className="material-symbols-outlined text-emerald-400 dark:text-emerald-600 text-xl font-bold">check_circle</span>
            <span className="text-sm font-semibold tracking-wide">{toast.text}</span>
          </div>
        )}

      </div>

      {/* Mobile Bottom Navigation Footer */}
      <div className="md:hidden flex items-center justify-around bg-white dark:bg-zinc-900 border-t border-ink/5 dark:border-white/5 h-16 shrink-0 z-30 sticky bottom-0 shadow-[0_-2px_10px_rgba(0,0,0,0.05)] transition-colors duration-500">
        <button
          onClick={() => setActiveTab("dashboard")}
          className={`flex flex-col items-center justify-center flex-1 h-full gap-1 transition-all ${activeTab === 'dashboard' ? 'text-primary' : 'text-ink/50 dark:text-white/40'}`}
        >
          <span className="material-symbols-outlined text-lg">dashboard</span>
          <span className="text-[9px] font-bold uppercase tracking-wider">Dashboard</span>
        </button>
        <button
          onClick={() => setActiveTab("establishments")}
          className={`flex flex-col items-center justify-center flex-1 h-full gap-1 transition-all ${activeTab === 'establishments' ? 'text-primary' : 'text-ink/50 dark:text-white/40'}`}
        >
          <span className="material-symbols-outlined text-lg">storefront</span>
          <span className="text-[8px] font-bold uppercase tracking-wider">Estab.</span>
        </button>
        <button
          onClick={() => setActiveTab("participants")}
          className={`flex flex-col items-center justify-center flex-1 h-full gap-1 transition-all ${activeTab === 'participants' ? 'text-primary' : 'text-ink/50 dark:text-white/40'}`}
        >
          <span className="material-symbols-outlined text-lg">stars</span>
          <span className="text-[8px] font-bold uppercase tracking-wider">Part.</span>
        </button>
        <button
          onClick={() => setActiveTab("votes")}
          className={`flex flex-col items-center justify-center flex-1 h-full gap-1 transition-all ${activeTab === 'votes' ? 'text-primary' : 'text-ink/50 dark:text-white/40'}`}
        >
          <span className="material-symbols-outlined text-lg">rule</span>
          <span className="text-[9px] font-bold uppercase tracking-wider">Auditar</span>
        </button>
        <button
          onClick={() => setActiveTab("invites")}
          className={`flex flex-col items-center justify-center flex-1 h-full gap-1 transition-all ${activeTab === 'invites' ? 'text-primary' : 'text-ink/50 dark:text-white/40'}`}
        >
          <span className="material-symbols-outlined text-lg">mail</span>
          <span className="text-[9px] font-bold uppercase tracking-wider">Convites</span>
        </button>
      </div>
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
