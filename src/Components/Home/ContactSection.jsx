import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import emailjs from "@emailjs/browser";
import {
  BriefcaseBusiness,
  Code2,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Send,
  ShieldCheck,
  UserRound,
  Zap,
} from "lucide-react";
import {
  FaFacebookF,
  FaGithub,
  FaInstagram,
  FaLinkedinIn,
  FaWhatsapp,
} from "react-icons/fa";
import { SiGmail } from "react-icons/si";
import PageContainer from "../../CommenComponets/PageContainer.jsx";
import {
  contactAddress,
  emailAddress,
  emailComposeUrl,
  mapsUrl,
  phoneCallUrl,
  phoneDisplayNumber,
  socialUrls,
} from "../../Datas/contactLinks.js";
import "./ContactSection.css";

const emailJsConfig = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID,
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
};

const contactDetails = [
  {
    title: "Phone",
    value: phoneDisplayNumber,
    note: "Mon – Sat, 9 AM – 9 PM",
    href: phoneCallUrl,
    icon: Phone,
    accent: "orange",
  },
  {
    title: "Email",
    value: emailAddress,
    note: "I’ll respond as soon as I can",
    href: emailComposeUrl,
    icon: Mail,
    accent: "violet",
  },
  {
    title: "Location",
    value: contactAddress,
    note: "Available for remote work",
    icon: MapPin,
    accent: "blue",
  },
  {
    title: "Google Maps",
    value: "View address on map",
    note: "Open directions in Google Maps",
    href: mapsUrl(),
    icon: MapPin,
    accent: "blue",
  },
];

const socialLinks = [
  { label: "LinkedIn", href: socialUrls.linkedin, icon: FaLinkedinIn, accent: "linkedin" },
  { label: "GitHub", href: socialUrls.github, icon: FaGithub, accent: "github" },
  { label: "WhatsApp", href: socialUrls.whatsapp, icon: FaWhatsapp, accent: "whatsapp" },
  { label: "Email", href: emailComposeUrl, icon: SiGmail, accent: "email" },
  { label: "Instagram", href: socialUrls.instagram, icon: FaInstagram, accent: "instagram" },
  { label: "Facebook", href: socialUrls.facebook, icon: FaFacebookF, accent: "facebook" },
];

const trustItems = [
  { title: "Your information", detail: "is safe with me", icon: ShieldCheck, accent: "orange" },
  { title: "Quick response", detail: "within 24 hours", icon: Zap, accent: "orange" },
  { title: "Open for freelance", detail: "& full-time opportunities", icon: BriefcaseBusiness, accent: "violet" },
];

