import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Research from './pages/Research';
import Contact from './pages/Contact';
import ContactModal from './components/ContactModal';
import Loader from './components/Loader';
import ReactPixel from 'react-facebook-pixel'; // ✅ Added
import './App.css';
import './styles/animations.css';

function usePageTracking() {
  const location = useLocation();
  useEffect(() => {
    ReactPixel.pageView();
  }, [location]);
}

function AppWrapper() {
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(true);

  usePageTracking(); 

  useEffect(() => {
    ReactPixel.init('1069564609155027');
    ReactPixel.pageView();
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowModal(true);
    }, 8000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const loaderTimer = setTimeout(() => {
      setLoading(false);
    }, 3000);
    return () => clearTimeout(loaderTimer);
  }, []);

  return (
    <>
      {loading ? (
        <Loader />
      ) : (
        <div className="app">
          <Navbar />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/services" element={<Services />} />
              <Route path="/research" element={<Research />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="*" element={<Home />} />
            </Routes>
          </main>
          <Footer />
          <ContactModal isOpen={showModal} onClose={() => setShowModal(false)} />
        </div>
      )}
    </>
  );
}

function App() {
  return (
    <Router>
      <AppWrapper />
    </Router>
  );
}

export default App;
