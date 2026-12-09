import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Images,
  Grid2X2,
  Layers3,
  Monitor,
  Play,
  Settings,
  ShoppingCart,
  Smartphone,
  X,
} from "lucide-react";
import { myApps } from "../../Datas/myapp.js";
import myProjects from "../../Datas/myproject.js";
import PageContainer from "../../CommenComponets/PageContainer.jsx";
import "./ProjectsSection.css";

function getImagePath(image = "") {
  return image
    .replace(/^assets\/images\/gallery\//, "/webapp/")
    .replace(/^assets\/MobileApp\//, "/MobileApp/");
}

function makeProjectCard(project, type, index) {
  const technologies = project.cardTechnologies
    ?? project.technology?.split("·").map((technology) => technology.trim()).filter(Boolean)
    ?? [];
  const images = (project.images ?? [])
    .filter((image) => typeof image === "string" && image.trim())
    .map(getImagePath);
  const demoVideos = (
    Array.isArray(project.demoVideos)
      ? project.demoVideos
      : [project.demoVideoUrl || project.videoUrl || project.demoVideos]
  ).filter((video) => typeof video === "string" && video.trim());

  return {
    id: `${type}-${project.id ?? project.title ?? index}`,
    type,
    title: project.cardTitle || project.title,
    subtitle: project.subtitle || project.projectSub,
    image: images[0] || getImagePath(project.images?.[0]),
    images,
    demoVideos,
    imageAlt: project.imageAlt || project.cardTitle || project.title,
    technologies,
    url: project.playStoreUrl || project.liveUrl,
    description: project.description || "A modern web and mobile application built with high performance and responsive design.",
  };
}

function getYoutubeVideoId(url) {
  return url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{11})/i)?.[1];
}

