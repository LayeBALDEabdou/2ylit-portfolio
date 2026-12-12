import { useEffect } from 'react';
import portrait from '../assets/new-me.png';

const parcours = [
  {
    periode: '2026 — 2027',
    titre: 'MASTER 1 — GÉNIE LOGICIEL',
    details: 'UNIVERSITÉ IBA DER THIAM DE THIÈS • ARCHITECTURES LOGICIELLES, SYSTÈMES & DEVOPS',
  },
  {
    periode: '2025 — 2026',
    titre: 'LICENCE 3 — GÉNIE LOGICIEL',
    details: 'UNIVERSITÉ IBA DER THIAM DE THIÈS • GÉNIE LOGICIEL & DÉVELOPPEMENT WEB',
  },
  {
    periode: '2023 — 2024',
    titre: 'LICENCE 2 — INFORMATIQUE',
    details: 'UNIVERSITÉ IBA DER THIAM DE THIÈS • ALGORITHMIQUE, BASES DE DONNÉES & SYSTÈMES',
  },
  {
    periode: '2022 — 2023',
    titre: 'LICENCE 1 — MATHÉMATIQUES INFORMATIQUE',
    details: 'UNIVERSITÉ IBA DER THIAM DE THIÈS • FONDAMENTAUX SCIENTIFIQUES & PROGRAMMATION',
  },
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

            <article className="card-brutal about-timeline-card">
              <h2 className="card-title-lg">PARCOURS ACADÉMIQUE</h2>
              <div className="timeline">
                {parcours.map((etape) => (
                  <div key={etape.periode} className="timeline-item">
                    <span className="timeline-dot" aria-hidden="true" />
                    <span className="badge-green">{etape.periode}</span>
                    <h3>{etape.titre}</h3>
                    <p>{etape.details}</p>
                  </div>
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
