
import React from 'react';

const Footer: React.FC = () => {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <footer className="py-24 border-t border-white/5 px-6 bg-dark/20 relative overflow-hidden">
      <div className="container mx-auto max-w-6xl relative z-10">
        <div className="grid md:grid-cols-4 gap-16 mb-20">
          <div className="col-span-1 md:col-span-2 space-y-8">
            <div className="text-3xl font-black font-heading flex items-center gap-4">
              <div className="w-12 h-12 bg-vinho rounded-xl flex items-center justify-center text-white text-[10px] font-black shadow-lg shadow-vinho/20">CX</div>
              <span className="tracking-tighter brand-glow">CORTEXX<span className="text-vinho">.</span></span>
            </div>
            <p className="text-light/30 max-w-sm text-sm leading-relaxed">
              Estrategistas digitais focados em performance e escala. Transformamos cliques em clientes e marcas em autoridade no mercado digital.
            </p>
            <div className="flex gap-4">
              {['facebook', 'instagram', 'linkedin'].map((social) => (
                <a key={social} href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-vinho hover:text-white transition-all duration-300">
                  <div className="w-3 h-3 bg-current rounded-sm opacity-50"></div>
                </a>
              ))}
            </div>
          </div>
          
          <div className="space-y-6">
            <h4 className="font-bold text-white uppercase text-[10px] tracking-super-wide opacity-50">Navegação</h4>
            <ul className="space-y-3 text-xs text-light/40">
              <li><button onClick={() => scrollTo('home')} className="hover:text-vinho transition-colors">Início</button></li>
              <li><button onClick={() => scrollTo('about')} className="hover:text-vinho transition-colors">Sobre</button></li>
              <li><button onClick={() => scrollTo('portfolio')} className="hover:text-vinho transition-colors">Portfólio</button></li>
              <li><button onClick={() => scrollTo('testimonials')} className="hover:text-vinho transition-colors">Depoimentos</button></li>
              <li><button onClick={() => scrollTo('pricing')} className="hover:text-vinho transition-colors">Soluções</button></li>
            </ul>
          </div>
          
          <div className="space-y-6">
            <h4 className="font-bold text-white uppercase text-[10px] tracking-super-wide opacity-50">Legal</h4>
            <ul className="space-y-3 text-xs text-light/40">
              <li><a href="#" className="hover:text-vinho transition-colors">Privacidade</a></li>
              <li><a href="#" className="hover:text-vinho transition-colors">Termos</a></li>
              <li><a href="#" className="hover:text-vinho transition-colors">Cookies</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] text-light/20 uppercase tracking-super-wide font-bold">
          <div>© 2024 Cortexx Digital. Todos os direitos reservados.</div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 bg-vinho rounded-full animate-pulse"></span>
            Alta Performance Digital.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;