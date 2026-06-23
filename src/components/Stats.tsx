import React from 'react';
import { GENERAL_INFO } from '../data';

export default function Stats() {
  return (
    <section id="stats" className="bg-white py-12 border-y border-stone-200/60 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 text-center divide-y md:divide-y-0 md:divide-x divide-stone-200/80">
          
          <div className="flex flex-col justify-center py-4 md:py-0">
            <span className="block text-4xl sm:text-5xl font-serif font-light text-[#BE8F45] tracking-wide">{GENERAL_INFO.totalLots}</span>
            <span className="block text-[9px] text-stone-500 uppercase tracking-[0.18em] font-semibold mt-2.5">Lotes Privativos</span>
          </div>

          <div className="flex flex-col justify-center py-4 md:py-0 pt-6">
            <span className="block text-4xl sm:text-5xl font-serif font-light text-[#BE8F45] tracking-wide">100%</span>
            <span className="block text-[9px] text-stone-500 uppercase tracking-[0.18em] font-semibold mt-2.5">Topografia Plana</span>
          </div>

          <div className="flex flex-col justify-center py-4 md:py-0 pt-6">
            <span className="block text-4xl sm:text-5xl font-serif font-light text-[#BE8F45] tracking-wide">12.489m²</span>
            <span className="block text-[9px] text-stone-500 uppercase tracking-[0.18em] font-semibold mt-2.5">Cinturão de Preservação</span>
          </div>

          <div className="flex flex-col justify-center py-4 md:py-0 pt-6">
            <span className="block text-4xl sm:text-5xl font-serif font-light text-[#BE8F45] tracking-wide">10 min</span>
            <span className="block text-[9px] text-stone-500 uppercase tracking-[0.18em] font-semibold mt-2.5">Do Centro Urbano</span>
          </div>

        </div>
      </div>
    </section>
  );
}
