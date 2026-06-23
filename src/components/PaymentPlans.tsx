import React, { useState } from 'react';
import * as Icons from 'lucide-react';
import { PAYMENT_PLANS, GENERAL_INFO } from '../data';
import { LeadFormData } from '../types';

interface PaymentPlansProps {
  onApplyProposal: (proposalText: string) => void;
}

export default function PaymentPlans({ onApplyProposal }: PaymentPlansProps) {
  // Simulator state variables
  const [activeTab, setActiveTab] = useState<'vista' | '18x' | '96x'>('vista');
  const [downPayment, setDownPayment] = useState<number>(150000); // Default down payment R$150k
  const [months18x, setMonths18x] = useState<number>(18); // Default 18 months
  const [months96x, setMonths96x] = useState<number>(96); // Default 96 months (8 years)

  const lotPrice = activeTab === 'vista' ? 390000 : 426000;

  // Calculate financing estimates
  const actualDownPayment = activeTab === 'vista' ? 390000 : Math.min(downPayment, lotPrice - 10000);
  const remainingBalance = Math.max(0, lotPrice - actualDownPayment);
  const totalMonths = activeTab === '18x' ? months18x : activeTab === '96x' ? months96x : 1;
  
  let monthlyInstallment = 0;
  if (activeTab === '18x') {
    monthlyInstallment = totalMonths > 0 ? remainingBalance / totalMonths : 0;
  } else if (activeTab === '96x') {
    const interestRate = 0.01; // exactly 1% per month
    monthlyInstallment = totalMonths > 0 
      ? (remainingBalance * (interestRate * Math.pow(1 + interestRate, totalMonths))) / (Math.pow(1 + interestRate, totalMonths) - 1)
      : 0;
  }

  return (
    <section id="planos" className="py-20 sm:py-24 bg-[#FCFBFA] relative border-t border-stone-200/50">
      <div className="absolute inset-x-0 top-0 h-40 bg-[linear-gradient(to_bottom,rgba(251,249,245,0.4),transparent)] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="text-[10px] uppercase tracking-[0.25em] font-bold text-[#BE8F45] block">Condições de Lançamento</span>
          <h2 className="text-3xl sm:text-4xl font-serif font-light text-stone-950">
            Facilidades desenhadas para <span className="font-serif-italic text-[#BE8F45] font-normal italic">o seu patrimônio</span>
          </h2>
          <div className="flex justify-center items-center gap-3 pt-1">
            <div className="h-[1px] w-12 bg-stone-200" />
            <Icons.BadgeCent className="w-4 h-4 text-[#BE8F45] shrink-0" />
            <div className="h-[1px] w-12 bg-stone-200" />
          </div>
          <p className="text-stone-600 text-sm sm:text-base font-light leading-relaxed max-w-2xl mx-auto">
            Sem burocracias bancárias complexas. Negocie diretamente com o incorporador e aproveite as taxas e parcelamentos mais atrativos de Indaiatuba/SP.
          </p>
        </div>

        {/* Pricing Option Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch mb-20">
          {PAYMENT_PLANS.map(plan => (
            <div 
              key={plan.id}
              className={`bg-white border p-8 flex flex-col justify-between relative shadow-sm transition-all duration-300 ${
                plan.isHighlighted 
                  ? 'border-[#BE8F45] ring-1 ring-[#BE8F45]/25 md:-translate-y-2' 
                  : 'border-stone-200 hover:border-stone-400'
              }`}
            >
              {plan.badge && (
                <span className="absolute -top-3.5 left-8 bg-stone-900 border border-stone-800 text-stone-100 text-[8px] font-bold uppercase tracking-[0.2em] px-4 py-1.5 shadow-md">
                  {plan.badge}
                </span>
              )}

              <div className="space-y-6">
                <div>
                  <span className="block text-[8px] uppercase tracking-[0.15em] text-stone-500 font-bold mb-1">{plan.subtitle}</span>
                  <h3 className="font-serif font-bold text-stone-950 text-xl leading-tight">{plan.title}</h3>
                </div>

                {plan.priceText && (
                  <div className="py-4 border-y border-stone-100 flex items-baseline gap-2">
                    <span className="text-[10px] text-stone-500 uppercase tracking-widest font-semibold">Valor Especial:</span>
                    <span className="text-2xl sm:text-3xl font-serif font-bold text-[#BE8F45]">{plan.priceText}</span>
                  </div>
                )}

                <ul className="space-y-3.5 pt-2">
                  {plan.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-xs text-stone-600 font-light leading-snug">
                      <Icons.CheckCircle className="w-4 h-4 text-[#BE8F45] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-8">
                <a 
                  href="#contato"
                  onClick={() => onApplyProposal(plan.title)}
                  className={`w-full text-center block font-bold text-[9px] py-4 uppercase tracking-[0.18em] transition-colors border ${
                    plan.isHighlighted
                      ? 'bg-stone-900 border-stone-900 hover:bg-stone-800 text-white shadow-md'
                      : 'bg-stone-50 border-stone-200 hover:bg-stone-100 text-stone-850'
                  }`}
                >
                  {plan.ctaText}
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Financial Simulator */}
        <div className="bg-white border border-stone-200 p-8 sm:p-12 shadow-md relative">
          
          {/* Elegant tab navigation */}
          <div className="flex flex-wrap gap-2 mb-8 border-b border-stone-100 pb-6">
            <button 
              type="button"
              onClick={() => setActiveTab('vista')}
              className={`px-5 py-3 text-xs uppercase tracking-wider font-bold transition-all border cursor-pointer ${
                activeTab === 'vista' 
                  ? 'bg-stone-950 text-white border-stone-950 font-semibold' 
                  : 'bg-stone-50 text-stone-500 border-stone-200 hover:bg-stone-100'
              }`}
            >
              À Vista (R$ 390.000)
            </button>
            <button 
              type="button"
              onClick={() => {
                setActiveTab('18x');
                if (downPayment < 80000) setDownPayment(150000);
              }}
              className={`px-5 py-3 text-xs uppercase tracking-wider font-bold transition-all border cursor-pointer ${
                activeTab === '18x' 
                  ? 'bg-stone-950 text-white border-stone-950 font-semibold' 
                  : 'bg-stone-50 text-stone-500 border-stone-200 hover:bg-stone-100'
              }`}
            >
              Até 18x Sem Juros (R$ 426.000)
            </button>
            <button 
              type="button"
              onClick={() => {
                setActiveTab('96x');
                if (downPayment < 80000) setDownPayment(150000);
              }}
              className={`px-5 py-3 text-xs uppercase tracking-wider font-bold transition-all border cursor-pointer ${
                activeTab === '96x' 
                  ? 'bg-stone-950 text-white border-stone-950 font-semibold' 
                  : 'bg-stone-50 text-stone-500 border-stone-200 hover:bg-stone-100'
              }`}
            >
              Até 96x Financiado (R$ 426.000)
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            
            {/* Control Sliders (7 columns) */}
            <div className="lg:col-span-7 space-y-8 flex flex-col justify-between">
              <div>
                <span className="text-[9px] uppercase tracking-[0.2em] font-bold text-[#BE8F45] block mb-1">Simulação Direta Incorporadora</span>
                <h3 className="text-xl sm:text-2xl font-serif font-light text-stone-950">
                  {activeTab === 'vista' && 'Plano de Pagamento À Vista'}
                  {activeTab === '18x' && 'Plano Sem Juros até 18 meses'}
                  {activeTab === '96x' && 'Plano Longo em até 96 meses'}
                </h3>
                <p className="text-stone-500 text-xs sm:text-sm font-light mt-2 leading-relaxed">
                  {activeTab === 'vista' && 'Aproveite o menor valor absoluto por lote com desconto de R$ 36.000 sobre o valor de tabela regular. Ideal para quem busca rentabilidade e escrituração imediata.'}
                  {activeTab === '18x' && 'Pague o valor de tabela de R$ 426.000 de forma facilitada. Determine a sua entrada ideal e divida o saldo restante em parcelas fixas mensais sem juros.'}
                  {activeTab === '96x' && 'Dilua o valor de tabela de R$ 426.000 em parcelas mensais suaves que não pesam no orçamento, com juros de 1,00% ao mês e correção direta com a incorporadora.'}
                </p>
              </div>

              {activeTab === 'vista' ? (
                <div className="bg-stone-50 p-6 border border-stone-200/60 space-y-4">
                  <div className="flex items-center gap-3">
                    <Icons.BadgePercent className="w-5 h-5 text-[#BE8F45]" />
                    <span className="font-bold text-xs uppercase tracking-wider text-stone-800">Destaques da Condição À Vista:</span>
                  </div>
                  <ul className="space-y-2.5 text-xs text-stone-600 font-light pl-6 list-disc">
                    <li>Desconto integral e imediato de R$ 36.000 já aplicado ao valor do lote.</li>
                    <li>Sem juros, correções anuais, taxas adicionais ou indexadores de inflação.</li>
                    <li>Prioridade na escolha do loteamento na abertura oficial das vendas.</li>
                    <li>Documentação e escritura ágeis pós-registro das matrículas individuais.</li>
                  </ul>
                </div>
              ) : (
                <>
                  {/* Slider 1: Down payment */}
                  <div className="space-y-3">
                    <div className="flex justify-between items-baseline text-xs">
                      <label htmlFor="down-payment-range" className="font-bold text-[9px] uppercase tracking-widest text-stone-900">Valor de Entrada Escolhida</label>
                      <span className="font-serif font-bold text-base text-[#BE8F45]">R$ {downPayment.toLocaleString('pt-BR')}</span>
                    </div>
                    <input 
                      id="down-payment-range"
                      type="range"
                      min={80000} // Min R$80k down payment
                      max={350000} // Max R$350k
                      step={5000}
                      value={downPayment}
                      onChange={(e) => setDownPayment(Number(e.target.value))}
                      className="w-full accent-stone-900 h-1 bg-stone-100 appearance-none cursor-pointer rounded-none border border-stone-200"
                    />
                    <div className="flex justify-between text-[9px] text-stone-500 font-mono">
                      <span>Mínimo: R$ 80.000</span>
                      <span>Máximo: R$ 350.000</span>
                    </div>
                  </div>

                  {/* Slider 2: Months based on Tab */}
                  {activeTab === '18x' ? (
                    <div className="space-y-3 pt-2">
                      <div className="flex justify-between items-baseline text-xs">
                        <label htmlFor="months-18x-range" className="font-bold text-[9px] uppercase tracking-widest text-stone-900">Prazo de Parcelamento (Sem Juros)</label>
                        <span className="font-serif font-bold text-base text-[#BE8F45]">{months18x} Parcelas</span>
                      </div>
                      <input 
                        id="months-18x-range"
                        type="range"
                        min={1}
                        max={18}
                        step={1}
                        value={months18x}
                        onChange={(e) => setMonths18x(Number(e.target.value))}
                        className="w-full accent-stone-900 h-1 bg-stone-100 appearance-none cursor-pointer rounded-none border border-stone-200"
                      />
                      <div className="flex justify-between text-[9px] text-stone-500 font-mono">
                        <span>Mín: 1 Parcela</span>
                        <span>Máx: 18 Parcelas (Sem Juros)</span>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-3 pt-2">
                      <div className="flex justify-between items-baseline text-xs">
                        <label htmlFor="months-96x-range" className="font-bold text-[9px] uppercase tracking-widest text-stone-900">Prazo de Financiamento (1% a.m.)</label>
                        <span className="font-serif font-bold text-base text-[#BE8F45]">{months96x} Meses ({Math.ceil(months96x / 12)} anos)</span>
                      </div>
                      <input 
                        id="months-96x-range"
                        type="range"
                        min={12}
                        max={96}
                        step={12}
                        value={months96x}
                        onChange={(e) => setMonths96x(Number(e.target.value))}
                        className="w-full accent-stone-900 h-1 bg-stone-100 appearance-none cursor-pointer rounded-none border border-stone-200"
                      />
                      <div className="flex justify-between text-[9px] text-stone-500 font-mono">
                        <span>Mín: 12 Meses (1 Ano)</span>
                        <span>Máx: 96 Meses (8 Anos)</span>
                      </div>
                    </div>
                  )}
                </>
              )}

              <div className="bg-stone-50 p-4 border border-stone-200/60 text-[10px] text-stone-500 leading-relaxed font-light">
                {activeTab === 'vista' && '* Condição promocional de R$ 390.000 exclusiva de lançamento para pagamento em parcela única à vista. Sem reajustes anuais.'}
                {activeTab === '18x' && '* Condição em até 18x sem juros (0,00% a.m.) com base na tabela de R$ 426.000. Reajuste anual simples pela variação acumulada do IPCA.'}
                {activeTab === '96x' && '* Condição em até 96 meses com taxa de juros fixa de 1,00% ao mês com base na tabela de R$ 426.000. Reajuste anual simples pela variação acumulada do IPCA.'}
              </div>
            </div>

            {/* Simulated Estimate Output Card (5 columns) */}
            <div className="lg:col-span-5 bg-stone-950 border border-stone-900 p-8 sm:p-10 flex flex-col justify-between text-white relative shadow-lg">
              <div className="space-y-6">
                <div>
                  <span className="text-[8px] uppercase tracking-[0.2em] text-[#dfc58d] font-bold block mb-1">Cálculo de Proposta Estimada</span>
                  <h4 className="text-lg font-serif font-light text-stone-100">Seu Lote sob Medida</h4>
                </div>

                <div className="space-y-3.5 text-xs font-light text-stone-300">
                  <div className="flex justify-between border-b border-stone-800 pb-2">
                    <span>Lote Base Plano:</span>
                    <span className="font-medium text-stone-100 font-mono">R$ {lotPrice.toLocaleString('pt-BR')}</span>
                  </div>
                  <div className="flex justify-between border-b border-stone-800 pb-2">
                    <span>Sua Entrada Proposta:</span>
                    <span className="font-medium text-stone-100 font-mono">R$ {actualDownPayment.toLocaleString('pt-BR')}</span>
                  </div>
                  <div className="flex justify-between border-b border-stone-800 pb-2">
                    <span>Saldo a Quitar/Financiar:</span>
                    <span className="font-medium text-stone-100 font-mono">R$ {remainingBalance.toLocaleString('pt-BR')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Prazo Selecionado:</span>
                    <span className="font-medium text-stone-100 font-mono font-bold text-[#dfc58d]">
                      {activeTab === 'vista' ? 'Parcela Única' : `${totalMonths} meses`}
                    </span>
                  </div>
                </div>

                {/* Main dynamic estimate */}
                <div className="bg-stone-900 border border-stone-800 p-5 text-center rounded-none space-y-1">
                  {activeTab === 'vista' ? (
                    <>
                      <span className="block text-[8px] text-stone-400 uppercase tracking-widest font-semibold">Valor Total À Vista:</span>
                      <span className="block text-2xl sm:text-3xl font-serif font-bold text-[#dfc58d]">
                        R$ 390.000
                      </span>
                      <span className="block text-[8px] text-stone-500 uppercase tracking-widest leading-none pt-1">Economia de R$ 36.000</span>
                    </>
                  ) : (
                    <>
                      <span className="block text-[8px] text-stone-400 uppercase tracking-widest font-semibold">
                        {activeTab === '18x' ? 'Parcela Mensal Sem Juros:' : 'Parcela Mensal Estimada:'}
                      </span>
                      <span className="block text-2xl sm:text-3xl font-serif font-bold text-[#dfc58d]">
                        R$ {monthlyInstallment.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </span>
                      <span className="block text-[8px] text-stone-500 uppercase tracking-widest leading-none pt-1">
                        {activeTab === '18x' ? 'Parcelas Fixas + IPCA anual' : 'Juros de 1% a.m. + IPCA anual'}
                      </span>
                    </>
                  )}
                </div>
              </div>

              <div className="pt-8">
                <button 
                  type="button"
                  onClick={() => {
                    let propText = '';
                    if (activeTab === 'vista') {
                      propText = 'Lote À Vista - R$ 390.000';
                    } else if (activeTab === '18x') {
                      propText = `Lote 18x Sem Juros (Preço R$ 426.000) - Entrada R$ ${actualDownPayment.toLocaleString('pt-BR')} + ${totalMonths}x R$ ${monthlyInstallment.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
                    } else {
                      propText = `Lote 96x Financiado (Preço R$ 426.000) - Entrada R$ ${actualDownPayment.toLocaleString('pt-BR')} + ${totalMonths}x R$ ${monthlyInstallment.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
                    }
                    onApplyProposal(propText);
                  }}
                  className="w-full bg-[#dfc58d] hover:bg-[#d0aa65] text-stone-950 text-center block font-bold text-[9px] py-4 rounded-none uppercase tracking-[0.18em] transition-colors cursor-pointer"
                >
                  Garantir Esta Proposta
                </button>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
