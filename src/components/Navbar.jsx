import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const isAboutActive = pathname === '/' || pathname === '/a-propos';

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="brand-logo" aria-label="2YLIT">
          2YLIT
        </Link>

        <button
          type="button"
          className="nav-toggle"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? 'FERMER' : 'MENU'}
        </button>

        <nav aria-label="Navigation principale">
          <ul className={`nav-links${menuOpen ? ' open' : ''}`}>
            <li>
              <Link to="/" className={isAboutActive ? 'active' : undefined}>
                À PROPOS
              </Link>
            </li>
            <li>
              <NavLink
                to="/formation"
                className={({ isActive }) => (isActive ? 'active' : undefined)}
              >
                FORMATION
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/projets"
                className={({ isActive }) => (isActive ? 'active' : undefined)}
              >
                PROJETS
              </NavLink>
            </li>
          </ul>
        </nav>

        <Link to="/contact" className="btn-pill">
          CONTACT
        </Link>
      </div>
    </header>
  );
}

export default Navbar;
