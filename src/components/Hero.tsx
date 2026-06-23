import React from 'react';
import { motion } from 'motion/react';
import * as Icons from 'lucide-react';
import { GENERAL_INFO } from '../data';

export default function Hero() {
  return (
    <section id="hero" className="relative overflow-hidden bg-[#FAF9F6] pt-10 pb-20 sm:pb-24 lg:py-28 flex flex-col items-center">
      {/* Background Image with elegant luxury semi-transparent light overlay */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <img
          src="https://i.imgur.com/6Fcnarj.jpeg"
          alt="Natureza e Horizonte Terras de São Bento"
          referrerPolicy="no-referrer"
          loading="eager"
          decoding="async"
          onError={(e) => {
            e.currentTarget.onerror = null;        // evita loop de erro
            e.currentTarget.style.display = 'none'; // some a imagem, mantém o fundo bege
          }}
          className="w-full h-full object-cover opacity-[0.35] scale-105 select-none transition-transform duration-[10000ms]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#FAF9F6]/35 via-[#FAF9F6]/75 to-[#FAF9F6]" />
      </div>

      {/* Delicate organic blur background glow for luxury feel */}
      <div className="absolute top-1/4 -left-64 w-96 h-96 rounded-full bg-stone-200/30 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -right-64 w-96 h-96 rounded-full bg-amber-100/20 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">

        {/* Left column: Text details (7 columns) */}
        <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 bg-white text-stone-800 border border-stone-200/80 px-4 py-2 rounded-none text-[9px] font-bold tracking-[0.2em] uppercase shadow-sm"
          >
            <Icons.Award className="w-3.5 h-3.5 text-stone-600" />
            Lançamento Oficial em Indaiatuba/SP
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-serif text-4xl sm:text-5xl lg:text-6xl font-light tracking-tight text-stone-900 leading-[1.12]"
          >
            Onde o horizonte se faz plano <br className="hidden sm:inline" />
            <span className="font-serif-italic text-[#BE8F45] font-normal italic">para o seu melhor projeto</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-stone-600 text-sm sm:text-base max-w-2xl mx-auto lg:mx-0 font-light leading-relaxed"
          >
            O <strong>Terras de São Bento</strong> é um oásis de sofisticação e calmaria em Indaiatuba.
            Lotes residenciais 100% planos <strong className="font-medium text-stone-900">a partir de 300m²</strong> em condomínio fechado exclusivo com apenas {GENERAL_INFO.totalLots} famílias, lazer completo e segurança privada de última geração.
          </motion.p>

          {/* Minimal Clean Badges */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-3"
          >
            <div className="bg-white border border-stone-200 p-5 rounded-none text-center shadow-sm hover:border-stone-400 transition-all duration-300">
              <span className="block text-xl sm:text-2xl font-serif font-bold text-[#BE8F45] tracking-wide">R$ 390.000</span>
              <span className="block text-[8px] text-stone-500 uppercase tracking-widest font-bold mt-2">À Vista no Lançamento</span>
            </div>
            <div className="bg-white border border-stone-200 p-5 rounded-none text-center shadow-sm hover:border-stone-400 transition-all duration-300">
              <span className="block text-xl sm:text-2xl font-serif font-bold text-[#BE8F45] tracking-wide">18x Fixo</span>
              <span className="block text-[8px] text-stone-500 uppercase tracking-widest font-bold mt-2">Sem Juros Direto</span>
            </div>
            <div className="bg-white border border-stone-200 p-5 rounded-none text-center col-span-2 sm:col-span-1 shadow-sm hover:border-stone-400 transition-all duration-300">
              <span className="block text-xl sm:text-2xl font-serif font-bold text-[#BE8F45] tracking-wide">Até 96 meses</span>
              <span className="block text-[8px] text-stone-500 uppercase tracking-widest font-bold mt-2">Financiamento Facilitado</span>
            </div>
          </motion.div>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-5"
          >
            <a
              href="#contato"
              className="w-full sm:w-auto bg-stone-950 text-white hover:bg-stone-800 border border-stone-900 px-8 py-4 uppercase text-[10px] font-bold tracking-[0.2em] transition-all duration-300 shadow-sm flex items-center justify-center gap-2"
            >
              <Icons.Sparkles className="w-3.5 h-3.5 text-stone-300" />
              Garantir Meu Lote Promocional
            </a>
            <a
              href="#lazer"
              className="w-full sm:w-auto bg-white hover:bg-stone-50 border border-stone-200 text-stone-900 px-8 py-4 uppercase text-[10px] font-bold tracking-[0.2em] transition-all duration-300 flex items-center justify-center gap-2"
            >
              Explorar Áreas de Lazer
              <Icons.ArrowRight className="w-3.5 h-3.5 text-stone-500" />
            </a>
          </motion.div>

          {/* Live Urgency Status bar */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="flex items-center justify-center lg:justify-start gap-2 text-[9px] font-bold uppercase tracking-wider text-amber-800 bg-amber-50 border border-amber-200/40 w-fit p-3.5 rounded-none mx-auto lg:mx-0 shadow-sm"
          >
            <span className="inline-block w-2 h-2 rounded-full bg-amber-600 animate-pulse shrink-0" />
            Condição Especial: Lotes com testada imponente liberados para pré-reserva.
          </motion.div>
        </div>

        {/* Right column: Image Block (5 columns) */}
        <div className="lg:col-span-5 w-full space-y-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative rounded-none overflow-hidden shadow-xl border border-stone-200 bg-white group p-2"
          >
            {/* Elegant double border overlap */}
            <div className="absolute inset-5 border border-stone-200 z-10 pointer-events-none transition-all duration-500 group-hover:inset-4" />
            <img
              src="https://i.imgur.com/IKa7pHC.jpeg"
              alt="Fachada Principal Terras de São Bento"
              referrerPolicy="no-referrer"
              className="w-full h-[320px] sm:h-[450px] object-cover transition-transform duration-700 group-hover:scale-[1.02]"
            />
            <div className="absolute inset-x-2 bottom-2 bg-gradient-to-t from-stone-950/90 via-stone-950/40 to-transparent p-6 z-20 text-white">
              <span className="block text-[8px] uppercase tracking-[0.2em] text-[#dfc58d] font-bold mb-1">Perspectiva Ilustrativa</span>
              <span className="block text-lg font-serif tracking-wide font-bold">Portaria e Entrada Monumental</span>
              <span className="block text-[10px] text-stone-300 font-light mt-1">Design neoclássico elegante, acesso monitorado e segurança 24h</span>
            </div>
          </motion.div>

          {/* Responsive Badges that never break across screen widths */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-white border border-stone-200 p-4 shadow-sm hover:border-stone-400 transition-all duration-300 flex items-center gap-3.5">
              <div className="w-10 h-10 bg-stone-50 flex items-center justify-center text-stone-800 shrink-0 border border-stone-100">
                <Icons.ShieldCheck className="w-5 h-5 text-[#BE8F45]" />
              </div>
              <div>
                <span className="block text-[10px] font-bold uppercase tracking-wider text-stone-900">Loteamento Registrado</span>
                <span className="block text-[9px] text-stone-500 uppercase tracking-widest mt-0.5">Decreto e GRAPROHAB OK</span>
              </div>
            </div>

            <div className="bg-white border border-stone-200 p-4 shadow-sm hover:border-stone-400 transition-all duration-300 flex items-center gap-3.5">
              <div className="w-10 h-10 bg-stone-50 flex items-center justify-center text-[#BE8F45] shrink-0 border border-stone-100">
                <Icons.Trees className="w-5 h-5" />
              </div>
              <div>
                <span className="block text-[10px] font-bold uppercase tracking-wider text-stone-900">Cinturão Verde</span>
                <span className="block text-[9px] text-stone-500 uppercase tracking-widest mt-0.5">12.489m² de Preservação</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
