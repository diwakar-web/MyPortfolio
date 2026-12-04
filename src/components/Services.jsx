const Services = () => {
  const categories = [
    {
      num: '01',
      title: 'Design & Visual',
      jp: '意匠',
      desc: 'Creating clean, modern, and visually engaging interfaces with a strong focus on aesthetics, usability, and smooth user experiences.',
      time: 'UI / UX',
      tags: ['UI/UX Design', 'Figma', 'Canva', 'Graphic Design', 'Creative Visuals'],
    },
    {
      num: '02',
      title: 'Development',
      jp: '開発',
      desc: 'Building responsive, scalable web experiences using clean code, smooth interactions, and performance-focused full-stack engineering.',
      time: 'Full Stack',
      tags: ['React', 'Frontend', 'Backend', 'API Integration', 'MERN'],
    },
    {
      num: '03',
      title: 'Tools & Platforms',
      jp: '技術',
      desc: 'Modern deployment pipelines, databases, and version control workflows to ship maintainable, production-ready digital products.',
      time: 'Systems',
      tags: ['Git & GitHub', 'MongoDB', 'SQL', 'Vercel', 'Prompt Engineering'],
    },
    {
      num: '04',
      title: 'Creative Direction',
      jp: '音像',
      desc: 'Exploring creativity beyond code through music production, audio editing, digital branding, and atmospheric visual storytelling.',
      time: 'Audio & Art',
      tags: ['Music Production', 'Audio Editing', 'Creative Direction', 'Digital Branding'],
    },
    {
      num: '05',
      title: 'Where You Can Find Me',
      jp: '接続',
      desc: 'Always open to discussing new projects, creative ideas, collaborations, or opportunities to build something memorable.',
      time: 'Connect',
      links: [
        { name: 'GitHub', url: 'https://github.com/diwakar-web' },
        { name: 'LinkedIn', url: 'https://www.linkedin.com/in/diwakarnagar' },
        { name: 'X / Twitter', url: 'https://x.com/diwakar_nagar01' },
        { name: 'Instagram', url: 'https://www.instagram.com/diwakar_nagar01' },
      ],
    },
  ];

  const experiences = [
    {
      year: '2026',
      title: 'FullStack Engineer',
      company: 'Fitbox Sports',
      desc: 'Built and managed the complete e-commerce website and backend for Fitbox Sports, serving 1M+ customers with a smooth and scalable user experience.',
    },
    {
      year: '2025',
      title: 'FullStack Web Dev',
      company: 'IIT Jammu',
      desc: 'Worked on MERN stack projects while deepening databases, Git/GitHub, project structure, Figma, Canva, and modern web development practices.',
    },
    {
      year: '2024',
      title: 'Web Dev Intern',
      company: 'Under Govt Employee',
      desc: 'Developed an SEO-optimized portfolio website using HTML, CSS, and JavaScript, achieving Lighthouse performance scores above 95.',
    },
    {
      year: '2023',
      title: 'Freelance Dev & Designer',
      company: 'Self-Employed',
      desc: 'Building modern websites, UI designs, and creative digital projects for clients and independent studios since 2023.',
    },
  ];

  return (
    <section className="sec" id="lessons" data-cam="3">
      <div className="fg" data-fg="lessons" aria-hidden="true">
        <span className="fg-el fg-wall fg-el--flip" data-fg-in="right">
          <img
            src="/landing-pages/secret-pathways-assets/foreground/png/temple-wall.webp"
            alt=""
            width="1536"
            height="884"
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
        <span className="k"><b>03</b> , Craft &amp; Capabilities</span>
        <span className="rule"></span>
        <span className="k jp">手業</span>
      </div>

      <div className="cur-head">
        <h2 className="display h-sec" data-rv="up">
          Five disciplines. One quiet standard.
        </h2>
        <p className="body-lg" data-rv="up">
          Every project pairs sharp interface craft with dependable full-stack engineering , built from concept and visual identity through deployment.
        </p>
      </div>

      <div className="cur" id="cur">
        {categories.map((cat, idx) => (
          <div key={cat.num} className="les" data-les={idx} data-cursor>
            <span className="k">{cat.num}</span>
            <h3>
              {cat.title}
              <em className="jp">{cat.jp}</em>
            </h3>
            <div>
              <p>{cat.desc}</p>
              {cat.tags && (
                <div className="les-tags">
                  {cat.tags.map((tag) => (
                    <span key={tag} className="les-tag">{tag}</span>
                  ))}
                </div>
              )}
              {cat.links && (
                <div className="les-tags">
                  {cat.links.map((item) => (
                    <a
                      key={item.name}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="les-tag"
                      onClick={(e) => e.stopPropagation()}
                    >
                      {item.name} ↗
                    </a>
                  ))}
                </div>
              )}
            </div>
            <span className="t">{cat.time}</span>
            <i className="bar"></i>
          </div>
        ))}
      </div>

      <div id="experience" className="kage-subblock">
        <div className="sec-head" data-rv="fade">
          <span className="k"><b>03B</b> , Career &amp; Experience</span>
          <span className="rule"></span>
          <span className="k jp">経歴</span>
        </div>

        <div className="exp-table">
          {experiences.map((exp) => (
            <div key={exp.year + exp.company} className="exp-row" data-rv="up" data-cursor>
              <div className="exp-yr">{exp.year}</div>
              <div className="exp-role">
                <h4>{exp.title}</h4>
                <span>{exp.company}</span>
              </div>
              <p className="exp-copy">{exp.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
