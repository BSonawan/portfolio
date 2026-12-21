import emailjs from "@emailjs/browser";
import { AnimatePresence, motion, MotionConfig, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLenis } from "lenis/react";
import { lazy, Suspense, useEffect, useMemo, useRef, useState } from "react";
import {
  FaArrowDown,
  FaArrowUp,
  FaBriefcase,
  FaCheck,
  FaCopy,
  FaEnvelope,
  FaExternalLinkAlt,
  FaFileAlt,
  FaGithub,
  FaGraduationCap,
  FaMapMarkerAlt,
  FaPhoneAlt
} from "react-icons/fa";
import { FiSend } from "react-icons/fi";
import AnimatedSection from "./components/AnimatedSection";
import Navbar from "./components/Navbar";
import ScrollProgress from "./components/ScrollProgress";
import SectionHeading from "./components/SectionHeading";
import SmoothScroll from "./components/SmoothScroll";
import TypingText from "./components/TypingText";
import ClickSpark from "./components/reactbits/ClickSpark";
import Dock from "./components/reactbits/Dock";
import Magnet from "./components/reactbits/Magnet";
import ShinyText from "./components/reactbits/ShinyText";
import SpotlightCard from "./components/reactbits/SpotlightCard";
import TiltedCard from "./components/reactbits/TiltedCard";
import {
  achievements,
  certifications,
  educationTimeline,
  experiences,
  highlights,
  personal,
  projects,
  skills,
  socials
} from "./data/portfolio";

const BackgroundFX = lazy(() => import("./components/BackgroundFX"));
const HeroScene = lazy(() => import("./components/HeroScene"));

gsap.registerPlugin(ScrollTrigger);

