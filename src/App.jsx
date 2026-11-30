import Navbar from "./CommenComponets/Navbar";
import Footer from "./CommenComponets/Footer";
import "./index.css";

import ScrollNavigator from "./CommenComponets/ScrollNavigator";
import Loader from "./CommenComponets/Loader";
import FloatingActions from "./CommenComponets/FloatingActions";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Home from "./Components/Home/Home";
import { Route, Routes, useLocation } from "react-router-dom";

function HashSectionScroller() {
  const location = useLocation();

  useEffect(() => {
    const navbarOffset = () =>
      document.querySelector(".portfolio-navbar")?.getBoundingClientRect().height ?? 0;

    const scrollToHash = () => {
      if (!location.hash) {
        window.scrollTo({ top: 0, behavior: "instant" });
        return;
      }

      const id = decodeURIComponent(location.hash.slice(1));
      const target = document.getElementById(id);
      if (!target) return false;

      const targetTop =
        target.getBoundingClientRect().top + window.scrollY - navbarOffset();
      window.scrollTo({
        top: Math.max(0, targetTop),
        behavior: "smooth",
      });
      return true;
    };

    let attempts = 0;
    let frameId;
    let timeoutId;

    const tryScroll = () => {
      if (scrollToHash()) {
        timeoutId = window.setTimeout(scrollToHash, 150);
        return;
      }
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

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 900);

    return () => window.clearTimeout(timer);
  }, []);

  if (loading) {
    return <Loader />;
  }

  return (
    <>
      <HashSectionScroller />
      <AnimatePresence>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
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

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1, ease: "easeOut" }}
          >
            <Footer />
          </motion.div>

          <FloatingActions />
        </motion.div>
      </AnimatePresence>
    </>
  );
}

export default App;
