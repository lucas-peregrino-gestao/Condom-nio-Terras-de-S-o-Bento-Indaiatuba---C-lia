import React from 'react';
import * as Icons from 'lucide-react';
import { LOCATION_HIGHLIGHTS } from '../data';

export default function LocationHighlights() {
  return (
    <section id="localizacao" className="py-20 sm:py-24 bg-white relative border-t border-stone-200/50">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="text-[10px] uppercase tracking-[0.25em] font-bold text-[#BE8F45] block">Endereço de Prestígio</span>
          <h2 className="text-3xl sm:text-4xl font-serif font-light text-stone-950">
            A conveniência sublime de <span className="font-serif-italic text-[#BE8F45] font-normal italic">estar perto de tudo</span>
          </h2>
          <div className="flex justify-center items-center gap-3 pt-1">
            <div className="h-[1px] w-12 bg-stone-200" />
            <Icons.MapPin className="w-4 h-4 text-[#BE8F45] shrink-0" />
            <div className="h-[1px] w-12 bg-stone-200" />
          </div>
          <p className="text-stone-600 text-sm sm:text-base font-light leading-relaxed max-w-2xl mx-auto">
            Indaiatuba desponta como um polo de bem-estar. O Terras de São Bento localiza-se em vetor de expansão residencial nobre e altamente seguro.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Distance Boxes (5 columns) */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <span className="text-[8px] uppercase tracking-[0.2em] font-bold text-stone-400">Distâncias & Conexões</span>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 h-full">
              {LOCATION_HIGHLIGHTS.map((item, idx) => {
                // Get matching icon
                let IconComp = Icons.MapPin;
                if (item.icon === 'plane') IconComp = Icons.Plane;
                if (item.icon === 'car') IconComp = Icons.Car;
                if (item.icon === 'building') IconComp = Icons.Building;

                return (
                  <div 
                    key={idx} 
                    className="bg-stone-50 border border-stone-200 p-6 flex flex-col justify-between hover:border-stone-400 transition-all shadow-sm"
                  >
                    <div className="space-y-4">
                      <div className="w-8 h-8 bg-stone-950 text-stone-200 flex items-center justify-center border border-stone-800">
                        <IconComp className="w-4 h-4 text-stone-300" />
                      </div>
                      <div>
                        <span className="block text-[8px] uppercase tracking-[0.15em] text-stone-500 font-bold mb-0.5">{item.subtitle}</span>
                        <h4 className="font-serif font-bold text-stone-900 text-sm leading-tight">{item.title}</h4>
                      </div>
                    </div>

                    <div className="pt-6 border-t border-stone-200/50 mt-4 flex items-baseline gap-1.5">
                      <span className="text-2xl font-serif font-light text-[#BE8F45] leading-none">{item.time}</span>
                      <span className="text-[9px] text-stone-500 uppercase tracking-widest font-semibold">{item.distance}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Indaiatuba Editorial Block (7 columns) */}
          <div className="lg:col-span-7 bg-stone-950 text-white border border-stone-900 p-8 sm:p-12 flex flex-col justify-between relative overflow-hidden shadow-xl">
            {/* Soft decorative visual map overlay or lines */}
            <div className="absolute top-0 right-0 w-80 h-80 bg-[radial-gradient(circle,rgba(190,143,69,0.06),transparent)] pointer-events-none" />
            
            <div className="space-y-6 relative z-10">
              <div className="flex items-center gap-3">
                <span className="text-[10px] uppercase tracking-[0.25em] font-bold text-[#dfc58d]">IDH & Qualidade de Vida</span>
                <div className="h-[1px] w-12 bg-stone-700" />
              </div>
              
              <h3 className="font-serif text-2xl sm:text-3xl font-light text-[#fbf9f5] leading-tight">
                Indaiatuba/SP: Eleita uma das <br className="hidden sm:inline" />
                <span className="font-serif-italic text-[#dfc58d] font-normal italic">melhores e mais seguras</span> cidades do país
              </h3>

              <div className="h-[1px] w-16 bg-[#dfc58d]/60 mt-4" />

              <p className="text-stone-300 text-xs sm:text-sm font-light leading-relaxed">
                Com infraestrutura de metrópole e aconchego de interior, Indaiatuba lidera repetidamente os índices de IDHM (Índice de Desenvolvimento Humano Municipal) e IFDM (Índice FIRJAN de Desenvolvimento Municipal). 
                A cidade conta com um cinturão de segurança vigiado por câmeras inteligentes e um altíssimo padrão de serviços integrados de saúde, lazer e gastronomia.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 mt-8 pt-8 border-t border-stone-800 relative z-10">
              <div className="space-y-1">
                <span className="block text-[8px] text-[#dfc58d] uppercase tracking-[0.15em] font-bold">Liderança Nacional</span>
                <span className="block font-serif text-sm font-semibold text-stone-100">Top 3 IFDM em SP</span>
              </div>
              <div className="space-y-1">
                <span className="block text-[8px] text-[#dfc58d] uppercase tracking-[0.15em] font-bold">Segurança Monitorada</span>
                <span className="block font-serif text-sm font-semibold text-stone-100">Central de Inteligência Integrada</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
