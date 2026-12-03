import { useState, useEffect, useCallback } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import RealitySection from './components/RealitySection';
import ResetApproach from './components/ResetApproach';
import ProgramOfferings from './components/ProgramOfferings';
import ExperienceSection from './components/ExperienceSection';
import Footer from './components/Footer';
import EnquirePage from './pages/EnquirePage';
import GoogleAuthPage from './pages/GoogleAuthPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import TermsPage from './pages/TermsPage';

function normalizePath(pathname) {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean === '/privacy' || clean === '/privacy-policy') return '/privacy-policy';
  if (clean === '/terms' || clean === '/terms-of-service') return '/terms';
  if (clean === '/google-auth' || clean === '/auth' || clean === '/verification') {
    return '/google-auth';
  }
  if (clean === '/enquire' || clean === '/contact') return '/enquire';
  return '/';
}

export default function App() {
  const [currentPath, setCurrentPath] = useState(() =>
    normalizePath(window.location.pathname)
  );

  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((toPath, hash = '') => {
    const nextPath = normalizePath(toPath);
    const fullUrl = hash ? `${nextPath}${hash}` : nextPath;

    if (window.location.pathname !== nextPath || hash) {
      window.history.pushState({}, '', fullUrl);
    }
    setCurrentPath(nextPath);

    if (hash && nextPath === '/') {
      requestAnimationFrame(() => {
        const el = document.getElementById(hash.slice(1));
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const renderPage = () => {
    if (currentPath === '/privacy-policy') {
      return <PrivacyPolicyPage onNavigate={navigate} />;
    }
    if (currentPath === '/terms') {
      return <TermsPage onNavigate={navigate} />;
    }
    if (currentPath === '/google-auth') {
      return <GoogleAuthPage onNavigate={navigate} />;
    }
    if (currentPath === '/enquire') {
      return <EnquirePage onNavigate={navigate} />;
    }

    return (
      <>
        <Hero />
        <RealitySection />
        <ResetApproach />
        <ProgramOfferings onNavigate={navigate} />
        <ExperienceSection onNavigate={navigate} />
      </>
    );
  };

  return (
    <div id="top" className="min-h-screen flex flex-col bg-white text-[#111827] font-sans">
      <Navbar currentPath={currentPath} onNavigate={navigate} />
      <main key={currentPath} className="flex-1 animate-page-in">
        {renderPage()}
      </main>
      <Footer onNavigate={navigate} />
    </div>
  );
}
