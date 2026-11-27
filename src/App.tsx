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

const legacyUsaRedirects: Record<string, string> = Object.fromEntries(
  Object.entries(legacyRedirects).map(([from, to]) => [`/usa${from}`, `/usa${to}`]),
);

/** Mêmes pages pour le Mali et ASED USA ; les contenus viennent du contexte. */
const pageRoutes = [
  { slug: "/", Component: Home },
  { slug: "/notre-association", Component: About },
  { slug: "/notre-vision", Component: Vision },
  { slug: "/notre-mission", Component: Mission },
  { slug: "/notre-equipe", Component: Team },
  { slug: "/projets-et-programmes", Component: Projects },
  { slug: "/partenariats", Component: Partnerships },
  { slug: "/actualites", Component: News },
  { slug: "/galerie", Component: Gallery },
  { slug: "/faire-un-don", Component: Donate },
  { slug: "/parrainer-un-enfant", Component: Sponsor },
  { slug: "/nous-contacter", Component: Contact },
  { slug: "/donation-confirmation", Component: Donor },
  { slug: "/donation-failed", Component: Donor },
  { slug: "/donation-history", Component: Donor },
  { slug: "/donor-dashboard", Component: Donor },
];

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
          {pageRoutes.map(({ slug, Component }) => (
            <Route key={`mali-${slug}`} path={slug} element={<Component />} />
          ))}

          {pageRoutes.map(({ slug, Component }) => {
            const path = slug === "/" ? "/usa" : `/usa${slug}`;
            return <Route key={`usa-${slug}`} path={path} element={<Component />} />;
          })}

          {Object.entries({ ...legacyRedirects, ...legacyUsaRedirects }).map(([from, to]) => (
            <Route key={from} path={from} element={<Navigate to={to} replace />} />
          ))}

          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </LanguageProvider>
  );
}
