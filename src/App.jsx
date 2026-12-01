import Navbar from "./CommenComponets/Navbar";
import Footer from "./CommenComponets/Footer";
import "./index.css";

import ScrollNavigator from "./CommenComponets/ScrollNavigator";
import Loader from "./CommenComponets/Loader";
import FloatingActions from "./CommenComponets/FloatingActions";
import { useEffect, useLayoutEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Home from "./Components/Home/Home";
import { Route, Routes, useLocation } from "react-router-dom";
import ScrollReveal from "./CommenComponets/ScrollReveal";

function HashSectionScroller() {
  const location = useLocation();

  useEffect(() => {
    const scrollToHash = () => {
      if (!location.hash) {
        window.scrollTo({ top: 0, behavior: "instant" });
        return;
      }

      const id = decodeURIComponent(location.hash.slice(1));
      const target = document.getElementById(id);
      if (!target) return false;

      target.scrollIntoView({ behavior: "smooth", block: "start" });
      return true;
    };

    let attempts = 0;
    let frameId;
    let timeoutId;

    const tryScroll = () => {
      if (scrollToHash()) return;
      if (attempts < 40) {
        attempts += 1;
        timeoutId = window.setTimeout(tryScroll, 50);
      }
    };

    frameId = window.requestAnimationFrame(tryScroll);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(timeoutId);
    };
  }, [location.pathname, location.hash]);

  return null;
}

function ScrollAnimations() {
  const location = useLocation();

  useLayoutEffect(() => {
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      typeof window.IntersectionObserver !== "function"
    ) {
      return;
    }

    const selector = [
      "main h1",
      "main h2",
      "main h3",
      "main h4",
      "main p",
      "main blockquote",
      "main li",
      "main article",
      "main a",
      "main button",
      "main .hero-stat",
      "main .hero-tech-card",
      "main .about-portrait",
      "main .about-portrait-experience",
      "main .skill-track span",
      "main .technology-skill",
      "main .technology-stat",
      "main .technology-orbit",
      "main .skills-panel",
      "main .skill-row",
      "main .contact-detail-card",
      "main .contact-form-panel",
      "main .contact-idea-card",
      "footer h1",
      "footer h2",
      "footer h3",
      "footer h4",
      "footer h5",
      "footer p",
      "footer li",
      "footer a",
      "footer button",
    ].join(", ");
    const targets = Array.from(document.querySelectorAll(selector)).filter(
      (element) =>
        !element.closest(
          ".hero-section, .projects-grid, .projects-filters, .services-grid, .about-principles, .technology-showcase-layout, .experience-timeline"
        )
    );
    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("portfolio-aos-visible");
            currentObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -24px 0px" }
    );

    targets.forEach((target) => {
      target.classList.add("portfolio-aos-target");
    });

    targets.forEach((target) => {
      const siblings = Array.from(target.parentElement.children).filter((sibling) =>
        sibling.classList.contains("portfolio-aos-target")
      );
      const siblingIndex = siblings.indexOf(target);
      const delay = Math.min(Math.max(siblingIndex, 0), 4) * 55;
      target.style.setProperty("--portfolio-aos-delay", `${delay}ms`);
      observer.observe(target);
    });

    document.documentElement.classList.add("portfolio-aos-enabled");

    return () => {
      observer.disconnect();
      document.documentElement.classList.remove("portfolio-aos-enabled");
      targets.forEach((target) => {
        target.classList.remove("portfolio-aos-target", "portfolio-aos-visible");
        target.style.removeProperty("--portfolio-aos-delay");
      });
    };
  }, [location.pathname]);

  return null;
}

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 900);

    return () => window.clearTimeout(timer);
  }, []);

  return (
    <>
      <HashSectionScroller />
      {!loading && <ScrollAnimations />}
      <AnimatePresence mode="wait">
        {loading ? (
          <Loader key="portfolio-loader" />
        ) : (
          <motion.div
            key="portfolio-shell"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="flex flex-col min-h-screen"
          >
            <Navbar />

            <ScrollNavigator />
            <main className="flex-grow relative">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/contact" element={<Home />} />
              </Routes>
            </main>

            <ScrollReveal>
              <Footer />
            </ScrollReveal>

            <FloatingActions />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default App;
