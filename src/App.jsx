import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import AmbientBackground from './components/AmbientBackground';

import Home from './pages/Home';
import About from './pages/About';
import Work from './pages/Work';
import Experience from './pages/Experience';
import Contact from './pages/Contact';
import ONGCDAS from './pages/projects/ONGCDAS';
import ReliableUDP from './pages/projects/ReliableUDP';
import AIGestureStudio from './pages/projects/AIGestureStudio';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <AmbientBackground />

      <Navbar />

      <div className="page-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/work" element={<Work />} />
          <Route path="/experience" element={<Experience />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/work/ongc-das" element={<ONGCDAS />} />
          <Route path="/work/reliable-udp" element={<ReliableUDP />} />
          <Route path="/work/ai-gesture-studio" element={<AIGestureStudio />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;