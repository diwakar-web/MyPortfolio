const Hero = () => {
  const scrollToSection = (id) => {
    const target = document.querySelector(id);
    if (target) {
      window.scrollTo({ top: target.offsetTop - 40, behavior: 'smooth' });
    }
  };

  return (
    <section className="hero" id="hero" data-cam="0">
      <div className="hero-top">
        <div className="eyebrow" data-rv="fade">
          <span className="dot"></span> Chapter 00 , Personal Portfolio
        </div>
        <h1 className="display h-hero">
          <span className="mask-line"><span>Where craft</span></span>
          <span className="mask-line"><span>reveals the</span></span>
          <span className="mask-line"><span>unseen.</span></span>
        </h1>
        <p className="hero-sub body" data-rv="up">
          Hello, my name is Diwakar Nagar. I design and build modern, intentional web experiences where clarity, engineering, and atmosphere meet.
        </p>
      </div>

      <div className="hero-spacer"></div>

      <div className="hero-foot">
        <div className="hero-cue" data-rv="fade">
          <span>Scroll to enter</span>
          <span className="track"><i></i></span>
        </div>

        <div className="chapters" id="chips">
          <div className="chip" data-chip="0" data-rv="up" data-cursor onClick={() => scrollToSection('#gate')}>
            <span className="num">01</span>
            <span className="tx">
              <b>Engineer</b>
              <p>Full-stack architectures shaped for clarity, scale, and speed.</p>
            </span>
          </div>
          <div className="chip" data-chip="1" data-rv="up" data-cursor onClick={() => scrollToSection('#pathways')}>
            <span className="num">02</span>
            <span className="tx">
              <b>Web Developer</b>
              <p>Interactive React &amp; WebGL worlds crafted with clean code.</p>
            </span>
          </div>
          <div className="chip" data-chip="2" data-rv="up" data-cursor onClick={() => scrollToSection('#lessons')}>
            <span className="num">03</span>
            <span className="tx">
              <b>Blogger &amp; Designer</b>
              <p>Editorial interfaces, visual storytelling, and technical writing.</p>
            </span>
          </div>
          <div className="chip" data-chip="3" data-rv="up" data-cursor onClick={() => scrollToSection('#achievements')}>
            <span className="num">04</span>
            <span className="tx">
              <b>Open Source &amp; Sound</b>
              <p>20+ repositories, community craft, and music production.</p>
            </span>
          </div>
        </div>
      </div>

      <a
        className="peek"
        href="#pathways"
        data-rv="fade"
        data-cursor
        aria-label="Preview: AeroXplore.in"
      >
        <span className="peek-fr" data-frame></span>
        <span className="peek-play">
          <svg viewBox="0 0 22 22" fill="none">
            <path d="M8 5.6 16.4 11 8 16.4z" fill="#dfe7e0" />
          </svg>
        </span>
        <span className="peek-cap">
          <b className="jp">作品</b>
          <i>AeroXplore.in</i>
        </span>
      </a>

      <div className="word-fb" aria-hidden="true">DIWAKAR</div>

      <div className="hero-side" data-rv="up">
        <span className="v jp">影の道</span>
      </div>
    </section>
  );
};

export default Hero;
