import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import * as Icons from 'lucide-react';

// 1) ⚠️ Troque pela NOVA planta que você enviou (a versão 1659x560).
//    A URL abaixo ainda é a planta antiga — os pinos e o aspect-ratio
//    deste componente foram calibrados para a imagem nova.
//    - Link hospedado: cole a URL direta da imagem na string abaixo.
//    - Import local:    import mapaImplantacao from '../assets/implantacao.jpg';
//                       e use MAP_IMAGE_URL = mapaImplantacao;
const MAP_IMAGE_URL = 'https://i.imgur.com/TZyp2We.jpeg';

// 2) As 3 seções do empreendimento, agrupando os 22 itens da "Estrutura completa"
//    (os números circulados de fundo bege da planta) por área física no mapa.
//    O campo `pin` é a posição APROXIMADA do marcador (em % da imagem) — ajuste
//    fino arrastando os valores left/top se precisar encostar exatamente no cluster.
type Amenity = { n: string; name: string };
type Section = {
  id: string;
  index: number;
  tag: string;
  subtitle: string;
  title: string;
  description: string;
  pin: { left: string; top: string };
  amenities: Amenity[];
};

const SECTIONS: Section[] = [
  {
    id: 'acesso',
    index: 1,
    tag: 'Acesso',
    subtitle: 'Entrada & Recepção',
    title: 'Acesso monitorado e boas-vindas',
    description:
      'A chegada ao Terras de São Bento une segurança e hospitalidade: portaria com controle 24h, administração dedicada e os primeiros espaços de convívio que recebem moradores e visitantes.',
    pin: { left: '18%', top: '46%' },
    amenities: [
      { n: '01', name: 'Portaria' },
      { n: '02', name: 'Administração' },
      { n: '03', name: 'Playground' },
      { n: '04', name: 'Praça dos Ipês' },
      { n: '05', name: 'Playground Inclusivo' },
    ],
  },
  {
    id: 'bem-estar',
    index: 2,
    tag: 'Bem-estar',
    subtitle: 'Convivência & Natureza',
    title: 'O coração verde do empreendimento',
    description:
      'Um conjunto de praças temáticas e áreas de bem-estar distribuídas entre os bosques preservados, pensado para integrar gerações, incentivar o lazer ao ar livre e valorizar a qualidade de vida no dia a dia.',
    pin: { left: '28%', top: '35%' },
    amenities: [
      { n: '06', name: 'Espaço Wellness' },
      { n: '07', name: 'Gramado do Bem-estar' },
      { n: '08', name: 'Praça Kids' },
      { n: '09', name: 'Praça Fitness' },
      { n: '10', name: 'Praça da Família' },
      { n: '16', name: 'Pomar' },
    ],
  },
  {
    id: 'esporte',
    index: 3,
    tag: 'Esporte & Lazer',
    subtitle: 'Esporte & Lazer Social',
    title: 'Estrutura completa de esporte e socialização',
    description:
      'O grande polo de lazer reúne piscina, quadras, academia e espaços de convívio social em um único setor — opções completas de atividade física e entretenimento sem sair de casa.',
    pin: { left: '92%', top: '33%' },
    amenities: [
      { n: '11', name: 'Estacionamento' },
      { n: '12', name: 'Espaço para Minimercado' },
      { n: '13', name: 'Academia' },
      { n: '14', name: 'Piscina' },
      { n: '15', name: 'Quadra de Areia' },
      { n: '17', name: 'Churrasqueira' },
      { n: '18', name: 'Pet Place' },
      { n: '19', name: 'Quadra de Tênis' },
      { n: '20', name: 'Campo de Futebol' },
      { n: '21', name: 'Salão de Festas' },
      { n: '22', name: 'Praça do Fogo' },
    ],
  },
];