function getVideoSource(url) {
  const youtubeId = getYoutubeVideoId(url);
  if (youtubeId) {
    return { type: "embed", src: `https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1` };
  }

  const vimeoId = url.match(/vimeo\.com\/(?:video\/)?(\d+)/i)?.[1];
  if (vimeoId) {
    return { type: "embed", src: `https://player.vimeo.com/video/${vimeoId}?autoplay=1` };
  }

  return {
    type: /\.(mp4|webm|ogg)(?:[?#].*)?$/i.test(url) ? "file" : "embed",
    src: `${url}${url.includes("?") ? "&" : "?"}autoplay=1`,
  };
}

function getVideoThumbnail(url) {
  const youtubeId = getYoutubeVideoId(url);
  return youtubeId ? `https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg` : null;
}

function ProjectMediaModal({ project, onClose }) {
  const dialogRef = useRef(null);
  const [activeMediaIndex, setActiveMediaIndex] = useState(0);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    if (!dialog.open) dialog.showModal();

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  const galleryItems = [
    ...project.images.map((src, index) => ({
      type: "image",
      src,
      label: `Show screenshot ${index + 1}`,
    })),
    ...project.demoVideos.map((src, index) => ({
      type: "video",
      src,
      thumbnail: getVideoThumbnail(src),
      label: `Play demo video ${index + 1}`,
    })),
  ];
  const activeMedia = galleryItems[activeMediaIndex];
  const activeVideo = activeMedia?.type === "video" ? getVideoSource(activeMedia.src) : null;

  return (
    <dialog
      className="project-media-dialog"
      ref={dialogRef}
      aria-labelledby="project-media-dialog-title"
      onClose={onClose}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          event.preventDefault();
          dialogRef.current?.close();
        }
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
    >
      <header className="project-media-dialog-header">
        <div>
          <p>{project.subtitle || "Project gallery"}</p>
          <h2 id="project-media-dialog-title">{project.title}</h2>
        </div>
        <button
          className="project-media-dialog-close"
          type="button"
          aria-label="Close project media"
          onClick={() => dialogRef.current?.close()}
        >
          <X size={20} />
        </button>
      </header>

      <div className="project-media-dialog-content">
        <section className="project-media-gallery" aria-label={`${project.title} media gallery`}>
          {activeMedia?.type === "image" ? (
            <div className="project-media-image-stage">
              <img src={activeMedia.src} alt={`${project.title} screenshot ${activeMediaIndex + 1}`} />
            </div>
          ) : activeMedia?.type === "video" ? (
            <div className="project-media-image-stage is-video">
              <div className="project-media-video">
                {activeVideo.type === "file" ? (
                  <video src={activeVideo.src} autoPlay controls playsInline preload="metadata" />
                ) : (
                  <iframe
                    src={activeVideo.src}
                    title={`${project.title} demo video`}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    referrerPolicy="strict-origin-when-cross-origin"
                  />
                )}
              </div>
            </div>
          ) : (
            <p className="project-media-empty">No screenshots or videos are available for this project.</p>
          )}

          {galleryItems.length > 1 && (
            <div className="project-media-thumbnails">
              {galleryItems.map((item, index) => (
                <button
                  className={`project-media-thumbnail${activeMediaIndex === index ? " is-active" : ""}`}
                  type="button"
                  key={`${item.type}-${item.src}`}
                  aria-label={item.label}
                  aria-pressed={activeMediaIndex === index}
                  onClick={() => setActiveMediaIndex(index)}
                >
                  {item.type === "image" ? (
                    <img src={item.src} alt="" loading="lazy" />
                  ) : (
                    <>
                      {item.thumbnail && <img src={item.thumbnail} alt="" loading="lazy" />}
                      <span className="project-media-thumbnail-play" aria-hidden="true">
                        <Play size={14} fill="currentColor" />
                      </span>
                    </>
                  )}
                </button>
              ))}
            </div>
          )}
        </section>
      </div>
    </dialog>
  );
}

const allProjects = [
  ...[...myProjects]
    .sort((first, second) => first.id - second.id)
    .map((project, index) => makeProjectCard(project, "web", index)),
  ...[...myApps]
    .sort((first, second) => first.id - second.id)
    .map((project, index) => makeProjectCard(project, "mobile", index)),
];

const filters = [
  { id: "all", label: "All", icon: Grid2X2 },
  { id: "web", label: "Web Apps", icon: Monitor },
  { id: "mobile", label: "Mobile Apps", icon: Smartphone },
  { id: "full-stack", label: "Full Stack", icon: Layers3 },
  { id: "ecommerce", label: "Ecommerce", icon: ShoppingCart },
  { id: "admin", label: "Admin Panel", icon: Settings },
];

function matchesFilter(project, filter) {
  const details = `${project.title} ${project.subtitle} ${project.description} ${project.technologies.join(" ")}`.toLowerCase();

  switch (filter) {
    case "web":
      return project.type === "web";
    case "mobile":
      return project.type === "mobile";
    case "full-stack":
      return /node|express|django/.test(details);
    case "ecommerce":
      return /e-commerce|ecommerce|shopping|store|grocery|food ordering/.test(details);
    case "admin":
      return /admin|dashboard|management|portal/.test(details);
    default:
      return true;
  }
}

function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [selectedProject, setSelectedProject] = useState(null);
  const shouldReduceMotion = useReducedMotion();

  const visibleProjects = useMemo(() => {
    return allProjects.filter((project) => matchesFilter(project, activeFilter));
  }, [activeFilter]);

  return (
    <section id="projects" className="projects-showcase" aria-labelledby="projects-title">
      <div className="projects-showcase-grid" aria-hidden="true" />
      <div className="projects-showcase-glow projects-showcase-glow-left" aria-hidden="true" />
      <div className="projects-showcase-glow projects-showcase-glow-right" aria-hidden="true" />
      <div className="projects-decoration projects-decoration-left" aria-hidden="true" />
      <div className="projects-decoration projects-decoration-right" aria-hidden="true" />

      <PageContainer fullWidth className="projects-showcase-shell">
        <header className="projects-showcase-heading">
          <div className="projects-showcase-intro">
            <span className="projects-showcase-eyebrow"><Layers3 size={15} /> My Projects</span>
            <h2 id="projects-title">All <span>Projects</span></h2>
            <p>
              Here are some of my recent works. Each project is built with passion,
              modern<br className="projects-heading-break" /> technologies and
              real-world problem solving.
            </p>
          </div>
        </header>

        <div className="projects-filters" aria-label="Filter projects">
          {filters.map(({ id, label, icon: Icon }) => {
            const isActive = activeFilter === id;
            return (
              <motion.button
                className={`projects-filter${isActive ? " is-active" : ""}`}
                type="button"
                key={id}
                onClick={() => setActiveFilter(id)}
                aria-pressed={isActive}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
              >
                {isActive && (
                  <motion.span
                    layoutId="projects-active-filter-pill"
                    className="projects-filter-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    aria-hidden="true"
                  />
                )}
                <span className="projects-filter-content">
                  <Icon size={16} />
                  {label}
                </span>
              </motion.button>
            );
          })}
        </div>

        <motion.div className="projects-grid" layout={!shouldReduceMotion}>
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, index) => (
              <motion.article
                layout={!shouldReduceMotion}
                className={`project-card is-${project.type}`}
                key={project.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 20, scale: 0.96 }}
                animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.93 }}
                transition={{
                  duration: 0.36,
                  delay: Math.min(index, 7) * 0.04,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
              {/* Image & Media Container */}
              <div className="project-card-media">
                {project.image ? (
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    loading={index > 3 ? "lazy" : "eager"}
                    onError={(event) => {
                      event.currentTarget.style.display = "none";
                    }}
                  />
                ) : (
                  <div className="project-card-media-empty" aria-label="Project screenshots not provided">
                    {project.type === "mobile" ? (
                      <Smartphone size={40} aria-hidden="true" />
                    ) : (
                      <Monitor size={40} aria-hidden="true" />
                    )}
                    <span>Screenshots coming soon</span>
                  </div>
                )}

                {/* Floating Badges */}
                <div className="project-card-badges">
                  <span className="project-badge-pill">
                    {project.type === "mobile" ? (
                      <>
                        <Smartphone size={13} className="project-badge-icon-mobile" />
                        <span>Mobile App</span>
                      </>
                    ) : (
                      <>
                        <Monitor size={13} className="project-badge-icon-web" />
                        <span>Web App</span>
                      </>
                    )}
                  </span>

                  {project.url && (
                    <span className="project-live-pill">
                      <span className="project-live-dot" />
                      Live
                    </span>
                  )}
                </div>

                {/* Hover Overlay Button */}
                {project.url && (
                  <div className="project-card-hover-overlay">
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noreferrer"
                      className="project-hover-btn"
                    >
                      <span>{project.type === "mobile" ? "View App" : "View Live Site"}</span>
                      <ArrowUpRight size={15} />
                    </a>
                  </div>
                )}
              </div>

              {/* Card Content Body */}
              <div className="project-card-body">
                <div className="project-card-main">
                  {project.subtitle && (
                    <span className="project-card-category">
                      {project.subtitle}
                    </span>
                  )}

                  <h3 className="project-card-title">
                    {project.title}
                  </h3>

                  {project.description && (
                    <p className="project-card-desc">
                      {project.description}
                    </p>
                  )}

                  <ul className="project-card-tags">
                    {project.technologies.slice(0, 4).map((tech) => (
                      <li key={tech}>{tech}</li>
                    ))}
                    {project.technologies.length > 4 && (
                      <li className="project-tag-more">
                        +{project.technologies.length - 4}
                      </li>
                    )}
                  </ul>
                </div>

                {/* Card Action Footer */}
                <div className="project-card-footer">
                  <div className="project-card-actions">
                    <a
                      className="project-footer-link"
                      href={project.url || "/contact"}
                      target={project.url ? "_blank" : undefined}
                      rel={project.url ? "noreferrer" : undefined}
                      aria-label={`${project.url ? "Open" : "Contact about"} ${project.title}`}
                    >
                      <span>{project.url ? (project.type === "mobile" ? "Get App" : "Live Demo") : "Details"}</span>
                      <ArrowUpRight size={16} className="project-link-arrow" />
                    </a>
                    <button
                      className="project-media-button"
                      type="button"
                      aria-label={`View screenshots and demo for ${project.title}`}
                      onClick={() => setSelectedProject(project)}
                    >
                      <Images size={15} />
                      <span>Media</span>
                    </button>
                  </div>

                </div>
              </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

      </PageContainer>
      {selectedProject && (
        <ProjectMediaModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  );
}

export default ProjectsSection;
