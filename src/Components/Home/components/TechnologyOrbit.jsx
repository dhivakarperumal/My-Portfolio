import { Cloud, Code2, LaptopMinimal, Server, Settings } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

function TechnologyOrbit() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      className="technology-orbit"
      aria-label="Full Stack Developer"
      initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.88 }}
      whileInView={shouldReduceMotion ? undefined : { opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="technology-orbit-ring technology-orbit-ring-outer" />
      <div className="technology-orbit-ring technology-orbit-ring-inner" />
      <span className="technology-orbit-dot technology-orbit-dot-top" />
      <span className="technology-orbit-dot technology-orbit-dot-right" />
      <span className="technology-orbit-dot technology-orbit-dot-bottom" />
      <span className="technology-orbit-dot technology-orbit-dot-left" />

      <span className="technology-orbit-bubble technology-orbit-bubble-laptop"><LaptopMinimal size={28} /></span>
      <span className="technology-orbit-bubble technology-orbit-bubble-server"><Server size={25} /></span>
      <span className="technology-orbit-bubble technology-orbit-bubble-cloud"><Cloud size={27} /></span>
      <span className="technology-orbit-bubble technology-orbit-bubble-settings"><Settings size={27} /></span>

      <motion.div
        className="technology-orbit-core"
        whileHover={shouldReduceMotion ? undefined : { scale: 1.05 }}
        transition={{ type: "spring", stiffness: 260, damping: 18 }}
      >
        <img
          className="technology-orbit-portrait theme-asset-dark"
          src="/Images/Dark%20mode.png"
          alt=""
          aria-hidden="true"
        />
        <img
          className="technology-orbit-portrait theme-asset-light"
          src="/Images/Light%20Mode.png"
          alt=""
          aria-hidden="true"
        />
        <strong>Full Stack<br />Developer</strong>
        <Code2 size={29} />
      </motion.div>
    </motion.div>
  );
}

export default TechnologyOrbit;