function Hero({ copiedEmail, onCopyEmail }) {
  const heroRef = useRef(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion || !heroRef.current) return undefined;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.from(".hero-3d-stage", {
        autoAlpha: 0,
        y: 26,
        scale: 0.96,
        duration: 0.8,
        clearProps: "transform"
      })
        .from(
          ".hero-stagger",
          {
            autoAlpha: 0,
            y: 22,
            stagger: 0.08,
            duration: 0.65,
            clearProps: "transform"
          },
          "-=0.55"
        )
        .from(
          ".hero-metric-card",
          {
            autoAlpha: 0,
            y: 18,
            stagger: 0.07,
            duration: 0.55,
            clearProps: "transform"
          },
          "-=0.35"
        );

      gsap.to(".hero-3d-stage", {
        y: -36,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 0.8
        }
      });
    }, heroRef);

    return () => ctx.revert();
  }, [reduceMotion]);

  return (
    <section ref={heroRef} id="home" className="hero-section mockup-hero">
      <div className="hero-inner">
        <div className="hero-visual-col">
          <div className="hero-3d-stage" aria-label="Interactive 3D developer workspace">
            <Suspense fallback={<div className="hero-3d-loading" aria-hidden="true" />}>
              <HeroScene />
            </Suspense>
          </div>
          <a className="hero-scroll-pill hero-stagger" href="#about">
            <span className="mouse-icon" aria-hidden="true" />
            <span>
              <strong>
                <ShinyText text="Click to explore" speed={3.4} />
              </strong>
              <small>Scroll down for projects &amp; experience</small>
            </span>
          </a>
        </div>

        <div className="hero-copy-col">
          <div className="hero-availability hero-stagger">
            <span className="availability-dot" aria-hidden="true" />
            <span>{personal.availability}</span>
          </div>

          <h1 className="hero-stagger">
            {personal.name}
            <span className="hero-headline-sub">{personal.headline}</span>
          </h1>

          <p className="hero-role hero-stagger">
            Focused on <TypingText words={personal.typingRoles} />
          </p>

          <p className="hero-summary hero-stagger">
            I&apos;m an MCA candidate at <strong>{personal.college}</strong> with an 8.88 CGPA.
            My internships at <strong>GTT Data Solutions Ltd.</strong> and{" "}
            <strong>Vital Skills · IIT Kanpur Techkriti</strong> covered machine learning and Java.
            I build Java and Spring Boot services, React interfaces, and applied NLP and computer-vision systems.
          </p>

          <div className="hero-actions hero-stagger">
            <Magnet padding={24} magnetStrength={4}>
              <a className="btn btn-primary" href="#projects">
                Explore Projects <FaArrowDown aria-hidden="true" />
              </a>
            </Magnet>
            <Magnet padding={24} magnetStrength={4}>
              <a
                className="btn btn-secondary"
                href={personal.resume}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaFileAlt aria-hidden="true" /> View Resume
              </a>
            </Magnet>
            <button
              className="btn btn-ghost"
              type="button"
              onClick={onCopyEmail}
              aria-label="Copy email address"
            >
              {copiedEmail ? <FaCheck aria-hidden="true" /> : <FaCopy aria-hidden="true" />}
              {copiedEmail ? "Email Copied" : "Copy Email"}
            </button>
          </div>

          <div className="hero-metrics" aria-label="Key recruiter highlights">
            {highlights.map((item) => (
              <SpotlightCard className="hero-metric-card glass-card" key={item.label}>
                <strong className="metric-value">
                  {item.value}
                  {item.suffix && <span>{item.suffix}</span>}
                </strong>
                <span className="metric-label">{item.label}</span>
                <small className="metric-detail">{item.detail}</small>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function SocialDock() {
  const dockItems = [
    ...socials.map((social) => ({
      label: social.label,
      href: social.href,
      icon: social.icon,
      external: true
    })),
    {
      label: "Email",
      ariaLabel: "Email Bhavesh",
      href: `mailto:${personal.email}`,
      icon: FaEnvelope,
      external: false
    }
  ];

  return (
    <div className="social-dock-wrap">
      <Dock items={dockItems} className="social-dock" baseSize={38} magnification={52} distance={100} />
    </div>
  );
}

function About() {
  return (
    <AnimatedSection id="about">
      <SectionHeading
        kicker="About Me"
        title="Backend discipline paired with applied AI curiosity."
      />
      <div className="about-grid">
        <SpotlightCard className="glass-card about-card gs-reveal">
          <div className="about-copy">
            <p id="about-details">
              I&apos;m <strong>{personal.name}</strong>, an MCA candidate at{" "}
              <strong>{personal.college}</strong>. My work focuses on Java full-stack development,
              Spring Boot APIs, relational databases, and practical machine learning.
            </p>
            <p>
              My internships and projects include <strong>ProblemCircle</strong>,{" "}
              <strong>FlowerSense AI</strong>, and <strong>Java Intranet Chat &amp; Whiteboard</strong>.
              I work across data models, APIs, application logic, and user-facing screens.
            </p>
            <div className="about-pillars">
              <div>
                <strong>Backend Engineering</strong>
                <small>Java 21 · Spring Boot 3 · JWT · PostgreSQL</small>
              </div>
              <div>
                <strong>Full-Stack Delivery</strong>
                <small>React.js · Django · REST APIs · Docker</small>
              </div>
              <div>
                <strong>Applied AI / ML</strong>
                <small>TensorFlow · Keras · BERT · Computer Vision</small>
              </div>
            </div>
          </div>
        </SpotlightCard>

        <div className="about-facts gs-stagger-group">
          <SpotlightCard className="fact-card glass-card gs-stagger-item">
            <span className="fact-icon" aria-hidden="true">
              <FaGraduationCap />
            </span>
            <div>
              <span className="fact-kicker">Education</span>
              <h3>MCA · Expected 2027</h3>
              <p>Trinity Academy of Engineering, Pune · CGPA 8.88/10.00</p>
            </div>
          </SpotlightCard>
          <SpotlightCard
            className="fact-card glass-card gs-stagger-item"
            spotlightColor="rgba(168, 85, 247, 0.16)"
          >
            <span className="fact-icon" aria-hidden="true">
              <FaBriefcase />
            </span>
            <div>
              <span className="fact-kicker">Industry Exposure</span>
              <h3>2 Completed Internships</h3>
              <p>GTT Data Solutions Ltd. (ML) &amp; Vital Skills · IIT Kanpur Techkriti (Java)</p>
            </div>
          </SpotlightCard>
          <SpotlightCard className="fact-card glass-card gs-stagger-item">
            <span className="fact-icon" aria-hidden="true">
              <FaMapMarkerAlt />
            </span>
            <div>
              <span className="fact-kicker">Location &amp; Availability</span>
              <h3>Pune, Maharashtra</h3>
              <p>Available for Java Full Stack, Backend &amp; SDE Intern/Entry-Level roles</p>
            </div>
          </SpotlightCard>
        </div>
      </div>
    </AnimatedSection>
  );
}

function Skills() {
  return (
    <AnimatedSection id="skills">
      <SectionHeading
        kicker="Technical Toolkit"
        title="Languages, frameworks, databases, and ML tools I build with."
      />
      <div className="skills-grid gs-stagger-group">
        {skills.map((group) => {
          const GroupIcon = group.icon;
          return (
            <TiltedCard
              className="glass-card skill-group tilt-card gs-stagger-item"
              key={group.group}
              rotateAmplitude={6}
              scaleOnHover={1.02}
            >
              <div className="skill-group-header">
                <span className="skill-group-icon" aria-hidden="true">
                  <GroupIcon />
                </span>
                <h3>{group.group}</h3>
              </div>
              <div className="skill-list">
                {group.items.map((skill) => {
                  const Icon = skill.icon;
                  return (
                    <a
                      className="skill-chip"
                      key={skill.name}
                      href={skill.href}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <Icon aria-hidden="true" />
                      <span>{skill.name}</span>
                    </a>
                  );
                })}
              </div>
            </TiltedCard>
          );
        })}
      </div>
    </AnimatedSection>
  );
}

function Experience() {
  return (
    <AnimatedSection id="experience">
      <SectionHeading
        kicker="Experience &amp; Internships"
        title="Hands-on engineering experience across ML workflows and Java."
      />
      <div className="experience-grid gs-stagger-group">
        {experiences.map((item) => (
          <SpotlightCard
            key={`${item.company}-${item.dates}`}
            className="glass-card experience-card gs-stagger-item"
            spotlightColor="rgba(59, 130, 246, 0.16)"
          >
            <div className="experience-top">
              <div>
                <p className="section-kicker">{item.dates} · {item.location}</p>
                <h3>{item.role}</h3>
                <p className="experience-company">{item.company}</p>
              </div>
              <span className="experience-badge">{item.badge}</span>
            </div>
            <p className="experience-summary">{item.summary}</p>
            <ul className="project-feature-list">
              {item.highlights.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <div className="tech-pills">
              {item.tech.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>
          </SpotlightCard>
        ))}
      </div>
    </AnimatedSection>
  );
}

function ProjectModal({ project, onClose }) {
  const lenis = useLenis();

  useEffect(() => {
    if (!project) return undefined;
    lenis?.stop();

    const onKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      lenis?.start();
    };
  }, [lenis, onClose, project]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="modal-backdrop rb-modal-backdrop"
          role="presentation"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
        >
          <motion.div
            className="project-modal glass-card rb-modal-panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            data-lenis-prevent
            initial={{ opacity: 0, scale: 0.92, y: 28 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 18 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="modal-close"
              type="button"
              onClick={onClose}
              aria-label="Close project details"
            >
              ×
            </button>
            <p className="section-kicker">{project.category}</p>
            <h3 id="project-modal-title">{project.title}</h3>
            <div className="project-detail-grid">
              <div>
                <strong>Problem</strong>
                <p>{project.description}</p>
              </div>
              <div>
                <strong>Approach</strong>
                <p>{project.details}</p>
              </div>
            </div>
            <div className="project-detail-grid">
              <div>
                <strong>My Role</strong>
                <p>{project.role}</p>
              </div>
              <div>
                <strong>Outcome</strong>
                <p>{project.impact}</p>
              </div>
            </div>
            <div className="project-modal-architecture">
              <strong>Architecture / Technologies</strong>
              <div className="tech-pills">
                {project.tech.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
            </div>
            <ul className="project-feature-list">
              {project.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
            <div className="project-actions">
              <a className="btn btn-primary" href={project.github} target="_blank" rel="noreferrer">
                <FaGithub aria-hidden="true" /> View Source on GitHub
              </a>
              {project.live && project.live !== "#" && (
                <a className="btn btn-secondary" href={project.live} target="_blank" rel="noreferrer">
                  <FaExternalLinkAlt aria-hidden="true" /> Live Demo
                </a>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

const PROJECT_FILTERS = [
  { id: "all", label: "All Projects" },
  { id: "fullstack", label: "Java & Full Stack" },
  { id: "ai", label: "AI & ML" }
];

function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeFilter, setActiveFilter] = useState("all");

  const filteredProjects = useMemo(() => {
    if (activeFilter === "all") return projects;
    return projects.filter((project) => project.filterKey === activeFilter);
  }, [activeFilter]);

  useEffect(() => {
    const timer = window.setTimeout(() => ScrollTrigger.refresh(), 160);
    return () => window.clearTimeout(timer);
  }, [activeFilter]);

  return (
    <AnimatedSection id="projects">
      <div className="projects-header-row">
        <SectionHeading
          kicker="Selected Projects"
          title="Production-minded builds across Spring Boot, React, and ML."
        />
        <div className="project-filters" role="tablist" aria-label="Filter projects by category">
          {PROJECT_FILTERS.map((filter) => (
            <button
              key={filter.id}
              type="button"
              role="tab"
              aria-selected={activeFilter === filter.id}
              className={`filter-pill ${activeFilter === filter.id ? "is-active" : ""}`}
              onClick={() => setActiveFilter(filter.id)}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </div>

      <div className="project-grid">
        {filteredProjects.map((project, index) => {
          const PrimaryIcon = project.icons?.[0];
          const SecondaryIcon = project.icons?.[1];
          return (
            <motion.div
              key={project.title}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: index * 0.05 }}
            >
              <TiltedCard
                className="glass-card project-card tilt-card"
                rotateAmplitude={4}
                scaleOnHover={1.012}
              >
                <div className="project-shot">
                  <div className="project-window">
                    <span />
                    <span />
                    <span />
                  </div>
                  {PrimaryIcon && (
                    <div className="project-shot-icons" aria-hidden="true">
                      <PrimaryIcon />
                      {SecondaryIcon && <SecondaryIcon />}
                    </div>
                  )}
                  <div className="project-shot-footer">
                    <span className="project-badge">{project.badge}</span>
                    <strong>{project.category}</strong>
                  </div>
                  <span className="project-shot-label">{project.title}</span>
                </div>

                <div className="project-body">
                  <p className="section-kicker">{project.category}</p>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <ul className="project-feature-list compact">
                    {project.features.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>
                  <div className="tech-pills">
                    {project.tech.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>
                  <div className="project-actions">
                    <Magnet padding={20} magnetStrength={4.5}>
                      <a className="mini-btn mini-btn-accent" href={project.github} target="_blank" rel="noreferrer">
                        <FaGithub aria-hidden="true" /> GitHub Repo
                      </a>
                    </Magnet>
                    {project.live && project.live !== "#" && (
                      <a className="mini-btn" href={project.live} target="_blank" rel="noreferrer">
                        <FaExternalLinkAlt aria-hidden="true" /> Live Demo
                      </a>
                    )}
                    <Magnet padding={20} magnetStrength={4.5}>
                      <button
                        className="mini-btn"
                        type="button"
                        onClick={() => setSelectedProject(project)}
                      >
                        Architecture &amp; Details
                      </button>
                    </Magnet>
                  </div>
                </div>
              </TiltedCard>
            </motion.div>
          );
        })}
      </div>
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </AnimatedSection>
  );
}

function Education() {
  return (
    <AnimatedSection id="education">
      <SectionHeading
        kicker="Education"
        title="Academic progression with consistent engineering focus."
      />
      <div className="timeline timeline-education gs-stagger-group">
        {educationTimeline.map((item) => (
          <SpotlightCard
            key={item.title}
            className={`timeline-item glass-card gs-stagger-item ${item.current ? "is-current" : ""}`}
            spotlightColor="rgba(34, 211, 238, 0.14)"
          >
            <div className="edu-header">
              <span>{item.year}</span>
              <strong className="edu-score">{item.score}</strong>
            </div>
            <h3>{item.title}</h3>
            <p className="edu-place">{item.place}</p>
            <p>{item.description}</p>
          </SpotlightCard>
        ))}
      </div>
    </AnimatedSection>
  );
}

function Certifications() {
  return (
    <AnimatedSection id="certifications">
      <SectionHeading
        kicker="Certifications"
        title="Verified training across machine learning, Java, and languages."
      />
      <div className="cert-grid gs-stagger-group">
        {certifications.map((cert, index) => (
          <TiltedCard
            className="glass-card cert-card gs-stagger-item"
            key={cert.title}
            rotateAmplitude={6}
            scaleOnHover={1.02}
          >
            <span>0{index + 1}</span>
            <h3>{cert.title}</h3>
            <p className="cert-issuer">{cert.issuer}</p>
            <p className="cert-detail">{cert.detail}</p>
          </TiltedCard>
        ))}
      </div>
    </AnimatedSection>
  );
}

function Achievements() {
  return (
    <AnimatedSection id="achievements">
      <SectionHeading
        kicker="Hackathons &amp; Achievements"
        title="Competitive problem-solving, research, and teamwork."
      />
      <div className="achievement-grid gs-stagger-group">
        {achievements.map((achievement) => (
          <TiltedCard
            className="glass-card achievement-card gs-stagger-item"
            key={achievement.title}
            rotateAmplitude={5}
            scaleOnHover={1.02}
            spotlightColor="rgba(168, 85, 247, 0.16)"
          >
            <p className="section-kicker">{achievement.tag}</p>
            <h3>{achievement.title}</h3>
            <p>{achievement.description}</p>
          </TiltedCard>
        ))}
      </div>
    </AnimatedSection>
  );
}

function Contact({ copiedEmail, onCopyEmail }) {
  const formRef = useRef(null);
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);

  const sendEmail = async (event) => {
    event.preventDefault();
    const form = formRef.current;
    if (!form) return;

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      const formData = new FormData(form);
      const name = String(formData.get("from_name") || "").trim();
      const fromEmail = String(formData.get("from_email") || "").trim();
      const phone = String(formData.get("phone") || "").trim();
      const subject = String(formData.get("subject") || "Portfolio Inquiry").trim();
      const message = String(formData.get("message") || "").trim();

      const body = [
        message,
        "",
        `---`,
        `From: ${name}`,
        `Email: ${fromEmail}`,
        phone ? `Phone: ${phone}` : null
      ]
        .filter(Boolean)
        .join("\n");

      const mailtoUrl = `mailto:${personal.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      window.location.href = mailtoUrl;
      setStatus("Opened your email client with the message pre-filled.");
      return;
    }

    setSending(true);
    setStatus("Sending message...");

    try {
      await emailjs.sendForm(serviceId, templateId, form, { publicKey });
      form.reset();
      setStatus("Message sent successfully. I will get back to you shortly.");
    } catch {
      setStatus("Delivery failed. Please email me directly or copy my email below.");
    } finally {
      setSending(false);
    }
  };

  return (
    <AnimatedSection id="contact">
      <SectionHeading
        kicker="Contact"
        title="Hiring for Java Full Stack, Backend, or AI/ML? Let's connect."
      />
      <div className="contact-grid gs-stagger-group">
        <SpotlightCard
          as="form"
          className="glass-card contact-form gs-stagger-item"
          ref={formRef}
          onSubmit={sendEmail}
        >
          <label>
            Full Name
            <input name="from_name" type="text" placeholder="Recruiter / Hiring Manager" required />
          </label>
          <label>
            Email Address
            <input name="from_email" type="email" placeholder="you@company.com" required />
          </label>
          <label>
            Phone Number (Optional)
            <input name="phone" type="tel" placeholder="+91 ..." />
          </label>
          <label>
            Subject
            <input name="subject" type="text" placeholder="Software Engineer / Intern Opportunity" required />
          </label>
          <label className="full-span">
            Message
            <textarea name="message" rows="5" placeholder="Share role details, interview schedule, or project inquiry..." required />
          </label>
          <div className="full-span">
            <Magnet padding={24} magnetStrength={4} className="w-full">
              <button className="btn btn-primary w-full" type="submit" disabled={sending}>
                <FiSend aria-hidden="true" /> {sending ? "Sending..." : "Send Message"}
              </button>
            </Magnet>
          </div>
          {status && (
            <p className="form-status full-span" role="status" aria-live="polite">
              {status}
            </p>
          )}
        </SpotlightCard>

        <SpotlightCard className="glass-card contact-card gs-stagger-item">
          <div className="contact-card-header">
            <p className="section-kicker">Direct Channels</p>
            <h3>Reach out directly</h3>
          </div>
          <a href={`mailto:${personal.email}`}>
            <FaEnvelope aria-hidden="true" /> {personal.email}
          </a>
          <button type="button" className="contact-copy-btn" onClick={onCopyEmail}>
            {copiedEmail ? <FaCheck aria-hidden="true" /> : <FaCopy aria-hidden="true" />}
            {copiedEmail ? "Email copied to clipboard" : "Copy email address"}
          </button>
          <a href={`tel:${personal.phone.replaceAll(" ", "")}`}>
            <FaPhoneAlt aria-hidden="true" /> {personal.phone}
          </a>
          {socials.map((social) => {
            const Icon = social.icon;
            return (
              <a key={social.label} href={social.href} target="_blank" rel="noreferrer">
                <Icon aria-hidden="true" /> {social.label} Profile
              </a>
            );
          })}
          <a href={personal.resume} target="_blank" rel="noopener noreferrer">
            <FaFileAlt aria-hidden="true" /> Download Resume (PDF)
          </a>
        </SpotlightCard>
      </div>
    </AnimatedSection>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div>
        <strong>{personal.name}</strong>
        <p>
          © {new Date().getFullYear()} · Java Full Stack Developer &amp; Applied AI/ML Engineer · Pune,
          India
        </p>
      </div>
      <div className="footer-actions">
        {socials.map((social) => {
          const Icon = social.icon;
          return (
            <a key={social.label} href={social.href} target="_blank" rel="noreferrer" aria-label={social.label}>
              <Icon aria-hidden="true" />
            </a>
          );
        })}
        <a href="#home" aria-label="Back to top">
          <FaArrowUp aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}

function PortfolioApp() {
  const reduceMotion = useReducedMotion();
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      window.location.href = `mailto:${personal.email}`;
    }
  };

  useEffect(() => {
    if (reduceMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.utils.toArray(".gs-reveal").forEach((element) => {
        gsap.from(element, {
          autoAlpha: 0,
          y: 30,
          duration: 0.7,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: element,
            start: "top 90%",
            once: true
          }
        });
      });

      gsap.utils.toArray(".gs-stagger-group").forEach((group) => {
        const items = group.querySelectorAll(".gs-stagger-item");
        if (!items.length) return;

        gsap.from(items, {
          autoAlpha: 0,
          y: 32,
          duration: 0.65,
          stagger: 0.09,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: group,
            start: "top 88%",
            once: true
          }
        });
      });
    });

    const refreshId = window.setTimeout(() => ScrollTrigger.refresh(), 260);

    return () => {
      window.clearTimeout(refreshId);
      ctx.revert();
    };
  }, [reduceMotion]);

  return (
    <ClickSpark sparkSize={11} sparkRadius={26} sparkCount={8} duration={420}>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Suspense fallback={null}>
        <BackgroundFX />
      </Suspense>
      <ScrollProgress />
      <Navbar />
      <SocialDock />
      <main id="main-content">
        <Hero copiedEmail={copiedEmail} onCopyEmail={handleCopyEmail} />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Certifications />
        <Achievements />
        <Contact copiedEmail={copiedEmail} onCopyEmail={handleCopyEmail} />
      </main>
      <Footer />
    </ClickSpark>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <SmoothScroll>
        <PortfolioApp />
      </SmoothScroll>
    </MotionConfig>
  );
}
