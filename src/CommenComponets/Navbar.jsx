import { useEffect, useState } from "react";
import {
  Award,
  BriefcaseBusiness,
  ChevronRight,
  Download,
  FolderGit2,
  Home,
  Layers,
  Mail,
  Menu,
  Moon,
  Send,
  Sparkles,
  Sun,
  User,
  X,
} from "lucide-react";
import { FaGithub, FaLinkedinIn, FaPhoneAlt, FaWhatsapp } from "react-icons/fa";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import logo from "../../public/Images/logo.png";
import resumePdf from "../Datas/DHIVAKAR P.pdf";
import PageContainer from "./PageContainer";
import { useLocation, useNavigate } from "react-router-dom";
import {
  emailComposeUrl,
  phoneCallUrl,
  socialUrls,
  whatsappUrl,
} from "../Datas/contactLinks.js";

const navLinks = [
  { href: "#home", label: "Home", icon: Home },
  { href: "#about", label: "About", icon: User },
  { href: "#skills", label: "Skills", icon: Sparkles },
  { href: "#experience", label: "Experience", icon: Award },
  { href: "#projects", label: "Projects", icon: FolderGit2 },
  { href: "#services", label: "Services", icon: Layers },
  { href: "#contact", label: "Contact", icon: Send },
];

const socialLinks = [
  {
    label: "WhatsApp",
    href: whatsappUrl("Hi Dhivakar, I'd like to discuss a project."),
    icon: FaWhatsapp,
    accent: "whatsapp",
  },
  { label: "Call", href: phoneCallUrl, icon: FaPhoneAlt, accent: "call" },
  { label: "Email", href: emailComposeUrl, icon: Mail, accent: "email" },
  { label: "LinkedIn", href: socialUrls.linkedin, icon: FaLinkedinIn, accent: "linkedin" },
  { label: "GitHub", href: socialUrls.github, icon: FaGithub, accent: "github" },
];

