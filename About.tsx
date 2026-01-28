
import React from 'react';
import useReveal from '../hooks/useReveal';

const About: React.FC = () => {
  const revealRef = useReveal<HTMLDivElement>();
  
  /** 
   * FOTO DO FUNDADOR:
   * Atualizada com o link fornecido pelo usuário.
   * Utilizamos o formato direto do Imgur para garantir a renderização.
   */
  const founderPhoto = "https://i.imgur.com/mCZ2Kja.jpeg";

  return (
    <section id="about" className="py-20 px-6 relative overflow-hidden">
      <div className="container mx-auto max-w-6xl">
        <div ref={revealRef} className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-start">
          
          {/* Foto do Fundador e Assinatura */}
          <div className="relative group lg:sticky lg:top-32 order-2 lg:order-1">
            <div className="absolute -inset-4 bg-vinho/20 blur-3xl rounded-full opacity-30 group-hover:opacity-60 transition-opacity duration-700"></div>
            
            <div className="relative glass p-3 rounded-[3.5rem] border-white/10 shadow-2xl overflow-hidden transition-transform duration-500 group-hover:scale-[1.01]">
              <div className="relative overflow-hidden rounded-[2.8rem] bg-dark">
                <img 
                  src={founderPhoto} 
                  alt="Luan Oliveira - Fundador Cortexx Digital" 
                  className="w-full aspect-[4/5] object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 scale-105 group-hover:scale-100"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = "https://via.placeholder.com/800x1000/0B0B0D/7A1E3A?text=Cortexx+Digital";
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark/90 via-transparent to-transparent"></div>
              </div>

              <div className="absolute bottom-6 md:bottom-8 left-6 md:left-8 right-6 md:right-8 p-4 md:p-6 glass-vinho rounded-2xl border border-vinho/20 backdrop-blur-xl">
                <div className="text-white font-bold text-lg md:text-xl font-heading tracking-tight">Luan Oliveira</div>
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-vinho rounded-full animate-pulse"></span>
                  <span className="text-vinho-light text-[8px] md:text-[9px] font-bold uppercase tracking-super-wide">Fundador da Cortexx</span>
                </div>
              </div>
            </div>
            
            <div className="mt-8 text-center lg:text-left hidden lg:block">
              <span className="font-heading text-4xl text-white/10 select-none italic">Cortexx Digital</span>
            </div>
          </div>

          {/* Texto da História Refinado */}
          <div className="space-y-10 md:space-y-12 order-1 lg:order-2">
            <div className="space-y-6 md:space-y-8">
              <div className="inline-block px-5 py-2 rounded-full glass-vinho text-vinho-light text-[10px] font-bold tracking-super-wide uppercase">
                A Origem do Código
              </div>
              <h2 className="text-4xl md:text-6xl font-bold font-heading tracking-tighter leading-[1.2] md:leading-[1.1]">
                Do invisível ao <br /> <span className="text-vinho italic">Incontestável.</span>
              </h2>
              
              <div className="space-y-6 md:space-y-8 text-muted text-sm md:text-lg leading-relaxed-extra font-light">
                <p>
                  A Cortexx não nasceu em uma sala de reuniões corporativa. Ela nasceu nos bastidores silenciosos de operações que faturavam milhões, mas sofriam com a falta de alma e conexão.
                </p>
                
                <p>
                  Percebemos um padrão: empresas incríveis estavam morrendo porque sua "vitrine digital" era um labirinto de confusão. Elas tinham o ouro, mas vendiam como se fosse cobre. Foi aí que decidimos decodificar o crescimento.
                </p>

                <div className="glass p-6 md:p-8 rounded-3xl border-l-4 border-l-vinho bg-white/[0.01]">
                  <p className="text-white font-medium italic mb-4 text-sm md:text-base">
                    "Nossa obsessão é a união improvável: a frieza exata da análise de dados com o calor visceral de um design de luxo."
                  </p>
                  <p className="text-[10px] text-light/40 uppercase tracking-widest">— Manifesto Cortexx</p>
                </div>

                <p>
                  Hoje, não entregamos apenas "sites" ou "anúncios". Entregamos clareza. Construímos o motor de tração que permite que você se concentre em ser o melhor no que faz.
                </p>
              </div>
            </div>

            {/* Pilares Estratégicos */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
               <div className="p-5 md:p-6 glass rounded-2xl border-white/5">
                 <div className="text-vinho font-bold text-base md:text-lg mb-2">01. Estética de Elite</div>
                 <p className="text-[11px] text-light/40">Design que gera autoridade imediata e desejo de posse.</p>
               </div>
               <div className="p-5 md:p-6 glass rounded-2xl border-white/5">
                 <div className="text-vinho font-bold text-base md:text-lg mb-2">02. Escala Baseada em ROI</div>
                 <p className="text-[11px] text-light/40">Cada centavo investido é rastreado, otimizado e multiplicado.</p>
               </div>
            </div>

            <div className="pt-4 flex justify-center lg:justify-start">
              <button 
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="group flex items-center gap-4 text-white text-[10px] font-bold uppercase tracking-super-wide"
              >
                <span className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-vinho flex items-center justify-center group-hover:scale-110 transition-transform">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M14 5l7 7m0 0l-7 7m7-7H3" strokeWidth={2.5}/></svg>
                </span>
                Fazer parte desta história
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
