import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import projects from '../data/projects';

const numero = (i) => String(i + 1).padStart(2, '0');

function Projects() {
  useEffect(() => {
    document.title = '2YLIT — Projets';
  }, []);

  return (
    <div className="container">
      <section className="projects-grid">
        {projects.map((project, index) => (
          <article key={project.slug} className="card-brutal project-card">
            <div className="thumb-frame-lg">
              <img
                src={project.img}
                alt={`Aperçu du projet ${project.title}`}
                className="thumb-img"
                loading="lazy"
              />
            </div>

            <div className="card-info">
              <h2>
                {numero(index)} — {project.title}
              </h2>
              <span className="badge-green">{project.badge}</span>
              <p className="card-desc">{project.desc}</p>
              <Link to={`/projets/${project.slug}`} className="btn-white">
                VOIR →
              </Link>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}

export default Projects;
