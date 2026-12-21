import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import { navItems, personal } from "../data/portfolio";
import Magnet from "./reactbits/Magnet";

const VISIBLE_NAV = ["about", "skills", "experience", "projects", "education", "contact"];

export default function Navbar() {
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-30% 0px -60% 0px", threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <motion.header
      className={`nav-wrap ${scrolled ? "is-scrolled" : ""}`}
      initial={reduceMotion ? false : { y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
    >
      <nav className="navbar" aria-label="Primary navigation">
        <a href="#home" className="brand-mark" onClick={closeMenu}>
          <strong>
            Bhavesh<span>.</span>
          </strong>
        </a>

        <button
          className="nav-menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="primary-nav-links"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <FaTimes aria-hidden="true" /> : <FaBars aria-hidden="true" />}
        </button>

        <div id="primary-nav-links" className={`nav-links ${menuOpen ? "is-open" : ""}`}>
          {VISIBLE_NAV.map((item) => (
            <a
              key={item}
              href={`#${item}`}
              className={active === item ? "active" : ""}
              aria-current={active === item ? "location" : undefined}
              onClick={closeMenu}
            >
              {item}
            </a>
          ))}
          <a
            className="nav-resume mobile-only-resume"
            href={personal.resume}
            target="_blank"
            rel="noopener noreferrer"
            onClick={closeMenu}
          >
            Resume
          </a>
        </div>

        <div className="desktop-only-resume">
          <Magnet padding={28} magnetStrength={4}>
            <a
              className="nav-resume"
              href={personal.resume}
              target="_blank"
              rel="noopener noreferrer"
            >
              Resume
            </a>
          </Magnet>
        </div>
      </nav>
    </motion.header>
  );
}
