import React, { Suspense, lazy } from 'react';
import { Toaster } from 'sonner';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import LoadingFallback from './components/LoadingFallback';
import { useLanguage } from './hooks/useLanguage';
import { translations } from './constants/translations';

// Lazy load components that are not immediately visible
const Features = lazy(() => import('./components/Features'));
const Background = lazy(() => import('./components/Background'));
const Demo = lazy(() => import('./components/Demo'));
const Footer = lazy(() => import('./components/Footer'));

function App() {
  const { currentLang, toggleLanguage } = useLanguage();
  const t = translations[currentLang];

  return (
    <div className="min-h-screen bg-gray-950 text-white overflow-hidden">
      <Toaster position="top-right" theme="dark" />
      <Navbar currentLang={currentLang} onToggleLanguage={toggleLanguage} t={t} />
      <Hero t={t} />

      <Suspense fallback={<LoadingFallback />}>
        <Features t={t} />
      </Suspense>

      <Suspense fallback={<LoadingFallback />}>
        <Background t={t} />
      </Suspense>

      <Suspense fallback={<LoadingFallback />}>
        <Demo t={t} />
      </Suspense>

      <Suspense fallback={<LoadingFallback />}>
        <Footer />
      </Suspense>
    </div>
  );
}

export default App;