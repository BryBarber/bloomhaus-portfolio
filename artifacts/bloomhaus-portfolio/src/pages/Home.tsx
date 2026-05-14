import { useState, useEffect } from "react";
import { motion, AnimatePresence, PanInfo } from "framer-motion";
import { projects } from "@/data/projects";
import ProjectDetail from "@/components/ProjectDetail";

const SWIPE_THRESHOLD = 80;

export default function Home() {
  const [activeProject, setActiveProject] = useState(0);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  function goTo(index: number) {
    setActiveProject((index + projects.length) % projects.length);
  }

  function handleDragEnd(_: unknown, info: PanInfo) {
    if (info.offset.x < -SWIPE_THRESHOLD) {
      goTo(activeProject + 1);
    } else if (info.offset.x > SWIPE_THRESHOLD) {
      goTo(activeProject - 1);
    }
  }

  return (
    <div className="relative min-h-screen w-full bg-white selection:bg-black selection:text-white">

      {/* ── Navigation ── */}
      <nav
        className={`fixed top-0 left-0 w-full z-50 px-8 py-5 grid grid-cols-3 items-center transition-all duration-300 ${
          scrolled
            ? "bg-white/96 backdrop-blur-md border-b border-black/8 text-black"
            : "text-white"
        }`}
      >
        {/* Left: empty balance column */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium opacity-0 pointer-events-none">
          <span>Work</span>
          <span>About</span>
        </div>

        {/* Center: logo */}
        <div
          className={`text-xl font-serif font-bold tracking-tight text-center transition-colors ${
            scrolled ? "text-black" : "text-white"
          }`}
        >
          bloomhaus studio
        </div>

        {/* Right: nav links */}
        <div
          className={`hidden md:flex items-center justify-end gap-8 text-sm font-medium transition-colors ${
            scrolled ? "text-black" : "text-white"
          }`}
        >
          <a href="#work" className="hover:opacity-60 transition-opacity">
            Work
          </a>
          <a href="#about" className="hover:opacity-60 transition-opacity">
            About
          </a>
          <a
            href="#contact"
            className={`px-5 py-2 rounded-full border transition-colors ${
              scrolled
                ? "border-black hover:bg-black hover:text-white"
                : "border-white hover:bg-white hover:text-black"
            }`}
            data-testid="nav-lets-talk"
          >
            Let's Talk
          </a>
        </div>
      </nav>

      <main>
        {/* ── Hero ── */}
        <section
          className="relative h-screen w-full overflow-hidden flex flex-col"
          id="work"
        >
          {/* Blurred fullscreen background */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`bg-${activeProject}`}
              className="absolute inset-0 z-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
            >
              <img
                src={projects[activeProject].image}
                alt=""
                aria-hidden
                className="w-full h-full object-cover scale-110"
                style={{ filter: "blur(28px)" }}
                draggable={false}
              />
              {/* Gradient: darker at top for nav legibility, medium overall */}
              <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/45 to-black/60" />
            </motion.div>
          </AnimatePresence>

          {/* Content layer — no top padding; title fills upper half naturally */}
          <div className="relative z-10 flex flex-col h-full">

            {/* Title — upper portion, equal flex to bottom */}
            <div className="flex-[3] flex flex-col items-center justify-center px-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`title-${activeProject}`}
                  className="text-center"
                  initial={{ opacity: 0, y: -14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 14 }}
                  transition={{ duration: 0.35 }}
                >
                  <span className="block text-white/55 text-xs font-bold tracking-[0.28em] uppercase mb-4">
                    {projects[activeProject].platform}
                  </span>
                  <h2
                    className="font-serif font-bold text-white leading-none"
                    style={{ fontSize: "clamp(3.2rem, 10vw, 7.5rem)" }}
                    data-testid="hero-title"
                  >
                    {projects[activeProject].name}
                  </h2>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Card row — fixed height, sits at natural center */}
            <div
              className="relative flex items-center justify-center w-full flex-shrink-0 overflow-visible"
              style={{ height: "210px" }}
            >
              {projects.map((project, index) => {
                const offset = index - activeProject;
                const wrappedOffset =
                  offset > projects.length / 2
                    ? offset - projects.length
                    : offset < -projects.length / 2
                    ? offset + projects.length
                    : offset;

                const isVisible = Math.abs(wrappedOffset) <= 1;
                if (!isVisible) return null;

                const isActive = wrappedOffset === 0;
                const xPos = wrappedOffset * 240;
                const scale = isActive ? 1 : 0.82;
                const opacity = isActive ? 1 : 0.5;
                const zIndex = isActive ? 10 : 5;

                return (
                  <motion.div
                    key={project.id}
                    className="absolute rounded-2xl overflow-hidden shadow-2xl"
                    style={{
                      width: "min(270px, 40vw)",
                      aspectRatio: "4/3",
                      zIndex,
                      cursor: isActive ? "grab" : "pointer",
                      touchAction: isActive ? "none" : "auto",
                      outline: isActive ? "2px solid rgba(255,255,255,0.55)" : "none",
                      outlineOffset: "3px",
                    }}
                    animate={{ x: xPos, scale, opacity }}
                    transition={{ type: "spring", stiffness: 220, damping: 24 }}
                    drag={isActive ? "x" : false}
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.15}
                    onDragEnd={isActive ? handleDragEnd : undefined}
                    whileDrag={{ cursor: "grabbing" }}
                    onClick={() => !isActive && goTo(index)}
                    data-testid={`hero-card-${project.id}`}
                  >
                    <img
                      src={project.image}
                      alt={project.name}
                      className="w-full h-full object-cover pointer-events-none select-none"
                      draggable={false}
                    />
                    <div className="absolute inset-0 bg-black/10 pointer-events-none" />
                  </motion.div>
                );
              })}
            </div>

            {/* Tagline + dots — equal flex to title above */}
            <div className="flex-[3] flex flex-col items-center justify-center gap-5 px-8">
              <AnimatePresence mode="wait">
                <motion.p
                  key={`tag-${activeProject}`}
                  className="text-white/75 text-center font-sans text-sm tracking-wide max-w-md leading-relaxed"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  data-testid="hero-tagline"
                >
                  {projects[activeProject].tagline}
                </motion.p>
              </AnimatePresence>

              <div className="flex gap-1.5">
                {projects.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => goTo(i)}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      i === activeProject ? "bg-white w-5" : "bg-white/30 w-1.5"
                    }`}
                    data-testid={`dot-indicator-${i}`}
                    aria-label={`Go to project ${i + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── Project detail — full documentation below the fold ── */}
        <ProjectDetail project={projects[activeProject]} />

        {/* ── About ── */}
        <section id="about" className="py-40 px-8 max-w-4xl mx-auto text-center">
          <motion.h2
            className="text-5xl md:text-6xl font-serif font-bold mb-12 leading-tight"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            We build digital products for brands that take craft seriously.
          </motion.h2>
          <motion.p
            className="text-xl md:text-2xl text-gray-600 font-sans leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            bloomhaus studio is a creative development partner. We blend high-end editorial design
            with deep technical expertise to create web and mobile experiences that feel alive.
            We don't just write code — we craft digital spaces.
          </motion.p>
        </section>

        {/* ── Contact ── */}
        <section
          id="contact"
          className="py-40 px-8 bg-black text-white text-center rounded-t-[3rem]"
        >
          <motion.h2
            className="text-5xl md:text-7xl font-serif font-bold mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Let's build something together.
          </motion.h2>
          <a
            href="mailto:hello@bloomhaus.studio"
            className="inline-flex items-center gap-3 px-8 py-4 bg-white text-black rounded-full text-lg font-bold hover:bg-gray-200 transition-colors"
            data-testid="contact-email-link"
          >
            hello@bloomhaus.studio
          </a>
        </section>
      </main>

      {/* ── Footer ── */}
      <footer className="bg-black text-white py-16 px-8 border-t border-white/10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          <div>
            <p className="text-lg font-serif font-bold mb-1">bloomhaus studio</p>
            <p className="text-sm text-gray-400">
              Craft-driven mobile &amp; web products for brands that mean it.
            </p>
          </div>
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6 text-sm text-gray-400">
            <a
              href="mailto:hello@bloomhaus.studio"
              className="hover:text-white transition-colors"
              data-testid="footer-email"
            >
              hello@bloomhaus.studio
            </a>
            <a
              href="https://instagram.com/bloomhausstudio"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
              data-testid="footer-instagram"
            >
              Instagram
            </a>
            <a
              href="https://linkedin.com/company/bloomhaus-studio"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
              data-testid="footer-linkedin"
            >
              LinkedIn
            </a>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-10 pt-8 border-t border-white/10">
          <p className="text-xs text-gray-600">
            © {new Date().getFullYear()} bloomhaus studio. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
