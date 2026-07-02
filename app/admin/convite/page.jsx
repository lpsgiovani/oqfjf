"use client";

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';

function ConviteContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get('token');

  const [db, setDb] = useState(null);
  const [contestKey, setContestKey] = useState("pedecacau");
  const [invite, setInvite] = useState(null);
  const [participant, setParticipant] = useState(null);
  const [places, setPlaces] = useState([]);

  // Form steps: 'validation' | 'place_select' | 'details' | 'success' | 'error'
  const [step, setStep] = useState('validation');
  const [errorMsg, setErrorMsg] = useState("");

  // Place step states
  const [selectedPlaceId, setSelectedPlaceId] = useState("");
  const [showCreatePlaceForm, setShowCreatePlaceForm] = useState(false);
  const [newPlaceName, setNewPlaceName] = useState("");

  // Participant form states
  const [name, setName] = useState("");
  const [dishName, setDishName] = useState("");
  const [desc, setDesc] = useState("");
  const [instagram, setInstagram] = useState("");
  const [phone, setPhone] = useState("");
  const [branches, setBranches] = useState([]);

  const getContestConfig = () => {
    switch (contestKey) {
      case 'pedecacau':
        return {
          title: "Pé de Cacau 2026",
          typeName: "Sobremesa",
          logo: "/assets/concursos/logo_pedecacau.svg",
          logoColor: "#ffffff",
          headerColor: "#0551a7",
          primaryColor: "#0551a7",
          isSvg: true,
          dishLabel: "Nome da Sobremesa Concorrente",
          dishPlaceholder: "Ex: Torta de Cacau com Avelã",
          descPlaceholder: "Descreva brevemente o que é a sobremesa e liste seus ingredientes principais de forma simples e direta."
        };
      case 'pedecafe':
        return {
          title: "Pé de Café 2026",
          typeName: "Combo",
          logo: "/assets/concursos/logo_pedecafe.png",
          logoColor: null,
          headerColor: "#0551a7",
          primaryColor: "#0551a7",
          isSvg: false,
          dishLabel: "Nome do Combo Concorrente",
          dishPlaceholder: "Ex: Combo Espresso + Pão de Queijo Recheado",
          descPlaceholder: "Descreva brevemente o que é o combo e liste seus componentes principais de forma simples e direta."
        };
      case 'massamassa':
        return {
          title: "Massa a Massa 2026",
          typeName: "Pizza",
          logo: "/assets/concursos/logo_massamassa.svg",
          logoColor: "#ffffff",
          headerColor: "#1D371D",
          primaryColor: "#1D371D",
          isSvg: true,
          dishLabel: "Nome da Pizza Concorrente",
          dishPlaceholder: "Ex: Pizza de Calabresa",
          descPlaceholder: "Descreva brevemente o que é a pizza e liste seus ingredientes de cobertura e tipo de massa de forma simples e direta."
        };
      default:
        return {
          title: "Inscrição de Participante",
          typeName: "Prato",
          logo: null,
          logoColor: null,
          headerColor: null,
          primaryColor: "#f48c25",
          isSvg: false,
          dishLabel: "Nome do Prato/Sobremesa Concorrente",
          dishPlaceholder: "Ex: Hambúrguer Artesanal com Fritas",
          descPlaceholder: "Descreva brevemente o que é o prato e liste seus ingredientes principais de forma simples e direta."
        };
    }
  };

  const contestConfig = getContestConfig();

  // Load database and validate token
  useEffect(() => {
    const saved = localStorage.getItem('oqfjf_db');
    if (!saved) {
      setErrorMsg("Nenhum concurso configurado no sistema. Entre no painel do administrador primeiro.");
      setStep('error');
      return;
    }

    const fullDb = JSON.parse(saved);
    setDb(fullDb);

    // Find token in any contest
    let foundInvite = null;
    let foundContestKey = "";
    Object.keys(fullDb).forEach(key => {
      const inv = (fullDb[key].invites || []).find(i => i.token === token && i.status !== 'Revogado');
      if (inv) {
        foundInvite = inv;
        foundContestKey = key;
      }
    });

    if (!foundInvite) {
      setErrorMsg("Link de convite inválido ou revogado. Solicite um novo acesso ao organizador.");
      setStep('error');
      return;
    }

    // Check expiration deadline
    if (foundInvite.deadline) {
      const deadlineDate = new Date(foundInvite.deadline + "T23:59:59");
      if (new Date() > deadlineDate) {
        setErrorMsg("Este link de convite expirou. Solicite um novo link ao organizador do concurso.");
        setStep('error');
        return;
      }
    }

    setContestKey(foundContestKey);
    setInvite(foundInvite);
    setPlaces(fullDb[foundContestKey].places || []);

    // Set opened status
    if (foundInvite.status === 'Pendente') {
      foundInvite.status = 'Aberto';
      foundInvite.openedAt = new Date().toISOString();
      localStorage.setItem('oqfjf_db', JSON.stringify(fullDb));
    }

    // Look for existing participant or create it if pre-linked place exists
    const activeContestDb = fullDb[foundContestKey];
    let existingPart = null;

    if (foundInvite.placeId) {
      existingPart = (activeContestDb.participants || []).find(p => p.placeId === foundInvite.placeId);
      setSelectedPlaceId(foundInvite.placeId.toString());

      if (!existingPart) {
        const place = activeContestDb.places.find(p => p.id === foundInvite.placeId);
        if (place) {
          // Look for previous participation in other contests to pre-fill details (cross-contest reuse)
          let prevPart = null;
          Object.keys(fullDb).forEach(k => {
            if (k !== foundContestKey) {
              const found = (fullDb[k].participants || []).find(p => p.placeId === foundInvite.placeId);
              if (found) {
                prevPart = found;
              }
            }
          });

          existingPart = {
            id: Date.now(),
            placeId: foundInvite.placeId,
            name: foundInvite.companyName || place.name,
            dishName: "",
            desc: prevPart ? prevPart.desc : "",
            instagram: prevPart ? prevPart.instagram : "",
            phone: prevPart ? prevPart.phone : "",
            score: 5.0,
            scoresByCriteria: {},
            votes: 0,
            status: "Rascunho",
            branches: prevPart && prevPart.branches && prevPart.branches.length > 0 ? prevPart.branches : (place.branches || [])
          };
          activeContestDb.participants = [...(activeContestDb.participants || []), existingPart];
          localStorage.setItem('oqfjf_db', JSON.stringify(fullDb));
        }
      }
    }

    if (existingPart) {
      setParticipant(existingPart);
      loadParticipantIntoForm(existingPart, activeContestDb.places.find(p => p.id === existingPart.placeId));
      setStep('details');
    } else {
      // Direct to select place (only if invite was created without a pre-linked place)
      setStep('place_select');
    }
  }, [token]);

  const loadParticipantIntoForm = (part, place) => {
    setName(part.name || invite?.companyName || place?.name || "");
    setDishName(part.dishName || "");
    setDesc(part.desc || "");
    setInstagram(part.instagram || "");
    setPhone(part.phone || "");

    // Set branches - pre-check participating ones
    const placeBranches = place?.branches || [];
    const partBranches = part.branches || [];

    const mappedBranches = placeBranches.map(pb => {
      const activeBranch = partBranches.find(ab => ab.address === pb.address);
      return {
        address: pb.address,
        hours: activeBranch ? activeBranch.hours : pb.hours,
        selected: !!activeBranch
      };
    });
    setBranches(mappedBranches);
  };

  const handleSelectPlace = () => {
    if (!selectedPlaceId) return;

    const activeContestDb = db[contestKey];
    const placeId = parseInt(selectedPlaceId);

    // Validate uniqueness: 1 place = 1 participant per contest
    const duplicate = (activeContestDb.participants || []).find(p => p.placeId === placeId);
    if (duplicate) {
      alert("Este estabelecimento já possui uma inscrição registrada para este concurso!");
      return;
    }

    const place = activeContestDb.places.find(p => p.id === placeId);

    // Create participant entry
    const newPart = {
      id: Date.now(),
      placeId: placeId,
      name: place.name,
      dishName: "",
      desc: "",
      instagram: "",
      phone: "",
      score: 5.0,
      scoresByCriteria: {},
      votes: 0,
      status: "Rascunho",
      branches: []
    };

    activeContestDb.participants = [...(activeContestDb.participants || []), newPart];
    invite.placeId = placeId;

    localStorage.setItem('oqfjf_db', JSON.stringify(db));
    setParticipant(newPart);
    loadParticipantIntoForm(newPart, place);
    setStep('details');
  };

  const handleCreateNewPlace = () => {
    if (!newPlaceName.trim()) return;

    const activeContestDb = db[contestKey];
    const newPlaceId = Date.now();

    const newPlace = {
      id: newPlaceId,
      name: newPlaceName,
      branches: []
    };

    const newPart = {
      id: newPlaceId + 1,
      placeId: newPlaceId,
      name: newPlaceName,
      dishName: "",
      desc: "",
      instagram: "",
      phone: "",
      score: 5.0,
      scoresByCriteria: {},
      votes: 0,
      status: "Rascunho",
      branches: []
    };

    activeContestDb.places = [...(activeContestDb.places || []), newPlace];
    activeContestDb.participants = [...(activeContestDb.participants || []), newPart];
    invite.placeId = newPlaceId;

    localStorage.setItem('oqfjf_db', JSON.stringify(db));

    setPlaces(activeContestDb.places);
    setParticipant(newPart);
    loadParticipantIntoForm(newPart, newPlace);
    setStep('details');
  };

  const handleAddBranchField = () => {
    setBranches([...branches, { address: "", hours: "", selected: true }]);
  };

  const handleRemoveBranchField = (index) => {
    setBranches(branches.filter((_, i) => i !== index));
  };

  const handleUpdateBranchField = (index, field, value) => {
    const updated = branches.map((b, i) => i === index ? { ...b, [field]: value } : b);
    setBranches(updated);
  };


  const saveDraft = () => {
    if (!participant) return;

    const activeContestDb = db[contestKey];
    const updatedParticipants = activeContestDb.participants.map(p => {
      if (p.id === participant.id) {
        return {
          ...p,
          name,
          dishName,
          desc,
          instagram,
          phone,
          branches: branches.filter(b => b.selected).map(b => ({ address: b.address, hours: b.hours }))
        };
      }
      return p;
    });

    activeContestDb.participants = updatedParticipants;

    // Also save new branches to base place permanently
    const updatedPlaces = activeContestDb.places.map(pl => {
      if (pl.id === participant.placeId) {
        return {
          ...pl,
          branches: branches.map(b => ({ address: b.address, hours: b.hours }))
        };
      }
      return pl;
    });
    activeContestDb.places = updatedPlaces;

    localStorage.setItem('oqfjf_db', JSON.stringify(db));
    alert("Rascunho salvo com sucesso!");
  };

  const submitForReview = () => {
    if (!participant) return;
    if (!name || !dishName || !desc) {
      alert("Por favor, preencha o Nome do Estabelecimento, Nome do Prato e Descrição.");
      return;
    }

    const activeContestDb = db[contestKey];
    const updatedParticipants = activeContestDb.participants.map(p => {
      if (p.id === participant.id) {
        return {
          ...p,
          name,
          dishName,
          desc,
          instagram,
          phone,
          status: "Submetido",
          branches: branches.filter(b => b.selected).map(b => ({ address: b.address, hours: b.hours }))
        };
      }
      return p;
    });

    activeContestDb.participants = updatedParticipants;
    invite.status = 'Submetido';
    invite.submittedAt = new Date().toISOString();

    localStorage.setItem('oqfjf_db', JSON.stringify(db));
    setStep('success');
  };

  const isLocked = participant?.status === 'Aprovado';

  if (step === 'validation') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background-light dark:bg-ink text-ink dark:text-white p-6">
        <div className="text-center space-y-4">
          <span className="material-symbols-outlined text-4xl text-primary animate-spin">sync</span>
          <p className="text-sm font-semibold">Validando o seu convite especial...</p>
        </div>
      </div>
    );
  }

  if (step === 'error') {
    return (
      <div className="min-h-screen flex flex-col justify-between bg-slate-50 dark:bg-zinc-950 text-slate-900 dark:text-zinc-100 p-6 font-sans">
        <div className="flex-1 flex items-center justify-center py-12">
          <div className="max-w-md w-full bg-white dark:bg-zinc-900 border border-slate-200/80 dark:border-zinc-800 p-8 rounded-2xl shadow-sm text-center space-y-5">
            <div className="mx-auto w-12 h-12 rounded-full bg-red-50 dark:bg-red-950/30 flex items-center justify-center">
              <span className="material-symbols-outlined text-red-600 dark:text-red-400 text-2xl">warning</span>
            </div>

            <h2 className="text-xl font-semibold tracking-tight">Acesso Não Permitido</h2>
            <p className="text-sm leading-relaxed text-slate-500 dark:text-zinc-400">{errorMsg}</p>

            <div className="pt-5 border-t border-slate-100 dark:border-zinc-800">
              <p className="text-xs text-slate-400 dark:text-zinc-500 leading-relaxed">
                Se você representa um estabelecimento participante deste concurso, por favor entre em contato direto com a organização do portal.
              </p>
            </div>
          </div>
        </div>

        <footer className="py-6 text-center flex flex-col items-center justify-center gap-2 opacity-50">
          <img
            src="/assets/oqfjf_logo.svg"
            alt="O Que Fazer em JF Logo"
            className="h-6 w-auto opacity-40 hover:opacity-60 transition-opacity dark:invert"
          />
          <p className="text-[9px] font-semibold text-slate-400 dark:text-zinc-500 uppercase tracking-widest">
            Plataforma Oficial de Concursos
          </p>
        </footer>
      </div>
    );
  }

  if (step === 'success') {
    return (
      <div className="min-h-screen flex flex-col justify-between bg-slate-50 dark:bg-zinc-950 text-slate-900 dark:text-zinc-100 p-6 font-sans">
        <div className="flex-1 flex items-center justify-center py-12">
          <div className="max-w-md w-full bg-white dark:bg-zinc-900 border border-slate-200/80 dark:border-zinc-800 p-8 rounded-2xl shadow-sm text-center space-y-5">
            <div className="mx-auto w-12 h-12 rounded-full bg-emerald-50 dark:bg-emerald-950/30 flex items-center justify-center">
              <span className="material-symbols-outlined text-emerald-600 dark:text-emerald-400 text-2xl">check</span>
            </div>

            <h2 className="text-xl font-semibold tracking-tight">Inscrição Recebida!</h2>
            <p className="text-sm leading-relaxed text-slate-500 dark:text-zinc-400">
              Recebemos os dados de inscrição para o <span className="font-semibold text-slate-900 dark:text-white">{contestConfig.title}</span>. Nossa equipe já está revisando as informações.
            </p>

            <div className="pt-5 border-t border-slate-100 dark:border-zinc-800">
              <p className="text-xs text-slate-400 dark:text-zinc-500 leading-relaxed">
                Em breve o seu estabelecimento e seu prato estarão disponíveis para votação no site oficial do concurso.
              </p>
            </div>
          </div>
        </div>

        <footer className="py-6 text-center flex flex-col items-center justify-center gap-2 opacity-50">
          <img
            src="/assets/oqfjf_logo.svg"
            alt="O Que Fazer em JF Logo"
            className="h-6 w-auto opacity-40 hover:opacity-60 transition-opacity dark:invert"
          />
          <p className="text-[9px] font-semibold text-slate-400 dark:text-zinc-500 uppercase tracking-widest">
            Plataforma Oficial de Concursos
          </p>
        </footer>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-background-light dark:bg-ink text-ink dark:text-white transition-colors duration-500">
      {contestConfig.primaryColor && (
        <style dangerouslySetInnerHTML={{
          __html: `
          .text-primary { color: ${contestConfig.primaryColor} !important; }
          .bg-primary { background-color: ${contestConfig.primaryColor} !important; }
          .hover\\:bg-primary\\/10:hover { background-color: ${contestConfig.primaryColor}1a !important; }
          .focus\\:ring-primary:focus { --tw-ring-color: ${contestConfig.primaryColor} !important; }
          .focus\\:border-primary:focus { border-color: ${contestConfig.primaryColor} !important; }
          .border-primary { border-color: ${contestConfig.primaryColor} !important; }
        `}} />
      )}

      <header
        style={{
          backgroundColor: contestConfig.headerColor ? contestConfig.headerColor : undefined
        }}
        className={`sticky top-0 z-30 border-b border-ink/5 dark:border-white/5 backdrop-blur-md px-6 py-6 dark:!bg-ink/80 transition-colors duration-300 ${contestConfig.headerColor ? 'text-white' : 'text-ink dark:text-white'
          }`}
      >
        <div className="max-w-2xl mx-auto flex flex-col items-center justify-center text-center space-y-1.5">
          {contestConfig.logo ? (
            contestConfig.isSvg ? (
              <div
                style={{
                  backgroundColor: contestConfig.logoColor || 'white',
                  maskImage: `url(${contestConfig.logo})`,
                  WebkitMaskImage: `url(${contestConfig.logo})`,
                  maskSize: 'contain',
                  WebkitMaskSize: 'contain',
                  maskRepeat: 'no-repeat',
                  WebkitMaskRepeat: 'no-repeat',
                  maskPosition: 'center',
                  WebkitMaskPosition: 'center',
                }}
                className="h-11 w-44"
              />
            ) : (
              <img
                src={contestConfig.logo}
                alt={contestConfig.title}
                className="h-11 w-auto object-contain"
              />
            )
          ) : (
            <span className="text-sm font-semibold">
              {contestConfig.title}
            </span>
          )}
          <span className={`text-[10px] font-bold uppercase tracking-widest ${contestConfig.headerColor ? 'text-white/60 dark:text-white/40' : 'text-ink/40 dark:text-white/40'}`}>
            Inscrição do Participante
          </span>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-6 py-8 space-y-8">

        {isLocked && (
          <div className="p-4 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 rounded-2xl flex items-center gap-3 text-xs font-semibold">
            <span className="material-symbols-outlined text-lg">lock</span>
            <span>Esta inscrição já foi aprovada e está travada para alterações. Para correções adicionais, entre em contato com o organizador.</span>
          </div>
        )}

        {participant?.status === 'Ajustes' && (
          <div className="p-4 bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20 rounded-2xl flex items-center gap-3 text-xs font-semibold">
            <span className="material-symbols-outlined text-lg">info</span>
            <span>O organizador solicitou ajustes na sua inscrição. Por favor, revise as informações e submeta novamente.</span>
          </div>
        )}

        {/* STEP 1: PLACE SELECT */}
        {step === 'place_select' && (
          <div className="bg-white dark:bg-white/5 border border-ink/5 dark:border-white/10 p-6 sm:p-8 rounded-3xl shadow-sm space-y-6">
            <div>
              <h2 className="text-xl font-display uppercase tracking-tight">Selecione seu Estabelecimento</h2>
              <p className="text-xs text-ink/50 dark:text-white/50 mt-1">Vincule esta inscrição a um local existente para aproveitar os dados de filiais.</p>
            </div>

            {!showCreatePlaceForm ? (
              <div className="space-y-4">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-ink/40 dark:text-white/40 mb-2">Escolha uma Loja Existente</label>
                  <select
                    value={selectedPlaceId}
                    onChange={(e) => setSelectedPlaceId(e.target.value)}
                    className="w-full bg-ink/5 dark:bg-white/5 border border-ink/10 dark:border-white/10 rounded-xl py-3 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary text-ink dark:text-white"
                  >
                    <option className="bg-white dark:bg-zinc-900" value="">-- Selecionar Estabelecimento --</option>
                    {places.map(p => (
                      <option className="bg-white dark:bg-zinc-900" key={p.id} value={p.id}>{p.name}</option>
                    ))}
                  </select>
                </div>

                <div className="flex justify-between items-center pt-2">
                  <button
                    onClick={() => setShowCreatePlaceForm(true)}
                    className="text-xs font-bold text-primary hover:underline"
                  >
                    Não encontrou seu estabelecimento? Cadastre um novo
                  </button>
                  <button
                    onClick={handleSelectPlace}
                    disabled={!selectedPlaceId}
                    className="py-2.5 px-6 bg-primary hover:opacity-90 disabled:opacity-40 text-white text-xs font-semibold rounded-xl transition-all shadow-md"
                  >
                    Confirmar e Prosseguir
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-ink/40 dark:text-white/40 mb-2">Nome do Novo Estabelecimento</label>
                  <input
                    type="text"
                    required
                    value={newPlaceName}
                    onChange={(e) => setNewPlaceName(e.target.value)}
                    placeholder="Ex: Doce Café"
                    className="w-full bg-ink/5 dark:bg-white/5 border border-ink/10 dark:border-white/10 rounded-xl py-3 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary text-ink dark:text-white"
                  />
                </div>

                <div className="flex justify-between items-center pt-2">
                  <button
                    onClick={() => setShowCreatePlaceForm(false)}
                    className="text-xs font-bold text-ink/40 hover:underline"
                  >
                    Voltar para a seleção
                  </button>
                  <button
                    onClick={handleCreateNewPlace}
                    disabled={!newPlaceName.trim()}
                    className="py-2.5 px-6 bg-primary hover:opacity-90 disabled:opacity-40 text-white text-xs font-semibold rounded-xl transition-all shadow-md"
                  >
                    Cadastrar e Iniciar
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* STEP 2: INSCRIPTION DETAILS */}
        {step === 'details' && (
          <div className="bg-white dark:bg-white/5 border border-ink/5 dark:border-white/10 p-6 sm:p-8 rounded-3xl shadow-sm space-y-6">
            <div>
              <h2 className="text-lg font-bold text-ink dark:text-white">Dados da Inscrição</h2>
              <p className="text-xs text-ink/50 dark:text-white/50 mt-1">Preencha os detalhes do prato participante.</p>
            </div>

            <div className="space-y-5">
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-ink/40 dark:text-white/40 mb-2">Nome do Estabelecimento</label>
                <input
                  type="text"
                  required
                  disabled={isLocked}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ex: Maria Cacau - Cascatinha"
                  className="w-full bg-ink/5 dark:bg-white/5 border border-ink/10 dark:border-white/10 rounded-xl py-2.5 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary text-ink dark:text-white disabled:opacity-55"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-ink/40 dark:text-white/40 mb-2">{contestConfig.dishLabel}</label>
                  <input
                    type="text"
                    required
                    disabled={isLocked}
                    value={dishName}
                    onChange={(e) => setDishName(e.target.value)}
                    placeholder={contestConfig.dishPlaceholder}
                    className="w-full bg-ink/5 dark:bg-white/5 border border-ink/10 dark:border-white/10 rounded-xl py-2.5 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary text-ink dark:text-white disabled:opacity-55"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-ink/40 dark:text-white/40 mb-2">Instagram</label>
                  <input
                    type="text"
                    disabled={isLocked}
                    value={instagram}
                    onChange={(e) => setInstagram(e.target.value)}
                    className="w-full bg-ink/5 dark:bg-white/5 border border-ink/10 dark:border-white/10 rounded-xl py-2.5 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary text-ink dark:text-white disabled:opacity-55"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-ink/40 dark:text-white/40 mb-2">Descrição do prato</label>
                <textarea
                  required
                  disabled={isLocked}
                  value={desc}
                  onChange={(e) => setDesc(e.target.value)}
                  placeholder={contestConfig.descPlaceholder}
                  rows="4"
                  className="w-full bg-ink/5 dark:bg-white/5 border border-ink/10 dark:border-white/10 rounded-xl py-2.5 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary text-ink dark:text-white disabled:opacity-55 resize-none"
                />
              </div>

              <div className="border-t border-ink/5 dark:border-white/5 pt-4">
                <div className="mb-4">
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-primary">Filiais Participantes</label>
                </div>

                <div className="space-y-4">
                  {branches.map((branch, idx) => (
                    <div key={idx} className="p-4 bg-ink/5 dark:bg-white/5 rounded-2xl border border-ink/10 dark:border-white/10 relative space-y-3">
                      <div>
                        <div>
                          <label className="block text-[9px] font-bold uppercase tracking-wider text-ink/40 dark:text-white/40 mb-1">Endereço da Filial #{idx + 1}</label>
                          <input
                            type="text"
                            required
                            disabled={isLocked}
                            value={branch.address}
                            onChange={(e) => handleUpdateBranchField(idx, 'address', e.target.value)}
                            className="w-full bg-transparent border-b border-ink/20 dark:border-white/20 py-1 text-sm focus:outline-none focus:border-primary text-ink dark:text-white disabled:opacity-55"
                          />
                        </div>
                        <div className="mt-2.5">
                          <label className="block text-[9px] font-bold uppercase tracking-wider text-ink/40 dark:text-white/40 mb-1">Horário de Funcionamento</label>
                          <textarea
                            required
                            rows="2"
                            disabled={isLocked}
                            value={branch.hours}
                            onChange={(e) => handleUpdateBranchField(idx, 'hours', e.target.value)}
                            placeholder="Ex:&#10;Seg a Sex: 14h às 22h&#10;Sáb e Dom: 10h às 19h"
                            className="w-full bg-transparent border-b border-ink/20 dark:border-white/20 py-1 text-sm focus:outline-none focus:border-primary text-ink dark:text-white disabled:opacity-55 resize-none"
                          />
                        </div>
                      </div>

                      {!isLocked && (
                        <div className="flex justify-end pt-2 border-t border-ink/5 dark:border-white/5">
                          <button
                            type="button"
                            onClick={() => handleRemoveBranchField(idx)}
                            className="text-xs font-semibold text-red-500 hover:text-red-600 flex items-center gap-1.5 transition-colors"
                            title="Remover filial"
                          >
                            <span className="material-symbols-outlined text-sm">delete</span>
                            <span>Excluir Filial</span>
                          </button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                {!isLocked && (
                  <div className="pt-4 flex justify-start">
                    <button
                      type="button"
                      onClick={handleAddBranchField}
                      className="py-2.5 px-4 bg-ink/5 dark:bg-white/5 border border-ink/10 dark:border-white/10 hover:bg-ink/10 dark:hover:bg-white/10 text-primary rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all shadow-sm"
                    >
                      <span className="material-symbols-outlined text-sm">add</span>
                      <span>{branches.length === 0 ? "Adicionar Filial" : "Adicionar Outra Filial"}</span>
                    </button>
                  </div>
                )}
              </div>
            </div>

            {!isLocked && (
              <div className="border-t border-ink/5 dark:border-white/5 pt-6">
                <button
                  onClick={submitForReview}
                  className="w-full py-3 px-6 bg-primary hover:opacity-90 text-white text-sm font-semibold rounded-xl transition-all shadow-md flex items-center justify-center gap-2"
                >
                  Enviar Inscrição
                </button>
              </div>
            )}
          </div>
        )}
      </main>

      <footer className="mt-auto py-8 border-t border-ink/5 dark:border-white/5 text-center flex flex-col items-center justify-center gap-2">
        <img
          src="/assets/oqfjf_logo.svg"
          alt="O Que Fazer em JF Logo"
          className="h-7 w-auto opacity-30 hover:opacity-50 transition-opacity dark:invert"
        />
        <p className="text-[9px] font-semibold text-ink/20 dark:text-white/20 uppercase tracking-widest">
          Plataforma Oficial de Concursos
        </p>
      </footer>
    </div>
  );
}

export default function ConvitePage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center font-bold text-slate-500">Carregando convite...</div>}>
      <ConviteContent />
    </Suspense>
  );
}
