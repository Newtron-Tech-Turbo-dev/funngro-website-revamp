import { Navigate, Route, Routes } from 'react-router-dom';
import { LazyMotion, MotionConfig, domAnimation } from 'framer-motion';
import CompanyPage from './pages/CompanyPage.jsx';
import TeenPage from './pages/TeenPage.jsx';
import { ScrollManager } from './components/layout/ScrollManager.jsx';
import { Seo } from './seo/Seo.jsx';

export default function App() {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-sm focus:font-bold focus:text-white focus:shadow-chip"
        >
          Skip to main content
        </a>

        <ScrollManager />
        <Seo />

        <Routes>
          <Route path="/" element={<CompanyPage />} />
          <Route path="/teen" element={<TeenPage />} />
          <Route path="/company" element={<Navigate to="/" replace />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </MotionConfig>
    </LazyMotion>
  );
}
