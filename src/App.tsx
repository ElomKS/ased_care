import { useEffect } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Seo from "./components/Seo";
import { LanguageProvider } from "./i18n/LanguageContext";
import Home from "./pages/Home";
import About from "./pages/About";
import Vision from "./pages/Vision";
import Mission from "./pages/Mission";
import Team from "./pages/Team";
import Projects from "./pages/Projects";
import Partnerships from "./pages/Partnerships";
import News from "./pages/News";
import Gallery from "./pages/Gallery";
import Donate from "./pages/Donate";
import Sponsor from "./pages/Sponsor";
import Contact from "./pages/Contact";
import Donor from "./pages/Donor";
import NotFound from "./pages/NotFound";

/** Anciennes URL du site WordPress conservées pour ne pas perdre les visiteurs. */
const legacyRedirects: Record<string, string> = {
  "/donner": "/faire-un-don",
  "/qui-sommes-nous": "/notre-association",
  "/realisations": "/galerie",
  "/don": "/faire-un-don",
};

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <LanguageProvider>
      <Seo />
      <ScrollToTop />
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/notre-association" element={<About />} />
          <Route path="/notre-vision" element={<Vision />} />
          <Route path="/notre-mission" element={<Mission />} />
          <Route path="/notre-equipe" element={<Team />} />
          <Route path="/projets-et-programmes" element={<Projects />} />
          <Route path="/partenariats" element={<Partnerships />} />
          <Route path="/actualites" element={<News />} />
          <Route path="/galerie" element={<Gallery />} />
          <Route path="/faire-un-don" element={<Donate />} />
          <Route path="/parrainer-un-enfant" element={<Sponsor />} />
          <Route path="/nous-contacter" element={<Contact />} />

          {/* Pages système héritées de GiveWP */}
          <Route path="/donation-confirmation" element={<Donor />} />
          <Route path="/donation-failed" element={<Donor />} />
          <Route path="/donation-history" element={<Donor />} />
          <Route path="/donor-dashboard" element={<Donor />} />

          {Object.entries(legacyRedirects).map(([from, to]) => (
            <Route key={from} path={from} element={<Navigate to={to} replace />} />
          ))}

          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </LanguageProvider>
  );
}
