import { useState, useEffect } from 'react';
import { X, Mail, MessageCircle, Send } from 'lucide-react';

const ContactModal = ({ isOpen, onClose, defaultSubject = '' }) => {
  const [activeTab, setActiveTab] = useState('mail');

  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState(defaultSubject);
  const [mailMessage, setMailMessage] = useState('');

  const [waName, setWaName] = useState('');
  const [waMessage, setWaMessage] = useState('');

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    const onKey = (e) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleMailSend = (e) => {
    e.preventDefault();
    const body = `${mailMessage}\n\nFrom: ${email}`;
    window.location.href = `mailto:diwakarnagar01@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const handleWaSend = (e) => {
    e.preventDefault();
    const text = `${waMessage}\n\n-from ${waName}`;
    window.open(`https://wa.me/919906251573?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <div className="kage-modal-backdrop" onClick={onClose}>
      <div className="kage-contact-panel" onClick={(e) => e.stopPropagation()}>
        <div className="kage-modal-head" style={{ marginBottom: 20 }}>
          <div>
            <div className="eyebrow" style={{ marginBottom: 6 }}>Direct Channel</div>
            <h2 className="display" style={{ fontSize: 'clamp(22px, 2.4vw, 32px)' }}>Get in Touch</h2>
          </div>
          <button type="button" className="kage-modal-close" onClick={onClose} aria-label="Close contact dialog">
            <X size={18} />
          </button>
        </div>

        <p className="body" style={{ marginBottom: 8 }}>
          Choose how you’d like to reach out to Diwakar Nagar.
        </p>

        <div className="kage-tabs">
          <button
            type="button"
            className={`kage-tab ${activeTab === 'mail' ? 'active' : ''}`}
            onClick={() => setActiveTab('mail')}
          >
            <Mail size={14} /> Mail
          </button>
          <button
            type="button"
            className={`kage-tab ${activeTab === 'whatsapp' ? 'active' : ''}`}
            onClick={() => setActiveTab('whatsapp')}
          >
            <MessageCircle size={14} /> WhatsApp
          </button>
        </div>

        {activeTab === 'mail' && (
          <form onSubmit={handleMailSend} className="kage-form">
            <div className="kage-field">
              <label>To</label>
              <input type="text" value="Diwakar Nagar (diwakarnagar01@gmail.com)" disabled />
            </div>
            <div className="kage-field">
              <label>From *</label>
              <input
                type="email"
                placeholder="your@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="kage-field">
              <label>Subject</label>
              <input
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
              />
            </div>
            <div className="kage-field">
              <label>Message *</label>
              <textarea
                placeholder="Hello Diwakar, I'd like to discuss..."
                value={mailMessage}
                onChange={(e) => setMailMessage(e.target.value)}
                rows="4"
                required
              ></textarea>
            </div>
            <button type="submit" className="kage-submit-btn">
              Send Message <Send size={14} />
            </button>
          </form>
        )}

        {activeTab === 'whatsapp' && (
          <form onSubmit={handleWaSend} className="kage-form">
            <div className="kage-field">
              <label>To</label>
              <input type="text" value="Diwakar Nagar" disabled />
            </div>
            <div className="kage-field">
              <label>From (Your Name) *</label>
              <input
                type="text"
                placeholder="Alan Turing"
                value={waName}
                onChange={(e) => setWaName(e.target.value)}
                required
              />
            </div>
            <div className="kage-field">
              <label>Message *</label>
              <textarea
                placeholder="Hey Diwakar! Saw your portfolio and..."
                value={waMessage}
                onChange={(e) => setWaMessage(e.target.value)}
                rows="5"
                required
              ></textarea>
            </div>
            <button type="submit" className="kage-submit-btn">
              Send via WhatsApp <MessageCircle size={14} />
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default ContactModal;
