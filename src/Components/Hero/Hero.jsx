import { ArrowRight, BriefcaseBusiness, Code2, Heart, Mail, Users } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import {
  FaFacebookF,
  FaGithub,
  FaInstagram,
  FaLinkedinIn,
  FaWhatsapp,
} from "react-icons/fa";
import { SiGmail } from "react-icons/si";
import { mobileAppCount, webAppCount } from "../../Datas/projectStats.js";
import { emailComposeUrl, socialUrls } from "../../Datas/contactLinks.js";
import { heroTechnologies } from "../../Datas/HeroSkill.js";

const stats = [
  { value: "2.10", label: "Years Experience", icon: BriefcaseBusiness },
  { value: `${webAppCount} / ${mobileAppCount}`, label: "Web / Mobile Apps", icon: Code2 },
  { value: "10+", label: "Happy Clients", icon: Users },
  { value: "100%", label: "Commitment", icon: Heart },
];

const socialLinks = [
  { label: "LinkedIn", href: socialUrls.linkedin, icon: FaLinkedinIn, accent: "linkedin", external: true },
  { label: "GitHub", href: socialUrls.github, icon: FaGithub, accent: "github", external: true },
  { label: "WhatsApp", href: socialUrls.whatsapp, icon: FaWhatsapp, accent: "whatsapp", external: true },
  { label: "Email", href: emailComposeUrl, icon: SiGmail, accent: "email", external: true },
  { label: "Instagram", href: socialUrls.instagram, icon: FaInstagram, accent: "instagram", external: true },
  { label: "Facebook", href: socialUrls.facebook, icon: FaFacebookF, accent: "facebook", external: true },
];

const heroEase = [0.22, 1, 0.36, 1];

function Hero() {
  const shouldReduceMotion = useReducedMotion();

  const fadeUp = (delay = 0) =>
    shouldReduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.55, delay, ease: heroEase },
        };

  return (
    <section id="home" className="hero-section">
      <div className="hero-grid-pattern" aria-hidden="true" />
      <div className="hero-glow hero-glow-left" aria-hidden="true" />
      <div className="hero-glow hero-glow-right" aria-hidden="true" />

      <div className="page-container hero-content">
        <div className="hero-copy">
          <motion.p className="hero-eyebrow" {...fadeUp(0.05)}>
            <span aria-hidden="true" /> Available for Freelance &amp; Full-time
          </motion.p>
          <motion.p className="hero-name" {...fadeUp(0.12)}>
            Hi, I&apos;m <strong>Dhivakar P</strong>
          </motion.p>
          <motion.h1 {...fadeUp(0.18)}>
            Full Stack <span>Developer</span>
          </motion.h1>
          <motion.p className="hero-description" {...fadeUp(0.26)}>
            Passionate <strong>Full Stack Developer</strong> with 2+ years of
            experience developing responsive web and mobile applications using
            React.js, React Native and JavaScript. Skilled in Node.js, Express.js,
            MySQL, Firebase and REST API integration. Experienced in building
            user-friendly applications, admin dashboards and business management
            systems. Dedicated to writing clean code, solving problems and
            delivering high-quality applications.
          </motion.p>

          <motion.div className="hero-actions" {...fadeUp(0.34)}>
            <motion.a
              href="#projects"
              className="hero-primary-button"
              whileHover={shouldReduceMotion ? undefined : { y: -3, scale: 1.02 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
            >
              <span>View My Work</span>
              <ArrowRight size={19} className="hero-primary-arrow" />
            </motion.a>
            <motion.a
              href="#contact"
              className="hero-secondary-button"
              whileHover={shouldReduceMotion ? undefined : { y: -3, scale: 1.02 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
            >
              <Mail size={18} />
              <span>Contact Me</span>
            </motion.a>
          </motion.div>

          <motion.div className="hero-stats" {...fadeUp(0.42)}>
            {stats.map(({ value, label, icon: Icon }, index) => (
              <motion.div
                className="hero-stat"
                key={label}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.44 + index * 0.06, ease: heroEase }}
                whileHover={shouldReduceMotion ? undefined : { y: -3 }}
              >
                <Icon size={25} aria-hidden="true" />
                <div>
                  <strong>{value}</strong>
                  <span>{label}</span>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div className="hero-socials" {...fadeUp(0.54)}>
            {socialLinks.map(({ label, href, icon: Icon, accent, external }, index) => (
              <motion.a
                key={label}
                className={`is-${accent}`}
                href={href}
                target={external ? "_blank" : undefined}
                rel={external ? "noreferrer" : undefined}
                aria-label={label}
                initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.7 }}
                animate={shouldReduceMotion ? undefined : { opacity: 1, scale: 1 }}
                transition={{ duration: 0.35, delay: 0.56 + index * 0.045, ease: heroEase }}
                whileHover={shouldReduceMotion ? undefined : { y: -4, scale: 1.08 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.94 }}
              >
                <Icon size={20} aria-hidden="true" />
              </motion.a>
            ))}
          </motion.div>
        </div>

        <div className="hero-visual" aria-label="Developer tools and technologies">
          <div className="hero-profile">
            <motion.div
              className="hero-profile-media"
              initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.92 }}
              animate={shouldReduceMotion ? undefined : { opacity: 1, scale: 1 }}
              transition={{ duration: 0.75, delay: 0.15, ease: heroEase }}
            >
              <img className="theme-asset-dark" src="/Images/Dark%20mode.png" alt="Dhivakar P in a tech studio" />
              <img className="theme-asset-light" src="/Images/Light%20Mode.png" alt="Dhivakar P in a tech studio" />
            </motion.div>
          </div>
          <motion.div
            className="hero-profile-caption"
            initial={shouldReduceMotion ? false : { opacity: 0, x: -18, y: 10 }}
            animate={shouldReduceMotion ? undefined : { opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.55, delay: 0.32, ease: heroEase }}
            whileHover={shouldReduceMotion ? undefined : { y: -4, scale: 1.03 }}
          >
            <Code2 size={26} aria-hidden="true" />
            <span>
              <strong>Clean Code</strong>
              <small>Modern Solutions</small>
            </span>
          </motion.div>
          <motion.p
            className="hero-profile-note"
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={shouldReduceMotion ? undefined : { opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.45 }}
          >
            Turning Ideas into
            <br />
            Real Products
          </motion.p>
          {heroTechnologies.map(({ label, icon: Icon, color, className }, index) => (
            <motion.div
              className={`hero-tech-card ${className}`}
              key={label}
              initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.78 }}
              animate={shouldReduceMotion ? undefined : { opacity: 1, scale: 1 }}
              transition={{ duration: 0.45, delay: 0.25 + index * 0.06, ease: heroEase }}
              whileHover={shouldReduceMotion ? undefined : { y: -5, scale: 1.06 }}
            >
              <strong>
                <Icon size={20} style={{ color }} aria-hidden="true" />
              </strong>
              <span>{label}</span>
            </motion.div>
          ))}
          <motion.div
            className="hero-experience-badge"
            initial={shouldReduceMotion ? false : { opacity: 0, x: 18, y: 12 }}
            animate={shouldReduceMotion ? undefined : { opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.55, delay: 0.42, ease: heroEase }}
            whileHover={shouldReduceMotion ? undefined : { y: -4, scale: 1.03 }}
          >
            <span>
              <BriefcaseBusiness size={21} aria-hidden="true" />
            </span>
            <p>
              <strong>2.10 Years</strong>
              <small>of Experience</small>
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
