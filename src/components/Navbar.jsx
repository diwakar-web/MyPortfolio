import { useState, useEffect, useRef } from 'react';
import { Play, Pause } from 'lucide-react';

const Navbar = ({ onOpenContact }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    if (isPlaying) {
      window.dispatchEvent(new Event('musicPlaying'));
    } else {
      window.dispatchEvent(new Event('musicPaused'));
    }
  }, [isPlaying]);

  useEffect(() => {
    const handleGlobalPlay = () => {
      setHasInteracted(true);
      if (audioRef.current) {
        audioRef.current.play()
          .then(() => setIsPlaying(true))
          .catch((err) => console.error(err));
      }
    };
    const handleGlobalToggle = () => {
      setHasInteracted(true);
      if (!audioRef.current) return;
      if (!audioRef.current.paused) {
        audioRef.current.pause();
        setIsPlaying(false);
      } else {
        audioRef.current.play()
          .then(() => setIsPlaying(true))
          .catch((err) => console.error(err));
      }
    };
    window.addEventListener('playMusic', handleGlobalPlay);
    window.addEventListener('toggleMusic', handleGlobalToggle);
    return () => {
      window.removeEventListener('playMusic', handleGlobalPlay);
      window.removeEventListener('toggleMusic', handleGlobalToggle);
    };
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('nav-open', menuOpen);
    const onKey = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth > 820) setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize, { passive: true });
    return () => {
      document.documentElement.classList.remove('nav-open');
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [menuOpen]);

  const togglePlay = (e) => {
    if (e) e.stopPropagation();
    setHasInteracted(true);
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play()
        .then(() => setIsPlaying(true))
        .catch((error) => console.error('Error playing audio:', error));
    }
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`nav${menuOpen ? ' menu-open' : ''}`} id="nav">
      <a className="brand" href="#top" data-cursor onClick={closeMenu}>
        <svg viewBox="0 0 44 44" fill="none" aria-hidden="true">
          <circle cx="22" cy="25" r="8.6" fill="#e0231c" fillOpacity=".9" />
          <path d="M5 13h34M9 18.4h26M22 8.5v27" stroke="#dfe7e0" strokeWidth="1.5" />
          <path d="M14 35.5h16" stroke="#dfe7e0" strokeWidth="1.2" strokeOpacity=".6" />
        </svg>
        <span className="brand-tx">
          <b>DIWAKAR NAGAR</b>
          <i>ENGINEER · DESIGNER</i>
        </span>
      </a>

      <nav className="nav-links" id="navlinks">
        <a className="nav-link" href="#gate" data-cursor onClick={closeMenu}>
          <span>About</span>
          <span className="alt">案内</span>
        </a>
        <a className="nav-link" href="#pathways" data-cursor onClick={closeMenu}>
          <span>Projects</span>
          <span className="alt">作品</span>
        </a>
        <a className="nav-link" href="#lessons" data-cursor onClick={closeMenu}>
          <span>Craft</span>
          <span className="alt">手業</span>
        </a>
        <a className="nav-link" href="#experience" data-cursor onClick={closeMenu}>
          <span>Experience</span>
          <span className="alt">経歴</span>
        </a>
        <a className="nav-link" href="#eternity" data-cursor onClick={closeMenu}>
          <span>Contact</span>
          <span className="alt">連絡</span>
        </a>
      </nav>

      <div className="kage-nav-actions">
        <div className="kage-music-wrap">
          <div className="kage-song-tooltip">
            <a href="https://www.youtube.com/watch?v=6mF8XQRYaHY" target="_blank" rel="noopener noreferrer">
              Silent Flirt · We Are Jazz
            </a>
          </div>
          <button
            type="button"
            onClick={togglePlay}
            className={`kage-music-btn ${!hasInteracted ? 'needs-attention' : ''}`}
            aria-label={isPlaying ? 'Pause ambient music' : 'Play ambient music'}
            data-cursor
          >
            {isPlaying ? <Pause size={13} fill="currentColor" /> : <Play size={13} fill="currentColor" />}
          </button>
          <audio ref={audioRef} src="/Website.mp3" loop />
        </div>

        <button
          type="button"
          className="kage-nav-cta"
          onClick={() => onOpenContact('Let’s build something people remember.')}
          data-cursor
        >
          Get in Touch
        </button>
      </div>

      <button
        type="button"
        className={`nav-burger${menuOpen ? ' active' : ''}`}
        aria-label="Menu"
        aria-controls="navlinks"
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((prev) => !prev)}
        data-cursor
      >
        <i></i>
        <i></i>
      </button>
    </header>
  );
};

export default Navbar;
