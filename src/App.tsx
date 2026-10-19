import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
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
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
    </LanguageProvider>
  );
}
