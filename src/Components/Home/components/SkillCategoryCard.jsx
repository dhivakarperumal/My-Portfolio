import { Cloud, LaptopMinimal, Server, Settings } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

const categoryIcons = {
  laptop: LaptopMinimal,
  server: Server,
  cloud: Cloud,
  settings: Settings,
};

function SkillCategoryCard({ category, index = 0 }) {
  const { id, number, title, highlight, description, more, accent, icon, skills } = category;
  const CategoryIcon = categoryIcons[icon];
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.article
      className={`technology-category technology-category-${id}`}
      style={{ "--category-accent": accent }}
      initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
    >
      <header className="technology-category-header">
        <span className="technology-category-number">{number}</span>
        <div className="technology-category-copy">
          <h3>{title} <span>{highlight}</span></h3>
          <p>{description}</p>
        </div>
        <span className="technology-category-more">{more}</span>
      </header>

      <div className="technology-category-skills">
        {skills.map(({ name, icon: Icon, color }, skillIndex) => {
          const isNeutralIcon = color === "#f8fafc";

          return (
            <motion.div
              className="technology-skill"
              key={name}
              initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.82 }}
              whileInView={shouldReduceMotion ? undefined : { opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: 0.1 + skillIndex * 0.035, ease: [0.22, 1, 0.36, 1] }}
              whileHover={shouldReduceMotion ? undefined : { y: -4, scale: 1.06 }}
            >
              <span className={`technology-skill-icon${isNeutralIcon ? " is-neutral" : ""}`}>
                <Icon size={34} color={isNeutralIcon ? undefined : color} aria-hidden="true" />
              </span>
              <span className="technology-skill-name">{name}</span>
            </motion.div>
          );
        })}
      </div>

      <span className="technology-category-symbol" aria-hidden="true">
        <CategoryIcon size={16} />
      </span>
    </motion.article>
  );
}

export default SkillCategoryCard;
