import { useState, useEffect } from 'react';
import emailjs from '@emailjs/browser';

const reseaux = [
  { href: 'https://github.com/LayeBALDEabdou', label: 'GITHUB' },
  {
    href: 'https://www.linkedin.com/in/abdoulaye-balde-708a75377/',
    label: 'LINKEDIN',
  },
  { href: 'https://www.instagram.com/2ylite__/', label: 'INSTAGRAM' },
  { href: 'mailto:twoylit@gmail.com', label: 'TWOYLIT@GMAIL.COM', mail: true },
];

function Contact() {
  const [nom, setNom] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [statut, setStatut] = useState('');
  const [statutType, setStatutType] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    document.title = '2YLIT — Contact';
  }, []);

  const isValidEmail = (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!nom.trim() || !email.trim() || !message.trim()) {
      setStatut('VEUILLEZ REMPLIR TOUS LES CHAMPS.');
      setStatutType('error');
      return;
    }

    if (!isValidEmail(email)) {
      setStatut('VEUILLEZ ENTRER UN EMAIL VALIDE.');
      setStatutType('error');
      return;
    }

    setLoading(true);
    setStatut('');
    setStatutType('');

    emailjs
      .send(
        'service_l6lj7um',
        'template_kv6lgql',
        { nom, email, message },
        'zomioco6AdrbWYEie'
      )
      .then(() => {
        setStatut('MESSAGE ENVOYÉ ! JE VOUS RÉPONDS RAPIDEMENT.');
        setStatutType('success');
        setNom('');
        setEmail('');
        setMessage('');
      })
      .catch(() => {
        setStatut("ERREUR LORS DE L'ENVOI. RÉESSAYEZ PLUS TARD.");
        setStatutType('error');
      })
      .finally(() => setLoading(false));
  };

  return (
    <div className="container">
      <section className="contact-grid">
        <form onSubmit={handleSubmit} className="card-brutal" noValidate>
          <div className="form-group">
            <label htmlFor="contact-nom">NOM / ORGANISATION</label>
            <input
              type="text"
              id="contact-nom"
              name="nom"
              placeholder="VOTRE NOM"
              value={nom}
              onChange={(e) => setNom(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="contact-email">ADRESSE E-MAIL</label>
            <input
              type="email"
              id="contact-email"
              name="email"
              placeholder="VOUS@EXEMPLE.COM"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="contact-message">MESSAGE</label>
            <textarea
              id="contact-message"
              name="message"
              rows={5}
              placeholder="PARLEZ-MOI DE VOTRE PROJET..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn-brutal" disabled={loading}>
            {loading ? 'ENVOI EN COURS...' : 'ENVOYER LE MESSAGE →'}
          </button>

          <p
            className={`form-status${statutType === 'error' ? ' error' : ''}`}
            role="status"
            aria-live="polite"
          >
            {statut}
          </p>
        </form>

        <aside className="card-brutal">
          <h2 className="card-title-lg">LIENS DIRECTS</h2>
          <p className="card-desc">
            RETROUVEZ MON CODE ET MES RÉSEAUX PROFESSIONNELS.
          </p>
          <ul className="social-list">
            {reseaux.map((r) => (
              <li key={r.label}>
                <a
                  href={r.href}
                  target={r.mail ? undefined : '_blank'}
                  rel={r.mail ? undefined : 'noopener noreferrer'}
                >
                  <span>{r.label}</span>
                  <span>↗</span>
                </a>
              </li>
            ))}
          </ul>
        </aside>
      </section>
    </div>
  );
}

export default Contact;
