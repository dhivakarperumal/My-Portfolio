import { ArrowRight, BriefcaseBusiness, Code2, Heart, Mail, Users } from "lucide-react";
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

function Hero() {
  return (
    <section className="hero-section">
      <div className="hero-grid-pattern" aria-hidden="true" />
      <div className="hero-glow hero-glow-left" aria-hidden="true" />
      <div className="hero-glow hero-glow-right" aria-hidden="true" />

      <div className="page-container hero-content">
        <div className="hero-copy">
          <p className="hero-eyebrow"><span aria-hidden="true" /> Available for Freelance &amp; Full-time</p>
          <p className="hero-name">Hi, I&apos;m <strong>Dhivakar P</strong></p>
          <h1>Full Stack <span>Developer</span></h1>
          <p className="hero-description">
            Passionate <strong>Full Stack Developer</strong> with 2+ years of
            experience developing responsive web and mobile applications using
            React.js, React Native and JavaScript. Skilled in Node.js, Express.js,
            MySQL, Firebase and REST API integration. Experienced in building
            user-friendly applications, admin dashboards and business management
            systems. Dedicated to writing clean code, solving problems and
            delivering high-quality applications.
          </p>

          <div className="hero-actions">
            <a href="#projects" className="hero-primary-button">
              <span>View My Work</span><ArrowRight size={19} />
            </a>
            <a href="#contact" className="hero-secondary-button">
              <Mail size={18} /><span>Contact Me</span>
            </a>
          </div>

          <div className="hero-stats">
            {stats.map(({ value, label, icon: Icon }) => (
              <div className="hero-stat" key={label}>
                <Icon size={25} aria-hidden="true" />
                <div><strong>{value}</strong><span>{label}</span></div>
              </div>
            ))}
          </div>

          <div className="hero-socials">
            {socialLinks.map(({ label, href, icon: Icon, accent, external }) => (
              <a
                key={label}
                className={`is-${accent}`}
                href={href}
                target={external ? "_blank" : undefined}
                rel={external ? "noreferrer" : undefined}
                aria-label={label}
              >
                <Icon size={20} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        <div className="hero-visual" aria-label="Developer tools and technologies">
          <div className="hero-profile">
            <img className="theme-asset-dark" src="/Images/Dark%20mode.png" alt="Dhivakar P in a tech studio" />
            <img className="theme-asset-light" src="/Images/Light%20Mode.png" alt="Dhivakar P in a tech studio" />
          </div>
          <div className="hero-profile-caption">
            <Code2 size={26} aria-hidden="true" />
            <span><strong>Clean Code</strong><small>Modern Solutions</small></span>
          </div>
          <p className="hero-profile-note">Turning Ideas into<br />Real Products</p>
          {heroTechnologies.map(({ label, icon: Icon, color, className }) => (
            <div className={`hero-tech-card ${className}`} key={label}>
              <strong><Icon size={20} style={{ color }} aria-hidden="true" /></strong>
              <span>{label}</span>
            </div>
          ))}
          <div className="hero-experience-badge">
            <span><BriefcaseBusiness size={21} aria-hidden="true" /></span>
            <p><strong>2.10 Years</strong><small>of Experience</small></p>
          </div>
        </div>
      </div>

    </section>
  );
}

export default Hero;