import { Sparkles } from "lucide-react";
import SkillCategoryCard from "./components/SkillCategoryCard.jsx";
import TechnologyOrbit from "./components/TechnologyOrbit.jsx";
import TechnologyStats from "./components/TechnologyStats.jsx";
import PageContainer from "../../CommenComponets/PageContainer.jsx";
import { technologyCategories } from "../../Datas/skills.js";
import "./TechnologyShowcase.css";

function TechnologyShowcase() {
  return (
    <section id="skills" className="technology-showcase" aria-labelledby="technology-title">
      <div className="technology-showcase-grid" aria-hidden="true" />
      <div className="technology-showcase-glow technology-showcase-glow-left" aria-hidden="true" />
      <div className="technology-showcase-glow technology-showcase-glow-right" aria-hidden="true" />

      <PageContainer fullWidth className="technology-showcase-shell">
        <header className="technology-showcase-heading">
          <p className="technology-showcase-eyebrow"><Sparkles size={14} /> MY SKILLS <Sparkles size={14} /></p>
          <h2 id="technology-title">Technologies <span>I Work With</span></h2>
          <p>
            I love working with modern technologies to build scalable, high-performance
            <br className="technology-heading-break" /> web and mobile applications.
          </p>
        </header>

        <div className="technology-showcase-layout">
          {technologyCategories.map((category, index) => (
            <SkillCategoryCard category={category} index={index} key={category.id} />
          ))}
          <TechnologyOrbit />
        </div>

        <TechnologyStats />
      </PageContainer>
    </section>
  );
}

export default TechnologyShowcase;
