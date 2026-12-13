import { LazyMotion, MotionConfig } from 'motion/react';
import { Footer } from './components/layout/Footer';
import { Header } from './components/layout/Header';
import { ErrorBoundary } from './components/ui/ErrorBoundary';
import { SITE_CONFIG } from './config/site';
import { useSectionInView } from './hooks/useInView';
import { useTheme } from './hooks/useTheme';
import { HomePage } from './pages/HomePage';
import { UnderDevelopment } from './pages/UnderDevelopment';

const loadMotionFeatures = () =>
  import('./utils/motionFeatures').then((module) => module.default);

function PortfolioShell() {
  const { isDark, toggleTheme } = useTheme();
  const isProjectsActive = useSectionInView('projects');

  return (
    <LazyMotion features={loadMotionFeatures} strict>
      <MotionConfig reducedMotion="user">
        <div id="top" className="min-h-screen flex flex-col bg-canvas">
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-xs focus:bg-ink-primary focus:text-ink-inverse type-label"
          >
            Skip to main content
          </a>

          <Header
            isDark={isDark}
            onToggleTheme={toggleTheme}
            isProjectsActive={isProjectsActive}
          />

          <main
            id="main-content"
            tabIndex={-1}
            className="flex-1 w-full outline-none"
          >
            <ErrorBoundary>
              <HomePage />
            </ErrorBoundary>
          </main>

          <Footer />
        </div>
      </MotionConfig>
    </LazyMotion>
  );
}

export function App() {
  if (SITE_CONFIG.underDevelopment) {
    return <UnderDevelopment />;
  }

  return <PortfolioShell />;
}
