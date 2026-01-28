
import React from 'react';
import useReveal from '../hooks/useReveal';

const ServiceCard: React.FC<{ title: string, desc: string, icon: string }> = ({ title, desc, icon }) => {
  return (
    <div className="group transition-all duration-500 hover:-translate-y-3">
      <div className="relative glass p-10 md:p-14 rounded-[3rem] h-full flex flex-col items-center text-center border-white/5 hover:border-vinho/20 transition-colors">
        <div className="w-16 h-16 bg-vinho/5 rounded-2xl flex items-center justify-center mb-10 text-3xl text-vinho group-hover:bg-vinho group-hover:text-white transition-all duration-500 shadow-inner">
           {icon}
        </div>
        <h3 className="text-2xl font-bold mb-4 font-heading tracking-tight text-white">{title}</h3>
        <p className="text-muted leading-relaxed text-sm mb-10 font-light">{desc}</p>
        <button 
          onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
          className="mt-auto text-vinho text-[10px] font-bold uppercase tracking-super-wide hover:tracking-[0.4em] transition-all"
        >
          Orçamento →
        </button>
      </div>
    </div>
  );
};

const Services: React.FC = () => {
  const revealRef = useReveal<HTMLDivElement>();

  return (
    <section id="services" className="py-24 px-6">
      <div className="container mx-auto max-w-6xl">
        <div ref={revealRef} className="text-center max-w-2xl mx-auto mb-16 space-y-6">
          <h2 className="text-4xl md:text-6xl font-bold font-heading tracking-tighter leading-tight">Soluções de <span className="text-vinho font-light italic">Impacto.</span></h2>
          <p className="text-muted text-lg font-light">Focamos apenas no que gera resultado direto no seu caixa.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <ServiceCard 
            title="Landing Pages"
            icon="🚀"
            desc="Páginas otimizadas focadas 100% em conversão, com design exclusivo e copy persuasiva baseada em psicologia de vendas."
          />
          <ServiceCard 
            title="Tráfego Pago"
            icon="🎯"
            desc="Gestão estratégica em Google Ads e Meta Ads focada em ROI e escala sustentável para negócios ambiciosos."
          />
          <ServiceCard 
            title="Consultoria"
            icon="💎"
            desc="Diagnóstico profundo para identificar gargalos no seu funil e acelerar o crescimento real da sua marca."
          />
        </div>
      </div>
    </section>
  );
};

export default Services;
