import { useEffect } from 'react';
import logoUidt from '../assets/logo-uidt.webp';
import graduationCap from '../assets/graduation.webp';

const parcoursAcademique = [
  {
    periode: '2026 — EN COURS',
    titre: 'MASTER INFORMATIQUE — GÉNIE LOGICIEL',
    ecole: 'Université Iba Der Thiam de Thiès',
    logo: logoUidt,
    details:
      "Formation orientée ingénierie logicielle et conception de systèmes complexes. J'y approfondis l'architecture des logiciels, le cloud et la virtualisation, les applications distribuées multi-tiers ainsi que l'administration systèmes, réseaux et bases de données. Le cursus intègre également la sécurité et la qualité logicielle, la fouille de données, l'intelligence artificielle et la gestion de projets informatiques.",
  },
  {
    periode: '2022 — 2026',
    titre: 'LICENCE INFORMATIQUE — GÉNIE LOGICIEL',
    ecole: 'Université Iba Der Thiam de Thiès',
    logo: logoUidt,
    details:
      "Parcours complet couvrant d'abord les fondamentaux de l'informatique : algorithmique, structures de données, architecture des ordinateurs, systèmes d'exploitation et réseaux. Il se spécialise ensuite en génie logiciel à travers la programmation orientée objet et fonctionnelle, la conception de systèmes d'information, les bases de données avancées et le développement d'applications web, mobiles et distribuées, validé par un projet opérationnel.",
  },
];

function Parcours() {
  useEffect(() => {
    document.title = '2YLIT — Formation';
  }, []);

  return (
    <div className="parcours-screen">
      <div className="container">
        <section className="parcours-grid">
          <div className="parcours-visual" onContextMenu={(e) => e.preventDefault()}>
            <img
              src={graduationCap}
              alt="Chapeau de diplômé"
              className="parcours-cap"
              fetchPriority="high"
              draggable="false"
            />
          </div>

          <article className="card-brutal">
            <h1 className="card-title-lg">PARCOURS ACADÉMIQUE</h1>

            <div className="timeline">
              {parcoursAcademique.map((etape) => (
                <div key={etape.periode} className="timeline-item">
                  <span className="timeline-dot" aria-hidden="true" />
                  <div className="timeline-item-row">
                    <div className="timeline-item-body">
                      <span className="badge-green">{etape.periode}</span>
                      <h3>{etape.titre}</h3>
                      <p className="timeline-school">{etape.ecole}</p>
                      <p className="timeline-desc">{etape.details}</p>
                    </div>
                    {etape.logo && (
                      <div className="timeline-logo-badge">
                        <img
                          src={etape.logo}
                          alt={`Logo ${etape.ecole}`}
                          className="parcours-logo-img"
                        />
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </article>
        </section>
      </div>
    </div>
  );
}

export default Parcours;
