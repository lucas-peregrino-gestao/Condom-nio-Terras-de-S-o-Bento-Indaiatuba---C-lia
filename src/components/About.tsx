import React from 'react';
import * as Icons from 'lucide-react';
import { BROKER_CONTACT } from '../data';

export default function About() {
  return (
    <section id="sobre" className="py-20 sm:py-24 bg-[#FCFBFA] relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        
        {/* Editorial Heading */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-20">
          <span className="text-[10px] uppercase tracking-[0.25em] font-bold text-[#BE8F45] block">Arquitetura & Natureza</span>
          <h2 className="text-3xl sm:text-4xl font-serif font-light text-stone-950 leading-snug">
            Uma obra de arte urbanística planejada <br className="hidden sm:inline" />
            <span className="font-serif-italic text-[#BE8F45] font-normal italic">para elevar o seu viver</span>
          </h2>
          <div className="flex justify-center items-center gap-3 pt-2">
            <div className="h-[1px] w-12 bg-stone-200" />
            <Icons.Compass className="w-4 h-4 text-stone-400 shrink-0" />
            <div className="h-[1px] w-12 bg-stone-200" />
          </div>
          <p className="text-stone-600 text-sm sm:text-base font-light leading-relaxed max-w-2xl mx-auto">
            O Terras de São Bento não foi apenas desenhado; ele foi esculpido para quem valoriza a tranquilidade. 
            Um refúgio onde o verde dita o ritmo dos dias, cercado por alamedas largas, fiação parcialmente subterrânea e silêncio reconfortante.
          </p>
        </div>

        {/* Feature Grid with Elegant Minimal styling */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Descriptive items (5 columns) */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-white p-8 rounded-none border border-stone-200 shadow-sm space-y-4">
              <h3 className="font-serif text-xl font-bold text-stone-900">Privacidade inabalável</h3>
              <p className="text-xs sm:text-sm text-stone-600 font-light leading-relaxed">
                Imagine despertar envolto por uma paisagem projetada para respirar paz. O verde meticulosamente integrado ao redor de apenas 145 lotes cria uma atmosfera intimista de vizinhança qualificada, garantindo valorização sólida e conforto real.
              </p>
            </div>

            <div className="space-y-6 pt-2">
              <div className="flex items-start gap-4">
                <div className="w-6 h-6 bg-stone-900 text-white flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
                  <Icons.Check className="w-3.5 h-3.5" />
                </div>
                <div>
                  <h4 className="font-bold text-xs text-stone-900 uppercase tracking-wider">Topografia 100% Plana</h4>
                  <p className="text-xs text-stone-600 font-light mt-1">Garante economia e agilidade extrema na fundação de sua futura residência.</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-6 h-6 bg-stone-900 text-white flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
                  <Icons.Check className="w-3.5 h-3.5" />
                </div>
                <div>
                  <h4 className="font-bold text-xs text-stone-900 uppercase tracking-wider">Fiação Subterrânea Parcial</h4>
                  <p className="text-xs text-stone-600 font-light mt-1">Preservação visual total das alamedas, reduzindo ruídos visuais aéreos.</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-6 h-6 bg-stone-900 text-white flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
                  <Icons.Check className="w-3.5 h-3.5" />
                </div>
                <div>
                  <h4 className="font-bold text-xs text-stone-900 uppercase tracking-wider">Paisagismo Planejado Integrado</h4>
                  <p className="text-xs text-stone-600 font-light mt-1">Árvores nativas, calçadas gramadas e guias americanas de altíssimo padrão.</p>
                </div>
              </div>
            </div>

            <div className="pt-4">
              <a 
                href="#contato"
                className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-[#BE8F45] hover:text-stone-900 transition-colors border-b border-stone-200 hover:border-stone-400 pb-1"
              >
                Falar com {BROKER_CONTACT.name} para agendar visita
                <Icons.ChevronRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right Column: Editorial image collage (7 columns) */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-6">
              <div className="bg-white border border-stone-200 p-2 group shadow-sm">
                <div className="relative overflow-hidden aspect-[4/3] bg-stone-100">
                  <img 
                    src="https://i.imgur.com/HUwo0vs.jpeg" 
                    alt="Alamedas Arborizadas" 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-102"
                  />
                </div>
                <div className="p-4 pt-5">
                  <span className="text-[8px] uppercase tracking-[0.15em] font-semibold text-stone-500 block mb-1">Urbanismo</span>
                  <h4 className="font-serif font-bold text-stone-900 text-sm">Alamedas Planejadas</h4>
                  <p className="text-xs text-stone-600 font-light mt-1.5 leading-relaxed">Vias amplas com guias integradas para emoldurar belas fachadas.</p>
                </div>
              </div>

              <div className="bg-white border border-stone-200 p-2 group shadow-sm">
                <div className="relative overflow-hidden aspect-[4/3] bg-stone-100">
                  <img 
                    src="https://i.imgur.com/kSQJrGO.jpeg" 
                    alt="Playground Infantil" 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-102"
                  />
                </div>
                <div className="p-4 pt-5">
                  <span className="text-[8px] uppercase tracking-[0.15em] font-semibold text-stone-500 block mb-1">Para os filhos</span>
                  <h4 className="font-serif font-bold text-stone-900 text-sm">Playground Integrado</h4>
                  <p className="text-xs text-stone-600 font-light mt-1.5 leading-relaxed">Brinquedos ecológicos de madeira tratada cercados de gramado macio.</p>
                </div>
              </div>
            </div>

            <div className="space-y-6 sm:translate-y-8">
              <div className="bg-white border border-stone-200 p-2 group shadow-sm">
                <div className="relative overflow-hidden aspect-[4/3] bg-stone-100">
                  <img 
                    src="https://i.imgur.com/Yi79Nzl.jpeg" 
                    alt="Salão de Festas Neoclássico" 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-102"
                  />
                </div>
                <div className="p-4 pt-5">
                  <span className="text-[8px] uppercase tracking-[0.15em] font-semibold text-stone-500 block mb-1">Convivência</span>
                  <h4 className="font-serif font-bold text-stone-900 text-sm">Salão Social Neoclássico</h4>
                  <p className="text-xs text-stone-600 font-light mt-1.5 leading-relaxed">Ambiente climatizado e decorado de forma solene para datas especiais.</p>
                </div>
              </div>

              {/* Minimalist Quote Box */}
              <div className="bg-stone-900 text-stone-200 p-8 border border-stone-800 flex flex-col justify-between h-[280px] shadow-md">
                <div>
                  <Icons.Compass className="w-7 h-7 text-[#dfc58d] mb-4 animate-pulse" />
                  <span className="text-[8px] uppercase tracking-[0.2em] text-[#dfc58d] font-bold block mb-2">Padrão Sustenta</span>
                  <p className="text-xs sm:text-sm font-serif italic text-stone-200 leading-relaxed">
                    "Criamos um loteamento fechado sob medida para quem busca tranquilidade, infraestrutura e sustentabilidade real em Indaiatuba."
                  </p>
                </div>
                <span className="block text-right text-[8px] uppercase tracking-[0.15em] font-bold text-stone-500">Sustenta Empreendimentos</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
