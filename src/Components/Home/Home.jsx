import Hero from "../Hero/Hero.jsx";
import AboutFeatureSection from "../About/AboutFeatureSection.jsx";
import Experience from "../Experience/Experience.jsx";
import ServicesSection from "./ServicesSection.jsx";
import ProjectsSection from "./ProjectsSection.jsx";
import TechnologyShowcase from "./TechnologyShowcase.jsx";
import ContactSection from "./ContactSection.jsx";
import ScrollReveal from "../../CommenComponets/ScrollReveal.jsx";

function Home() {
  return (
    <>
      <ScrollReveal>
        <div id="home">
          <Hero />
        </div>
      </ScrollReveal>
      <ScrollReveal><AboutFeatureSection /></ScrollReveal>
      <ScrollReveal><TechnologyShowcase /></ScrollReveal>
      <ScrollReveal><Experience /></ScrollReveal>
      <ScrollReveal><ProjectsSection /></ScrollReveal>
      <ScrollReveal><ServicesSection /></ScrollReveal>
      <ScrollReveal><ContactSection /></ScrollReveal>
    </>
  );
}

export default Home;