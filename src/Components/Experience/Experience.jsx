import {
  BriefcaseBusiness,
  CalendarDays,
  MapPin,
} from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import PageContainer from "../../CommenComponets/PageContainer";
import {
  experienceContent,
  experienceHighlights,
  experiences,
  technologyAccents,
} from "../../Datas/experience.js";
import "./Experience.css";

function Experience() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="experience" className="experience-page">
      <div className="experience-glow experience-glow-left" />
      <div className="experience-glow experience-glow-right" />
      <div className="experience-dots experience-dots-top" />
      <div className="experience-dots experience-dots-bottom" />

      <PageContainer fullWidth className="experience-container">
        <header className="experience-heading">
          <span className="experience-eyebrow">
            <BriefcaseBusiness size={15} />
            {experienceContent.eyebrow}
          </span>
          <h1>
            {experienceContent.heading} <span>{experienceContent.headingHighlight}</span>
          </h1>
          <p>{experienceContent.description}</p>
        </header>

        <div className="experience-layout">
          <motion.aside
            className="experience-highlights"
            aria-label="Career highlights"
            initial={shouldReduceMotion ? false : { opacity: 0, x: -24 }}
            whileInView={shouldReduceMotion ? undefined : { opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="experience-years">
              <span className="experience-years-icon">
                <BriefcaseBusiness size={25} />
              </span>
              <div>
                <strong>{experienceContent.years}</strong>
                <span>Years of experience</span>
                <small>{experienceContent.role}</small>
              </div>
            </div>

            <div className="experience-highlight-list">
              {experienceHighlights.map(({ value, label, icon: Icon, accent }) => (
                <div className="experience-highlight" key={label}>
                  <span className={`experience-highlight-icon is-${accent}`}>
                    <Icon size={20} />
                  </span>
                  <span>
                    <strong>{value}</strong>
                    <small>{label}</small>
                  </span>
                </div>
              ))}
            </div>

            <blockquote className="experience-quote">
              <span aria-hidden="true">“</span>
              {experienceContent.quote}
              <i />
            </blockquote>
          </motion.aside>

          <div className="experience-timeline">
            {experiences.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.article
                  className={`experience-card is-${item.accent}`}
                  key={item.title}
                  initial={shouldReduceMotion ? false : { opacity: 0, x: 24 }}
                  whileInView={shouldReduceMotion ? undefined : { opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.18 }}
                  transition={{ duration: 0.5, delay: index * 0.09, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="experience-period">
                    <strong>{item.period.split(" — ")[0]}</strong>
                    <span>{item.period.split(" — ")[1]}</span>
                  </div>
                  <span className="experience-timeline-node" aria-hidden="true" />
                  <div className="experience-card-content">
                    <div className="experience-role-icon" aria-hidden="true">
                      <span>{item.mark}</span>
                      <Icon className="experience-role-icon-small" size={14} />
                    </div>
                    <div className="experience-card-main">
                      <div className="experience-card-topline">
                        <div>
                          <h2>{item.title}</h2>
                          <p className="experience-company">{item.company}</p>
                        </div>
                        <div className="experience-meta">
                          <span><CalendarDays size={14} />{item.date}</span>
                          {item.location && <span><MapPin size={14} />{item.location}</span>}
                        </div>
                      </div>
                      <p className="experience-description">{item.description}</p>
                      {item.technologies.length > 0 && (
                        <ul className="experience-tags" aria-label="Technologies used">
                          {item.technologies.map((technology) => (
                            <li className={`is-${technologyAccents[technology] ?? "slate"}`} key={technology}>
                              {technology}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </PageContainer>
    </section>
  );
}

export default Experience;
