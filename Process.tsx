
import React from 'react';
import useReveal from '../hooks/useReveal';

interface StepProps {
  num: string;
  title: string;
  description: string;
  details: string[];
}

const ProcessStep: React.FC<StepProps> = ({ num, title, description, details }) => (
  <div className="relative group p-8 lg:p-12 glass rounded-[3rem] border-white/5 hover:border-vinho/20 transition-all duration-500">
    <div className="absolute -top-6 -left-4 text-8xl font-black text-white/[0.03] font-heading select-none group-hover:text-vinho/10 transition-colors duration-500">
      {num}
    </div>
    <div className="relative space-y-6">
      <div className="space-y-2">
        <div className="text-vinho font-bold text-[10px] uppercase tracking-super-wide">Etapa {num}</div>
        <h3 className="text-2xl font-bold font-heading text-white tracking-tight">{title}</h3>
      </div>
      <p className="text-muted text-sm leading-relaxed-extra font-light">
        {description}
      </p>
      <ul className="space-y-3 pt-4">
        {details.map((detail, i) => (
          <li key={i} className="flex items-center gap-3 text-[11px] text-light/40 uppercase tracking-widest font-medium">
            <span className="w-1.5 h-1.5 bg-vinho rounded-full"></span>
            {detail}
          </li>
        ))}
      </ul>
    </div>
  </div>
);

const Process: React.FC = () => {
  const revealRef = useReveal<HTMLDivElement>();

  const steps = [
    { 
      num: '01', 
      title: 'Diagnóstico & Ponto Cego', 
      description: 'Onde a maioria falha, nós começamos. Analisamos seu negócio para identificar por que o esforço atual não atravessa a tela. Mapeamos público, concorrência e gargalos no funil.',
      details: ['Análise de Público Alvo', 'Auditoria de Funil', 'Benchmark de Mercado']
    },
    { 
      num: '02', 
      title: 'Copy & Design de Luxo', 
      description: 'Construímos sua vitrine premium. Unimos o copywriting que prende a atenção ao design que comunica autoridade imediata. Menos ruído, mais desejo de compra.',
      details: ['Arquitetura de Conversão', 'Visual Identiy Tech', 'Copywriting AIDA']
    },
    { 
      num: '03', 
      title: 'Implementação de Elite', 
      description: 'Velocidade é moeda de troca. Desenvolvemos páginas ultrarrápidas com Core Web Vitals no verde. Integramos todo o rastreamento necessário para que nenhum dado se perca.',
      details: ['Performance Mobile', 'Tracking de Conversão', 'Integração CRM']
    },
    { 
      num: '04', 
      title: 'Tração & Escala Real', 
      description: 'Ligamos o motor do crescimento. Colocamos sua oferta na frente de quem já quer comprar. Otimizamos campanhas diariamente para transformar cliques em ROI sustentável.',
      details: ['Gestão de Tráfego', 'Otimização de ROI', 'Relatórios Mensais']
    },
  ];

  return (
    <section id="process" className="py-24 px-6 relative overflow-hidden">
      {/* Background visual element */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-vinho/5 blur-[120px] rounded-full pointer-events-none"></div>
      
      <div className="container mx-auto max-w-6xl">
        <div ref={revealRef} className="max-w-3xl mb-16 space-y-6">
          <div className="inline-block px-5 py-2 rounded-full glass-vinho text-vinho-light text-[10px] font-bold tracking-super-wide uppercase">
            Engenharia de Vendas
          </div>
          <h2 className="text-4xl md:text-6xl font-bold font-heading tracking-tighter leading-tight">
            Metodologia <span className="text-vinho italic font-light">Clean.</span>
          </h2>
          <p className="text-muted text-lg font-light leading-relaxed max-w-2xl">
            Simplicidade é a sofisticação máxima. Eliminamos o excesso técnico e o ruído para focar no que realmente move o ponteiro.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {steps.map((step, i) => (
            <ProcessStep key={i} {...step} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;
