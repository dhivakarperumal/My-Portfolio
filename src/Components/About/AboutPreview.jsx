import { useState } from "react";
import { ArrowRight, CheckCircle2, Download, Mail, MapPin, Phone, GraduationCap, Cake, MessageCircle } from "lucide-react";
import resumePdf from "../../Datas/DHIVAKAR P.pdf";
import logo from "../../../public/Images/photo.jpg";
import PageContainer from "../../CommenComponets/PageContainer";
import {
  contactAddress,
  emailComposeUrl,
  phoneCallUrl,
  phoneDisplayNumber,
  socialUrls,
  whatsappUrl,
} from "../../Datas/contactLinks.js";

const personalDetails = [
  { label: "Birthday", value: "30 May 2000", icon: Cake },
  { label: "Address", value: contactAddress, icon: MapPin },
  { label: "Study", value: "K.S.R College of Engineering (Autonomous)", icon: GraduationCap },
  { label: "Study Period", value: "2021 — 2023", icon: GraduationCap },
  { label: "Location", value: "Tiruchengode, Tamil Nadu", icon: MapPin },
  { label: "Age", value: "24 Years", icon: Cake },
  { label: "Degree", value: "MCA", icon: GraduationCap },
  { label: "GPA", value: "8.19", icon: GraduationCap },
  { label: "Undergraduate Degree", value: "B.Sc Mathematics", icon: GraduationCap },
  { label: "Undergraduate College", value: "Mazharul Uloom College", icon: GraduationCap },
  { label: "Undergraduate Period", value: "2018 — 2021", icon: GraduationCap },
  { label: "Undergraduate Location", value: "Ambur, Tamil Nadu", icon: MapPin },
  { label: "Undergraduate GPA", value: "7.4", icon: GraduationCap },
  { label: "Phone", value: phoneDisplayNumber, icon: Phone },
];

function AboutPreview() {
  const [contactOpen, setContactOpen] = useState(false);

  return (
    <section className="about-preview-section">
      <div className="about-preview-grid" />
      <div className="about-preview-glow about-preview-glow-left" />
      <div className="about-preview-glow about-preview-glow-right" />
      <PageContainer className="about-preview-content">
        <div className="about-preview-visual">
          <div className="about-preview-orbit" />
          <div className="about-preview-orbit about-preview-orbit-inner" />
          <button
            type="button"
            className="about-preview-card"
            onClick={() => setContactOpen((open) => !open)}
            aria-expanded={contactOpen}
            aria-controls="profile-contact-menu"
            aria-label="Show contact details"
          >
            <img src={logo} alt="Dhivakar P" />
          </button>
          {contactOpen && (
            <div id="profile-contact-menu" className="about-profile-contact-menu">
              <strong>Let&apos;s connect</strong>
              <a href={phoneCallUrl}><Phone size={15} /> {phoneDisplayNumber}</a>
              <a href={emailComposeUrl} target="_blank" rel="noreferrer"><Mail size={15} /> dhivakarp305@gmail.com</a>
              <a href={whatsappUrl("Hello there!")} target="_blank" rel="noreferrer">
                <MessageCircle size={15} /> Chat With Us
              </a>
            </div>
          )}
          <span className="about-preview-badge"><strong>2.10</strong> Years Experience</span>
          <a href={resumePdf} download="DHIVAKAR P.pdf" className="about-preview-cv-button">
            <Download size={18} /> Download CV
          </a>
        </div>

        <div className="about-preview-copy">
          <p className="about-eyebrow">ABOUT ME</p>
          <h2>React JS Full Stack Developer <span>&amp; Frontend Developer</span></h2>
          <p>
            Full Stack Developer with 2 years and 10 months of experience in developing responsive,
            interactive, and user-friendly web applications. Skilled in HTML5, CSS3,
            JavaScript, React.js, Bootstrap, and Tailwind CSS for frontend development.
            Experienced in backend development using Node.js and Express.js, with database
            management using MySQL and Firebase.
          </p>
          <p className="about-preview-secondary-copy">
            Proficient in REST API integration, reusable component development, and version
            control using Git and GitHub. Dedicated to writing clean, maintainable code,
            optimizing application performance, and building scalable applications with
            seamless user experiences.
          </p>
          <div className="about-preview-details">
            {personalDetails.map(({ label, value, icon: Icon }) => (
              <div
                className={`about-preview-detail${label === "Address" ? " about-preview-address" : label === "Study" || label === "Undergraduate College" ? " about-preview-education" : ""}`}
                key={label}
              >
                <Icon size={15} />
                <span><small>{label}</small><strong>{value}</strong></span>
              </div>
            ))}
            <div className="about-preview-detail about-preview-email">
              <Mail size={15} />
              <span><small>Email</small><strong>dhivakarp305@gmail.com</strong></span>
            </div>
          </div>
          <div className="about-preview-actions">
            <a href="#about" className="about-preview-primary">
              Discover More <ArrowRight size={17} />
            </a>
            <a href={whatsappUrl("Hello there!")} target="_blank" rel="noreferrer" className="about-preview-whatsapp">
              <Phone size={16} /> Chat With Us
            </a>
          </div>
          <div className="about-preview-signature">Turning ideas into meaningful digital experiences.</div>
        </div>
      </PageContainer>
    </section>
  );
}

export default AboutPreview;