function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isLight, setIsLight] = useState(() => {
    if (typeof window !== "undefined") {
      const savedTheme = localStorage.getItem("theme");
      if (savedTheme) {
        document.documentElement.dataset.theme = savedTheme;
        return savedTheme === "light";
      }
      return document.documentElement.dataset.theme === "light";
    }
    return false;
  });
  const [activeLink, setActiveLink] = useState(
    () => window.location.hash || "#home"
  );
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  const toggleTheme = () => {
    const nextIsLight = !isLight;
    setIsLight(nextIsLight);
    const themeName = nextIsLight ? "light" : "dark";
    document.documentElement.dataset.theme = themeName;
    try {
      localStorage.setItem("theme", themeName);
    } catch {
      // ignore
    }
  };

  const closeMobileMenu = () => setMobileMenuOpen(false);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.classList.add("mobile-menu-open");
      document.body.style.overflow = "hidden";
    } else {
      document.body.classList.remove("mobile-menu-open");
      document.body.style.overflow = "";
    }
    return () => {
      document.body.classList.remove("mobile-menu-open");
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    const updateActiveLink = () => {
      const sections = document.querySelectorAll("main section[id]");
      let currentSection = "#home";
      sections.forEach((section) => {
        if (section.getBoundingClientRect().top <= 120) {
          currentSection = `#${section.id}`;
        }
      });
      setActiveLink(currentSection);
    };

    window.addEventListener("scroll", updateActiveLink, { passive: true });
    window.addEventListener("hashchange", updateActiveLink);
    updateActiveLink();
    return () => {
      window.removeEventListener("scroll", updateActiveLink);
      window.removeEventListener("hashchange", updateActiveLink);
    };
  }, []);

  const handleLinkClick = (event, href) => {
    closeMobileMenu();
    setActiveLink(href);

    event.preventDefault();
    document.body.classList.remove("mobile-menu-open");
    document.body.style.overflow = "";
    const pathname = location.pathname === "/contact" ? "/contact" : "/";
    navigate({ pathname, hash: href });
  };

  return (
    <header className="portfolio-navbar sticky top-0 z-50">
      <nav aria-label="Primary navigation">
        <PageContainer
          fullWidth
          className="flex min-h-[64px] items-center justify-between gap-3 sm:min-h-[68px] sm:gap-6"
        >
          {/* Logo & Brand Identity */}
          <a
            href="#home"
            className="flex min-w-0 shrink items-center gap-2.5 sm:gap-3"
            onClick={(event) => handleLinkClick(event, "#home")}
          >
            <img
              src={logo}
              alt="Dhivakar P"
              className="h-10 w-10 shrink-0 rounded-full object-cover ring-2 ring-orange-500/80 shadow-[0_0_10px_rgba(249,115,22,0.3)] sm:h-12 sm:w-12"
            />
            <span className="min-w-0 leading-tight">
              <strong className="portfolio-navbar-title block text-[15px] font-bold tracking-wide sm:text-[17px]">
                DHIVAKAR P
              </strong>
              <small className="portfolio-navbar-subtitle flex items-center gap-1.5 text-[9px] font-semibold tracking-[0.14em]">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-orange-500 animate-pulse" />
                FULL STACK DEVELOPER
              </small>
            </span>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden items-center gap-6 lg:flex xl:gap-8">
            {navLinks.map((link) => {
              const active = activeLink === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(event) => handleLinkClick(event, link.href)}
                  className={`portfolio-navbar-link relative py-2 text-[13px] font-semibold transition-colors ${
                    active ? "portfolio-navbar-link-active" : ""
                  }`}
                >
                  {link.label}
                  {active && (
                    <motion.span
                      layoutId="navbar-active-indicator"
                      className="absolute -bottom-1 left-0 right-0 h-0.5 rounded-full bg-orange-500 shadow-[0_0_8px_#f97316]"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </a>
              );
            })}
          </div>

          {/* Desktop Actions */}
          <div className="hidden items-center gap-4 lg:flex">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isLight ? "Switch to dark theme" : "Switch to light theme"}
              className="portfolio-theme-toggle flex h-10 w-10 items-center justify-center rounded-xl transition-all hover:scale-105 active:scale-95"
            >
              <AnimatePresence mode="wait">
                <motion.span
                  key={isLight ? "sun" : "moon"}
                  initial={{ opacity: 0, rotate: -45, scale: 0.8 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 45, scale: 0.8 }}
                  transition={{ duration: 0.2 }}
                  className="flex items-center justify-center"
                >
                  {isLight ? (
                    <Sun size={17} className="text-amber-500" />
                  ) : (
                    <Moon size={17} className="text-orange-400" />
                  )}
                </motion.span>
              </AnimatePresence>
            </button>
            <a
              href="#contact"
              onClick={(event) => handleLinkClick(event, "#contact")}
              className="portfolio-resume-button flex items-center gap-3 rounded-xl px-4 py-2 transition"
            >
              <span>Hire Me</span>
              <BriefcaseBusiness className="portfolio-resume-icon" size={18} />
            </a>
          </div>

          {/* Mobile Actions: Theme Switcher & Menu Toggle */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isLight ? "Switch to dark theme" : "Switch to light theme"}
              className="portfolio-theme-toggle flex h-10 w-10 items-center justify-center rounded-xl border border-orange-500/30 transition-all hover:scale-105 active:scale-95"
            >
              <AnimatePresence mode="wait">
                <motion.span
                  key={isLight ? "sun" : "moon"}
                  initial={{ opacity: 0, rotate: -45, scale: 0.8 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 45, scale: 0.8 }}
                  transition={{ duration: 0.2 }}
                  className="flex items-center justify-center"
                >
                  {isLight ? (
                    <Sun size={17} className="text-amber-500" />
                  ) : (
                    <Moon size={17} className="text-orange-400" />
                  )}
                </motion.span>
              </AnimatePresence>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
              aria-controls="portfolio-mobile-menu"
              className={`portfolio-mobile-toggle flex h-10 w-10 items-center justify-center rounded-xl border transition-all active:scale-95 ${
                mobileMenuOpen ? "border-orange-500/60 bg-orange-500/15" : ""
              }`}
            >
              <AnimatePresence mode="wait">
                <motion.span
                  key={mobileMenuOpen ? "open" : "closed"}
                  initial={{ opacity: 0, rotate: -90, scale: 0.8 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 90, scale: 0.8 }}
                  transition={{ duration: 0.18 }}
                  className="flex items-center justify-center"
                >
                  {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
                </motion.span>
              </AnimatePresence>
            </button>
          </div>
        </PageContainer>
      </nav>

      {/* Scroll Progress Indicator */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX, transformOrigin: "0% 50%" }}
        className="pointer-events-none absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-orange-500 via-pink-500 to-purple-500 shadow-[0_0_10px_rgba(249,115,22,0.55)]"
      />

      {/* Modern Sleek Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            {/* Frosted Backdrop */}
            <motion.div
              key="mobile-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={closeMobileMenu}
              className="portfolio-mobile-backdrop fixed inset-0 top-[64px] sm:top-[68px] z-40 bg-black/60 backdrop-blur-md lg:hidden"
              aria-hidden="true"
            />

            {/* Menu Sheet with Balanced Vertical Spacing */}
            <motion.div
              key="mobile-menu"
              id="portfolio-mobile-menu"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              className="portfolio-mobile-menu fixed left-0 right-0 top-[64px] z-50 h-[calc(100dvh-64px)] w-screen max-w-none overflow-y-auto overscroll-contain border-b border-orange-500/20 shadow-2xl sm:top-[68px] sm:h-[calc(100dvh-68px)] lg:hidden"
            >
              <div className="mx-auto flex min-h-full w-full max-w-sm flex-col justify-between gap-6">
                {/* Navigation Links */}
                <nav aria-label="Mobile Navigation" className="flex flex-col gap-2">
                    {navLinks.map((link, index) => {
                      const active = activeLink === link.href;
                      const Icon = link.icon;
                      return (
                        <motion.a
                          key={link.href}
                          href={link.href}
                          initial={{ opacity: 0, x: -14 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.22, delay: 0.03 + index * 0.035, ease: [0.22, 1, 0.36, 1] }}
                          onClick={(event) => handleLinkClick(event, link.href)}
                          className={`group flex items-center justify-between ${
                            active
                              ? "portfolio-mobile-link portfolio-mobile-link-active font-bold"
                              : "portfolio-mobile-link"
                          }`}
                        >
                          <div className="flex items-center gap-3.5">
                            <div
                              className={`flex h-9 w-9 items-center justify-center rounded-[10px] transition-all ${
                                active
                                  ? "bg-gradient-to-br from-amber-400 to-orange-600 text-slate-950 shadow-md shadow-orange-500/30"
                                  : "bg-white/[0.06] text-slate-400 group-hover:bg-orange-500/15 group-hover:text-orange-400"
                              }`}
                            >
                              <Icon size={17} />
                            </div>
                            <span className="text-[15px] font-semibold tracking-wide">
                              {link.label}
                            </span>
                          </div>

                          <div className="flex items-center gap-2 pr-1">
                            {active ? (
                              <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-500/15 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-orange-400">
                                <span className="h-1.5 w-1.5 rounded-full bg-orange-500 shadow-[0_0_8px_#f97316]" />
                                Active
                              </span>
                            ) : (
                              <ChevronRight
                                size={17}
                                className="text-slate-500 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-orange-400"
                              />
                            )}
                          </div>
                        </motion.a>
                      );
                    })}
                </nav>

                {/* Bottom Actions: Hire Me, Download Resume & Branded Social Tiles */}
                <div className="flex flex-col gap-4 border-t border-white/[0.08] pt-5">
                  <div className="grid grid-cols-2 gap-3">
                    <a
                      href="#contact"
                      onClick={(event) => handleLinkClick(event, "#contact")}
                      className="portfolio-resume-button flex min-h-[46px] !min-w-0 items-center justify-center gap-2 rounded-[13px] px-4 text-sm font-bold shadow-lg transition-all active:scale-[0.98]"
                    >
                      <span>Hire Me</span>
                      <BriefcaseBusiness size={17} className="portfolio-resume-icon" />
                    </a>

                    <a
                      href={resumePdf}
                      download="DHIVAKAR P.pdf"
                      onClick={closeMobileMenu}
                      className="portfolio-mobile-resume-btn px-4 active:scale-[0.98]"
                    >
                      <Download size={16} />
                      <span>Resume</span>
                    </a>
                  </div>

                  <div className="pt-1">
                    <span className="portfolio-mobile-section-label text-center">Quick Connect</span>
                    <div className="flex items-center justify-between gap-2.5">
                      {socialLinks.map(({ label, href, icon: SIcon, accent }) => (
                        <a
                          key={label}
                          href={href}
                          target={href.startsWith("tel:") ? undefined : "_blank"}
                          rel="noreferrer"
                          aria-label={label}
                          className={`portfolio-mobile-social-icon is-${accent} flex h-11 flex-1 items-center justify-center rounded-xl transition-all hover:scale-105 active:scale-95`}
                        >
                          <SIcon size={18} />
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}

export default Navbar;
