
import React, { useState, useRef } from 'react';
import useReveal from '../hooks/useReveal';
import { GoogleGenAI } from "@google/genai";

const Lab: React.FC = () => {
  const [niche, setNiche] = useState('');
  const [loading, setLoading] = useState(false);
  const [strategy, setStrategy] = useState<{headline: string, audience: string, concept: string} | null>(null);
  const revealRef = useReveal<HTMLDivElement>();

  const generateStrategy = async () => {
    if (!niche.trim()) return;
    setLoading(true);
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Gere uma mini estratégia de marketing digital para o nicho: ${niche}. Retorne apenas um JSON com os campos: headline (uma headline agressiva), audience (3 interesses do facebook ads), concept (ideia de criativo de vídeo). Tudo em português.`,
        config: { responseMimeType: "application/json" }
      });
      
      const data = JSON.parse(response.text || '{}');
      setStrategy(data);
    } catch (e) {
      console.error(e);
      setStrategy({
        headline: "Escale seu negócio com precisão cirúrgica.",
        audience: "Interesses de alta renda, Comportamento de compra, Empresários",
        concept: "Vídeo dinâmico mostrando a dor do cliente vs a solução premium da sua marca."
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="lab" className="py-24 px-6 relative">
      <div className="container mx-auto max-w-6xl">
        <div ref={revealRef} className="glass p-10 md:p-20 rounded-[4rem] border-vinho/20 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8">
            <div className="text-[8px] font-bold text-vinho-light uppercase tracking-[0.5em] border border-vinho/30 px-3 py-1 rounded-full">
              Experimental Unit v2.5
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <h2 className="text-4xl md:text-5xl font-bold font-heading tracking-tighter">Cortexx <span className="text-vinho">Lab.</span></h2>
              <p className="text-muted text-lg font-light leading-relaxed">
                Nossa IA processa dados para criar estratégias que rompem o ruído. Digite seu nicho.
              </p>
              
              <div className="space-y-4">
                <input 
                  type="text" 
                  placeholder="Ex: Clínica de Estética, E-commerce..."
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-5 focus:outline-none focus:border-vinho text-white transition-all"
                  value={niche}
                  onChange={(e) => setNiche(e.target.value)}
                />
                <button 
                  onClick={generateStrategy}
                  disabled={loading}
                  className="w-full py-5 bg-vinho hover:bg-vinho-light disabled:opacity-50 text-white rounded-2xl text-[12px] font-bold uppercase tracking-widest transition-all shadow-xl flex items-center justify-center gap-3"
                >
                  {loading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      Processando...
                    </>
                  ) : 'Analisar Nicho'}
                </button>
              </div>
            </div>

            <div className="relative min-h-[300px]">
              {loading && (
                <div className="absolute inset-0 z-10 flex flex-col items-center justify-center space-y-4">
                   <div className="w-full h-1 bg-vinho/20 rounded-full overflow-hidden">
                      <div className="h-full bg-vinho animate-[marquee_2s_linear_infinite] w-1/3"></div>
                   </div>
                   <span className="text-[10px] text-vinho font-mono animate-pulse uppercase tracking-widest">Acessando redes...</span>
                </div>
              )}

              {strategy && !loading ? (
                <div className="space-y-6 animate-in fade-in slide-in-from-right-10 duration-700">
                  <div className="glass p-6 rounded-3xl border-vinho/10">
                    <div className="text-[9px] text-vinho font-bold uppercase tracking-widest mb-2">Headline</div>
                    <div className="text-lg font-bold text-white leading-tight italic">"{strategy.headline}"</div>
                  </div>
                  <div className="glass p-6 rounded-3xl border-white/5">
                    <div className="text-[9px] text-light/30 font-bold uppercase tracking-widest mb-2">Público</div>
                    <div className="text-sm text-light/80">{strategy.audience}</div>
                  </div>
                  <div className="glass p-6 rounded-3xl border-white/5">
                    <div className="text-[9px] text-light/30 font-bold uppercase tracking-widest mb-2">Conceito</div>
                    <div className="text-sm text-light/80">{strategy.concept}</div>
                  </div>
                  <button 
                    onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                    className="text-vinho text-[10px] font-bold uppercase tracking-widest hover:underline"
                  >
                    Quero esta estratégia →
                  </button>
                </div>
              ) : (
                <div className="h-full flex items-center justify-center border-2 border-dashed border-white/5 rounded-[3rem] opacity-30">
                  <span className="text-xs uppercase tracking-widest">Aguardando Input</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Lab;