function ContactSection() {
  const [messageLength, setMessageLength] = useState(0);
  const [formStatus, setFormStatus] = useState(null);
  const [isSending, setIsSending] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const handleSubmit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!emailJsConfig.serviceId || !emailJsConfig.templateId || !emailJsConfig.publicKey) {
      setFormStatus({
        type: "error",
        message: "Email delivery is not configured. Please email dhivakarp305@gmail.com directly.",
      });
      return;
    }

    const formData = new FormData(form);
    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const phone = String(formData.get("phone") || "").trim();
    const projectType = String(formData.get("projectType") || "").trim();
    const subject = String(formData.get("subject") || "").trim();
    const message = String(formData.get("message") || "").trim();

    setIsSending(true);
    setFormStatus(null);
    try {
      await emailjs.send(
        emailJsConfig.serviceId,
        emailJsConfig.templateId,
        {
          from_name: name,
          from_email: email,
          reply_to: email,
          phone,
          project_type: projectType,
          subject,
          message,
        },
        { publicKey: emailJsConfig.publicKey }
      );
      setFormStatus({ type: "success", message: "Message sent successfully. Thank you for reaching out!" });
      form.reset();
      setMessageLength(0);
    } catch (error) {
      console.error("EmailJS contact form request failed:", error);
      setFormStatus({
        type: "error",
        message: "Your message could not be sent. Please try again or email dhivakarp305@gmail.com directly.",
      });
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section id="contact" className="contact-section" aria-labelledby="contact-title">
      <div className="contact-decoration contact-decoration-left" aria-hidden="true" />
      <div className="contact-decoration contact-decoration-right" aria-hidden="true" />
      <div className="contact-dots contact-dots-left" aria-hidden="true" />
      <div className="contact-dots contact-dots-right" aria-hidden="true" />
      <div className="contact-flight-path" aria-hidden="true"><Send size={36} /></div>

      <PageContainer fullWidth className="contact-shell">
        <header className="contact-heading">
          <span className="contact-eyebrow"><Send size={14} /> Contact Me</span>
          <h2 id="contact-title">Let&apos;s Work <span>Together</span></h2>
          <p>
            Have a project idea, a question or just want to say hello?
            <br className="contact-heading-break" /> Feel free to reach out. I&apos;m
            always open to discussing new opportunities and interesting ideas.
          </p>
        </header>

        <div className="contact-layout">
          <div className="contact-sidebar">
            <div className="contact-details-grid">
              {contactDetails.map(({ title, value, note, href, icon: Icon, accent }) => {
                const content = (
                  <>
                    <span className="contact-detail-icon"><Icon size={22} /></span>
                    <span className="contact-detail-copy">
                      <strong>{title}</strong>
                      <span>{value}</span>
                      <small>{note}</small>
                    </span>
                  </>
                );

                return href ? (
                  <a
                    className={`contact-detail-card is-${accent}${title === "Location" ? " is-location" : ""}`}
                    href={href}
                    target={href.startsWith("https://") ? "_blank" : undefined}
                    rel={href.startsWith("https://") ? "noreferrer" : undefined}
                    key={title}
                  >
                    {content}
                  </a>
                ) : (
                  <div className={`contact-detail-card is-${accent}${title === "Location" ? " is-location" : ""}`} key={title}>
                    {content}
                  </div>
                );
              })}

              <div className="contact-social-row">
                <div className="contact-social-links">
                  {socialLinks.map(({ label, href, icon: Icon, accent }) => (
                    <a
                      className={`is-${accent}`}
                      href={href}
                      key={label}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={label}
                    >
                      <Icon size={21} />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <aside className="contact-idea-card">
              <div className="contact-laptop" aria-hidden="true">
                <div className="contact-laptop-screen">
                  <span><i /><i /><i /></span>
                  <Code2 size={54} />
                </div>
                <div className="contact-laptop-base" />
                <div className="contact-coffee" />
              </div>
              <div className="contact-idea-copy">
                <span>Let&apos;s turn your</span>
                <strong>Ideas into <em>Reality</em></strong>
                <p>I&apos;m excited to hear about your project and help you bring it to life!</p>
              </div>
            </aside>
          </div>

          <div className="contact-form-panel">
            <div className="contact-form-heading">
              <span><MessageSquare size={24} /></span>
              <div>
                <h3>Send Me a Message</h3>
                <p>Fill out the form below and I&apos;ll get back to you as soon as possible.</p>
              </div>
            </div>

            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="contact-form-control">
                <label className="contact-field-label" htmlFor="contact-name">Your Name</label>
                <div className="contact-field">
                  <UserRound size={17} aria-hidden="true" />
                  <input id="contact-name" name="name" type="text" placeholder="Your Name *" autoComplete="name" required />
                </div>
              </div>
              <div className="contact-form-control">
                <label className="contact-field-label" htmlFor="contact-email">Your Email</label>
                <div className="contact-field">
                  <Mail size={17} aria-hidden="true" />
                  <input id="contact-email" name="email" type="email" placeholder="Your Email *" autoComplete="email" required />
                </div>
              </div>
              <div className="contact-form-control">
                <label className="contact-field-label" htmlFor="contact-phone">Your Phone (Optional)</label>
                <div className="contact-field">
                  <Phone size={17} aria-hidden="true" />
                  <input id="contact-phone" name="phone" type="tel" placeholder="Your Phone (Optional)" autoComplete="tel" />
                </div>
              </div>
              <div className="contact-form-control">
                <label className="contact-field-label" htmlFor="contact-project-type">Project Type</label>
                <div className="contact-field">
                  <BriefcaseBusiness size={17} aria-hidden="true" />
                  <select id="contact-project-type" name="projectType" defaultValue="">
                    <option value="" disabled>Project Type</option>
                    <option value="Web development">Web Development</option>
                    <option value="Mobile app">Mobile App</option>
                    <option value="Ecommerce">Ecommerce</option>
                    <option value="Admin dashboard">Admin Dashboard</option>
                    <option value="Website maintenance">Website Maintenance</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>
              <div className="contact-form-control contact-field-full">
                <label className="contact-field-label" htmlFor="contact-subject">Subject</label>
                <div className="contact-field">
                  <Mail size={17} aria-hidden="true" />
                  <input id="contact-subject" name="subject" type="text" placeholder="Subject *" required />
                </div>
              </div>
              <div className="contact-form-control contact-field-full">
                <label className="contact-field-label" htmlFor="contact-message">Your Message</label>
                <div className="contact-field contact-field-message">
                  <MessageSquare size={17} aria-hidden="true" />
                  <textarea
                    id="contact-message"
                    name="message"
                    placeholder="Your Message *"
                    maxLength={500}
                    required
                    onChange={(event) => setMessageLength(event.target.value.length)}
                  />
                  <span className="contact-character-count">{messageLength}/500</span>
                </div>
              </div>
              <motion.button
                className="contact-submit"
                type="submit"
                disabled={isSending}
                whileHover={shouldReduceMotion ? undefined : { y: -2, scale: 1.01 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
              >
                <Send size={19} className="contact-submit-icon" /> {isSending ? "Sending..." : "Send Message"}
              </motion.button>
              <p className="contact-form-note">
                Your message will be sent directly through EmailJS.
              </p>
              <AnimatePresence mode="wait">
                {formStatus?.message && (
                  <motion.p
                    key={formStatus.message}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
                    animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
                    exit={shouldReduceMotion ? undefined : { opacity: 0, y: -6 }}
                    transition={{ duration: 0.25 }}
                    className={`contact-form-status${formStatus.type === "error" ? " is-error" : ""}`}
                    aria-live="polite"
                  >
                    {formStatus.message}
                  </motion.p>
                )}
              </AnimatePresence>
            </form>

            <div className="contact-trust-row">
              {trustItems.map(({ title, detail, icon: Icon, accent }) => (
                <div className={`contact-trust-item is-${accent}`} key={title}>
                  <Icon size={21} />
                  <span><strong>{title}</strong><small>{detail}</small></span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}

export default ContactSection;
