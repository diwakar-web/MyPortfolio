const Footer = ({ onOpenOriginalKage }) => {
  return (
    <footer className="foot" data-cam="5">
      <div className="fg" data-fg="foot" aria-hidden="true">
        <span className="fg-el fg-bush" data-fg-in="up">
          <img
            src="/landing-pages/secret-pathways-assets/foreground/png/garden-bush.webp"
            alt=""
            width="1717"
            height="876"
            loading="lazy"
            decoding="async"
          />
        </span>
        <span className="fg-el fg-grass" data-fg-in="up">
          <img
            src="/landing-pages/secret-pathways-assets/foreground/png/tall-grass.webp"
            alt=""
            width="1717"
            height="916"
            loading="lazy"
            decoding="async"
          />
        </span>
        <span className="fg-el fg-stones" data-fg-in="up">
          <img
            src="/landing-pages/secret-pathways-assets/foreground/png/basalt-stones.webp"
            alt=""
            width="1536"
            height="996"
            loading="lazy"
            decoding="async"
          />
        </span>
      </div>

      <div className="foot-grid">
        <div className="foot-brand">
          <svg viewBox="0 0 44 44" fill="none" width="34" height="34" aria-hidden="true">
            <circle cx="22" cy="25" r="8.6" fill="#e0231c" fillOpacity=".9" />
            <path d="M5 13h34M9 18.4h26M22 8.5v27" stroke="#dfe7e0" strokeWidth="1.5" />
          </svg>
          <p>
            Diwakar Nagar , making the web feel a little more alive.
          </p>
        </div>

        <div>
          <h4>Chapters</h4>
          <ul>
            <li><a href="#gate" data-cursor>About Me</a></li>
            <li><a href="#pathways" data-cursor>Selected Works</a></li>
            <li><a href="#lessons" data-cursor>Craft &amp; Skills</a></li>
            <li><a href="#experience" data-cursor>Career Timeline</a></li>
            <li><a href="#achievements" data-cursor>Achievements</a></li>
          </ul>
        </div>

        <div>
          <h4>Connect</h4>
          <ul>
            <li><a href="https://github.com/diwakar-web" target="_blank" rel="noopener noreferrer" data-cursor>GitHub</a></li>
            <li><a href="https://www.linkedin.com/in/diwakarnagar" target="_blank" rel="noopener noreferrer" data-cursor>LinkedIn</a></li>
            <li><a href="https://x.com/diwakar_nagar01" target="_blank" rel="noopener noreferrer" data-cursor>X / Twitter</a></li>
            <li><a href="https://www.instagram.com/diwakar_nagar01" target="_blank" rel="noopener noreferrer" data-cursor>Instagram</a></li>
          </ul>
        </div>

        <div>
          <h4>Sanctuary</h4>
          <ul>
            <li><a href="/Diwakar-Resume.pdf" download="Diwakar-Resume.pdf" target="_blank" rel="noopener noreferrer" data-cursor>Download Resume</a></li>
            <li><a href="#top" data-cursor>Return to Gate</a></li>
            <li style={{ marginTop: 6 }}>
              <button
                type="button"
                className="foot-kage-btn"
                onClick={onOpenOriginalKage}
                data-cursor
              >
                <span className="foot-kage-dot" aria-hidden="true"></span>
                <span>Original Kage Scene ↗</span>
              </button>
            </li>
          </ul>
        </div>
      </div>

      <div className="foot-base">
        <span>© {new Date().getFullYear()} Diwakar Nagar , All rights reserved</span>
        <span className="jp">静けさは一つの技である</span>
        <span>Personal Portfolio</span>
      </div>
    </footer>
  );
};

export default Footer;
