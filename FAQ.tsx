
import React, { useState } from 'react';
import useReveal from '../hooks/useReveal';

const faqs = [
  { q: "Qual o prazo médio para entrega de uma Landing Page?", a: "Nosso prazo padrão é de 7 a 15 dias úteis, dependendo da complexidade do projeto e da agilidade no envio das informações por parte do cliente." },
  { q: "Vocês garantem ROI (Retorno sobre Investimento)?", a: "Garantimos a entrega técnica de alta qualidade e uma estratégia baseada em dados. O ROI depende de vários fatores (produto, mercado, atendimento), mas trabalhamos incansavelmente para otimizar cada centavo investido." },
  { q: "O valor do tráfego pago já está incluso nos planos?", a: "Não. O valor investido em anúncios (Google/Meta) é pago diretamente às plataformas. Nossa taxa é referente à gestão, estratégia e otimização das campanhas." },
  { q: "Eu preciso ter um site pronto para contratar o tráfego pago?", a: "Não necessariamente. Podemos construir uma Landing Page do zero para suas campanhas, que é inclusive o que recomendamos para maximizar a conversão." },
  { q: "Como funciona o suporte pós-entrega?", a: "Oferecemos 30 dias de suporte técnico gratuito para qualquer ajuste ou correção necessária. Nos planos mensais (Pro/Scale), o acompanhamento é contínuo." },
  { q: "Quais são as formas de pagamento?", a: "Trabalhamos com PIX, Cartão de Crédito (via link) e Boleto Bancário. Projetos pontuais geralmente possuem entrada de 50% e o restante na entrega." },
];

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  // Fix: Explicitly type useReveal as HTMLDivElement to match the ref target
  const revealRef = useReveal<HTMLDivElement>();

  return (
    <section id="faq" className="py-16 px-6">
      <div className="container mx-auto max-w-3xl">
        <div ref={revealRef} className="text-center mb-10 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold font-heading">Perguntas <span className="text-vinho">Frequentes</span></h2>
          <p className="text-light/60">Tudo o que você precisa saber antes de começarmos.</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className="glass rounded-2xl overflow-hidden border border-white/5 transition-all duration-300">
              <button 
                className="w-full p-6 text-left flex justify-between items-center hover:bg-white/5 transition-colors"
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
              >
                <span className="font-bold text-light/90">{faq.q}</span>
                <svg 
                  className={`w-5 h-5 text-vinho transition-transform duration-300 ${openIndex === i ? 'rotate-180' : ''}`} 
                  fill="none" stroke="currentColor" viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <div 
                className={`transition-all duration-300 ease-in-out overflow-hidden ${
                  openIndex === i ? 'max-h-96 opacity-100 p-6 pt-0' : 'max-h-0 opacity-0'
                }`}
              >
                <p className="text-light/60 text-sm leading-relaxed">{faq.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
