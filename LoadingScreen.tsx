
import React, { useState, useEffect } from 'react';

const LoadingScreen: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [statusIndex, setStatusIndex] = useState(0);
  const [isExiting, setIsExiting] = useState(false);

  const statuses = [
    "Iniciando Cortexx Engine...",
    "Calibrando Pixels de Conversão...",
    "Doug está conferindo o tráfego...",
    "Otimizando Landing Pages...",
    "Preparando sua escala...",
    "Tudo pronto!"
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            setIsExiting(true);
            setTimeout(onComplete, 800); // Tempo da animação de saída
          }, 500);
          return 100;
        }
        return prev + Math.random() * 15;
      });
    }, 200);

    const statusTimer = setInterval(() => {
      setStatusIndex(prev => (prev < statuses.length - 1 ? prev + 1 : prev));
    }, 600);

    return () => {
      clearInterval(timer);
      clearInterval(statusTimer);
    };
  }, [onComplete]);

  return (
    <div className={`fixed inset-0 z-[1000] bg-dark flex flex-col items-center justify-center transition-transform duration-700 ease-in-out ${isExiting ? '-translate-y-full' : 'translate-y-0'}`}>
      
      {/* Container do Doug */}
      <div className="relative mb-12">
        {/* Glow de fundo */}
        <div className="absolute inset-0 bg-vinho/20 blur-[60px] rounded-full animate-pulse"></div>
        
        {/* Doug animado "puxando" */}
        <div className={`relative transition-transform duration-300 ${progress > 90 ? 'scale-110 -translate-y-4' : 'translate-y-0'}`}>
          <svg width="120" height="120" viewBox="0 0 20 20" style={{ imageRendering: 'pixelated' }}>
            {/* Corpo */}
            <rect x="5" y="6" width="10" height="10" fill="#F5F5F5" />
            <rect x="4" y="7" width="12" height="8" fill="#F5F5F5" />
            {/* Antena Pulsante */}
            <rect x="9" y="3" width="2" height="3" fill="#7A1E3A" className="animate-pulse" />
            {/* Olhos focados */}
            <rect x="7" y="9" width="2" height="2" fill="#0B0B0D" />
            <rect x="11" y="9" width="2" height="2" fill="#0B0B0D" />
            {/* Boca (esforço) */}
            <rect x="9" y="13" width="2" height="1" fill="#7A1E3A" />
            
            {/* Braços "puxando" a barra */}
            <rect x="3" y="10" width="2" height="4" fill="#F5F5F5" className={progress % 20 > 10 ? 'translate-y-1' : ''} />
            <rect x="15" y="10" width="2" height="4" fill="#F5F5F5" className={progress % 20 > 10 ? 'translate-y-1' : ''} />
          </svg>
        </div>
      </div>

      {/* Barra de Progresso */}
      <div className="w-64 h-1.5 bg-white/5 rounded-full overflow-hidden border border-white/5 relative mb-6">
        <div 
          className="h-full bg-vinho shadow-[0_0_15px_#7A1E3A] transition-all duration-300 ease-out"
          style={{ width: `${progress}%` }}
        ></div>
      </div>

      {/* Texto de Status */}
      <div className="text-center h-6">
        <span className="text-[10px] font-mono text-vinho uppercase tracking-[0.3em] font-bold">
          {statuses[statusIndex]}
        </span>
      </div>

      {/* Porcentagem */}
      <div className="absolute bottom-12 text-[40px] font-black font-heading text-white/5 select-none">
        {Math.floor(progress)}%
      </div>

      {/* Efeito de "Handle" que ele puxa no final */}
      {progress > 95 && (
        <div className="absolute top-1/2 left-0 w-full border-t border-vinho/30 animate-in fade-in zoom-in duration-300">
           <div className="absolute left-1/2 -translate-x-1/2 -top-2 px-4 bg-dark text-[8px] text-vinho-light font-bold tracking-widest uppercase">
             Release Lock
           </div>
        </div>
      )}
    </div>
  );
};

export default LoadingScreen;
