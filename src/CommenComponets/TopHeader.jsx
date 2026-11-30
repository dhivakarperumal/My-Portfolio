import { Mail, Phone, Send } from "lucide-react";
import { FaGithub, FaLinkedinIn, FaWhatsapp } from "react-icons/fa";
import { motion } from "framer-motion";
import PageContainer from "./PageContainer";
import {
  emailAddress,
  emailComposeUrl,
  phoneCallUrl,
  phoneDisplayNumber,
  socialUrls,
} from "../Datas/contactLinks.js";

const socialLinks = [
  { label: "LinkedIn", href: socialUrls.linkedin, icon: FaLinkedinIn, className: "top-header-linkedin" },
  { label: "GitHub", href: socialUrls.github, icon: FaGithub, className: "top-header-github" },
  { label: "WhatsApp", href: socialUrls.whatsapp, icon: FaWhatsapp, className: "top-header-whatsapp" },
  { label: "Email", href: emailComposeUrl, icon: Mail, className: "top-header-email" },
];

function TopHeader() {
  return (
    <motion.header
      className="top-header"
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <PageContainer fullWidth className="top-header-inner">
        <div className="top-header-contact">
          <a href={phoneCallUrl}>
            <span className="top-header-icon"><Phone size={17} /></span>
            <span><small>Call Me</small><strong>{phoneDisplayNumber}</strong></span>
          </a>
          <a href={emailComposeUrl} target="_blank" rel="noreferrer">
            <span className="top-header-icon"><Mail size={17} /></span>
            <span><small>Email Me</small><strong>{emailAddress}</strong></span>
          </a>
        </div>

        <div className="top-header-actions">
          <div className="top-header-socials">
            {socialLinks.map(({ label, href, icon: Icon, className }) => (
              <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} className={className}>
                <Icon size={15} />
              </a>
            ))}
          </div>
          <a className="top-header-hire" href={emailComposeUrl} target="_blank" rel="noreferrer">
            Hire Me <Send size={16} />
          </a>
        </div>
      </PageContainer>
    </motion.header>
  );
}

export default TopHeader;