export default function InteractiveMap() {
  const [activeId, setActiveId] = useState<string>(SECTIONS[0].id);

  const selected = SECTIONS.find(s => s.id === activeId) || SECTIONS[0];

  return (
    <section id="mapa" className="py-20 sm:py-24 bg-[#FCFBFA] text-stone-900 border-t border-stone-200/60 relative">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(190,143,69,0.04),transparent)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8">

        {/* Title */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="text-[10px] uppercase tracking-[0.25em] font-bold text-[#BE8F45] block">Planta & Implantação</span>
          <h2 className="text-3xl sm:text-4xl font-serif font-light text-stone-950 leading-tight">
            A harmonia singular da <span className="font-serif-italic text-[#BE8F45] font-normal italic">distribuição inteligente</span>
          </h2>
          <div className="flex justify-center items-center gap-3 pt-1">
            <div className="h-[1px] w-12 bg-stone-200" />
            <Icons.Compass className="w-4 h-4 text-[#BE8F45] shrink-0" />
            <div className="h-[1px] w-12 bg-stone-200" />
          </div>
          <p className="text-stone-600 text-sm sm:text-base font-light leading-relaxed max-w-2xl mx-auto">
            Apenas 153 lotes integrados à natureza de forma sustentável e privativa.
            Navegue pelas três grandes áreas da implantação abaixo para explorar a distribuição urbana do condomínio.
          </p>
        </div>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">

          {/* Real Map Image (7 columns) */}
          <div className="lg:col-span-7 bg-white border border-stone-200 p-6 sm:p-8 flex flex-col justify-between shadow-sm">
            <span className="text-[8px] tracking-[0.18em] font-bold text-stone-400 uppercase">Vista Aérea da Implantação</span>

            {/* Map Image Container — aspect ratio igual ao da nova planta (1659x560) para os pinos baterem certinho */}
            <div className="relative w-full aspect-[1659/560] bg-stone-50 border border-stone-200/80 overflow-hidden mt-4">

              <img
                src={MAP_IMAGE_URL}
                alt="Planta de implantação do condomínio com as três áreas principais"
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover"
              />

              {/* Pins layer — marcador numerado posicionado sobre o centro de cada área */}
              {SECTIONS.map(section => {
                const isActive = activeId === section.id;

                return (
                  <button
                    key={section.id}
                    onClick={() => setActiveId(section.id)}
                    aria-label={`Área ${section.index} — ${section.tag}`}
                    style={{ left: section.pin.left, top: section.pin.top }}
                    className="absolute -translate-x-1/2 -translate-y-1/2 z-30 group"
                  >
                    <span
                      className={`flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 rounded-full font-serif text-[11px] font-bold border-2 transition-all duration-300 ${
                        isActive
                          ? 'bg-[#BE8F45] text-white border-white scale-125 shadow-[0_0_0_4px_rgba(190,143,69,0.25)]'
                          : 'bg-white/90 text-stone-800 border-[#BE8F45]/70 group-hover:scale-110 group-hover:bg-white'
                      }`}
                    >
                      {section.index}
                    </span>
                  </button>
                );
              })}

            </div>

            {/* Quick Metrics */}
            <div className="grid grid-cols-3 gap-2 mt-6 text-center text-xs border-t border-stone-200 pt-4">
              <div>
                <span className="block font-serif text-sm font-semibold text-stone-900">9.810,80 m²</span>
                <span className="block text-[8px] text-stone-500 uppercase tracking-widest mt-1">Sistemas de Lazer</span>
              </div>
              <div>
                <span className="block font-serif text-sm font-semibold text-stone-900">12.489,55 m²</span>
                <span className="block text-[8px] text-stone-500 uppercase tracking-widest mt-1">Áreas Verdes</span>
              </div>
              <div>
                <span className="block font-serif text-sm font-semibold text-stone-900">153 Lotes</span>
                <span className="block text-[8px] text-stone-500 uppercase tracking-widest mt-1">A partir de 300 m²</span>
              </div>
            </div>

            {/* Legends list — 3 áreas */}
            <div className="flex flex-wrap justify-center gap-1.5 mt-6 text-[8px] tracking-[0.15em] font-bold uppercase">
              {SECTIONS.map(s => (
                <button
                  key={s.id}
                  onClick={() => setActiveId(s.id)}
                  className={`px-3 py-1.5 border transition-colors ${
                    activeId === s.id
                      ? 'bg-stone-900 text-white border-stone-900'
                      : 'bg-white text-stone-600 border-stone-200 hover:border-stone-400'
                  }`}
                >
                  {s.index}. {s.tag}
                </button>
              ))}
            </div>
          </div>

          {/* Selected section detail card (5 columns) */}
          <div className="lg:col-span-5 bg-stone-50 border border-stone-200 p-8 sm:p-10 flex flex-col justify-between h-full min-h-[400px] shadow-sm">
            <AnimatePresence mode="wait">
              <motion.div
                key={selected.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="space-y-6"
              >
                <div className="flex items-center gap-3.5">
                  <span className="w-10 h-10 bg-stone-900 text-white font-serif font-bold text-lg flex items-center justify-center border border-stone-800">
                    {selected.index}
                  </span>
                  <div>
                    <span className="text-[9px] uppercase tracking-[0.15em] text-[#BE8F45] block font-bold mb-0.5">{selected.subtitle}</span>
                    <h3 className="text-xl font-serif font-light text-stone-950 leading-tight">{selected.title}</h3>
                  </div>
                </div>

                <p className="text-stone-600 text-xs sm:text-sm leading-relaxed font-light">
                  {selected.description}
                </p>

                <div className="space-y-3 pt-1">
                  <span className="text-[8px] uppercase tracking-[0.2em] font-semibold text-stone-900 block">Estruturas desta área:</span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {selected.amenities.map(item => (
                      <div key={item.n} className="flex items-center gap-2.5 text-xs text-stone-600 font-light">
                        <span className="flex items-center justify-center w-5 h-5 rounded-full bg-[#BE8F45]/10 text-[#BE8F45] text-[8px] font-bold border border-[#BE8F45]/30 shrink-0">
                          {item.n}
                        </span>
                        <span>{item.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Technical disclaimer info */}
            <div className="border-t border-stone-200 pt-6 mt-8">
              <div className="bg-white p-4 border border-stone-200/80 flex items-start gap-3 shadow-sm">
                <Icons.Compass className="w-5 h-5 text-[#BE8F45] shrink-0 mt-0.5" />
                <p className="text-[11px] text-stone-500 leading-relaxed font-light">
                  Lotes com frentes amplas, testadas lineares marcantes, prontas para obras arquitetônicas contemporâneas.
                </p>
              </div>
              <div className="mt-5 flex justify-between items-center text-[10px]">
                <span className="text-stone-500 font-semibold uppercase tracking-widest text-[8px]">Projeto Registrado</span>
                <a
                  href="#contato"
                  className="font-bold text-stone-900 hover:text-[#BE8F45] uppercase tracking-wider flex items-center gap-1 transition-all border-b border-[#BE8F45]/50 pb-0.5"
                >
                  Ver Plantas Disponíveis
                </a>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
