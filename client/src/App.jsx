import { useCallback, useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { api } from './lib/api';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import PageTransitionOverlay from './components/PageTransition';

import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import InsightsPage from './pages/InsightsPage';
import ArticleDetailPage from './pages/ArticleDetailPage';
import InternshipPage from './pages/InternshipPage';
import ContactPage from './pages/ContactPage';
import LegalPage from './pages/LegalPage';
import AdminPage from './pages/AdminPage';

gsap.registerPlugin(ScrollTrigger);

function AppShell() {
  const location = useLocation();
  const [settings, setSettings] = useState(null);
  const [practiceAreas, setPracticeAreas] = useState([]);

  const fetchSharedData = useCallback(() => {
    api.getSettings().then(setSettings).catch(() => {});
    api
      .getPracticeAreas()
      .then((res) => setPracticeAreas(res.items || []))
      .catch(() => {});
  }, []);

  useEffect(() => {
    fetchSharedData();
  }, [fetchSharedData]);

  // Lenis Smooth Scrolling integrated with GSAP ScrollTrigger
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const isAdmin = location.pathname.startsWith('/admin');

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0B1F42] overflow-x-hidden">
      <CustomCursor />
      <PageTransitionOverlay routeKey={location.pathname} />
      <Navbar />

      <main className="flex-1">
        <Routes>
          <Route
            path="/"
            element={<HomePage settings={settings} practiceAreas={practiceAreas} />}
          />
          <Route
            path="/about-us"
            element={<AboutPage settings={settings} />}
          />
          <Route path="/law-firm" element={<Navigate to="/about-us/" replace />} />
          <Route path="/practice-areas/*" element={<Navigate to="/" replace />} />
          <Route path="/insights" element={<InsightsPage />} />
          <Route path="/insights/:slug" element={<ArticleDetailPage />} />
          <Route path="/internship" element={<InternshipPage />} />
          <Route
            path="/contact-us"
            element={<ContactPage settings={settings} practiceAreas={practiceAreas} />}
          />
          <Route path="/contact-advocate" element={<Navigate to="/contact-us/" replace />} />
          <Route
            path="/privacy-policy"
            element={<LegalPage type="privacy" settings={settings} />}
          />
          <Route path="/privacy-policy-2" element={<Navigate to="/privacy-policy/" replace />} />
          <Route
            path="/disclaimer"
            element={<LegalPage type="disclaimer" settings={settings} />}
          />
          <Route
            path="/admin"
            element={<AdminPage onRefreshPublicData={fetchSharedData} />}
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      {!isAdmin && <Footer settings={settings} />}
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}
