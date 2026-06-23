import React from 'react';
import * as Icons from 'lucide-react';
import { BROKER_CONTACT } from '../data';

export default function Footer() {
  return (
    <footer className="bg-stone-950 text-stone-300 pt-16 pb-8 relative border-t border-stone-900">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10 grid grid-cols-1 md:grid-cols-12 gap-12 border-b border-stone-900 pb-12">
        
        {/* Col 1: Brand details (4 columns) */}
        <div className="md:col-span-4 space-y-4 text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-3">
            <div className="w-8 h-8 border border-stone-850 flex items-center justify-center bg-stone-900 text-[#dfc58d]">
              <Icons.Compass className="w-4 h-4" />
            </div>
            <span className="font-serif text-lg font-light tracking-[0.18em] text-white uppercase">
              Terras de São Bento
            </span>
          </div>
          
          <p className="text-xs text-stone-400 leading-relaxed font-light">
            Exclusividade, lazer residencial completo e cinturão de segurança privada integrada em Indaiatuba/SP. 
            Sua moradia de alto padrão a poucos minutos de tudo que importa.
          </p>

          <div className="flex items-center justify-center md:justify-start gap-3 pt-2">
            <a href="#" className="w-8 h-8 border border-stone-800 hover:border-[#dfc58d] bg-stone-900/60 text-stone-450 hover:text-stone-950 flex items-center justify-center transition-colors">
              <Icons.Award className="w-4 h-4 text-stone-400" />
            </a>
            <a href={BROKER_CONTACT.whatsappUrl} target="_blank" rel="noreferrer" className="w-8 h-8 border border-stone-800 hover:border-[#dfc58d] bg-stone-900/60 text-stone-450 hover:text-stone-950 flex items-center justify-center transition-colors">
              <Icons.MessageSquare className="w-4 h-4 text-stone-400" />
            </a>
          </div>
        </div>

        {/* Col 2: Navigation shortcuts (4 columns) */}
        <div className="md:col-span-4 text-center md:text-left space-y-4">
          <h4 className="text-xs font-bold text-white uppercase tracking-wider">Acesso Rápido</h4>
          <div className="grid grid-cols-2 gap-2 text-xs font-light text-stone-400">
            <a href="#" className="hover:text-[#dfc58d] transition-colors">Início</a>
            <a href="#sobre" className="hover:text-[#dfc58d] transition-colors">O Empreendimento</a>
            <a href="#lazer" className="hover:text-[#dfc58d] transition-colors">Lazer Completo</a>
            <a href="#mapa" className="hover:text-[#dfc58d] transition-colors">Setores & Lotes</a>
            <a href="#localizacao" className="hover:text-[#dfc58d] transition-colors">Localização</a>
            <a href="#planos" className="hover:text-[#dfc58d] transition-colors">Simulador</a>
            <a href="#contato" className="hover:text-[#dfc58d] transition-colors">Reservas</a>
          </div>
        </div>

        {/* Col 3: Contact & Sales (4 columns) */}
        <div className="md:col-span-4 text-center md:text-left space-y-4">
          <h4 className="text-xs font-bold text-white uppercase tracking-wider">Plantão e Informações</h4>
          <div className="space-y-3 text-xs font-light text-stone-400">
            <div className="flex items-center justify-center md:justify-start gap-2">
              <Icons.UserCheck className="w-4 h-4 text-[#dfc58d] shrink-0" />
              <span>Corretora Credenciada: {BROKER_CONTACT.name}</span>
            </div>
            <div className="flex items-center justify-center md:justify-start gap-2">
              <Icons.Award className="w-4 h-4 text-[#dfc58d] shrink-0" />
              <span>Inscrição Profissional: {BROKER_CONTACT.creci}</span>
            </div>
            <div className="flex items-center justify-center md:justify-start gap-2">
              <Icons.Phone className="w-4 h-4 text-[#dfc58d] shrink-0" />
              <a href={`tel:${BROKER_CONTACT.phone.replace(/[^0-9]/g, '')}`} className="hover:text-[#dfc58d] transition-colors">{BROKER_CONTACT.phone}</a>
            </div>
            <div className="flex items-center justify-center md:justify-start gap-2">
              <Icons.MapPin className="w-4 h-4 text-[#dfc58d] shrink-0" />
              <span className="text-left">Estrada Municipal José Costa de Mesquita, SN, Bairro Tombadouro, Indaiatuba/SP</span>
            </div>
          </div>
        </div>

      </div>

      {/* Legal disclosures and registration compliance from PDF Page 15 */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 pt-8 text-[9px] text-stone-500 leading-relaxed text-justify space-y-4">
        <p>
          Residencial Terras de São Bento Empreendimentos Imobiliários SPE Ltda. CNPJ: 54.706.926/0001-26. Escritório Central: Av. dos Trabalhadores, N 116 Sala 214, Castelo Branco, Indaiatuba - SP, CEP: 13.338-050. Loteamento aprovado pela Prefeitura do Município de Indaiatuba conforme decreto n° 15.655 de 04 de março de 2026. Matrícula no Registro de Imóveis N° 132.491. A comercialização de lotes será realizada estritamente após o devido Registro do loteamento nos termos da lei federal nº 6766/79. Certificado GRAPROHAB n° 320/2025 de 30 de setembro de 2025. TCRA CETESB n° 217840/2025.
        </p>
        <p>
          Todas as imagens, perspectivas artísticas, mapas de implantação e plantas baixas retratadas são meramente ilustrativas de representação artística, estando sujeitas a alterações sem aviso prévio. A vegetação representada no projeto paisagístico retrata porte adulto e constitui mera previsão artística, as espécies a serem plantadas seguirão as diretrizes do Termo de Compromisso de Recuperação Ambiental emitido pela CETESB e poderão sofrer alterações de acordo com a disponibilidade de viveiros.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-between border-t border-stone-900 pt-6 text-[10px] text-stone-600">
          <span>© 2026 Residencial Terras de São Bento • Sustenta Empreendimentos. Todos os direitos reservados.</span>
          <span className="mt-2 sm:mt-0">Desenvolvido sob Licença de Divulgação Oficial para {BROKER_CONTACT.name}</span>
        </div>
      </div>
    </footer>
  );
}
