import { useEffect, useState } from 'react';
import Navbar from './components/Navbar.jsx';
import ScrollProgress from './components/ScrollProgress.jsx';
import { RouteMarquee } from './components/MotionPrimitives.jsx';
import HelpTopicsModal from './components/HelpTopicsModal.jsx';
import Toast from './components/Toast.jsx';
import HeroSection from './sections/HeroSection.jsx';
import FeaturesSection from './sections/FeaturesSection.jsx';
import AppleShowcaseSection from './sections/AppleShowcaseSection.jsx';
import AppScreenshotsSection from './sections/AppScreenshotsSection.jsx';
import HowItWorksSection from './sections/HowItWorksSection.jsx';
import DownloadSection from './sections/DownloadSection.jsx';
import HelpFeedbackSection from './sections/HelpFeedbackSection.jsx';
import FooterSection from './sections/FooterSection.jsx';
import { APP_CONFIG } from './config.js';

export default function App() {
  const [helpOpen, setHelpOpen] = useState(false);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 4200);
    return () => clearTimeout(t);
  }, [toast]);

  const showToast = (title, body) => setToast({ title, body });

  const handlePlayStore = () => {
    if (APP_CONFIG.playStoreUrl) {
      window.open(APP_CONFIG.playStoreUrl, '_blank', 'noopener,noreferrer');
      return;
    }
    showToast(
      'Google Play listing coming soon',
      'The Android preview APK is available for direct testing first.'
    );
  };

  return (
    <div id="top" style={{ minHeight: '100vh', background: 'var(--bg)', position: 'relative' }}>
      <ScrollProgress />
      <Navbar />

      <main>
        <HeroSection onPlayStore={handlePlayStore} />
        <RouteMarquee />
        <FeaturesSection />
        <AppleShowcaseSection />
        <AppScreenshotsSection />
        <HowItWorksSection />
        <DownloadSection onPlayStore={handlePlayStore} />
        <HelpFeedbackSection onOpenHelp={() => setHelpOpen(true)} />
      </main>

      <FooterSection />
      <HelpTopicsModal open={helpOpen} onClose={() => setHelpOpen(false)} />
      <Toast toast={toast} />
    </div>
  );
}
