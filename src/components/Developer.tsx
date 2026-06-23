import React from 'react';
import * as Icons from 'lucide-react';
import { GENERAL_INFO } from '../data';

export default function Developer() {
  return (
    <section className="py-20 sm:py-24 bg-[#FCFBFA] border-t border-stone-200/50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Developer branding logo block (5 columns) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-stone-950 flex items-center justify-center text-[#dfc58d] shrink-0 font-serif font-extrabold text-3xl shadow-md border border-stone-800">
                S
              </div>
              <div>
                <span className="block text-xl font-bold font-serif tracking-wide text-stone-900 uppercase leading-none">
                  Sustenta
                </span>
                <span className="block text-[9px] font-semibold tracking-widest uppercase text-stone-500 mt-1">
                  Empreendimentos
                </span>
              </div>
            </div>

            <span className="block text-xs uppercase tracking-[0.2em] font-bold text-[#BE8F45]">Seu patrimônio em excelentes mãos.</span>
            <h3 className="font-serif text-2xl lg:text-3xl font-light text-stone-950 leading-tight">
              Sólida liderança construtiva <br className="hidden sm:inline" />
              <span className="font-serif-italic text-[#BE8F45] font-normal italic">compromissada com o alto padrão</span>
            </h3>

            <p className="text-xs sm:text-sm text-stone-600 leading-relaxed font-light">
              {GENERAL_INFO.developerDescription}
            </p>
          </div>

          {/* Quality construct pillars (7 columns) */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-6">
            
            <div className="bg-white p-6 border border-stone-200 hover:border-stone-400 transition-colors shadow-sm space-y-4">
              <div className="w-8 h-8 bg-stone-950 border border-stone-800 flex items-center justify-center text-[#dfc58d]">
                <Icons.Award className="w-4 h-4 text-stone-300" />
              </div>
              <h4 className="font-bold text-xs uppercase tracking-wider text-stone-900">Visão de Mercado</h4>
              <p className="text-xs text-stone-600 leading-relaxed font-light">
                Planejamento urbanístico cuidadoso e rigoroso para antecipar tendências e desenvolver loteamentos premium em localizações estratégicas.
              </p>
            </div>

            <div className="bg-white p-6 border border-stone-200 hover:border-stone-400 transition-colors shadow-sm space-y-4">
              <div className="w-8 h-8 bg-stone-950 border border-stone-800 flex items-center justify-center text-[#dfc58d]">
                <Icons.ShieldCheck className="w-4 h-4 text-stone-300" />
              </div>
              <h4 className="font-bold text-xs uppercase tracking-wider text-stone-900">Rigores Técnicos</h4>
              <p className="text-xs text-stone-600 leading-relaxed font-light">
                Execução de alto padrão construtivo, paisagismo planejado e parcerias com os escritórios de urbanismo mais renomados do país.
              </p>
            </div>

            <div className="bg-white p-6 border border-stone-200 hover:border-stone-400 transition-colors shadow-sm space-y-4">
              <div className="w-8 h-8 bg-stone-950 border border-stone-800 flex items-center justify-center text-[#dfc58d]">
                <Icons.CheckCircle className="w-4 h-4 text-stone-300" />
              </div>
              <h4 className="font-bold text-xs uppercase tracking-wider text-stone-900 font-semibold">Integridade & Lei</h4>
              <p className="text-xs text-stone-600 leading-relaxed font-light">
                Canais transparentes e conformidade jurídica absoluta. Registro de loteamento, matrículas averbadas e aprovação total dos órgãos ambientais.
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
