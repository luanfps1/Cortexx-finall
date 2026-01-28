
import React from 'react';
import useReveal from '../hooks/useReveal';

interface PlanProps {
  name: string;
  price: string;
  desc: string;
  icon: string;
  features: string[];
  popular: boolean;
}

const PlanCard: React.FC<PlanProps> = ({ name, price, desc, icon, features, popular }) => {
  return (
    <div 
      className={`relative p-10 md:p-14 rounded-[3rem] flex flex-col border transition-all duration-500 hover:-translate-y-2 h-full ${
        popular ? 'glass-vinho border-vinho/40 shadow-[0_0_50px_rgba(122,30,58,0.2)] scale-105 z-10' : 'glass border-white/5'
      }`}
    >
      {popular && (
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-vinho text-white text-[10px] font-bold px-6 py-2 rounded-full uppercase tracking-super-wide shadow-2xl z-20 border border-white/10 whitespace-nowrap">
          Solução em Destaque
        </div>
      )}
      
      <div className="mb-10 text-center flex flex-col items-center">
        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-8 text-2xl transition-all duration-500 ${
          popular ? 'bg-vinho text-white shadow-lg shadow-vinho/40' : 'bg-white/5 text-vinho'
        }`}>
          {icon}
        </div>
        <h3 className="text-sm font-bold font-heading uppercase tracking-super-wide text-vinho mb-4">{name}</h3>
        <div className="text-2xl md:text-3xl font-bold text-white mb-4 tracking-tighter">{price}</div>
        <p className="text-light/40 text-[13px] leading-relaxed mb-4 max-w-[240px]">{desc}</p>
      </div>

      <div className="flex-grow space-y-4 mb-10">
        <div className="text-[10px] font-bold text-white/30 uppercase tracking-widest mb-4">Escopo:</div>
        {features.map((feature, idx) => (
          <div key={idx} className="flex items-start gap-3 text-[13px] text-light/70 leading-snug">
            <svg className="w-4 h-4 text-vinho flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            {feature}
          </div>
        ))}
      </div>
      
      <button 
        onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
        className={`w-full py-4 rounded-2xl font-bold text-[10px] tracking-super-wide uppercase transition-all ${
          popular ? 'bg-vinho text-white shadow-xl shadow-vinho/20' : 'bg-white/5 text-white hover:bg-white/10'
        }`}
      >
        Escolher Plano
      </button>
    </div>
  );
}

const Pricing: React.FC = () => {
  const revealRef = useReveal<HTMLDivElement>();

  const plans: PlanProps[] = [
    { 
      name: 'Landing Performance', 
      price: 'Sob Consulta', 
      icon: '🚀',
      desc: 'Ideal para profissionais e empresas que buscam autoridade e conversão imediata.', 
      features: [
        'Landing Page de Alta Performance',
        'Copywriting Persuasivo (AIDA)',
        'Design Mobile-First Exclusivo',
        'Otimização de Velocidade',
        'Configuração de Tracking'
      ],
      popular: false 
    },
    { 
      name: 'Growth Engine', 
      price: 'Sob Consulta', 
      icon: '🎯',
      desc: 'O combo perfeito para escala: Design de conversão unido a gestão estratégica.', 
      features: [
        'Tudo do Plano Landing Performance',
        'Gestão de Tráfego (Meta e Google)',
        'Criação de Criativos de Anúncios',
        'Relatórios de ROI em Tempo Real',
        'Acompanhamento Mensal'
      ],
      popular: true 
    },
    { 
      name: 'Scale & Strategy', 
      price: 'Sob Consulta', 
      icon: '💎',
      desc: 'Para empresas consolidadas que precisam de um braço estratégico completo.', 
      features: [
        'Tudo do Plano Growth Engine',
        'Funis de Vendas e CRM Integration',
        'Consultoria de Processos',
        'Escala Massiva de Investimento',
        'Suporte Prioritário 24/7'
      ],
      popular: false 
    },
  ];

  return (
    <section id="pricing" className="py-24 px-6 relative overflow-hidden">
      <div className="container mx-auto max-w-6xl">
        <div ref={revealRef} className="text-center mb-28 space-y-6">
          <h2 className="text-4xl md:text-5xl font-bold font-heading tracking-tighter">Planos & <span className="text-vinho">Investimento</span></h2>
          <p className="text-light/40 text-sm max-w-2xl mx-auto leading-relaxed font-light">
            Eliminamos a complexidade. Escolha o plano ideal para seu momento atual de escala.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-12 md:gap-8 max-w-6xl mx-auto items-stretch pt-8">
          {plans.map((plan, i) => (
            <PlanCard key={i} {...plan} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
