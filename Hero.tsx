
import React, { useState, useEffect } from 'react';
import useReveal from '../hooks/useReveal';
import { GoogleGenAI } from "@google/genai";

const Hero: React.FC = () => {
  const revealRef = useReveal<HTMLDivElement>();
  const [city, setCity] = useState<string | null>(null);
  const [marketTrend, setMarketTrend] = useState<string>("Analisando tendências do mercado...");

  useEffect(() => {
    // Geolocalização para personalização
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(async (position) => {
        try {
          const res = await fetch(`https://nominatim.openstreetmap.org/reverse?lat=${position.coords.latitude}&lon=${position.coords.longitude}&format=json`);
          const data = await res.json();
          setCity(data.address.city || data.address.town || data.address.suburb);
        } catch (e) { console.error("Erro ao obter cidade"); }
      });
    }

    // Busca de tendência real via Gemini + Google Search
    const fetchTrend = async () => {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      try {
        const response = await ai.models.generateContent({
          model: 'gemini-3-flash-preview',
          contents: "Diga uma tendência ou estatística curtíssima de tráfego pago ou marketing digital para HOJE no Brasil. Máximo 10 palavras.",
          config: { tools: [{ googleSearch: {} }] }
        });
        setMarketTrend(response.text || "Escalando negócios com IA.");
      } catch (e) {
        setMarketTrend("Foco total em conversão e ROI.");
      }
    };
    fetchTrend();
  }, []);

  return (
    <section id="home" className="min-h-screen flex items-center pt-32 md:pt-20 px-6 overflow-hidden relative">
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[200%] flex opacity-[0.03] pointer-events-none select-none overflow-hidden z-0">
        <div className="animate-marquee whitespace-nowrap text-[18vw] font-black tracking-super-wide text-white uppercase">
          CORTEXX DIGITAL CORTEXX DIGITAL CORTEXX DIGITAL CORTEXX DIGITAL&nbsp;
        </div>
        <div className="animate-marquee whitespace-nowrap text-[18vw] font-black tracking-super-wide text-white uppercase">
          CORTEXX DIGITAL CORTEXX DIGITAL CORTEXX DIGITAL CORTEXX DIGITAL&nbsp;
        </div>
      </div>

      <div className="container mx-auto max-w-6xl relative z-10">
        <div ref={revealRef} className="text-center space-y-10 md:space-y-12 max-w-5xl mx-auto">
          
          <div className="flex flex-col items-center gap-4">
            <div className="inline-block px-5 py-2 rounded-full glass-vinho text-vinho-light text-[10px] font-bold tracking-super-wide uppercase animate-pulse">
              {city ? `Escalando Negócios em ${city}` : 'Performance de Elite • Cortexx Digital'}
            </div>
            <div className="flex items-center gap-2 text-[9px] font-bold text-light/40 uppercase tracking-widest bg-white/5 px-4 py-1.5 rounded-full border border-white/5">
              <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-ping"></span>
              Pulse: {marketTrend}
            </div>
          </div>
          
          <h1 className="text-5xl md:text-8xl lg:text-9xl font-bold font-heading leading-[1.1] md:leading-[0.95] tracking-tighter">
            Escale com a <br />
            <span className="brand-glow text-gradient">CORTEXX</span>
          </h1>
          
          <p className="text-sm md:text-xl text-muted max-w-2xl mx-auto leading-relaxed font-light">
            O motor de crescimento que transforma cliques em faturamento. <br className="hidden md:block" />
            Landing Pages de luxo e tráfego pago de <span className="text-light font-medium italic">alta performance</span>.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4 md:gap-6 pt-4">
            <button 
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-12 py-5 bg-vinho hover:bg-vinho-light text-white rounded-2xl text-[12px] font-bold uppercase tracking-widest transition-all transform hover:-translate-y-1 vinho-glow shadow-2xl relative overflow-hidden group"
            >
              <span className="relative z-10">Quero Escalar</span>
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
            </button>
            <button 
              onClick={() => window.open('https://wa.me/5521981166355?text=Olá! Vim pelo site e gostaria de um orçamento.', '_blank')}
              className="px-12 py-5 glass hover:bg-white/10 text-white rounded-2xl text-[12px] font-bold uppercase tracking-widest transition-all border border-white/10"
            >
              <span>WhatsApp</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
