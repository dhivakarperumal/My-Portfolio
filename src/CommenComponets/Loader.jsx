import { motion, useReducedMotion } from "framer-motion";
import logo from "../../public/Images/logo.png";

function Loader() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      className="portfolio-loader"
      role="status"
      aria-live="polite"
      initial={{ opacity: 1 }}
      exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 1.025 }}
      transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="portfolio-loader-grid" aria-hidden="true" />
      <div className="portfolio-loader-glow" aria-hidden="true" />

      <motion.div
        className="portfolio-loader-content"
        initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.94 }}
        animate={shouldReduceMotion ? undefined : { opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="portfolio-loader-mark">
          <svg
            className="portfolio-loader-svg"
            viewBox="0 0 140 140"
            fill="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="loader-ring-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ffae00" />
                <stop offset="52%" stopColor="#f97316" />
                <stop offset="100%" stopColor="#d946ef" />
              </linearGradient>
            </defs>
            <circle
              cx="70"
              cy="70"
              r="62"
              stroke="rgba(148, 163, 184, 0.14)"
              strokeWidth="2.5"
            />
            <circle
              className="portfolio-loader-arc"
              cx="70"
              cy="70"
              r="62"
              stroke="url(#loader-ring-gradient)"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeDasharray="135 260"
            />
          </svg>
          <span className="portfolio-loader-halo" aria-hidden="true" />
          <img src={logo} alt="" />
        </div>

        <div className="portfolio-loader-copy">
          <strong>
            DHIVAKAR <span>P</span>
          </strong>
          <small>FULL STACK DEVELOPER</small>
        </div>

        <div className="portfolio-loader-bar" aria-hidden="true">
          <motion.span
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          />
        </div>
        <span className="sr-only">Loading portfolio</span>
      </motion.div>
    </motion.div>
  );
}

export default Loader;
