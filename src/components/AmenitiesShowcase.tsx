import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import * as Icons from 'lucide-react';
import { AMENITIES } from '../data';
import { Amenity } from '../types';

export default function AmenitiesShowcase({ onSelectAmenity }: { onSelectAmenity?: (title: string) => void }) {
  const [selectedCategory, setSelectedCategory] = useState<string>('todos');
  const [activeAmenityIndex, setActiveAmenityIndex] = useState(0);

  // Filter based on active category
  const filteredAmenities = selectedCategory === 'todos' 
    ? AMENITIES 
    : AMENITIES.filter(a => a.category === selectedCategory);

  // Reset active index when category changes
  useEffect(() => {
    setActiveAmenityIndex(0);
  }, [selectedCategory]);

  const activeAmenity = filteredAmenities[activeAmenityIndex];

  return (
    <section id="lazer" className="py-20 sm:py-24 bg-white relative overflow-hidden border-t border-stone-200/50">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        
        {/* Editorial Title */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="text-[10px] uppercase tracking-[0.25em] font-bold text-[#BE8F45] block">Resort de Lazer Privativo</span>
          <h2 className="text-3xl sm:text-4xl font-serif font-light text-stone-950">
            O lazer excepcional que abraça <span className="font-serif-italic text-[#BE8F45] font-normal italic">a convivência</span>
          </h2>
          <div className="flex justify-center items-center gap-3 pt-1">
            <div className="h-[1px] w-12 bg-stone-200" />
            <Icons.Sparkles className="w-4 h-4 text-[#BE8F45] shrink-0" />
            <div className="h-[1px] w-12 bg-stone-200" />
          </div>
          <p className="text-stone-600 text-sm sm:text-base font-light leading-relaxed max-w-2xl mx-auto">
            Uma infraestrutura completa projetada para promover conexões verdadeiras, esportes qualificados e total bem-estar no quintal da sua casa.
          </p>
        </div>

        {/* Filtering Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {[
            { id: 'todos', label: 'Todos os Itens' },
            { id: 'esporte', label: 'Quadras & Esportes' },
            { id: 'lazer', label: 'Lazer & Social' },
            { id: 'bem-estar', label: 'Saúde & Bem-estar' },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setSelectedCategory(tab.id)}
              className={`px-5 py-2.5 text-[9px] font-bold uppercase tracking-[0.2em] transition-all duration-300 border ${
                selectedCategory === tab.id 
                  ? 'bg-stone-900 text-white border-stone-900 shadow-sm' 
                  : 'bg-stone-50 hover:bg-stone-100 text-stone-600 border-stone-200/60'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Showcase Panel */}
        {activeAmenity && (
          <div className="bg-stone-50 border border-stone-200 grid grid-cols-1 lg:grid-cols-12 shadow-sm">
            
            {/* Gallery Image (7 columns) */}
            <div className="lg:col-span-7 relative h-[320px] sm:h-[420px] lg:h-auto min-h-[360px] overflow-hidden bg-stone-100 p-2">
              <div className="relative w-full h-full overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeAmenity.id}
                    src={activeAmenity.imageUrl}
                    alt={activeAmenity.title}
                    referrerPolicy="no-referrer"
                    initial={{ opacity: 0, scale: 1.01 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4 }}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                </AnimatePresence>
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950/70 via-stone-950/20 to-transparent pointer-events-none" />
                <div className="absolute inset-4 border border-white/25 pointer-events-none z-10" />
                
                {/* Visual Category overlay */}
                <div className="absolute top-6 left-6 bg-white border border-stone-200 px-3.5 py-1 text-stone-800 text-[8px] font-bold uppercase tracking-[0.2em] shadow-sm">
                  {activeAmenity.category === 'esporte' ? '🎾 Esporte' : 
                   activeAmenity.category === 'lazer' ? '🍷 Lazer' : 
                   activeAmenity.category === 'bem-estar' ? '🍃 Bem-estar' : '🏡 Infraestrutura'}
                </div>

                <div className="absolute bottom-6 left-6 text-white text-[8px] uppercase tracking-[0.15em] bg-black/45 px-3 py-1.5 border border-white/10 font-medium">
                  Ilustração do Projeto Arquitetônico
                </div>
              </div>
            </div>

            {/* Description card (5 columns) */}
            <div className="lg:col-span-5 p-8 sm:p-10 flex flex-col justify-between bg-[#FCFBFA]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeAmenity.id}
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -12 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-6"
                >
                  <div>
                    <span className="text-[9px] font-bold text-[#BE8F45] uppercase tracking-[0.2em] block mb-1.5">
                      {activeAmenity.subtitle}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-serif font-light text-stone-900">
                      {activeAmenity.title}
                    </h3>
                  </div>

                  <p className="text-stone-600 text-xs sm:text-sm leading-relaxed font-light">
                    {activeAmenity.description}
                  </p>

                  <div className="space-y-3 pt-1">
                    <span className="text-[8px] uppercase tracking-[0.2em] font-semibold text-stone-900 block">Especificações Técnicas:</span>
                    <ul className="grid grid-cols-1 gap-2">
                      {activeAmenity.highlights.map((h, i) => (
                        <li key={i} className="flex items-center gap-2.5 text-xs text-stone-600 font-light">
                          <Icons.CheckCircle className="w-4 h-4 text-[#BE8F45] shrink-0" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Navigation controls within filtering list */}
              <div className="flex items-center justify-between border-t border-stone-200/80 pt-6 mt-8">
                <div className="flex gap-2">
                  <button
                    onClick={() => setActiveAmenityIndex(prev => prev > 0 ? prev - 1 : filteredAmenities.length - 1)}
                    className="w-9 h-9 border border-stone-200 hover:border-stone-400 text-stone-800 flex items-center justify-center transition-colors bg-white"
                    aria-label="Anterior"
                  >
                    <Icons.ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setActiveAmenityIndex(prev => prev < filteredAmenities.length - 1 ? prev + 1 : 0)}
                    className="w-9 h-9 border border-stone-200 hover:border-stone-400 text-stone-800 flex items-center justify-center transition-colors bg-white"
                    aria-label="Próximo"
                  >
                    <Icons.ChevronRight className="w-4 h-4" />
                  </button>
                </div>
                
                <span className="text-[9px] text-stone-500 font-mono font-medium tracking-widest">
                  {String(activeAmenityIndex + 1).padStart(2, '0')} • {String(filteredAmenities.length).padStart(2, '0')}
                </span>

                <a 
                  href="#contato"
                  onClick={() => onSelectAmenity && onSelectAmenity(activeAmenity.title)}
                  className="text-[9px] font-bold uppercase tracking-[0.18em] text-stone-900 hover:text-[#BE8F45] border-b border-[#BE8F45]/60 pb-0.5 transition-all"
                >
                  Quero Conhecer
                </a>
              </div>

            </div>

          </div>
        )}

        {/* Small Navigation Cards underneath */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-4">
          {filteredAmenities.map((amenity, idx) => (
            <button
              key={amenity.id}
              onClick={() => setActiveAmenityIndex(idx)}
              className={`p-4 text-left transition-all border ${
                activeAmenityIndex === idx
                  ? 'bg-stone-900 text-white border-stone-900 shadow-sm'
                  : 'bg-stone-50 text-stone-800 border-stone-200/60 hover:bg-stone-100'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={`w-6 h-6 flex items-center justify-center shrink-0 border text-[9px] font-bold font-mono ${
                  activeAmenityIndex === idx ? 'bg-[#BE8F45] text-white border-white/20' : 'bg-white text-stone-700 border-stone-200'
                }`}>
                  {String(idx + 1).padStart(2, '0')}
                </div>
                <span className="text-xs font-semibold tracking-wider uppercase truncate">{amenity.title}</span>
              </div>
            </button>
          ))}
        </div>

      </div>
    </section>
  );
}
