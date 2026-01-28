
import React, { useState } from 'react';
import useReveal from '../hooks/useReveal';

interface StoryChapter {
  image: string;
  title: string;
  snippet: string;
}

interface CaseStudy {
  id: number;
  company: string;
  category: string;
  chapters: StoryChapter[];
  results: { label: string; value: string }[];
}

const cases: CaseStudy[] = [
  {
    id: 1,
    company: 'Aurora Wellness',
    category: 'Landing Page + Tráfego',
    chapters: [
      {
        image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=1200',
        title: 'O Diagnóstico',
        snippet: 'Identificamos que a Aurora atraía público curioso, mas afastava o público qualificado com um design confuso.'
      },
      {
        image: 'https://images.unsplash.com/photo-1518611012118-2969c63700b7?auto=format&fit=crop&q=80&w=1200',
        title: 'A Estrutura',
        snippet: 'Criamos um funil de 3 etapas com copywriting focado em "status e bem-estar", filtrando leads pelo ticket médio.'
      },
      {
        image: 'https://images.unsplash.com/photo-1545208393-596371BA9a3f?auto=format&fit=crop&q=80&w=1200',
        title: 'O Resultado',
        snippet: 'Em 45 dias, a agenda lotou com clientes que não pediam desconto, mas sim disponibilidade.'
      }
    ],
    results: [
      { label: 'Crescimento', value: '+320%' },
      { label: 'Leads Qualificados', value: '85%' },
      { label: 'ROI Final', value: '12.4x' },
    ]
  },
  {
    id: 2,
    company: 'Nexus ERP',
    category: 'Consultoria + Funil',
    chapters: [
      {
        image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1200',
        title: 'O Problema B2B',
        snippet: 'Software robusto, mas com um ciclo de vendas de 6 meses. O lead esfriava antes do fechamento.'
      },
      {
        image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1200',
        title: 'A Solução Tech',
        snippet: 'Implementamos nutrição via WhatsApp automatizada com a personalidade da marca e tráfego direto para demonstração.'
      },
      {
        image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=1200',
        title: 'A Vitória',
        snippet: 'Reduzimos o ciclo de vendas para 45 dias e aumentamos o VGV em R$ 1.2M no primeiro trimestre.'
      }
    ],
    results: [
      { label: 'Ciclo de Venda', value: '-60%' },
      { label: 'Conversão Demo', value: '42%' },
      { label: 'VGV Gerado', value: 'R$ 1.2M' },
    ]
  }
];

const Portfolio: React.FC = () => {
  const [activeCaseId, setActiveCaseId] = useState(1);
  const [activeChapterIndex, setActiveChapterIndex] = useState(0);
  const revealRef = useReveal<HTMLDivElement>();
  
  const activeCase = cases.find(c => c.id === activeCaseId) || cases[0];
  const currentChapter = activeCase.chapters[activeChapterIndex];

  const handleNextChapter = () => {
    setActiveChapterIndex((prev) => (prev + 1) % activeCase.chapters.length);
  };

  const switchCase = (id: number) => {
    setActiveCaseId(id);
    setActiveChapterIndex(0);
  };

  return (
    <section id="portfolio" className="py-24 px-6 relative overflow-hidden bg-dark/40">
      <div className="container mx-auto max-w-6xl">
        <div ref={revealRef} className="text-center mb-16 space-y-6">
          <div className="text-vinho font-bold text-[10px] uppercase tracking-super-wide">A Prova Real</div>
          <h2 className="text-3xl md:text-5xl font-bold font-heading tracking-tighter">Histórias de <span className="text-vinho">Escala</span></h2>
          <p className="text-light/30 text-sm max-w-xl mx-auto">Navegue pelos capítulos de cada transformação digital.</p>
        </div>

        {/* Seleção de Projeto */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {cases.map((c) => (
            <button
              key={c.id}
              onClick={() => switchCase(c.id)}
              className={`px-8 py-3 rounded-full text-[10px] font-bold uppercase tracking-super-wide transition-all border ${
                activeCaseId === c.id 
                ? 'bg-vinho text-white border-vinho shadow-lg shadow-vinho/20' 
                : 'glass text-light/40 border-white/5 hover:text-light/70'
              }`}
            >
              {c.company}
            </button>
          ))}
        </div>

        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Galeria de Capítulos */}
          <div className="lg:col-span-7 relative group">
            <div className="relative aspect-[16/10] rounded-[3rem] overflow-hidden shadow-2xl border border-white/5 bg-dark">
              <img 
                key={`${activeCaseId}-${activeChapterIndex}`}
                src={currentChapter.image} 
                alt={currentChapter.title}
                className="w-full h-full object-cover animate-in fade-in zoom-in-95 duration-700"
              />
              
              {/* Overlay de História */}
              <div className="absolute inset-0 bg-gradient-to-t from-dark/90 via-dark/20 to-transparent flex flex-col justify-end p-10 md:p-16">
                <div className="space-y-4 max-w-md animate-in slide-in-from-bottom-4 duration-500">
                  <div className="text-[10px] font-bold uppercase tracking-widest text-vinho-light">{currentChapter.title}</div>
                  <p className="text-sm md:text-base text-white/90 leading-relaxed font-light italic">
                    "{currentChapter.snippet}"
                  </p>
                </div>
              </div>

              {/* Controles de Navegação */}
              <button 
                onClick={handleNextChapter}
                className="absolute right-8 top-1/2 -translate-y-1/2 w-12 h-12 glass rounded-full flex items-center justify-center text-white hover:bg-vinho transition-colors z-10"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" strokeWidth={2.5}/></svg>
              </button>

              {/* Indicador de Progresso do Capítulo */}
              <div className="absolute top-8 left-10 right-10 flex gap-2">
                {activeCase.chapters.map((_, i) => (
                  <div 
                    key={i} 
                    className={`h-1 flex-grow rounded-full transition-all duration-500 ${i === activeChapterIndex ? 'bg-vinho' : 'bg-white/10'}`}
                  ></div>
                ))}
              </div>
            </div>
          </div>

          {/* Dados e CTA */}
          <div className="lg:col-span-5 space-y-12">
            <div className="space-y-4">
              <div className="text-vinho font-bold text-[9px] uppercase tracking-super-wide">{activeCase.category}</div>
              <h3 className="text-4xl md:text-5xl font-bold font-heading tracking-tighter text-white">{activeCase.company}</h3>
            </div>

            <div className="grid grid-cols-1 gap-6">
              {activeCase.results.map((r, i) => (
                <div key={i} className="glass p-6 rounded-3xl border-white/5 flex justify-between items-center group hover:bg-white/5 transition-colors">
                  <div className="text-[11px] font-bold text-light/30 uppercase tracking-widest">{r.label}</div>
                  <div className="text-2xl font-black text-white brand-glow">{r.value}</div>
                </div>
              ))}
            </div>

            <div className="pt-6">
              <button 
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="w-full py-5 glass border-vinho/30 hover:border-vinho text-white rounded-2xl font-bold uppercase text-[10px] tracking-super-wide transition-all flex items-center justify-center gap-3"
              >
                Falar com estrategista sobre este projeto
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
