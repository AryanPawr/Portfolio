import { AnimatePresence } from 'framer-motion';
import { Route, Routes, useLocation } from 'react-router-dom';
import Footer from './components/layout/Footer.jsx';
import Navbar from './components/layout/Navbar.jsx';
import ScrollToTop from './components/layout/ScrollToTop.jsx';
import PageTransition from './components/ui/PageTransition.jsx';
import AILab from './pages/AILab.jsx';
import Build from './pages/Build.jsx';
import Contact from './pages/Contact.jsx';
import Feedback from './pages/Feedback.jsx';
import Home from './pages/Home.jsx';
import Ideas from './pages/Ideas.jsx';
import NotFound from './pages/NotFound.jsx';
import Run from './pages/Run.jsx';
import Secure from './pages/Secure.jsx';

export default function App() {
  const location = useLocation();

  return (
    <div className="min-h-screen overflow-x-hidden bg-ink-950 text-white">
      <ScrollToTop />
      <Navbar />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route
            path="/"
            element={
              <PageTransition>
                <Home />
              </PageTransition>
            }
          />
          <Route
            path="/build"
            element={
              <PageTransition>
                <Build />
              </PageTransition>
            }
          />
          <Route
            path="/run"
            element={
              <PageTransition>
                <Run />
              </PageTransition>
            }
          />
          <Route
            path="/secure"
            element={
              <PageTransition>
                <Secure />
              </PageTransition>
            }
          />
          <Route
            path="/ai-lab"
            element={
              <PageTransition>
                <AILab />
              </PageTransition>
            }
          />
          <Route
            path="/ideas"
            element={
              <PageTransition>
                <Ideas />
              </PageTransition>
            }
          />
          <Route
            path="/feedback"
            element={
              <PageTransition>
                <Feedback />
              </PageTransition>
            }
          />
          <Route
            path="/contact"
            element={
              <PageTransition>
                <Contact />
              </PageTransition>
            }
          />
          <Route
            path="*"
            element={
              <PageTransition>
                <NotFound />
              </PageTransition>
            }
          />
        </Routes>
      </AnimatePresence>
      <Footer />
    </div>
  );
}
