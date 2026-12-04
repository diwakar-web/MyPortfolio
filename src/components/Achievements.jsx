import { useState, useEffect } from 'react';
import { X, ArrowUpRight } from 'lucide-react';

const achievements = [
  {
    id: 1,
    tag: 'IIIT Delhi · Top 2%',
    title: 'NPTEL Elite HCI Course , Top 2%',
    image: '/achievement4.webp',
    para: 'Secured 99% (Top 2% of 23,139 candidates) in the 12-week NPTEL Elite HCI course by IIIT Delhi. Covered UI/UX Design, Smart UI, HCI with IoT, and AI/LLMs. This taught me how to mitigate cognitive overload and design systems that feel simple, intuitive, and user-centric.',
  },
  {
    id: 2,
    tag: 'IIIT Hyderabad · Top 5%',
    title: 'NPTEL Privacy & Security in Online Social Media , Top 5%',
    image: '/achievement5.webp',
    para: 'Secured 87% (Top 5% of 28,451 candidates) in the 12-week NPTEL Elite PRIVACY AND SECURITY IN ONLINE SOCIAL MEDIA course by IIIT Hyderabad. Covered fundamentals of privacy, data protection, privacy-enhancing technologies, and privacy in online social media.',
  },
  {
    id: 3,
    tag: 'New Delhi · 2025',
    title: 'AI Impact Summit India 2025',
    image: '/achievement1.webp',
    para: 'Attended the AI Impact Summit India, 2025 in New Delhi, gaining insights into emerging trends in artificial intelligence, real-world applications, and industry innovations through expert talks, workshops, and networking with professionals.',
  },
  {
    id: 4,
    tag: 'Gold Medal & Runner-Up',
    title: 'Inter-University Chess Competition',
    image: '/achievement2.webp',
    para: 'Secured a Gold Medal and Runner-Up position in an inter-university chess competition, demonstrating strategic thinking, problem-solving skills, and competitive excellence against top university players.',
  },
  {
    id: 5,
    tag: '10K+ Spotify Streams',
    title: 'Independent Music Producer',
    image: '/achievement3.webp',
    para: 'Achieved 10K+ streams on Spotify for an original track, marking a significant milestone in music production. Collaborated on 25+ projects, including both Indian and international artists, showcasing creativity, consistency, and cross-cultural collaboration.',
  },
  {
    id: 6,
    tag: 'Suryakiran Aerobatic Team',
    title: 'Appreciation From SKAT, IAF.',
    image: '/skat.webp',
    para: 'I published an article on the Suryakiran Aerobatic Team (SKAT) of the Indian Air Force. Receiving such kind words from the team itself was something I truly didn’t expect. Their appreciation and encouragement have given me even more motivation to keep researching, writing, and improving Aeroxplore.',
  },
];

const Achievements = () => {
  const [selected, setSelected] = useState(null);
  const [showAll, setShowAll] = useState(false);

  const isOpen = selected !== null || showAll;

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setSelected(null);
        setShowAll(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen]);

  const closeAll = () => {
    setSelected(null);
    setShowAll(false);
  };

  return (
    <>
      <section className="sec" id="achievements">
        <div className="sec-head" data-rv="fade">
          <span className="k"><b>04</b> , Honors &amp; Milestones</span>
          <span className="rule"></span>
          <button
            type="button"
            className="sec-head-action"
            onClick={() => { setSelected(null); setShowAll(true); }}
            data-cursor
          >
            <span className="sec-head-action-inner">
              View All ({achievements.length}) <ArrowUpRight size={14} />
            </span>
          </button>
          <span className="k jp">実績</span>
        </div>

        <div className="ach-kage-grid">
          {achievements.slice(0, 3).map((item) => (
            <article
              key={item.id}
              className="ach-kage-card"
              data-rv="up"
              data-cursor
              onClick={() => setSelected(item)}
            >
              <div className="ach-kage-thumb">
                <img src={item.image} alt={item.title} loading="lazy" />
              </div>
              <div className="ach-kage-body">
                <span className="ach-kage-k">{item.tag}</span>
                <h4>{item.title}</h4>
                <p>{item.para}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {selected && (
        <div className="kage-modal-backdrop" onClick={closeAll}>
          <div className="kage-modal-inner" onClick={(e) => e.stopPropagation()}>
            <div className="kage-modal-head">
              <div>
                <div className="eyebrow" style={{ marginBottom: 8 }}>
                  {selected.tag}
                </div>
                <h2 className="display h-sec" style={{ fontSize: 'clamp(24px, 3vw, 42px)' }}>
                  {selected.title}
                </h2>
              </div>
              <button
                type="button"
                className="kage-modal-close"
                onClick={closeAll}
                aria-label="Close achievement detail"
              >
                <X size={18} />
              </button>
            </div>

            <div className="kage-ach-detail">
              <img src={selected.image} alt={selected.title} />
              <div>
                <p className="lead" style={{ color: '#c2cdc5', fontSize: 'clamp(15px, 1.15vw, 19px)', lineHeight: 1.7 }}>
                  {selected.para}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {showAll && !selected && (
        <div className="kage-modal-backdrop" onClick={closeAll}>
          <div className="kage-modal-inner" onClick={(e) => e.stopPropagation()}>
            <div className="kage-modal-head">
              <div>
                <div className="eyebrow" style={{ marginBottom: 8 }}>
                  Milestones , {achievements.length} Records
                </div>
                <h2 className="display h-sec">All Achievements</h2>
              </div>
              <button
                type="button"
                className="kage-modal-close"
                onClick={closeAll}
                aria-label="Close achievements archive"
              >
                <X size={18} />
              </button>
            </div>

            <div className="ach-kage-grid">
              {achievements.map((item) => (
                <article
                  key={item.id}
                  className="ach-kage-card"
                  onClick={() => setSelected(item)}
                >
                  <div className="ach-kage-thumb">
                    <img src={item.image} alt={item.title} loading="lazy" />
                  </div>
                  <div className="ach-kage-body">
                    <span className="ach-kage-k">{item.tag}</span>
                    <h4>{item.title}</h4>
                    <p>{item.para}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Achievements;
