const Contact = ({ onOpenContact }) => {
  return (
    <section className="sec fin" id="eternity" data-cam="4">
      <div className="fg" data-fg="eternity" aria-hidden="true">
        <span className="fg-el fg-hill" data-fg-in="up">
          <img
            src="/landing-pages/secret-pathways-assets/foreground/png/hill.webp"
            alt=""
            width="1774"
            height="887"
            loading="lazy"
            decoding="async"
          />
        </span>
        <span className="fg-el fg-ruins" data-fg-in="left">
          <img
            src="/landing-pages/secret-pathways-assets/foreground/png/shrine-ruins.webp"
            alt=""
            width="1536"
            height="1001"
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
        <span className="fg-el fg-sakura" data-fg-in="left">
          <img
            src="/landing-pages/secret-pathways-assets/foreground/png/sakura-branch.webp"
            alt=""
            width="1536"
            height="1024"
            loading="lazy"
            decoding="async"
          />
        </span>
      </div>

      <div className="eyebrow" data-rv="fade">Chapter 05 , Bring Your Vision</div>
      <h2 className="display" data-rv="up">Create</h2>
      <p className="body-lg" data-rv="up">
        Let’s create something exceptional. The gate does not close , reach out whenever you are ready to build something memorable.
      </p>

      <div className="cta-row" data-rv="fade">
        <button
          type="button"
          className="cta"
          data-cursor
          onClick={() => onOpenContact('Let’s build something people remember.')}
        >
          <i></i>
          <span>Get in Touch</span>
          <svg viewBox="0 0 14 14" fill="none" width="13" height="13">
            <path d="M3 11 11 3M5 3h6v6" stroke="#dfe7e0" strokeWidth="1.3" />
          </svg>
        </button>

        <button
          type="button"
          className="cta"
          data-cursor
          onClick={() => onOpenContact('Let’s turn your vision into reality.')}
        >
          <i></i>
          <span>Work Together</span>
          <svg viewBox="0 0 14 14" fill="none" width="13" height="13">
            <path d="M3 11 11 3M5 3h6v6" stroke="#dfe7e0" strokeWidth="1.3" />
          </svg>
        </button>
      </div>
    </section>
  );
};

export default Contact;
