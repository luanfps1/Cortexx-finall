
import React, { useState, useEffect } from 'react';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const menuItems = [
    { name: 'Início', id: 'home' },
    { name: 'Sobre', id: 'about' },
    { name: 'Processo', id: 'process' },
    { name: 'Lab', id: 'lab' },
    { name: 'Portfólio', id: 'portfolio' },
    { name: 'Planos', id: 'pricing' },
    { name: 'FAQ', id: 'faq' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);

      const sections = [...menuItems, { id: 'contact' }].map(item => document.getElementById(item.id));
      const currentSection = sections.find(section => {
        if (!section) return false;
        const rect = section.getBoundingClientRect();
        return rect.top <= 150 && rect.bottom >= 150;
      });

      if (currentSection) {
        setActiveSection(currentSection.id);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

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
      setMobileMenuOpen(false);
    }
  };

  return (
    <header 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        isScrolled ? 'py-4 glass shadow-2xl border-b border-vinho/10 bg-dark/80' : 'py-6 md:py-8 bg-transparent'
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div 
          className="text-2xl md:text-3xl font-black font-heading cursor-pointer flex items-center gap-3 md:gap-4 group"
          onClick={() => scrollTo('home')}
        >
          <div className="relative">
            <div className="absolute inset-0 bg-vinho blur-xl opacity-40 group-hover:opacity-80 transition-opacity"></div>
            <div className="relative w-9 h-9 md:w-11 md:h-11 bg-vinho rounded-lg md:rounded-xl flex items-center justify-center text-white text-[8px] md:text-[10px] font-black shadow-2xl animate-pulse-brand transition-transform group-hover:scale-110">
              CX
            </div>
          </div>
          <span className="tracking-tighter brand-glow text-white text-xl md:text-2xl">
            CORTEXX<span className="text-vinho">.</span>
          </span>
        </div>

        <nav className="hidden lg:flex items-center space-x-8">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              className={`text-[9px] font-bold uppercase tracking-widest transition-all relative group ${
                activeSection === item.id ? 'text-white' : 'text-light/40 hover:text-light'
              }`}
            >
              {item.name}
              <span className={`absolute -bottom-2 left-0 w-full h-[2px] bg-vinho transform transition-transform duration-300 ${
                activeSection === item.id ? 'scale-x-100 shadow-[0_0_10px_#7A1E3A]' : 'scale-x-0 group-hover:scale-x-100'
              }`}></span>
            </button>
          ))}
          <button 
            onClick={() => scrollTo('contact')}
            className="px-6 py-2 bg-vinho hover:bg-vinho-light text-white rounded-full text-[9px] font-bold uppercase tracking-super-wide transition-all shadow-xl"
          >
            Orçamento
          </button>
        </nav>

        <button className="lg:hidden p-2 text-light" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d={mobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 8h16M4 16h16"} /></svg>
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`lg:hidden fixed inset-0 z-[60] bg-dark/95 backdrop-blur-xl transition-all duration-500 ${mobileMenuOpen ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-full pointer-events-none'}`}>
        <div className="flex flex-col items-center justify-center h-full space-y-10">
          <button onClick={() => setMobileMenuOpen(false)} className="absolute top-10 right-10 text-white">✕</button>
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              className="text-2xl font-bold uppercase tracking-widest text-light/60 hover:text-white"
            >
              {item.name}
            </button>
          ))}
          <button 
            onClick={() => scrollTo('contact')}
            className="px-10 py-4 bg-vinho text-white rounded-full text-xs font-bold uppercase tracking-super-wide"
          >
            Orçamento
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
