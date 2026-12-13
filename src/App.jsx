import { Routes, Route } from 'react-router-dom';
import About from './pages/About';
import Parcours from './pages/Parcours';
import Projects from './pages/Projects';
import ProjetDetail from './pages/ProjetDetail';
import Contact from './pages/Contact';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import GestionDefilement from './components/GestionDefilement';

function App() {
  return (
    <div className="app-shell">
      <GestionDefilement />
      <Navbar />
      <main className="app-main">
        <Routes>
          <Route path="/" element={<About />} />
          <Route path="/a-propos" element={<About />} />
          <Route path="/formation" element={<Parcours />} />
          <Route path="/parcours" element={<Parcours />} />
          <Route path="/projets" element={<Projects />} />
          <Route path="/projets/:slug" element={<ProjetDetail />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<About />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
