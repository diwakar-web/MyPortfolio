import { useState, useEffect, useRef } from 'react';
import { ArrowRight, Download } from 'lucide-react';

const AnimatedNumber = ({ end, decimals = 0, duration = 1800 }) => {
  const [value, setValue] = useState(0);
  const ref = useRef(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          let startTimestamp = null;
          const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            const easeProgress = 1 - Math.pow(1 - progress, 4);
            setValue(easeProgress * end);
            if (progress < 1) {
              requestAnimationFrame(step);
            } else {
              setValue(end);
            }
          };
          requestAnimationFrame(step);
        }
      },
      { threshold: 0.35 }
    );

    const timer = setTimeout(() => {
      if (ref.current) observer.observe(ref.current);
    }, 300);

    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, [end, duration]);

  return <span ref={ref} style={{ display: 'inline', fontSize: 'inherit', color: 'inherit', letterSpacing: 'inherit' }}>{value.toFixed(decimals)}</span>;
};

const About = () => {
  return (
    <section className="sec" id="gate" data-cam="1">
      <div className="fg" data-fg="gate" aria-hidden="true">
        <span className="fg-el fg-wall" data-fg-in="left">
          <img
            src="/landing-pages/secret-pathways-assets/foreground/png/temple-wall.webp"
            alt=""
            width="1536"
            height="884"
            loading="lazy"
            decoding="async"
          />
        </span>
        <span className="fg-el fg-pine" data-fg-in="right">
          <img
            src="/landing-pages/secret-pathways-assets/foreground/png/pine-tree.webp"
            alt=""
            width="1024"
            height="1438"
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
      </div>

      <div className="sec-head" data-rv="fade">
        <span className="k"><b>01</b> , About Me</span>
        <span className="rule"></span>
        <span className="k jp">案内</span>
      </div>

      <div className="gate-grid">
        <h2 className="display h-sec" data-rv="up">
          I design and develop with intention.
        </h2>

        <div className="gate-copy">
          <p className="lead" data-rv="up">
            Hi, I’m Diwakar Nagar, a creative developer focused on building modern, smooth, and visually engaging digital experiences.
          </p>
          <p className="body" data-rv="up">
            I enjoy crafting clean interfaces, meaningful interactions, and immersive web experiences that blend aesthetics with functionality. I’m passionate about creating designs that not only look visually appealing but also feel intuitive and seamless to use , turning ideas into interactive realities through creativity, clean code, and a strong eye for modern design.
          </p>

          <div className="kage-about-media" data-rv="up">
            <div className="kage-portrait-frame">
              <img src="/abcd.webp" alt="Diwakar Nagar" />
            </div>
            <div className="kage-portrait-meta">
              <b>Diwakar Nagar</b>
              <span>Full-Stack Engineer · UI/UX Designer · Independent Producer</span>
              <span>Jammu / New Delhi · Engineer, Blogger, Open Source Contributor</span>
            </div>
          </div>

          <div className="kage-resume-wrap" data-rv="fade">
            <a
              href="/Diwakar-Resume.pdf"
              download="Diwakar-Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="about-btn"
              data-cursor
            >
              <span className="about-btn-content">
                <Download size={14} /> Download Resume <ArrowRight size={15} className="arrow-anim" />
              </span>
            </a>

            <a className="arrowlink" href="#pathways" style={{ marginTop: 0 }} data-cursor>
              <span>Selected works</span>
              <span className="ar">
                <svg viewBox="0 0 14 14" fill="none">
                  <path d="M3 11 11 3M5 3h6v6" stroke="#dfe7e0" strokeWidth="1.3" />
                </svg>
              </span>
            </a>
          </div>
        </div>
      </div>

      <div className="gate-stats" data-rv="up">
        <div>
          <b><AnimatedNumber end={10} />+</b>
          <span>Projects Completed</span>
        </div>
        <div>
          <b><AnimatedNumber end={2.5} decimals={1} />+</b>
          <span>Years Experience</span>
        </div>
        <div>
          <b><AnimatedNumber end={20} />+</b>
          <span>Repositories</span>
        </div>
        <div>
          <b><AnimatedNumber end={500} />+</b>
          <span>LinkedIn Connections</span>
        </div>
      </div>
    </section>
  );
};

export default About;
