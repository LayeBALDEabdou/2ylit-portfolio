import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import projects from '../data/projects';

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
        <section className="page-header">
          <div>
            <Link to="/projets" className="back-link">
              ← RETOUR AUX PROJETS
            </Link>
            <h1 className="display-title page-title">404</h1>
            <p className="page-lead">CE PROJET N&apos;EXISTE PAS.</p>
          </div>
        </section>
      </div>
    );
  }

  const precedent = projects[(index - 1 + projects.length) % projects.length];
  const suivant = projects[(index + 1) % projects.length];

  return (
    <div className="container">
      <section className="detail-header">
        <div>
          <Link to="/projets" className="back-link">
            ← RETOUR AUX PROJETS
          </Link>
          <h1 className="display-title page-title">{projet.title}</h1>
          <div className="detail-badges">
            {projet.techs.map((tech) => (
              <span key={tech} className="badge-green badge-pill">
                {tech}
              </span>
            ))}
          </div>
        </div>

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

        <div className="detail-side">
          <article className="card-brutal">
            <h2 className="card-title-lg">APERÇU DU PROJET</h2>
            <p className="detail-overview-text">{projet.details}</p>
          </article>

          {projet.highlights && projet.highlights.length > 0 && (
            <article className="card-brutal">
              <h2 className="card-title-lg">POINTS CLÉS</h2>
              <div className="metrics-grid">
                {projet.highlights.map((item) => (
                  <div key={item.label}>
                    <div className="metric-value">{item.value}</div>
                    <div className="metric-label">{item.label}</div>
                  </div>
                ))}
              </div>
            </article>
          )}
        </div>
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
