
import React, { useState, useEffect, useRef } from 'react';
import { GoogleGenAI } from "@google/genai";

interface Message {
  text: string;
  icon?: string;
  color?: string;
}

const Doug: React.FC = () => {
  const [pos, setPos] = useState({ x: 80, y: 70 });
  const [direction, setDirection] = useState({ x: 0.08, y: 0.05 });
  const [state, setState] = useState<'roaming' | 'scanning' | 'chatting' | 'sleeping' | 'happy' | 'turbo'>('roaming');
  const [chatOpen, setChatOpen] = useState(false);
  const [userInput, setUserInput] = useState('');
  const [chatHistory, setChatHistory] = useState<{role: 'user' | 'model', text: string, imageUrl?: string}[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [frame, setFrame] = useState(0);
  const [isBlinking, setIsBlinking] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [bubbleMessage, setBubbleMessage] = useState<Message | null>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [clicks, setClicks] = useState(0);

  const aiRef = useRef(new GoogleGenAI({ apiKey: process.env.API_KEY }));
  const fileInputRef = useRef<HTMLInputElement>(null);
  const lastMoveRef = useRef(Date.now());

  const themedMessages: Record<string, Message[]> = {
    home: [
      { text: "Bem-vindo à Cortexx! Eu cuido da sua experiência aqui.", icon: "🕶️" }, 
      { text: "Sabia que um site rápido vende 40% mais?", icon: "⚡" }
    ],
    about: [
      { text: "O Luan é obcecado por detalhes. Eu também!", icon: "🔍" }, 
      { text: "Nossa cultura é 100% focada em ROI.", icon: "🏛️" }
    ],
    services: [
      { text: "Precisa de uma LP que converte até dormindo?", icon: "🚀" }, 
      { text: "Tráfego pago sem estratégia é só queimar dinheiro.", icon: "🎯" }
    ],
    process: [
      { text: "Nossa metodologia é cirúrgica. Sem enrolação.", icon: "⚙️" }, 
      { text: "Transparência é nosso valor número 1.", icon: "🛡️" }
    ],
    lab: [
      { text: "Meu habitat natural! Vamos criar algo insano?", icon: "🧪" }, 
      { text: "I.A. + Estratégia Humana = Dominação de Mercado.", icon: "🧠" }
    ],
    portfolio: [
      { text: "Cada case desse é um orgulho para o time.", icon: "🏆" }, 
      { text: "Quer ser nosso próximo caso de sucesso?", icon: "💎" }
    ],
    pricing: [
      { text: "O plano Pro é o favorito da galera, sabia?", icon: "⭐" }, 
      { text: "Investimento inteligente volta em dobro.", icon: "💰" }
    ],
    faq: [
      { text: "Alguma dúvida? Eu sei todas as respostas!", icon: "💡" },
      { text: "Transparência total em cada etapa.", icon: "📖" }
    ],
    contact: [
      { text: "Manda um oi! Prometo que o time é gente boa.", icon: "🎧" }, 
      { text: "Quase lá! Deixe seu contato para escalarmos.", icon: "📩" }
    ]
  };

  // Monitoramento de Seção para Mensagens Contextuais
  useEffect(() => {
    const sectionIds = Object.keys(themedMessages);
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    }, { threshold: 0.5 });

    sectionIds.forEach(id => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // Disparar balão de fala quando a seção mudar
  useEffect(() => {
    if (chatOpen || state === 'sleeping') return;

    const timer = setTimeout(() => {
      const messages = themedMessages[activeSection] || themedMessages['home'];
      const randomMsg = messages[Math.floor(Math.random() * messages.length)];
      setBubbleMessage(randomMsg);

      // Esconder balão após 6 segundos
      const hideTimer = setTimeout(() => {
        setBubbleMessage(null);
      }, 6000);

      return () => clearTimeout(hideTimer);
    }, 2000);

    return () => clearTimeout(timer);
  }, [activeSection, chatOpen, state]);

  useEffect(() => {
    const frameInterval = setInterval(() => setFrame(f => (f + 1) % 4), 200);
    const blinkInterval = setInterval(() => {
      if (Math.random() > 0.8) {
        setIsBlinking(true);
        setTimeout(() => setIsBlinking(false), 150);
      }
    }, 3000);

    const mouseListener = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
      lastMoveRef.current = Date.now();
      if (state === 'sleeping') setState('roaming');
    };

    const idleCheck = setInterval(() => {
      if (Date.now() - lastMoveRef.current > 15000 && state !== 'chatting' && !chatOpen) {
        setState('sleeping');
      }
    }, 5000);

    window.addEventListener('mousemove', mouseListener);
    return () => {
      clearInterval(frameInterval);
      clearInterval(blinkInterval);
      clearInterval(idleCheck);
      window.removeEventListener('mousemove', mouseListener);
    };
  }, [state, chatOpen]);

  useEffect(() => {
    if (chatOpen || state === 'sleeping' || state === 'scanning') return;
    const moveLoop = setInterval(() => {
      setPos(prev => {
        let nextX = prev.x + direction.x;
        let nextY = prev.y + direction.y;
        let nextDirX = direction.x;
        let nextDirY = direction.y;
        if (nextX > 92 || nextX < 2) nextDirX *= -1;
        if (nextY > 88 || nextY < 12) nextDirY *= -1;
        setDirection({ x: nextDirX, y: nextDirY });
        return { x: nextX, y: nextY };
      });
    }, 40);
    return () => clearInterval(moveLoop);
  }, [direction, chatOpen, state]);

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async () => {
      const base64Data = (reader.result as string).split(',')[1];
      const imageUrl = reader.result as string;

      setChatHistory(h => [...h, { role: 'user', text: "Analise este site para mim!", imageUrl }]);
      setIsTyping(true);
      setState('scanning');

      try {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        const response = await ai.models.generateContent({
          model: 'gemini-3-flash-preview',
          contents: {
            parts: [
              { inlineData: { data: base64Data, mimeType: file.type } },
              { text: "Você é o Doug, o mascote e especialista em CRO (Otimização de Conversão) da agência Cortexx Digital. Analise este screenshot de um site. Se o site parecer um projeto da Cortexx (design premium, preto/vinho, glassmorphism), elogie e dê nota 10. Se NÃO parecer, dê uma nota de 0 a 10 e liste 3 'Pontos Críticos a Melhorar' focados em aumentar as vendas. Seja direto, técnico e um pouco sarcástico se o design for amador." }
            ]
          }
        });

        setChatHistory(h => [...h, { role: 'model', text: response.text || "Minha análise falhou. Tente uma imagem mais clara!" }]);
        setState('happy');
        setTimeout(() => setState('chatting'), 2000);
      } catch (err) {
        setChatHistory(h => [...h, { role: 'model', text: "Erro nos meus sensores de visão. O arquivo é muito grande ou o link expirou!" }]);
      } finally {
        setIsTyping(false);
      }
    };
    reader.readAsDataURL(file);
  };

  const toggleChat = () => {
    setChatOpen(!chatOpen);
    setBubbleMessage(null);
    if (!chatOpen) {
      setClicks(c => c + 1);
      setState(clicks >= 4 ? 'turbo' : 'chatting');
      if (chatHistory.length === 0) {
        setChatHistory([{ role: 'model', text: "Olá! Sou o Doug. Mande um print de um site e eu farei uma auditoria gratuita agora mesmo! 🕶️" }]);
      }
    } else {
      setState('roaming');
    }
  };

  const getEyeOffset = () => {
    if (state === 'sleeping' || isBlinking) return { x: 0, y: 1 };
    const dx = (mousePos.x / window.innerWidth) * 2 - 1;
    const dy = (mousePos.y / window.innerHeight) * 2 - 1;
    return { x: dx * 0.8, y: dy * 0.8 };
  };

  const eyeOffset = getEyeOffset();

  return (
    <div className="fixed z-[100] transition-all duration-1000 pointer-events-none" style={{ left: `${pos.x}%`, top: `${pos.y}%` }}>
      <div className="relative pointer-events-auto flex flex-col items-center">
        
        {!chatOpen && bubbleMessage && (
          <div className="absolute bottom-full mb-6 whitespace-nowrap animate-in fade-in slide-in-from-bottom-2 duration-500">
            <div className={`glass-vinho px-5 py-3 rounded-2xl border ${bubbleMessage.color || 'border-vinho/30'} flex items-center gap-3 shadow-2xl backdrop-blur-xl`}>
              <span className="text-xl animate-bounce">{bubbleMessage.icon}</span>
              <span className="text-[11px] font-bold text-white tracking-tight">{bubbleMessage.text}</span>
              <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-dark/80 border-r border-b border-vinho/30 rotate-45"></div>
            </div>
          </div>
        )}

        <div className={`cursor-pointer group relative transition-all duration-500 ${state === 'turbo' ? 'animate-spin' : ''}`} onClick={toggleChat}>
          <div className={`absolute inset-0 blur-2xl opacity-0 group-hover:opacity-40 transition-opacity rounded-full ${state === 'turbo' ? 'bg-gradient-to-r from-red-500 via-green-500 to-blue-500 opacity-100 animate-pulse' : 'bg-vinho'}`}></div>
          <svg width="64" height="64" viewBox="0 0 20 20" style={{ imageRendering: 'pixelated' }} className={`relative transition-all duration-500 ${chatOpen ? 'scale-125' : 'hover:scale-110'}`}>
            <g className={state !== 'roaming' ? 'animate-[pulse_4s_ease-in-out_infinite]' : ''}>
              <rect x="5" y="6" width="10" height="10" fill={state === 'turbo' ? `hsl(${frame * 90}, 70%, 70%)` : "#F5F5F5"} />
              <rect x="4" y="7" width="12" height="8" fill={state === 'turbo' ? `hsl(${frame * 90}, 70%, 80%)` : "#F5F5F5"} />
              <rect x="7" y="5" width="6" height="2" fill="#7A1E3A" />
              {state === 'sleeping' || isBlinking ? (
                <><rect x="7" y="10" width="2" height="1" fill="#0B0B0D" /><rect x="11" y="10" width="2" height="1" fill="#0B0B0D" /></>
              ) : (
                <><rect x="7" y="9" width="2" height="2" fill="white" /><rect x="11" y="9" width="2" height="2" fill="white" />
                  <rect x={7.3 + eyeOffset.x} y={9.3 + eyeOffset.y} width="1.2" height="1.2" fill="#0B0B0D" />
                  <rect x={11.3 + eyeOffset.x} y={9.3 + eyeOffset.y} width="1.2" height="1.2" fill="#0B0B0D" />
                </>
              )}
              <rect x="9" y="13" width="2" height="1" fill={state === 'scanning' ? '#7A1E3A' : '#0B0B0D'} opacity={state === 'scanning' ? 1 : 0.1} className={state === 'scanning' ? 'animate-pulse' : ''} />
            </g>
          </svg>
        </div>

        <div className={`absolute bottom-full mb-6 w-80 transition-all duration-500 origin-bottom ${chatOpen ? 'scale-100 opacity-100 pointer-events-auto' : 'scale-0 opacity-0 pointer-events-none'}`}>
          <div className="glass-vinho rounded-[2.5rem] overflow-hidden border border-vinho/30 shadow-2xl flex flex-col max-h-[450px]">
            <div className="p-4 border-b border-vinho/20 bg-vinho/10 flex justify-between items-center">
              <span className="text-[10px] font-bold uppercase tracking-widest text-white">Doug CRO Specialist</span>
              <button onClick={() => setChatOpen(false)} className="text-white/40 hover:text-white">✕</button>
            </div>
            
            <div className="flex-grow overflow-y-auto p-4 space-y-4 scrollbar-hide text-[12px]">
              {chatHistory.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] px-4 py-2.5 rounded-2xl ${msg.role === 'user' ? 'bg-vinho text-white shadow-lg' : 'glass border-white/5 text-light/80'}`}>
                    {msg.imageUrl && <img src={msg.imageUrl} className="w-full rounded-lg mb-2 border border-white/10" alt="Site audit" />}
                    <div className="whitespace-pre-wrap">{msg.text}</div>
                  </div>
                </div>
              ))}
              {isTyping && <div className="text-[9px] text-vinho font-bold animate-pulse">Escaneando estrutura...</div>}
            </div>

            <div className="p-3 bg-dark/50 border-t border-vinho/10 flex gap-2">
              <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleImageUpload} />
              <button onClick={() => fileInputRef.current?.click()} className="w-10 h-10 flex-shrink-0 glass hover:bg-white/10 rounded-full flex items-center justify-center text-vinho">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" strokeWidth={2}/></svg>
              </button>
              <form onSubmit={async (e) => {
                e.preventDefault();
                if (!userInput.trim()) return;
                const input = userInput;
                setUserInput('');
                setChatHistory(h => [...h, { role: 'user', text: input }]);
                setIsTyping(true);
                setState('scanning');
                try {
                  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
                  const response = await ai.models.generateContent({
                    model: 'gemini-3-flash-preview',
                    contents: input,
                    config: { systemInstruction: "Você é o Doug, o agente de IA da Cortexx Digital. Seja prestativo, use a linguagem de uma agência premium e mencione que pode auditar sites se mandarem um print." }
                  });
                  setChatHistory(h => [...h, { role: 'model', text: response.text || "Não entendi, pode repetir?" }]);
                } catch {
                  setChatHistory(h => [...h, { role: 'model', text: "Erro de conexão, mestre." }]);
                } finally {
                  setIsTyping(false);
                  setState('chatting');
                }
              }} className="flex-grow flex gap-2">
                <input type="text" placeholder="Dúvida ou estratégia?" className="flex-grow bg-white/5 border border-white/10 rounded-full px-4 py-2 text-[11px] focus:outline-none focus:border-vinho text-white" value={userInput} onChange={(e) => setUserInput(e.target.value)} />
                <button type="submit" className="w-10 h-10 flex-shrink-0 bg-vinho rounded-full flex items-center justify-center text-white"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M14 5l7 7m0 0l-7 7m7-7H3" strokeWidth={2.5}/></svg></button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Doug;
