import { Code2, Layers3, UsersRound, Zap } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { mobileAppCount, webAppCount } from "../../../Datas/projectStats.js";

const stats = [
  { value: "20+", label: "Technologies", icon: Code2, accent: "#f97316" },
  { value: `${webAppCount} / ${mobileAppCount}`, label: "Web / Mobile Apps", icon: Layers3, accent: "#c026d3" },
  { value: "2.10", label: "Years Experience", icon: UsersRound, accent: "#f43f5e" },
  { value: "Always", label: "Learning New Technologies", icon: Zap, accent: "#22c55e" },
];

function TechnologyStats() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      className="technology-stats"
      aria-label="Experience and learning stats"
      initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
      whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      {stats.map(({ value, label, icon: Icon, accent }, index) => (
        <motion.div
          className="technology-stat"
          key={label}
          style={{ "--stat-accent": accent }}
          initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, delay: 0.08 + index * 0.07, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="technology-stat-icon"><Icon size={29} fill="currentColor" /></span>
          <span className="technology-stat-copy"><strong>{value}</strong><small>{label}</small></span>
        </motion.div>
      ))}
    </motion.div>
  );
}

export default TechnologyStats;
