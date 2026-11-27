
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';

import Navbar from './components/Navbar';
import AmbientBackground from './components/AmbientBackground';
import ScrollToTop from './components/ScrollToTop';

import Home from './pages/Home';
import About from './pages/About';
import Work from './pages/Work';
import Experience from './pages/Experience';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';

import ONGCDAS from './pages/projects/ONGCDAS';
import ReliableUDP from './pages/projects/ReliableUDP';
import AIGestureStudio from './pages/projects/AIGestureStudio';

import './App.css';

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        className="page-content"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -6 }}
        transition={{ duration: 0.22, ease: 'easeOut' }}
      >
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/work" element={<Work />} />
          <Route path="/experience" element={<Experience />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/work/ongc-das" element={<ONGCDAS />} />
          <Route path="/work/reliable-udp" element={<ReliableUDP />} />
          <Route path="/work/ai-gesture-studio" element={<AIGestureStudio />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <AmbientBackground />
      <Navbar />
      <AnimatedRoutes />
    </BrowserRouter>
  );
}

export default App;
