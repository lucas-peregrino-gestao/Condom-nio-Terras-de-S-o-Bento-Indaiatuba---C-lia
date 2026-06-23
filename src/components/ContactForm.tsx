import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import * as Icons from 'lucide-react';
import { BROKER_CONTACT } from '../data';
import { LeadFormData } from '../types';

interface ContactFormProps {
  formData: LeadFormData;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => void;
  onSubmit: (e: React.FormEvent) => void;
  isSubmitted: boolean;
  onResetSubmit: () => void;
}

export default function ContactForm({ formData, onChange, onSubmit, isSubmitted, onResetSubmit }: ContactFormProps) {
  const [savedLeads, setSavedLeads] = useState<LeadFormData[]>([]);

  // Load saved leads from localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem('t_s_b_leads');
      if (stored) {
        setSavedLeads(JSON.parse(stored));
      }
    } catch (e) {
      console.error("Error reading leads", e);
    }
  }, [isSubmitted]);

  const handleRemoveLead = (idx: number) => {
    const updated = savedLeads.filter((_, i) => i !== idx);
    setSavedLeads(updated);
    try {
      localStorage.setItem('t_s_b_leads', JSON.stringify(updated));
    } catch (e) {
      console.error("Error saving updated leads to localStorage", e);
    }
  };

  return (
    <section id="contato" className="py-20 sm:py-24 bg-white relative border-t border-stone-200/50">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Contact Details & Célia Borba (5 columns) */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            <div className="space-y-4">
              <span className="text-[10px] uppercase tracking-[0.25em] font-bold text-[#BE8F45] block">Atendimento Personalizado</span>
              <h2 className="text-3xl sm:text-4xl font-serif font-light text-stone-950 leading-tight">
                Sua oportunidade de <br className="hidden sm:inline" />
                <span className="font-serif-italic text-[#BE8F45] font-normal italic">viver com perfeição</span>
              </h2>
              <div className="h-[1px] w-12 bg-stone-200 mt-2" />
              <p className="text-stone-600 text-xs sm:text-sm leading-relaxed font-light">
                Preencha o formulário ao lado e fale diretamente com a corretora credenciada. Garantimos atendimento VIP e seguro para esclarecer todas as dúvidas sobre o loteamento Terras de São Bento.
              </p>
            </div>

            {/* Broker Profile Card (Célia Borba) */}
            <div className="bg-stone-50 border border-stone-200 p-6 shadow-sm rounded-none">
              <div className="flex flex-col sm:flex-row items-center gap-6">
                
                {/* Photo representation circle */}
                <div className="w-20 h-20 bg-stone-950 border border-[#dfc58d] flex items-center justify-center text-[#dfc58d] shrink-0 shadow-sm rounded-none">
                  <Icons.UserCheck className="w-10 h-10" />
                </div>

                <div className="space-y-2.5 text-center sm:text-left">
                  <div>
                    <span className="block font-serif text-lg font-bold text-stone-950">{BROKER_CONTACT.name}</span>
                    <span className="block text-[8px] text-stone-500 uppercase tracking-widest font-bold">{BROKER_CONTACT.creci}</span>
                  </div>
                  <span className="text-xs text-stone-600 block font-light leading-snug">
                    Consultora autorizada e especialista em loteamentos residenciais fechados e imóveis de alto padrão em Indaiatuba/SP.
                  </span>

                  {/* Direct Contact links */}
                  <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 pt-1">
                    <a 
                      href={`tel:${BROKER_CONTACT.phone.replace(/[^0-9]/g, '')}`} 
                      className="flex items-center gap-1.5 text-xs text-stone-900 font-bold hover:text-[#BE8F45] transition-colors"
                    >
                      <Icons.Phone className="w-3.5 h-3.5 text-[#BE8F45]" />
                      {BROKER_CONTACT.phone}
                    </a>
                    <a 
                      href={BROKER_CONTACT.whatsappUrl} 
                      target="_blank" 
                      rel="noreferrer"
                      className="flex items-center gap-1.5 text-xs text-emerald-600 font-bold hover:text-emerald-750 transition-colors"
                    >
                      <Icons.MessageSquare className="w-3.5 h-3.5 text-emerald-500 animate-pulse" />
                      WhatsApp Atendimento
                    </a>
                  </div>
                </div>

              </div>
            </div>

            {/* Address and visiting hours */}
            <div className="space-y-5 pt-2 border-t border-stone-100">
              <span className="text-[9px] uppercase tracking-widest font-bold text-stone-850 block">Espaço de Vendas Localizado:</span>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-stone-950 flex items-center justify-center text-[#dfc58d] border border-stone-800 shrink-0 mt-0.5">
                  <Icons.MapPin className="w-4 h-4 text-stone-300" />
                </div>
                <div>
                  <h4 className="font-bold text-xs text-stone-900 uppercase tracking-wider">Localização do Loteamento</h4>
                  <p className="text-[11px] text-stone-500 font-light leading-relaxed mt-0.5">
                    Estrada Municipal José Costa de Mesquita, SN, <br />
                    Bairro Tombadouro, Indaiatuba-SP, CEP: 13.338-050
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-stone-950 flex items-center justify-center text-[#dfc58d] border border-stone-800 shrink-0 mt-0.5">
                  <Icons.Clock className="w-4 h-4 text-stone-300" />
                </div>
                <div>
                  <h4 className="font-bold text-xs text-stone-900 uppercase tracking-wider">Horário de Plantão</h4>
                  <p className="text-[11px] text-stone-500 font-light mt-0.5">Todos os dias, das 08h às 19h (inclusive sábados e domingos)</p>
                </div>
              </div>
            </div>
          </div>

          {/* Leads Form (7 columns) */}
          <div className="lg:col-span-7 bg-stone-50 border border-stone-200 p-8 sm:p-10 shadow-sm relative flex flex-col justify-between rounded-none">
            
            <form onSubmit={onSubmit} className="space-y-6">
              <div>
                <h3 className="text-xl sm:text-2xl font-serif font-light text-stone-950">Formulário de Pré-Reserva VIP</h3>
                <p className="text-xs text-stone-600 font-light mt-1">
                  Garanta o seu lote na tabela promocional de lançamento oficial.
                </p>
              </div>

              {/* Input Name */}
              <div className="space-y-1.5">
                <label htmlFor="name" className="text-[9px] uppercase font-bold tracking-widest text-stone-900 block">Seu Nome Completo *</label>
                <input 
                  type="text" 
                  id="name"
                  name="name"
                  required
                  placeholder="Ex: João da Silva"
                  value={formData.name}
                  onChange={onChange}
                  className="w-full bg-white border border-stone-200 focus:border-stone-400 focus:outline-none p-4 rounded-none text-xs font-light text-stone-900 transition-all placeholder:text-stone-400"
                />
              </div>

              {/* Input Phone */}
              <div className="space-y-1.5">
                <label htmlFor="phone" className="text-[9px] uppercase font-bold tracking-widest text-stone-900 block">Seu Telefone / WhatsApp *</label>
                <input 
                  type="tel" 
                  id="phone"
                  name="phone"
                  required
                  placeholder="Ex: (19) 99696-8252"
                  value={formData.phone}
                  onChange={onChange}
                  className="w-full bg-white border border-stone-200 focus:border-stone-400 focus:outline-none p-4 rounded-none text-xs font-light text-stone-900 transition-all placeholder:text-stone-400"
                />
              </div>

              {/* Dropdown Interest */}
              <div className="space-y-1.5">
                <label htmlFor="interest" className="text-[9px] uppercase font-bold tracking-widest text-stone-900 block">Condição de Interesse *</label>
                <select 
                  id="interest"
                  name="interest"
                  value={formData.interest}
                  onChange={onChange}
                  className="w-full bg-white border border-stone-200 focus:border-stone-400 focus:outline-none p-4 rounded-none text-xs font-light text-stone-900 transition-all"
                >
                  <option value="Lote À Vista - R$ 390.000">Lote À Vista promocional de R$ 390.000</option>
                  <option value="Parcelamento em 18x Sem Juros">Parcelamento em até 18x SEM JUROS</option>
                  <option value="Financiamento Facilitado em até 96x">Financiamento direto em até 96x</option>
                  <option value="Quero Agendar uma Visita hoje">Apenas agendar uma visita guiada no local</option>
                  {formData.interest && !['Lote À Vista - R$ 390.000', 'Parcelamento em 18x Sem Juros', 'Financiamento Facilitado em até 96x', 'Quero Agendar uma Visita hoje'].includes(formData.interest) && (
                    <option value={formData.interest}>{formData.interest}</option>
                  )}
                </select>
              </div>

              {/* Textarea Message */}
              <div className="space-y-1.5">
                <label htmlFor="message" className="text-[9px] uppercase font-bold tracking-widest text-stone-900 block">Deseja adicionar alguma observação? (Opcional)</label>
                <textarea 
                  id="message"
                  name="message"
                  rows={3}
                  placeholder="Ex: Gostaria de saber as metragens de esquina disponíveis ou plano com balões anuais."
                  value={formData.message}
                  onChange={onChange}
                  className="w-full bg-white border border-stone-200 focus:border-stone-400 focus:outline-none p-4 rounded-none text-xs font-light text-stone-900 transition-all resize-none placeholder:text-stone-400"
                />
              </div>

              {/* Submission button with feedback */}
              <button
                type="submit"
                className="w-full bg-stone-950 hover:bg-stone-900 border border-stone-900 text-white font-bold text-[10px] py-4.5 rounded-none uppercase tracking-[0.18em] shadow-md transition-all flex items-center justify-center gap-2"
              >
                <Icons.MessageSquare className="w-4 h-4 text-stone-300" />
                Confirmar Pré-Cadastro e Ir para WhatsApp
              </button>

              <p className="text-[10px] text-center text-stone-500 font-light leading-relaxed">
                * Ao enviar, você será redirecionado para o WhatsApp da corretora Célia Borba para dar continuidade imediata e segura ao seu atendimento.
              </p>
            </form>

            {/* Dynamic feedback on submit */}
            <AnimatePresence>
              {isSubmitted && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  className="absolute inset-0 bg-stone-950 text-white p-8 flex flex-col items-center justify-center text-center space-y-6 z-20 border border-stone-800 shadow-xl rounded-none"
                >
                  <div className="w-16 h-16 bg-stone-900 border border-[#dfc58d] flex items-center justify-center text-[#dfc58d] shadow-sm rounded-none">
                    <Icons.CheckCircle className="w-8 h-8" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-2xl font-serif font-light text-[#dfc58d]">Dados Salvos com Sucesso!</h3>
                    <p className="text-xs sm:text-sm text-stone-300 font-light max-w-md mx-auto leading-relaxed">
                      Muito obrigado, <strong className="font-semibold text-white">{formData.name}</strong>! Seus dados foram guardados com total segurança no navegador.
                    </p>
                    <p className="text-[11px] text-stone-400 max-w-sm mx-auto leading-relaxed pt-2">
                      Estamos abrindo seu WhatsApp agora mesmo para falar diretamente com a consultora autorizada <strong className="font-semibold text-white">Célia Borba</strong>.
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 pt-4 w-full max-w-sm">
                    <a 
                      href={BROKER_CONTACT.whatsappUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="bg-[#dfc58d] hover:bg-[#d0aa65] text-stone-950 font-bold py-3.5 px-6 rounded-none text-[9px] uppercase tracking-[0.18em] flex items-center justify-center gap-2 w-full transition-colors shadow-sm"
                    >
                      <Icons.MessageSquare className="w-4 h-4" />
                      Iniciar WhatsApp
                    </a>
                    <button 
                      onClick={onResetSubmit}
                      className="bg-transparent hover:bg-stone-900 border border-stone-800 text-stone-300 py-3.5 px-6 rounded-none text-[9px] uppercase tracking-[0.18em] font-semibold w-full transition-colors"
                    >
                      Voltar ao Formulário
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

          </div>

        </div>

        {/* Saved Leads Tracker */}
        {savedLeads.length > 0 && (
          <div className="mt-20 bg-stone-50 border border-stone-200 p-8 rounded-none">
            <span className="text-[8px] uppercase tracking-[0.2em] font-bold text-stone-400 block mb-1">Seus cadastros recentes</span>
            <h4 className="text-lg font-serif font-light text-stone-900 mb-6">Interesses Registrados no Navegador</h4>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {savedLeads.map((lead, idx) => (
                <div key={idx} className="bg-white p-5 border border-stone-200 flex flex-col justify-between text-xs space-y-4 shadow-sm rounded-none">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-serif font-bold text-stone-950">{lead.name}</span>
                      <span className="text-[8px] tracking-widest border border-[#dfc58d]/30 bg-stone-50 text-[#BE8F45] font-bold px-2 py-0.5 rounded-none uppercase">VIP</span>
                    </div>
                    <span className="text-stone-500 block text-[11px] font-mono mt-1">{lead.phone}</span>
                    <p className="text-[11px] text-stone-600 font-light mt-2 italic">"{lead.interest}"</p>
                  </div>
                  
                  <button 
                    onClick={() => handleRemoveLead(idx)}
                    className="text-[9px] font-bold tracking-wider text-red-600 hover:text-red-800 uppercase text-right block border-t border-stone-100 pt-3"
                  >
                    Excluir Registro
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
