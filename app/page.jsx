"use client";

import React, { useState } from 'react';

export default function Home() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Inscrição confirmada na lista de espera!');
    setEmail("");
  };

  return (
    <>
      {/* The Global Squiggle (Organic Line) */}
      <svg className="absolute top-0 right-0 w-full h-full pointer-events-none z-0" viewBox="0 0 1000 2000" preserveAspectRatio="none">
        <path d="M 700,-100 C 900,200 600,400 800,700 C 1000,1000 200,1200 400,1600 C 600,2000 300,2200 500,2500" fill="none" stroke="url(#squiggleGrad)" strokeWidth="60" strokeLinecap="round" />
        <defs>
          <linearGradient id="squiggleGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#fbcfe8" />
            <stop offset="30%" stopColor="#f48c25" />
            <stop offset="60%" stopColor="#b5e61d" />
            <stop offset="100%" stopColor="#99d9ea" />
          </linearGradient>
        </defs>
      </svg>

      {/* SECTION 1: HERO */}
      <section className="w-full bg-[#FDFCFB] min-h-[90vh] flex flex-col pt-8 pb-24 px-6 md:px-16 relative z-10" style={{ backgroundImage: "radial-gradient(rgba(26, 26, 26, 0.05) 1.5px, transparent 1.5px)", backgroundSize: "24px 24px" }}>
        {/* Header / Logo */}
        <header className="w-full max-w-7xl mx-auto flex justify-center md:justify-start items-center mb-16 md:mb-10">
          <img src="/assets/logo_oqfjf.svg" alt="O Que Fazer em JF" className="h-14 md:h-16 w-auto hover:scale-105 transition-transform" />
        </header>

        {/* Hero Content */}
        <div className="w-full max-w-4xl mx-auto flex flex-col items-center justify-center flex-grow relative z-20">
          <div className="flex flex-col space-y-8 w-full px-4 sm:px-0 text-center items-center">
            <div className="space-y-6 flex flex-col items-center">
              {/* Tag Sticker */}
              <div className="bg-accent-pink border-2 border-ink px-4 py-1.5 rounded-full shadow-[2px_2px_0_0_#1A1A1A] rotate-[-2deg] inline-block text-[10px] sm:text-xs font-black text-ink uppercase tracking-wider hover:scale-105 cursor-default transition-transform">
                A resposta para
              </div>

              {/* Title */}
              <h1 className="flex flex-col items-center justify-center gap-2 sm:gap-3 tracking-tight text-ink">
                <span className="font-headline text-5xl sm:text-6xl md:text-7xl leading-[0.9] text-center">
                  "o que fazer<br className="sm:hidden" /> em JF hoje?"
                </span>
                <span className="font-body font-black text-[10px] sm:text-sm text-ink/60 uppercase tracking-[0.2em] -mt-1 sm:-mt-2">
                  na palma da sua mão.
                </span>
              </h1>

              <p className="text-ink/80 text-base sm:text-[1.1rem] max-w-xl leading-relaxed font-bold">
                A sua página favorita de dicas está virando um app! Entre na lista de espera para descobrir rolês pela sua vibe e destravar descontos exclusivos.
              </p>
            </div>

            {/* Form Waitlist */}
            <div className="space-y-6 pt-6 border-t-2 border-ink/10 w-full max-w-xl flex flex-col items-center">
              <form onSubmit={handleSubmit} className="w-full flex flex-col sm:flex-row items-center gap-3 sm:gap-0 focus-within:-translate-y-1 transition-all">
                <input
                  type="email"
                  placeholder="Seu melhor e-mail..."
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full sm:flex-grow min-w-0 bg-white border-[3px] border-ink sm:border-r-0 rounded-full sm:rounded-r-none ring-0 focus:ring-0 px-6 py-4 text-base font-bold placeholder:text-ink/30 text-ink text-center shadow-[4px_4px_0_0_#1A1A1A] sm:shadow-none sm:z-0"
                />
                <button type="submit" className="w-full sm:w-auto bg-primary hover:bg-retro-teal text-white border-[3px] border-ink font-black text-sm uppercase tracking-wider px-8 py-4 rounded-full shadow-[4px_4px_0_0_#1A1A1A] hover:translate-y-0.5 hover:shadow-[2px_2px_0_0_#1A1A1A] active:scale-95 transition-all whitespace-nowrap relative z-10 sm:-ml-8">
                  Entrar na lista
                </button>
              </form>

              {/* Waitlist Counter */}
              <div className="flex flex-col sm:flex-row items-center gap-6">
                <span className="bg-accent-green text-ink border-2 border-ink px-4 py-1.5 rounded-full text-xs font-black shadow-[2px_2px_0_0_#1A1A1A] rotate-[-1deg]">
                  🔥 Seja um dos primeiros
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: O APP */}
      <section className="w-full bg-retro-cream py-24 md:py-32 px-6 md:px-16 relative z-10 -mt-10">
        <div className="absolute top-0 left-0 w-full h-16 bg-[#FDFCFB] transform origin-top-left -skew-y-2 z-10"></div>

        <div className="w-full max-w-5xl mx-auto flex flex-col lg:flex-row items-center justify-center gap-16 lg:gap-20 relative z-20 pt-10">
          {/* Left: Text & Features */}
          <div className="w-full lg:w-1/2 flex flex-col items-center sm:items-start text-center sm:text-left">
            <h2 className="font-headline font-extrabold text-5xl md:text-6xl lg:text-[4.5rem] leading-[1] tracking-tight text-ink mb-6">
              Seu novo guia<br />de bolso.
            </h2>
            <p className="font-bold text-lg md:text-xl leading-relaxed mb-10 max-w-md text-ink/80">
              O aplicativo vai transformar a forma como você vive e explora a cidade.
            </p>

            <div className="space-y-6 w-full max-w-md">
              {/* Feature 1 */}
              <div className="flex items-start gap-4">
                <div className="bg-white border-2 border-ink p-2 rounded-xl shadow-hard-sm transform rotate-[-3deg]">
                  <span className="material-symbols-outlined text-3xl text-primary">mood</span>
                </div>
                <div className="text-left">
                  <h4 className="font-headline text-xl text-ink">Filtre pelo seu Momento</h4>
                  <p className="font-bold text-ink/70 text-sm mt-1">Chega de buscar só por "sushi". Filtre lugares direto por "Ir a dois" ou "Trabalhar".</p>
                </div>
              </div>
              {/* Feature 2 */}
              <div className="flex items-start gap-4">
                <div className="bg-white border-2 border-ink p-2 rounded-xl shadow-hard-sm transform rotate-[2deg]">
                  <span className="material-symbols-outlined text-3xl text-retro-teal">loyalty</span>
                </div>
                <div className="text-left">
                  <h4 className="font-headline text-xl text-ink">Clube de Descontos</h4>
                  <p className="font-bold text-ink/70 text-sm mt-1">Benefícios exclusivos e cupons nos melhores parceiros.</p>
                </div>
              </div>
              {/* Feature 3 */}
              <div className="flex items-start gap-4">
                <div className="bg-white border-2 border-ink p-2 rounded-xl shadow-hard-sm transform rotate-[-1deg]">
                  <span className="material-symbols-outlined text-3xl text-accent-blue">map</span>
                </div>
                <div className="text-left">
                  <h4 className="font-headline text-xl text-ink">Roteiros Prontos</h4>
                  <p className="font-bold text-ink/70 text-sm mt-1">Não sabe o que fazer hoje? Pegue um dos nossos roteiros curados.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Mockup */}
          <div className="w-full lg:w-1/2 flex justify-center pt-8 lg:pt-0">
            <div className="relative border-ink border-[8px] sm:border-[12px] rounded-[2.5rem] h-[450px] sm:h-[550px] w-[220px] sm:w-[280px] shadow-[12px_12px_0_0_#1A1A1A] bg-white overflow-hidden transform hover:scale-105 transition-transform duration-500 rotate-3 hover:rotate-0">
              <div className="absolute top-2 sm:top-3 left-1/2 -translate-x-1/2 w-20 sm:w-24 h-5 sm:h-6 bg-ink rounded-full z-20"></div>

              <div className="w-full h-full bg-[#FDFCFB] flex flex-col font-body relative overflow-hidden">
                <div className="px-4 pt-10 sm:pt-12 pb-3 flex justify-between items-center bg-white border-b-2 border-ink/10 relative z-10">
                  <div>
                    <p className="text-[9px] sm:text-[10px] text-ink/50 uppercase tracking-widest font-black">Bem-vindo,</p>
                    <p className="text-xs sm:text-sm font-black text-ink">Buscando o que fazer?</p>
                  </div>
                  <img src="/oqfjf/assets/giovani.jpg" className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border-2 border-ink object-cover" alt="Perfil" />
                </div>

                <div className="px-4 py-3 sm:py-4 relative z-10">
                  <div className="bg-white border-2 border-ink rounded-xl px-3 py-2 flex items-center gap-2 shadow-[2px_2px_0_0_#1A1A1A]">
                    <span className="material-symbols-outlined text-ink/40 text-base sm:text-lg">search</span>
                    <span className="text-[10px] sm:text-xs font-bold text-ink/40">Qual a sua vibe hoje?</span>
                  </div>
                </div>

                <div className="px-4 flex gap-2 overflow-hidden mb-3 sm:mb-4 relative z-10">
                  <span className="bg-primary text-white border-2 border-ink px-3 py-1 rounded-full text-[9px] sm:text-[10px] font-black whitespace-nowrap shadow-[1px_1px_0_0_#1A1A1A]">❤️ A dois</span>
                  <span className="bg-white text-ink border-2 border-ink px-3 py-1 rounded-full text-[9px] sm:text-[10px] font-black whitespace-nowrap shadow-[1px_1px_0_0_#1A1A1A]">💻 Trabalhar</span>
                  <span className="bg-white text-ink border-2 border-ink px-3 py-1 rounded-full text-[9px] sm:text-[10px] font-black whitespace-nowrap shadow-[1px_1px_0_0_#1A1A1A]">🎉 Pra agitar</span>
                </div>

                <div className="px-4 flex-grow pb-4 relative z-10">
                  <div className="bg-cacau-sapphire rounded-2xl border-2 border-ink h-full min-h-[140px] sm:min-h-[180px] p-3 sm:p-4 relative overflow-hidden flex flex-col justify-end shadow-[2px_2px_0_0_#1A1A1A]">
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/40 to-transparent z-10"></div>
                    <img src="https://images.unsplash.com/photo-1551024506-0cb4a1cb48cb?q=80&w=400&auto=format&fit=crop" className="absolute inset-0 w-full h-full object-cover" alt="Card Image" />

                    <div className="relative z-20">
                      <span className="bg-white text-ink text-[7px] sm:text-[8px] font-black uppercase px-2 py-0.5 rounded-full mb-1 sm:mb-2 inline-block">Concurso Ativo</span>
                      <p className="text-white font-headline text-base sm:text-xl leading-none mb-1">Pé de Cacau</p>
                      <p className="text-white/90 text-[9px] sm:text-[10px] font-bold">Explore 26 sobremesas exclusivas em JF.</p>
                    </div>
                  </div>
                </div>

                <div className="bg-white border-t-2 border-ink p-2 sm:p-3 flex justify-around items-center rounded-b-[2rem] relative z-10">
                  <span className="material-symbols-outlined text-primary text-lg sm:text-xl">home</span>
                  <span className="material-symbols-outlined text-ink/30 text-lg sm:text-xl">map</span>
                  <span className="material-symbols-outlined text-ink/30 text-lg sm:text-xl">loyalty</span>
                  <span className="material-symbols-outlined text-ink/30 text-lg sm:text-xl">person</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2.5: A DOR / VIBES */}
      <section className="w-full bg-[#FDFCFB] py-24 md:py-32 px-6 md:px-16 relative z-10 -mt-10">
        <div className="absolute top-0 left-0 w-full h-16 bg-primary transform origin-top-left -skew-y-2 z-10"></div>

        <div className="w-full max-w-6xl mx-auto flex flex-col items-center text-center relative z-20 pt-10">
          <h2 className="font-headline font-extrabold text-4xl md:text-5xl lg:text-6xl leading-[1.1] tracking-tight text-ink mb-6">
            A gente sabe o perrengue<br className="hidden md:inline" /> que é decidir o rolê.
          </h2>
          <p className="font-bold text-base md:text-xl leading-relaxed max-w-3xl text-ink/70 mb-16">
            Às vezes você só quer um lugar intimista pra um date. Ou quer saber qual barzinho tem banda ao vivo hoje. Procurar no Google por "bares perto de mim" não resolve o seu problema.
          </p>

          {/* DESKTOP LAYOUT: Flex Wrap (Visible only on desktop/tablet) */}
          <div className="hidden sm:flex flex-wrap justify-center gap-6 w-full mb-8">
            {/* Card 1 */}
            <div className="w-full sm:w-[calc(50%-1.5rem)] lg:w-[calc(33.333%-1.5rem)] bg-white border-[3px] border-ink p-6 rounded-2xl shadow-[6px_6px_0_0_#1A1A1A] transform rotate-[-2deg] hover:rotate-0 hover:-translate-y-2 transition-all duration-300 flex flex-col items-start text-left">
              <span className="material-symbols-outlined text-4xl text-primary mb-4">favorite</span>
              <h3 className="font-headline text-2xl text-ink mb-2">Ir a dois</h3>
              <p className="font-bold text-ink/80 text-sm">Luz baixa, clima intimista e cardápio perfeito pra impressionar.</p>
            </div>

            {/* Card 2 */}
            <div className="w-full sm:w-[calc(50%-1.5rem)] lg:w-[calc(33.333%-1.5rem)] bg-retro-cream border-[3px] border-ink p-6 rounded-2xl shadow-[6px_6px_0_0_#1A1A1A] transform rotate-[3deg] hover:rotate-0 hover:-translate-y-2 transition-all duration-300 flex flex-col items-start text-left">
              <span className="material-symbols-outlined text-4xl text-retro-teal mb-4">music_note</span>
              <h3 className="font-headline text-2xl text-ink mb-2">Música ao Vivo</h3>
              <p className="font-bold text-ink/80 text-sm">A agenda completa: quem vai tocar, onde e que horas começa.</p>
            </div>

            {/* Card 3 */}
            <div className="w-full sm:w-[calc(50%-1.5rem)] lg:w-[calc(33.333%-1.5rem)] bg-cacau-sky border-[3px] border-ink p-6 rounded-2xl shadow-[6px_6px_0_0_#1A1A1A] transform rotate-[-1deg] hover:rotate-0 hover:-translate-y-2 transition-all duration-300 flex flex-col items-start text-left">
              <span className="material-symbols-outlined text-4xl text-accent-blue mb-4">celebration</span>
              <h3 className="font-headline text-2xl text-ink mb-2">Com a galera</h3>
              <p className="font-bold text-ink/80 text-sm">Mesa grande, chopp gelado e barulho totalmente permitido.</p>
            </div>

            {/* Card 4 */}
            <div className="w-full sm:w-[calc(50%-1.5rem)] lg:w-[calc(33.333%-1.5rem)] bg-cacau-petal border-[3px] border-ink p-6 rounded-2xl shadow-[6px_6px_0_0_#1A1A1A] transform rotate-[2deg] hover:rotate-0 hover:-translate-y-2 transition-all duration-300 flex flex-col items-start text-left">
              <span className="material-symbols-outlined text-4xl text-ink mb-4">groups</span>
              <h3 className="font-headline text-2xl text-ink mb-2">Com a família</h3>
              <p className="font-bold text-ink/80 text-sm">Espaço seguro, confortável e preparado para agradar a todos.</p>
            </div>

            {/* Card 5 */}
            <div className="w-full sm:w-[calc(50%-1.5rem)] lg:w-[calc(33.333%-1.5rem)] bg-white border-[3px] border-ink p-6 rounded-2xl shadow-[6px_6px_0_0_#1A1A1A] transform rotate-[-3deg] hover:rotate-0 hover:-translate-y-2 transition-all duration-300 flex flex-col items-start text-left">
              <span className="material-symbols-outlined text-4xl text-ink mb-4">pets</span>
              <h3 className="font-headline text-2xl text-ink mb-2">Pet Friendly</h3>
              <p className="font-bold text-ink/80 text-sm">Porque o seu melhor amigo também merece curtir o rolê.</p>
            </div>
          </div>

          {/* MOBILE LAYOUT: Stacking Sticky Cards (Visible only on mobile) */}
          <div className="sm:hidden relative space-y-8 w-full max-w-sm mx-auto mb-12 pt-4">
            {/* Card 1 */}
            <div className="sticky top-[80px] bg-white border-[3px] border-ink p-5 rounded-2xl shadow-[6px_6px_0_0_#1A1A1A] flex flex-col items-start text-left">
              <span className="material-symbols-outlined text-3xl text-primary mb-3">favorite</span>
              <h3 className="font-headline text-lg text-ink mb-1">Ir a dois</h3>
              <p className="font-bold text-ink/80 text-xs">Luz baixa, clima intimista e cardápio perfeito pra impressionar.</p>
            </div>

            {/* Card 2 */}
            <div className="sticky top-[100px] bg-retro-cream border-[3px] border-ink p-5 rounded-2xl shadow-[6px_6px_0_0_#1A1A1A] flex flex-col items-start text-left">
              <span className="material-symbols-outlined text-3xl text-retro-teal mb-3">music_note</span>
              <h3 className="font-headline text-lg text-ink mb-1">Música ao Vivo</h3>
              <p className="font-bold text-ink/80 text-xs">A agenda completa: quem vai tocar, onde e que horas começa.</p>
            </div>

            {/* Card 3 */}
            <div className="sticky top-[120px] bg-cacau-sky border-[3px] border-ink p-5 rounded-2xl shadow-[6px_6px_0_0_#1A1A1A] flex flex-col items-start text-left">
              <span className="material-symbols-outlined text-3xl text-accent-blue mb-3">celebration</span>
              <h3 className="font-headline text-lg text-ink mb-1">Com a galera</h3>
              <p className="font-bold text-ink/80 text-xs">Mesa grande, chopp gelado e barulho totalmente permitido.</p>
            </div>

            {/* Card 4 */}
            <div className="sticky top-[140px] bg-cacau-petal border-[3px] border-ink p-5 rounded-2xl shadow-[6px_6px_0_0_#1A1A1A] flex flex-col items-start text-left">
              <span className="material-symbols-outlined text-3xl text-ink mb-3">groups</span>
              <h3 className="font-headline text-lg text-ink mb-1">Com a família</h3>
              <p className="font-bold text-ink/80 text-xs">Espaço seguro, confortável e preparado para agradar a todos.</p>
            </div>

            {/* Card 5 */}
            <div className="sticky top-[160px] bg-white border-[3px] border-ink p-5 rounded-2xl shadow-[6px_6px_0_0_#1A1A1A] flex flex-col items-start text-left">
              <span className="material-symbols-outlined text-3xl text-ink mb-3">pets</span>
              <h3 className="font-headline text-lg text-ink mb-1">Pet Friendly</h3>
              <p className="font-bold text-ink/80 text-xs">Porque o seu melhor amigo também merece curtir o rolê.</p>
            </div>
          </div>

          <div className="mt-8">
            <span className="bg-primary text-white border-2 border-ink px-6 py-2 rounded-full text-xs font-black uppercase tracking-widest shadow-[2px_2px_0_0_#1A1A1A] inline-block rotate-[1deg] hover:rotate-0 transition-transform">
              E as opções não param por aí...
            </span>
          </div>
        </div>
      </section>

      {/* SECTION 3: PÉ DE CACAU */}
      <section className="w-full bg-cacau-sapphire py-24 md:py-32 px-6 md:px-16 relative z-10 -mt-10">
        <div className="absolute top-0 left-0 w-full h-16 bg-[#FDFCFB] transform origin-top-left -skew-y-2 z-10"></div>

        <div className="w-full max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16 relative z-20 pt-10">
          <div className="w-full lg:w-1/2 lg:-mt-40">
            <div className="bg-cacau-petal border-4 border-ink rounded-[3rem] p-8 md:p-12 shadow-[16px_16px_0_0_#1A1A1A] rotate-[-2deg] hover:rotate-0 transition-transform duration-500 relative overflow-hidden group">
              <img src="https://images.unsplash.com/photo-1551024506-0cb4a1cb48cb?q=80&w=800&auto=format&fit=crop" className="w-full h-64 md:h-96 object-cover rounded-2xl border-4 border-ink mb-6 group-hover:scale-105 transition-transform duration-700" alt="Sobremesa Pé de Cacau" />
              <div className="flex justify-between items-end">
                <div>
                  <span className="bg-white border-2 border-ink text-ink text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full shadow-hard-sm mb-4 inline-block">Concurso Ativo</span>
                  <h3 className="font-headline text-4xl sm:text-6xl text-ink leading-none">Pé de Cacau</h3>
                </div>
                <span className="text-ink font-mono font-black text-sm rotate-90 transform origin-right opacity-50 hidden sm:block">1 A 31 JULHO</span>
              </div>
            </div>
          </div>

          <div className="w-full lg:w-1/2 text-white flex flex-col items-center sm:items-start text-center sm:text-left">
            <h2 className="font-headline font-extrabold text-6xl md:text-7xl lg:text-[5.5rem] leading-[1] tracking-tight text-[#bed3ea] mb-8">
              Rolando <br /><span class="text-white">agora.</span>
            </h2>
            <p className="font-bold text-lg md:text-xl leading-relaxed mb-10 max-w-md text-[#bed3ea]">
              A maior rota de sobremesas de Juiz de Fora já começou! Experimente criações exclusivas em 26 cafeterias.
            </p>
            <a href="https://pedecacau.oqfjf.com" target="_blank" className="inline-flex items-center gap-3 bg-white hover:bg-cacau-petal text-ink font-black text-lg px-8 py-4 rounded-full border-[3px] border-ink shadow-[4px_4px_0_0_#1A1A1A] hover:shadow-[2px_2px_0_0_#1A1A1A] hover:translate-y-0.5 active:scale-95 transition-all w-full justify-center sm:w-auto">
              Votar e conhecer <span className="material-symbols-outlined text-2xl">arrow_forward</span>
            </a>
          </div>
        </div>
      </section>

      {/* SECTION 4: FAQ & FOOTER */}
      <section className="w-full bg-[#FDFCFB] pt-16 pb-16 px-6 md:px-16 relative z-10">
        <div className="w-full max-w-4xl mx-auto pt-8 pb-24">
          <h2 className="font-headline text-4xl sm:text-5xl text-ink mb-12 text-center uppercase">Ficou alguma dúvida?</h2>

          <div className="space-y-6">
            <details className="group bg-white rounded-3xl p-6 md:p-8 border-4 border-ink shadow-[8px_8px_0_0_#1A1A1A] cursor-pointer">
              <summary className="flex justify-between items-center font-headline text-xl sm:text-2xl text-ink list-none">
                <span>O que é o novo O Que Fazer em JF?</span>
                <span className="material-symbols-outlined group-open:rotate-45 transition-transform duration-300 text-3xl">add</span>
              </summary>
              <p className="mt-6 text-base sm:text-lg text-ink/80 leading-relaxed font-bold border-t-2 border-ink/10 pt-6">
                Somos a maior página de dicas e experiências de Juiz de Fora. Agora, estamos nos transformando em um portal e aplicativo completo para ajudar você a decidir o seu próximo momento na cidade.
              </p>
            </details>

            <details className="group bg-white rounded-3xl p-6 md:p-8 border-4 border-ink shadow-[8px_8px_0_0_#1A1A1A] cursor-pointer">
              <summary className="flex justify-between items-center font-headline text-xl sm:text-2xl text-ink list-none">
                <span>Onde posso votar no Pé de Cacau?</span>
                <span className="material-symbols-outlined group-open:rotate-45 transition-transform duration-300 text-3xl">add</span>
              </summary>
              <p className="mt-6 text-base sm:text-lg text-ink/80 leading-relaxed font-bold border-t-2 border-ink/10 pt-6">
                O concurso de sobremesas Pé de Cacau está rolando de 1 a 31 de julho. Vote e conheça mais acessando{" "}
                <a href="https://pedecacau.oqfjf.com" target="_blank" className="underline decoration-4 underline-offset-4 text-cacau-sapphire">
                  pedecacau.oqfjf.com
                </a>.
              </p>
            </details>
          </div>
        </div>

        <footer className="w-full max-w-7xl mx-auto border-t-2 border-ink/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-ink font-bold text-sm">
          <p>&copy; 2026 O Que Fazer em JF.</p>
          <p className="tracking-widest uppercase">Juiz de Fora — MG</p>
        </footer>
      </section>
    </>
  );
}
