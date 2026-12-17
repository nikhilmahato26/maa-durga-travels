import { useEffect } from 'react';
import { Route, Routes, useLocation, useParams } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FloatingButtons from './components/FloatingButtons';
import HomePage from './pages/HomePage';
import CityServicePage from './pages/CityServicePage';
import { getSeoPageBySlug } from './data/seoPages';

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.querySelector(hash);
      if (target) {
        const navHeight = 80;
        const top = target.getBoundingClientRect().top + window.scrollY - navHeight;
        window.scrollTo({ top, behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return null;
}

function CityRouteHandler() {
  const { slug = '' } = useParams();
  const page = getSeoPageBySlug(slug);

  if (!page) {
    return <HomePage />;
  }

  return <CityServicePage page={page} />;
}

export default function App() {
  return (
    <div className="min-h-screen bg-brand-bg text-brand-text font-body antialiased flex flex-col justify-between selection:bg-secondary selection:text-white pb-14 sm:pb-0">
      <ScrollManager />

      {/* Sticky Header */}
      <Navbar />

      {/* Route Views */}
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/:slug" element={<CityRouteHandler />} />
      </Routes>

      {/* Footer Details */}
      <Footer />

      {/* Bottom Sticky bar for Mobile and pulsing bubble for Desktop */}
      <FloatingButtons />
    </div>
  );
}
