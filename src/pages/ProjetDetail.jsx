import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import projects from '../data/projects';

const numero = (i) => String(i + 1).padStart(2, '0');

function ProjetDetail() {
  const { slug } = useParams();
  const index = projects.findIndex((p) => p.slug === slug);
  const projet = projects[index];

  useEffect(() => {
    document.title = projet
      ? `2YLIT — ${projet.title}`
      : '2YLIT — Projet introuvable';
  }, [projet]);

  if (!projet) {
    return (
      <div className="container">
        <section className="detail-topbar">
          <Link to="/projets" className="back-link">
            ← RETOUR AUX PROJETS
          </Link>
        </section>
        <article className="card-brutal" style={{ marginBottom: '68px' }}>
          <h1 className="card-title-lg">PROJET INTROUVABLE</h1>
          <p className="detail-description">
            Ce projet n&apos;existe pas ou a été déplacé.
          </p>
        </article>
      </div>
    );
  }

  const precedent = projects[(index - 1 + projects.length) % projects.length];
  const suivant = projects[(index + 1) % projects.length];

  return (
    <div className="container">
      <section className="detail-topbar">
        <Link to="/projets" className="back-link" style={{ marginBottom: 0 }}>
          ← RETOUR AUX PROJETS
        </Link>

        <div className="detail-actions">
          {projet.live && (
            <a
              href={projet.live}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-brutal"
            >
              VOIR LA DÉMO ↗
            </a>
          )}
          {projet.github && (
            <a
              href={projet.github}
              target="_blank"
              rel="noopener noreferrer"
              className={projet.live ? 'btn-outline' : 'btn-brutal'}
            >
              CODE GITHUB ↗
            </a>
          )}
        </div>
      </section>

      <section className="detail-grid">
        <div className="detail-preview">
          <img
            src={projet.img}
            alt={`Aperçu du projet ${projet.title}`}
            className="detail-preview-img"
            fetchPriority="high"
          />
        </div>

        <article className="card-brutal detail-card">
          <div className="detail-card-head">
            <span className="detail-index">
              PROJET {numero(index)} / {numero(projects.length - 1)}
            </span>
            <h1 className="detail-card-title">{projet.title}</h1>
            <div className="detail-badges">
              {projet.techs.map((tech) => (
                <span key={tech} className="badge-green badge-pill">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <p className="detail-description">{projet.details}</p>

          {projet.features && projet.features.length > 0 && (
            <div className="detail-features-block">
              <h2 className="detail-subhead">FONCTIONNALITÉS CLÉS</h2>
              <ul className="detail-features">
                {projet.features.map((feat) => (
                  <li key={feat}>{feat}</li>
                ))}
              </ul>
            </div>
          )}
        </article>
      </section>

      <nav aria-label="Autres projets" className="detail-nav">
        <Link to={`/projets/${precedent.slug}`} className="btn-outline">
          ← {precedent.title}
        </Link>
        <Link to={`/projets/${suivant.slug}`} className="btn-outline">
          {suivant.title} →
        </Link>
      </nav>
    </div>
  );
}

export default ProjetDetail;
