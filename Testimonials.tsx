
import React, { useState, useEffect } from 'react';

const testimonials = [
  { name: 'Ricardo Santos', role: 'CEO, TechFlow', content: 'A Cortexx transformou completamente nosso funil de vendas. Saímos de 10 para 50 leads diários em 2 meses.', avatar: 'https://i.pravatar.cc/150?u=ricardo' },
  { name: 'Amanda Lima', role: 'Marketing, GlowSkin', content: 'A Landing Page que eles criaram tem uma taxa de conversão que nunca vimos antes. O ROI no tráfego pago foi imediato.', avatar: 'https://i.pravatar.cc/150?u=amanda' },
  { name: 'Felipe Duarte', role: 'Fundador, EduScale', content: 'A consultoria estratégica foi o divisor de águas. Finalmente entendemos como escalar nossos anúncios sem queimar dinheiro.', avatar: 'https://i.pravatar.cc/150?u=felipe' },
  { name: 'Juliana Paes', role: 'Diretora, RealState', content: 'Profissionais de elite. O design é impecável e o suporte é extremamente ágil. Recomendo fortemente.', avatar: 'https://i.pravatar.cc/150?u=juliana' },
  { name: 'Marcos Oliveira', role: 'Proprietário, FitGym', content: 'A gestão de tráfego deles no Meta Ads baixou nosso CAC em 40%. Serviço essencial para qualquer negócio local.', avatar: 'https://i.pravatar.cc/150?u=marcos' },
];

const Testimonials: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="testimonials" className="py-16 px-6 relative overflow-hidden">
      <div className="container mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-4xl md:text-5xl font-bold font-heading mb-4">O que dizem nossos <span className="text-vinho">Parceiros</span></h2>
          <p className="text-light/60">A satisfação de quem já alcançou o próximo nível conosco.</p>
        </div>

        <div className="max-w-4xl mx-auto relative">
          <div className="flex transition-transform duration-700 ease-in-out" style={{ transform: `translateX(-${activeIndex * 100}%)` }}>
            {testimonials.map((t, i) => (
              <div key={i} className="w-full flex-shrink-0 px-4">
                <div className="glass p-10 md:p-16 rounded-[3rem] text-center space-y-8">
                  <div className="flex justify-center">
                    <div className="flex text-vinho">
                      {[1,2,3,4,5].map(s => (
                        <svg key={s} className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                      ))}
                    </div>
                  </div>
                  <p className="text-xl md:text-2xl italic text-light/90 leading-relaxed">
                    "{t.content}"
                  </p>
                  <div className="flex flex-col items-center space-y-2">
                    <img src={t.avatar} alt={t.name} className="w-16 h-16 rounded-full border-2 border-vinho" />
                    <div>
                      <div className="font-bold text-white text-lg">{t.name}</div>
                      <div className="text-vinho text-sm">{t.role}</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-center gap-3 mt-12">
            {testimonials.map((_, i) => (
              <button 
                key={i} 
                className={`h-2 transition-all duration-300 rounded-full ${activeIndex === i ? 'w-12 bg-vinho' : 'w-2 bg-white/20'}`}
                onClick={() => setActiveIndex(i)}
              ></button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
