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
          <Link
            key={project.slug}
            to={`/projets/${project.slug}`}
            className="card-brutal project-card"
          >
            <div className="project-thumb">
              <img
                src={project.img}
                alt={`Aperçu du projet ${project.title}`}
                className="thumb-img"
                loading="lazy"
              />
              <span className="project-num">{numero(index)}</span>
            </div>

            <div className="project-body">
              <div className="project-head">
                <h2>{project.title}</h2>
                <span className="project-arrow" aria-hidden="true">
                  →
                </span>
              </div>
              <p className="project-desc">{project.desc}</p>
              <span className="badge-green">{project.badge}</span>
            </div>
          </Link>
        ))}
      </section>
    </div>
  );
}

export default Projects;
