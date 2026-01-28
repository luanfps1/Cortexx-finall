
import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import LogoCloud from './components/LogoCloud';
import About from './components/About';
import Services from './components/Services';
import Lab from './components/Lab';
import Portfolio from './components/Portfolio';
import Testimonials from './components/Testimonials';
import Process from './components/Process';
import Pricing from './components/Pricing';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';
import StarBackground from './components/StarBackground';
import CursorFollower from './components/CursorFollower';
import WhatsAppButton from './components/WhatsAppButton';
import Doug from './components/Mascot';
import LiveTicker from './components/LiveTicker';
import LoadingScreen from './components/LoadingScreen';

const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <div className="relative min-h-screen">
      {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}
      
      <StarBackground />
      <CursorFollower />
      
      <div className={`relative z-10 transition-opacity duration-1000 ${isLoading ? 'opacity-0' : 'opacity-100'}`}>
        <LiveTicker />
        <Header />
        <main>
          <Hero />
          <LogoCloud />
          <About />
          <Services />
          <Process />
          <Lab />
          <Portfolio />
          <Testimonials />
          <Pricing />
          <FAQ />
          <Contact />
        </main>
        <Footer />
      </div>

      {!isLoading && (
        <>
          <Doug />
          <WhatsAppButton />
        </>
      )}
    </div>
  );
};

export default App;
