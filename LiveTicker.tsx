
import React, { useState, useEffect } from 'react';

const LiveTicker: React.FC = () => {
  const [stats, setStats] = useState({
    pixels: 1422,
    managed: 452000,
    roi: 5.8
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setStats(prev => ({
        pixels: prev.pixels + (Math.random() > 0.5 ? 1 : 0),
        managed: prev.managed + Math.floor(Math.random() * 50),
        roi: Number((5.8 + (Math.random() * 0.4)).toFixed(1))
      }));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full bg-dark border-b border-white/5 py-1.5 px-6 flex justify-center items-center gap-8 overflow-hidden z-[60] relative">
      <div className="flex items-center gap-2">
        <span className="w-1.5 h-1.5 bg-vinho rounded-full animate-pulse"></span>
        <span className="text-[9px] font-bold uppercase tracking-widest text-light/40">Cortexx Engine Active</span>
      </div>
      
      <div className="flex items-center gap-6 md:gap-12">
        <div className="flex items-center gap-2">
          <span className="text-[9px] text-light/20 uppercase tracking-widest font-bold">Pixels Ativos:</span>
          <span className="text-[10px] text-vinho font-mono font-bold">{stats.pixels.toLocaleString()}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[9px] text-light/20 uppercase tracking-widest font-bold">Investimento Gerenciado:</span>
          <span className="text-[10px] text-vinho font-mono font-bold">R$ {stats.managed.toLocaleString()}</span>
        </div>
        <div className="flex items-center gap-2 hidden sm:flex">
          <span className="text-[9px] text-light/20 uppercase tracking-widest font-bold">ROI Médio (Hoje):</span>
          <span className="text-[10px] text-green-500 font-mono font-bold">{stats.roi}x</span>
        </div>
      </div>
    </div>
  );
};

export default LiveTicker;
