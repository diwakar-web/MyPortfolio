import { useState, useEffect } from 'react';
import { X, ExternalLink, ArrowUpRight } from 'lucide-react';

const allProjects = [
  { id: 1, title: 'AeroXplore.in', tag: 'Blogging', jp: '航空', meta: 'Aviation & Editorial', image: '/Aeroxplore.webp', url: 'https://aeroxplore.in' },
  { id: 2, title: 'ARTIKA.life', tag: 'Web Development', jp: '造形', meta: 'Creative Studio Web', image: '/Artika.webp', url: 'https://github.com/diwakar-web/ARTIKA.life' },
  { id: 3, title: 'VIGYX', tag: 'Web Development', jp: '技術', meta: 'Interactive Platform', image: '/vigyx.webp', url: 'https://github.com/diwakar-web/VIGYX' },
  { id: 4, title: 'FitBox Sports', tag: 'E-Commerce Website', jp: '商店', meta: '1M+ Customer Storefront', image: '/fitboxsports.webp', url: 'https://fitboxsports.in' },
  { id: 5, title: 'Project Watermelon', tag: 'Web Design', jp: '意匠', meta: 'Brand Exploration', image: '/watermelon.webp', url: 'https://watermelondn.vercel.app/' },
  { id: 6, title: 'Admin Dashboard', tag: 'Dashboard', jp: '管理', meta: 'Operations Suite', image: '/admin.webp', url: 'https://admin.fitboxsports.in' },
  { id: 7, title: 'BMW Template', tag: 'Web Design', jp: '駆動', meta: 'Automotive Concept', image: '/bmw.webp', url: 'https://bmw-template.vercel.app/' },
  { id: 8, title: 'Weather Web Extension', tag: 'Web Extension', jp: '気候', meta: 'Browser Utility', image: '/web.webp', url: 'https://webextension01.vercel.app/' },
  { id: 9, title: 'CDN-by-DN', tag: 'CDN Simulation', jp: '配信', meta: 'Edge Network Sim', image: '/CDN.webp', url: 'https://cdnbydn.vercel.app/' },
  { id: 10, title: 'Snooker', tag: 'Retro Game Simulation', jp: '遊戯', meta: 'Physics Canvas Game', image: '/snooker.webp', url: 'https://snooker-red.vercel.app/' },
  { id: 11, title: 'Shipments Dashboard', tag: 'Dashboard', jp: '物流', meta: 'Logistics Tracker', image: '/shipments.webp', url: 'https://shipments.fitboxsports.in' },
  { id: 12, title: 'NetRIUM.site', tag: 'E-Learning Platform', jp: '学習', meta: 'Course Architecture', image: '/netrium.webp', url: 'https://netrium.site' },
];

const featuredGlows = [
  { '--gx': '80.2%', '--gy': '23.9%', '--gr': '22%', '--gt': '6.1s', '--gt2': '9.7s', '--gc1': 'rgba(255,142,108,.50)', '--gc2': 'rgba(212,56,38,.24)', flame: false },
  { '--gx': '70.5%', '--gy': '47.2%', '--gr': '14%', '--gt': '3.7s', '--gt2': '5.3s', '--gc1': 'rgba(255,198,124,.62)', '--gc2': 'rgba(226,118,40,.30)', flame: true },
  { '--gx': '48.0%', '--gy': '16.8%', '--gr': '20%', '--gt': '7.3s', '--gt2': '11.2s', '--gc1': 'rgba(255,138,104,.52)', '--gc2': 'rgba(208,54,36,.24)', flame: false },
];

const Projects = () => {
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    if (expanded) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    const onKey = (e) => {
      if (e.key === 'Escape') setExpanded(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [expanded]);

  return (
    <>
      <section className="sec" id="pathways" data-cam="2">
        <div className="fg" data-fg="pathways" aria-hidden="true">
          <span className="fg-el fg-sakura fg-el--sway" data-fg-in="left">
            <img
              src="/landing-pages/secret-pathways-assets/foreground/png/sakura-branch.webp"
              alt=""
              width="1536"
              height="1024"
              loading="lazy"
              decoding="async"
            />
          </span>
          <span className="fg-el fg-leaves fg-el--sway" data-fg-in="right">
            <img
              src="/landing-pages/secret-pathways-assets/foreground/png/maple-leaves.webp"
              alt=""
              width="1536"
              height="1024"
              loading="lazy"
              decoding="async"
            />
          </span>
          <span className="fg-el fg-lantern" data-fg-in="up">
            <img
              src="/landing-pages/secret-pathways-assets/foreground/png/stone-lantern.webp"
              alt=""
              width="1024"
              height="1499"
              loading="lazy"
              decoding="async"
            />
          </span>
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
        </div>

        <div className="sec-head" data-rv="fade">
          <span className="k"><b>02</b> , Selected Works</span>
          <span className="rule"></span>
          <button
            type="button"
            className="sec-head-action"
            onClick={() => setExpanded(true)}
            data-cursor
          >
            <span className="sec-head-action-inner">
              View All ({allProjects.length}) <ArrowUpRight size={14} />
            </span>
          </button>
          <span className="k jp">作品</span>
        </div>

        <div className="cards" id="cards">
          {allProjects.slice(0, 3).map((project, idx) => {
            const g = featuredGlows[idx];
            return (
              <article
                key={project.id}
                className="card"
                data-rv="up"
                data-view={idx}
                data-cursor
                onClick={() => window.open(project.url, '_blank', 'noopener,noreferrer')}
              >
                <div
                  className="card-fr"
                  data-frame
                  style={{
                    backgroundImage: `linear-gradient(180deg, rgba(3,6,9,.05) 36%, rgba(3,6,9,.74) 100%), url('${project.image}')`,
                    backgroundPosition: 'center',
                    backgroundSize: 'cover',
                    backgroundRepeat: 'no-repeat',
                  }}
                >
                  <span className="card-ar">
                    <svg viewBox="0 0 14 14" fill="none">
                      <path d="M3 11 11 3M5 3h6v6" stroke="#dfe7e0" strokeWidth="1.3" />
                    </svg>
                  </span>
                  <i
                    className={`glow${g.flame ? ' glow--flame' : ''}`}
                    style={g}
                  ></i>
                  <div className="card-lab">
                    <b>{project.title}</b>
                    <span className="jp">{project.jp}</span>
                  </div>
                </div>
                <div className="card-meta">
                  <span>{project.tag}</span>
                  <span>0{idx + 1} / {allProjects.length}</span>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {expanded && (
        <div className="kage-modal-backdrop" onClick={() => setExpanded(false)}>
          <div className="kage-modal-inner" onClick={(e) => e.stopPropagation()}>
            <div className="kage-modal-head">
              <div>
                <div className="eyebrow" style={{ marginBottom: 8 }}>
                  Archive , {allProjects.length} Works
                </div>
                <h2 className="display h-sec">All Selected Works</h2>
              </div>
              <button
                type="button"
                className="kage-modal-close"
                onClick={() => setExpanded(false)}
                aria-label="Close projects archive"
              >
                <X size={18} />
              </button>
            </div>

            <div className="kage-all-projects-grid">
              {allProjects.map((project) => (
                <a
                  key={project.id}
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="kage-proj-tile"
                >
                  <img src={project.image} alt={project.title} loading="lazy" />
                  <div className="kage-proj-tile-foot">
                    <div>
                      <span>{project.tag}</span>
                      <b>{project.title}</b>
                    </div>
                    <ExternalLink size={15} color="#aab4ad" />
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Projects;
