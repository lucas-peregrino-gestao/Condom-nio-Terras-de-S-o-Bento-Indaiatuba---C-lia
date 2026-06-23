import React, { useState } from 'react';
import { Analytics } from '@vercel/analytics/react';
import Header from './components/Header';
import Hero from './components/Hero';
import Stats from './components/Stats';
import About from './components/About';
import AmenitiesShowcase from './components/AmenitiesShowcase';
import InteractiveMap from './components/InteractiveMap';
import LocationHighlights from './components/LocationHighlights';
import PaymentPlans from './components/PaymentPlans';
import ContactForm from './components/ContactForm';
import Developer from './components/Developer';
import Footer from './components/Footer';
import { LeadFormData } from './types';

export default function App() {
  const [formData, setFormData] = useState<LeadFormData>({
    name: '',
    phone: '',
    interest: 'Lote À Vista - R$ 390.000',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Handle Input Changes
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Pre-fill interest value from child components and smooth-scroll
  const handleApplyProposal = (interestText: string) => {
    setFormData(prev => ({
      ...prev,
      interest: interestText
    }));
    
    // Smooth scroll down to contact form
    const contactSection = document.getElementById('contato');
    if (contactSection) {
      try {
        contactSection.scrollIntoView({ behavior: 'smooth' });
      } catch (e) {
        try {
          contactSection.scrollIntoView();
        } catch (err) {
          console.warn("scrollIntoView not fully supported:", err);
        }
      }
    }
  };

  // Form submission handler
  const handleSubmitForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) return;

    // Save locally to display past proposals
    try {
      const stored = localStorage.getItem('t_s_b_leads');
      const list = stored ? JSON.parse(stored) : [];
      list.unshift(formData);
      localStorage.setItem('t_s_b_leads', JSON.stringify(list));
    } catch (err) {
      console.error("Local storage lead registration error:", err);
    }

    setIsSubmitted(true);

    // Dynamic WhatsApp text format
    const greeting = `Olá Célia Borba! Tenho interesse no loteamento Terras de São Bento em Indaiatuba.`;
    const details = `\n\n*Meus Dados:*\n• Nome: ${formData.name}\n• Tel: ${formData.phone}\n• Interesse: ${formData.interest}`;
    const obs = formData.message ? `\n• Mensagem: ${formData.message}` : '';
    const footerText = `\n\nQuero receber as tabelas completas de lançamento.`;
    
    const finalMsg = encodeURIComponent(greeting + details + obs + footerText);
    const waUrl = `https://api.whatsapp.com/send?phone=5519996968252&text=${finalMsg}`;

    // Open WhatsApp securely, wrapping in try/catch to prevent iframe popups security blockers from breaking execution
    try {
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    } catch (err) {
      console.warn("Iframe blocked window.open. Redirecting in-place as fallback:", err);
      try {
        window.location.href = waUrl;
      } catch (err2) {
        console.error("Could not redirect to WhatsApp url:", err2);
      }
    }
  };

  const handleResetSubmit = () => {
    setIsSubmitted(false);
    setFormData({
      name: '',
      phone: '',
      interest: 'Lote À Vista - R$ 390.000',
      message: ''
    });
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-stone-900 selection:bg-stone-200 selection:text-stone-950 font-sans antialiased">
      {/* EXCLUSIVITY BAR */}
      <div className="bg-stone-100 text-stone-600 border-b border-stone-200/50 py-3 text-[9px] uppercase font-bold tracking-[0.25em] text-center px-4">
        🔑 Condição VIP de Lançamento: Financiamento direto em até 96 meses com parcelamento em 18x sem juros
      </div>

      {/* HEADER */}
      <Header />

      <main>
        {/* HERO */}
        <Hero />

        {/* STATS */}
        <Stats />

        {/* ABOUT */}
        <About />

        {/* AMENITIES SHOWCASE */}
        <AmenitiesShowcase onSelectAmenity={handleApplyProposal} />

        {/* INTERACTIVE IMPLANTACAO MAP */}
        <InteractiveMap />

        {/* LOCATION HIGHLIGHTS */}
        <LocationHighlights />

        {/* PAYMENT PLANS & CALCULATOR */}
        <PaymentPlans onApplyProposal={handleApplyProposal} />

        {/* CONTACT FORM */}
        <ContactForm 
          formData={formData} 
          onChange={handleInputChange} 
          onSubmit={handleSubmitForm} 
          isSubmitted={isSubmitted} 
          onResetSubmit={handleResetSubmit} 
        />

        {/* DEVELOPER */}
        <Developer />
      </main>

      {/* FOOTER */}
      <Footer />
      
      {/* VERCEL WEB ANALYTICS */}
      <Analytics />
    </div>
  );
}
