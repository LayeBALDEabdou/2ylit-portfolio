import { useEffect } from 'react';

const stackSections = [
  {
    badge: '01 — SYSTÈMES & DEVOPS',
    titre: 'BAS NIVEAU & INFRA',
    tags: ['C', 'GO', 'LINUX', 'EBPF', 'DOCKER', 'GIT', 'CI/CD'],
  },
  {
    badge: '02 — DÉVELOPPEMENT WEB',
    titre: 'FRONTEND & BACKEND',
    tags: [
      'REACT',
      'DJANGO',
      'LARAVEL',
      'JAVASCRIPT',
      'PYTHON',
      'PHP',
      'POSTGRESQL',
      'MYSQL',
      'ORACLE',
    ],
  },
  {
    badge: '03 — MOBILE & DESKTOP',
    titre: 'APPS & OUTILS',
    tags: ['FLUTTER', 'DART', 'ELECTRON', 'JAVA', 'ALPINE.JS', 'TAILWIND CSS'],
  },
];

function Stack() {
  useEffect(() => {
    document.title = '2YLIT — Stack Technique';
  }, []);

  return (
    <div className="container">
      <section className="stack-grid">
        {stackSections.map((section) => (
          <article key={section.badge} className="card-brutal">
            <span className="badge-green">{section.badge}</span>
            <h2 className="card-title-lg" style={{ marginTop: '14px' }}>
              {section.titre}
            </h2>
            <div className="stack-tags">
              {section.tags.map((tag) => (
                <span key={tag} className="stack-tag">
                  {tag}
                </span>
              ))}
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}

export default Stack;
