import { lazy, Suspense } from 'react';
import { Link, Route, Routes } from 'react-router';
import Header from './components/Header';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import HomePage from './pages/HomePage';
import NotFoundPage from './pages/NotFoundPage';
import { useFavorites } from './context/FavoritesContext';

const CommunitiesPage = lazy(() => import('./pages/CommunitiesPage.jsx'));
const CommunityDetailsPage = lazy(() => import('./pages/CommunityDetailsPage.jsx'));
const HomesPage = lazy(() => import('./pages/HomesPage.jsx'));
const HomeDetailsPage = lazy(() => import('./pages/HomeDetailsPage.jsx'));
const FavoritesPage = lazy(() => import('./pages/FavoritesPage.jsx'));
const ScheduleTourPage = lazy(() => import('./pages/ScheduleTourPage.jsx'));
const ComparePage = lazy(() => import('./pages/ComparePage.jsx'));
const DesignPage = lazy(() => import('./pages/DesignPage.jsx'));
const informationPage = name => lazy(async () => ({ default: (await import('./pages/InformationPages.jsx'))[name] }));
const AboutPage = informationPage('AboutPage');
const ContactPage = informationPage('ContactPage');
const FinancingPage = informationPage('FinancingPage');
const InventoryPage = informationPage('InventoryPage');
const PrivacyPage = informationPage('PrivacyPage');
const ProcessPage = informationPage('ProcessPage');

export default function App() {
  const { compareIds } = useFavorites();
  return (
    <div className="site-shell">
      <Header />
      <main id="main" tabIndex="-1">
        <Suspense fallback={<div className="container route-loading"><p role="status">Loading page…</p></div>}>
          <ScrollToTop />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/communities" element={<CommunitiesPage />} />
            <Route path="/communities/:communitySlug" element={<CommunityDetailsPage />} />
            <Route path="/homes" element={<HomesPage />} />
            <Route path="/homes/:homeSlug" element={<HomeDetailsPage />} />
            <Route path="/favorites" element={<FavoritesPage />} />
            <Route path="/schedule-tour" element={<ScheduleTourPage />} />
            <Route path="/quick-move-in" element={<InventoryPage />} />
            <Route path="/design" element={<DesignPage />} />
            <Route path="/compare" element={<ComparePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/financing" element={<FinancingPage />} />
            <Route path="/home-buying-process" element={<ProcessPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/privacy" element={<PrivacyPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </main>
      {compareIds.length > 0 && <div className="compare-dock"><Link className="button" to="/compare">Compare Homes ({compareIds.length}/3)</Link></div>}
      <Footer />
    </div>
  );
}
