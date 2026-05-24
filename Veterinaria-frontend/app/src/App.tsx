import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Main from './pages/Main';
import Doctores from './pages/Doctores';
import Citas from './pages/Citas';
import Mascotas from './pages/Mascotas';
import SobreNosotros from './pages/SobreNosotros';

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-white">
        <Header />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Main />} />
            <Route path="/doctores" element={<Doctores />} />
            <Route path="/citas" element={<Citas />} />
            <Route path="/mascotas" element={<Mascotas />} />
            <Route path="/sobre-nosotros" element={<SobreNosotros />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
