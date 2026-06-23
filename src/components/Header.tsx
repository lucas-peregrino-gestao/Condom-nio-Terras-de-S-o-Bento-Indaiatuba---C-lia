import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import * as Icons from 'lucide-react';
import { BROKER_CONTACT } from '../data';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    
    // Use a small timeout so the mobile menu starts closing and the layout positions settle
    setTimeout(() => {
      if (targetId === '#' || !targetId) {
        try {
          window.scrollTo({
            top: 0,
            behavior: 'smooth'
          });
        } catch (err) {
          window.scrollTo(0, 0);
        }
        return;
      }

      const element = document.getElementById(targetId);
      if (element) {
        const headerOffset = 90; // Precise offset to clear the sticky header perfectly
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.scrollY - headerOffset;
        
        try {
          window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
          });
        } catch (err) {
          window.scrollTo(0, offsetPosition);
        }
      }
    }, 150);
  };

  return (
    <header 
      id="header"
      className={`sticky top-0 z-50 transition-all duration-300 border-b ${
        isScrolled 
          ? 'bg-white/95 backdrop-blur-md border-stone-200/60 py-3.5 shadow-sm' 
          : 'bg-white/90 backdrop-blur-md border-stone-200/30 py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 flex items-center justify-between">
        {/* LOGO */}
        <a href="#" onClick={(e) => handleScrollTo(e, '#')} className="flex items-center gap-3 group">
          <div className="w-9 h-9 border border-stone-900 flex items-center justify-center bg-stone-950 text-white transition-transform duration-300 group-hover:scale-105">
            <Icons.Compass className="w-4 h-4 text-stone-200" />
          </div>
          <div>
            <span className="block font-serif text-base sm:text-lg font-bold tracking-[0.15em] uppercase text-stone-900">
              Terras de São Bento
            </span>
            <span className="block text-[8px] uppercase tracking-[0.2em] font-medium text-stone-500 mt-0.5">
              Loteamento de Alto Padrão • Indaiatuba
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8 text-[10px] font-semibold uppercase tracking-[0.15em]">
          <a href="#sobre" onClick={(e) => handleScrollTo(e, 'sobre')} className="text-stone-600 hover:text-stone-950 transition-colors">O Empreendimento</a>
          <a href="#lazer" onClick={(e) => handleScrollTo(e, 'lazer')} className="text-stone-600 hover:text-stone-950 transition-colors">Lazer & Diferenciais</a>
          <a href="#mapa" onClick={(e) => handleScrollTo(e, 'mapa')} className="text-stone-600 hover:text-stone-950 transition-colors">Implantação</a>
          <a href="#localizacao" onClick={(e) => handleScrollTo(e, 'localizacao')} className="text-stone-600 hover:text-stone-950 transition-colors">Localização</a>
          <a href="#planos" onClick={(e) => handleScrollTo(e, 'planos')} className="text-stone-600 hover:text-stone-950 transition-colors">Condições</a>
          <a 
            href="#contato" 
            onClick={(e) => handleScrollTo(e, 'contato')}
            className="bg-stone-900 text-white hover:bg-stone-800 font-bold px-5 py-2.5 uppercase tracking-widest text-[9px] transition-all flex items-center gap-2 shadow-sm"
          >
            <Icons.MessageSquare className="w-3.5 h-3.5 text-stone-300" />
            Agendar Visita
          </a>
        </nav>

        {/* Mobile Menu Button */}
        <button 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)} 
          className="lg:hidden p-2 text-stone-800 focus:outline-none"
          aria-label="Abrir Menu"
          id="mobile-menu-toggle"
        >
          {mobileMenuOpen ? <Icons.X className="w-5 h-5" /> : <Icons.Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            id="mobile-menu-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-t border-stone-200/80 text-stone-900 overflow-hidden"
          >
            <div className="px-6 py-6 space-y-2 flex flex-col text-[10px] uppercase tracking-[0.15em] font-semibold">
              <a 
                href="#sobre" 
                onClick={(e) => handleScrollTo(e, 'sobre')}
                className="py-4 border-b border-stone-100 hover:text-stone-600 active:bg-stone-50 transition-colors block cursor-pointer"
              >
                O Empreendimento
              </a>
              <a 
                href="#lazer" 
                onClick={(e) => handleScrollTo(e, 'lazer')}
                className="py-4 border-b border-stone-100 hover:text-stone-600 active:bg-stone-50 transition-colors block cursor-pointer"
              >
                Lazer & Diferenciais
              </a>
              <a 
                href="#mapa" 
                onClick={(e) => handleScrollTo(e, 'mapa')}
                className="py-4 border-b border-stone-100 hover:text-stone-600 active:bg-stone-50 transition-colors block cursor-pointer"
              >
                Implantação
              </a>
              <a 
                href="#localizacao" 
                onClick={(e) => handleScrollTo(e, 'localizacao')}
                className="py-4 border-b border-stone-100 hover:text-stone-600 active:bg-stone-50 transition-colors block cursor-pointer"
              >
                Localização
              </a>
              <a 
                href="#planos" 
                onClick={(e) => handleScrollTo(e, 'planos')}
                className="py-4 border-b border-stone-100 hover:text-stone-600 active:bg-stone-50 transition-colors block cursor-pointer"
              >
                Condições
              </a>
              <a 
                href={BROKER_CONTACT.whatsappUrl} 
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="bg-stone-950 text-white text-center font-bold py-3 uppercase tracking-widest text-[9px] flex items-center justify-center gap-2 shadow-md cursor-pointer block mt-4"
              >
                <Icons.MessageSquare className="w-4 h-4 text-[#dfc58d]" />
                Falar com {BROKER_CONTACT.name}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
