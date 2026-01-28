
import React, { useState } from 'react';
import useReveal from '../hooks/useReveal';

const Contact: React.FC = () => {
  const [formState, setFormState] = useState({ name: '', whatsapp: '', email: '', service: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const revealRef = useReveal<HTMLDivElement>();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
    setFormState({ name: '', whatsapp: '', email: '', service: '', message: '' });
  };

  return (
    <section id="contact" className="py-16 px-6 relative">
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div ref={revealRef} className="space-y-8">
            <h2 className="text-4xl md:text-6xl font-bold font-heading leading-tight">Vamos construir seu <span className="text-vinho">Império Digital?</span></h2>
            <p className="text-light/60 text-lg">
              Preencha o formulário e um estrategista entrará em contato em menos de 24h.
            </p>
            
            <div className="space-y-6">
               <div className="flex items-center gap-4 group">
                  <div className="w-12 h-12 bg-vinho/10 rounded-full flex items-center justify-center text-vinho group-hover:bg-vinho group-hover:text-white transition-all">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                  </div>
                  <div>
                    <div className="text-sm text-light/40">Email</div>
                    <div className="text-white font-medium">contato@cortexx.digital</div>
                  </div>
               </div>
               
               <div className="flex items-center gap-4 group">
                  <div className="w-12 h-12 bg-vinho/10 rounded-full flex items-center justify-center text-vinho group-hover:bg-vinho group-hover:text-white transition-all">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                  </div>
                  <div>
                    <div className="text-sm text-light/40">Base</div>
                    <div className="text-white font-medium">Rio de Janeiro - Atendimento Global</div>
                  </div>
               </div>
            </div>

            {/* Google Maps Embed Styllized */}
            <div className="h-64 rounded-3xl overflow-hidden glass border border-white/10 mt-8">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3674.686566679586!2d-43.1901007!3d-22.92497!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x997f0a823528f5%3A0x6e26895c1c0e35e4!2sCentro%2C%20Rio%20de%20Janeiro%20-%20RJ!5e0!3m2!1spt-BR!2sbr!4v1700000000000!5m2!1spt-BR!2sbr" 
                width="100%" 
                height="100%" 
                style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) brightness(0.7) contrast(1.2)' }} 
                allowFullScreen={true} 
                loading="lazy"
              ></iframe>
            </div>
          </div>

          <div className="glass p-10 rounded-[3rem] border-white/10 shadow-2xl">
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-4 py-12">
                <div className="w-20 h-20 bg-vinho/20 text-vinho rounded-full flex items-center justify-center animate-bounce">
                  <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                </div>
                <h3 className="text-2xl font-bold font-heading">Enviado!</h3>
                <p className="text-light/60">Entraremos em contato em breve.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-light/70 ml-1">Nome</label>
                  <input required type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-vinho text-white" value={formState.name} onChange={(e) => setFormState({ ...formState, name: e.target.value })} />
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-light/70 ml-1">WhatsApp</label>
                    <input required type="tel" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-vinho text-white" value={formState.whatsapp} onChange={(e) => setFormState({ ...formState, whatsapp: e.target.value })} />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-light/70 ml-1">Email</label>
                    <input required type="email" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-vinho text-white" value={formState.email} onChange={(e) => setFormState({ ...formState, email: e.target.value })} />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-light/70 ml-1">Serviço</label>
                  <select required className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-vinho text-white appearance-none" value={formState.service} onChange={(e) => setFormState({ ...formState, service: e.target.value })}>
                    <option value="" disabled className="bg-dark">Selecione uma opção</option>
                    <option value="landing-page" className="bg-dark">Landing Page</option>
                    <option value="trafego-pago" className="bg-dark">Tráfego Pago</option>
                    <option value="full" className="bg-dark">Combo Completo</option>
                  </select>
                </div>
                <button type="submit" className="w-full py-4 bg-vinho hover:bg-vinho-light text-white rounded-xl font-bold text-lg transition-all shadow-lg">Solicitar Orçamento</button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
