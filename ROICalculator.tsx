
import React, { useState, useEffect } from 'react';
import useReveal from '../hooks/useReveal';

const ROICalculator: React.FC = () => {
  const [invest, setInvest] = useState(5000);
  const [cpc, setCpc] = useState(1.5);
  const [conv, setConv] = useState(3);
  const [ticket, setTicket] = useState(500);

  const clicks = Math.floor(invest / cpc);
  const leads = Math.floor(clicks * (conv / 100));
  const revenue = leads * ticket;
  const roi = invest > 0 ? ((revenue - invest) / invest).toFixed(1) : "0";

  const revealRef = useReveal<HTMLDivElement>();

  return (
    <section id="roi" className="py-40 px-6">
      <div className="container mx-auto max-w-6xl">
        <div ref={revealRef} className="grid lg:grid-cols-2 gap-20 items-center">
          
          <div className="space-y-10">
            <div className="inline-block px-5 py-2 rounded-full glass-vinho text-vinho-light text-[10px] font-bold tracking-super-wide uppercase">
              Calculadora de Escala
            </div>
            <h2 className="text-4xl md:text-6xl font-bold font-heading tracking-tighter leading-tight">
              Pare de chutar. <br /> Comece a <span className="text-vinho italic">Prever.</span>
            </h2>
            <p className="text-muted text-lg font-light leading-relaxed">
              Use nosso simulador para entender o potencial de faturamento do seu negócio. Ajuste os números e veja a mágica do tráfego pago acontecer.
            </p>
            
            <div className="grid grid-cols-2 gap-6 pt-6">
              <div className="glass p-6 rounded-3xl border-white/5">
                <div className="text-3xl font-bold text-white mb-1">R$ {revenue.toLocaleString('pt-BR')}</div>
                <div className="text-[10px] font-bold text-muted uppercase tracking-widest">Faturamento Previsto</div>
              </div>
              <div className="glass p-6 rounded-3xl border-vinho/20">
                <div className="text-3xl font-bold text-vinho mb-1">{roi}x</div>
                <div className="text-[10px] font-bold text-muted uppercase tracking-widest">ROI (Retorno s/ Investimento)</div>
              </div>
            </div>
          </div>

          <div className="glass p-10 md:p-14 rounded-[3.5rem] border-white/10 shadow-2xl space-y-12">
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <label className="text-sm font-bold text-white uppercase tracking-widest opacity-50">Investimento Mensal</label>
                <span className="text-vinho font-bold">R$ {invest}</span>
              </div>
              <input type="range" min="1000" max="50000" step="500" value={invest} onChange={(e) => setInvest(Number(e.target.value))} className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-vinho" />
            </div>

            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <label className="text-sm font-bold text-white uppercase tracking-widest opacity-50">CPC Médio (Google/Meta)</label>
                <span className="text-vinho font-bold">R$ {cpc.toFixed(2)}</span>
              </div>
              <input type="range" min="0.1" max="10" step="0.1" value={cpc} onChange={(e) => setCpc(Number(e.target.value))} className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-vinho" />
            </div>

            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <label className="text-sm font-bold text-white uppercase tracking-widest opacity-50">Taxa de Conversão</label>
                <span className="text-vinho font-bold">{conv}%</span>
              </div>
              <input type="range" min="0.5" max="20" step="0.5" value={conv} onChange={(e) => setConv(Number(e.target.value))} className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-vinho" />
            </div>

            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <label className="text-sm font-bold text-white uppercase tracking-widest opacity-50">Ticket Médio (Venda)</label>
                <span className="text-vinho font-bold">R$ {ticket}</span>
              </div>
              <input type="range" min="50" max="10000" step="50" value={ticket} onChange={(e) => setTicket(Number(e.target.value))} className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-vinho" />
            </div>

            <button 
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="w-full py-5 bg-vinho hover:bg-vinho-light text-white rounded-2xl text-[12px] font-bold uppercase tracking-widest transition-all vinho-glow"
            >
              Quero Alcançar esses Resultados
            </button>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ROICalculator;
