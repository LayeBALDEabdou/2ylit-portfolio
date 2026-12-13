import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import portrait from '../assets/new-me.webp';

const outils = [
  {
    groupe: 'LANGAGES',
    tags: ['C', 'GO', 'JAVA', 'PYTHON', 'JAVASCRIPT', 'PHP', 'DART', 'SQL'],
  },
  {
    groupe: 'FRAMEWORKS',
    tags: ['REACT', 'DJANGO', 'LARAVEL', 'FLUTTER', 'ELECTRON', 'TAILWIND CSS'],
  },
  {
    groupe: 'SYSTÈME & DEVOPS',
    tags: ['LINUX', 'EBPF', 'DOCKER', 'GIT', 'CI/CD'],
  },
];

const liensContact = [
  { href: 'https://github.com/LayeBALDEabdou', label: 'GITHUB' },
  {
    href: 'https://www.linkedin.com/in/abdoulaye-balde-708a75377/',
    label: 'LINKEDIN',
  },
  { href: 'https://www.instagram.com/2ylite__/', label: 'INSTAGRAM' },
  { href: 'mailto:twoylit@gmail.com', label: 'TWOYLIT@GMAIL.COM', mail: true },
];

function About() {
  useEffect(() => {
    document.title = '2YLIT — À propos';
  }, []);

  return (
    <div className="about-screen">
      <div className="container">
        <section className="about-grid">
          <div className="about-left" onContextMenu={(e) => e.preventDefault()}>
            <img
              src={portrait}
              alt="Portrait de 2YLIT"
              className="about-portrait"
              fetchPriority="high"
              draggable="false"
            />
            <a
              href="/cv.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-brutal about-cv-btn"
            >
              TÉLÉCHARGER CV ↓
            </a>
          </div>

          <div className="about-right">
            <article className="card-brutal about-bio-card">
              <h1 className="card-title-lg">QUI SUIS-JE ?</h1>
              <p className="about-bio-text">
                ABDOULAYE BALDE, ÉTUDIANT EN MASTER 1 GÉNIE LOGICIEL À L&apos;UNIVERSITÉ
                IBA DER THIAM DE THIÈS. JE CONSTRUIS DES APPLICATIONS WEB &amp; MOBILES ET
                J&apos;EXPLORE LE BAS NIVEAU AVEC LINUX, C, GO &amp; EBPF, TOUT EN ME
                DIRIGEANT VERS LE DEVOPS.
              </p>
            </article>

            <article className="card-brutal about-tools-card">
              <h2 className="card-title-lg">JE TRAVAILLE AVEC</h2>
              <div className="about-tools-groups">
                {outils.map((item) => (
                  <div key={item.groupe} className="about-tools-row">
                    <span className="badge-green">{item.groupe}</span>
                    <div className="about-tools-tags">
                      {item.tags.map((tag) => (
                        <span key={tag} className="stack-tag stack-tag-sm">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </article>

            <article className="card-brutal about-contact-card">
              <div className="about-contact-head">
                <h2 className="card-title-lg" style={{ marginBottom: 0 }}>
                  CONTACT
                </h2>
                <Link to="/contact" className="btn-white">
                  ÉCRIRE UN MESSAGE →
                </Link>
              </div>
              <div className="about-contact-links">
                {liensContact.map((lien) => (
                  <a
                    key={lien.label}
                    href={lien.href}
                    target={lien.mail ? undefined : '_blank'}
                    rel={lien.mail ? undefined : 'noopener noreferrer'}
                    className="contact-chip"
                  >
                    <span>{lien.label}</span>
                    <span>↗</span>
                  </a>
                ))}
              </div>
            </article>
          </div>
        </section>
      </div>
    </div>
  );
}

export default About;
