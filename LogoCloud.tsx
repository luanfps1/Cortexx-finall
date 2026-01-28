
import React from 'react';

const LogoCloud: React.FC = () => {
  const logos = ["TECHFLOW", "GLOWSKIN", "EDUSCALE", "NEXUS ERP", "AURORA", "LEGACY"];
  
  return (
    <section className="py-12 border-y border-white/5 bg-dark/30 overflow-hidden">
      <div className="container mx-auto px-6">
        <p className="text-center text-[10px] font-bold uppercase tracking-super-wide text-light/20 mb-8">
          Empresas escaladas pela nossa metodologia
        </p>
        <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-30 grayscale hover:grayscale-0 transition-all duration-700">
          {logos.map((logo) => (
            <span key={logo} className="text-xl md:text-2xl font-black font-heading tracking-tighter hover:text-vinho transition-colors cursor-default">
              {logo}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LogoCloud;
