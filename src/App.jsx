import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Services from './components/Services';
import Achievements from './components/Achievements';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ContactModal from './components/ContactModal';
import { Scene as KageOriginalScene } from './components/KageScene';
import { mountKageEngine } from './kage/kageEngine';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/react';

function App() {
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const [contactSubject, setContactSubject] = useState('');
  const [showOriginalKage, setShowOriginalKage] = useState(() => {
    if (typeof window === 'undefined') return false;
    return new URLSearchParams(window.location.search).get('scene') === 'kage';
  });

  const openContact = (subject = 'Let’s build something people remember.') => {
    setContactSubject(subject);
    setIsContactModalOpen(true);
  };

  useEffect(() => {
    if (showOriginalKage) {
      document.body.removeAttribute('data-layout-hero');
      document.body.removeAttribute('data-layout-story');
      document.body.removeAttribute('data-layout-gallery');
      document.body.removeAttribute('data-layout-curriculum');
      document.body.removeAttribute('data-layout-closing');
      document.body.removeAttribute('data-layout-footer');
      return;
    }

    document.body.setAttribute('data-layout-hero', 'b');
    document.body.setAttribute('data-layout-story', 'b');
    document.body.setAttribute('data-layout-gallery', 'b');
    document.body.setAttribute('data-layout-curriculum', 'b');
    document.body.setAttribute('data-layout-closing', 'b');
    document.body.setAttribute('data-layout-footer', 'b');

    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);

    const engine = mountKageEngine({
      wordmark: 'DIWAKAR',
      sectionNames: ['Home', 'About Me', 'Selected Works', 'Craft & Career', 'Create', 'Colophon'],
    });

    return () => {
      engine.destroy();
    };
  }, [showOriginalKage]);

  return (
    <>
      {showOriginalKage ? (
        <div className="kage-original-overlay">
          <KageOriginalScene />
          <button
            type="button"
            className="kage-original-back"
            onClick={() => setShowOriginalKage(false)}
          >
            ← Back to Portfolio
          </button>
        </div>
      ) : (
        <>
          <canvas id="gl" aria-hidden="true"></canvas>
          <div id="vignette"></div>
          <div id="grain"></div>
          <div className="cur-dot" id="cursor"></div>

          <div id="pre">
            <div className="pre-in">
              <div className="pre-mark">
                <svg viewBox="0 0 44 44" fill="none">
                  <circle cx="22" cy="25" r="9.5" fill="#e0231c" fillOpacity=".88" />
                  <path d="M6 12h32M9.5 17h25M22 8v28" stroke="#dfe7e0" strokeWidth="1.2" />
                </svg>
              </div>
              <div className="pre-jp jp">影の道 · DIWAKAR</div>
              <div className="pre-bar"><i id="pre-fill"></i></div>
              <div className="pre-meta">
                <span>Raising the sanctuary</span>
                <b><span id="pre-pct">0</span>%</b>
              </div>
            </div>
          </div>

          <Navbar onOpenContact={openContact} />

          <div className="page" id="top">
            <Hero />
            <About />
            <Projects />
            <Services />
            <Achievements />
            <Contact onOpenContact={openContact} />
            <Footer onOpenOriginalKage={() => setShowOriginalKage(true)} />
          </div>

          <div id="fg-sky" aria-hidden="true"></div>
          <div className="rail" id="rail"></div>

          <ContactModal
            key={`${contactSubject}-${isContactModalOpen}`}
            isOpen={isContactModalOpen}
            onClose={() => setIsContactModalOpen(false)}
            defaultSubject={contactSubject}
          />
        </>
      )}
      <Analytics />
      <SpeedInsights />
    </>
  );
}

export default App;
