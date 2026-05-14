import { useState } from "react";
import { motion, AnimatePresence, PanInfo } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { projects } from "@/data/projects";

const SWIPE_THRESHOLD = 80;

export default function Home() {
  const [activeProject, setActiveProject] = useState(0);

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
    <div className="relative min-h-screen w-full bg-background selection:bg-black selection:text-white">
      {/* Ambient Blobs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] rounded-full bg-[#BEFF6E] opacity-30 blur-[120px] animate-float" />
        <div className="absolute top-[20%] right-[-10%] w-[500px] h-[500px] rounded-full bg-[#C9A6FF] opacity-30 blur-[120px] animate-float-delayed" />
        <div className="absolute bottom-[-10%] left-[20%] w-[700px] h-[700px] rounded-full bg-[#A6D8FF] opacity-25 blur-[120px] animate-float-slow" />
        <div className="absolute top-[40%] left-[60%] w-[400px] h-[400px] rounded-full bg-[#FFB3D1] opacity-30 blur-[120px] animate-float" />
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 left-0 w-full z-50 bg-black text-white px-8 py-6 flex justify-between items-center">
        <div className="text-xl font-serif font-bold tracking-tight">bloomhaus studio</div>
        <div className="hidden md:flex items-center space-x-8 text-sm font-medium">
          <a href="#work" className="hover:opacity-70 transition-opacity">Work</a>
          <a href="#about" className="hover:opacity-70 transition-opacity">About</a>
          <a
            href="#contact"
            className="px-5 py-2 rounded-full border border-white hover:bg-white hover:text-black transition-colors"
            data-testid="nav-lets-talk"
          >
            Let's Talk
          </a>
        </div>
      </nav>

      <main className="relative z-10">
        {/* Hero Section */}
        <section
          className="relative h-screen w-full overflow-hidden flex flex-col"
          id="work"
        >
          {/* Blurred fullscreen background — transitions with active project */}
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
              {/* Dark overlay */}
              <div className="absolute inset-0 bg-black/55" />
            </motion.div>
          </AnimatePresence>

          {/* Content layer */}
          <div className="relative z-10 flex flex-col h-full pt-20">

            {/* Project title — top center */}
            <div className="flex-1 flex flex-col items-center justify-center pb-4 px-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`title-${activeProject}`}
                  className="text-center"
                  initial={{ opacity: 0, y: -16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 16 }}
                  transition={{ duration: 0.35 }}
                >
                  <span className="block text-white/60 text-xs font-bold tracking-[0.25em] uppercase mb-3">
                    {projects[activeProject].platform}
                  </span>
                  <h2
                    className="font-serif font-bold text-white leading-none"
                    style={{ fontSize: "clamp(3rem, 10vw, 7rem)" }}
                    data-testid="hero-title"
                  >
                    {projects[activeProject].name}
                  </h2>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Three-card carousel row */}
            <div
              className="relative flex items-center justify-center w-full overflow-visible"
              style={{ height: "220px" }}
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
                const xPos = wrappedOffset * 230;
                const scale = isActive ? 1 : 0.82;
                const opacity = isActive ? 1 : 0.55;
                const zIndex = isActive ? 10 : 5;

                return (
                  <motion.div
                    key={project.id}
                    className="absolute rounded-2xl overflow-hidden shadow-2xl"
                    style={{
                      width: "min(280px, 42vw)",
                      aspectRatio: "4/3",
                      zIndex,
                      cursor: isActive ? "grab" : "pointer",
                      touchAction: isActive ? "none" : "auto",
                      outline: isActive ? `2px solid rgba(255,255,255,0.6)` : "none",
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

            {/* Tagline — bottom center */}
            <div className="flex flex-col items-center pb-10 pt-8 px-8 gap-4">
              <AnimatePresence mode="wait">
                <motion.p
                  key={`tag-${activeProject}`}
                  className="text-white/80 text-center font-sans text-sm tracking-wide max-w-lg leading-relaxed"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  data-testid="hero-tagline"
                >
                  {projects[activeProject].tagline}
                </motion.p>
              </AnimatePresence>

              {/* Dot indicators */}
              <div className="flex gap-1.5">
                {projects.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => goTo(i)}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      i === activeProject
                        ? "bg-white w-5"
                        : "bg-white/30 w-1.5"
                    }`}
                    data-testid={`dot-indicator-${i}`}
                    aria-label={`Go to project ${i + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Project Detail — expands below hero */}
        <section className="py-32 px-8 max-w-5xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeProject}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="grid md:grid-cols-2 gap-16 items-center"
            >
              <div>
                <span
                  className="text-xs font-bold tracking-[0.2em] uppercase mb-4 block"
                  style={{ color: projects[activeProject].color === "#BEFF6E" ? "#5c8a00" : projects[activeProject].color }}
                  data-testid="project-detail-platform"
                >
                  {projects[activeProject].platform}
                </span>
                <h3 className="text-5xl font-serif font-bold mb-6 text-black" data-testid="project-detail-name">
                  {projects[activeProject].name}
                </h3>
                <p className="text-xl text-gray-600 font-sans mb-8 leading-relaxed" data-testid="project-detail-tagline">
                  {projects[activeProject].tagline}
                </p>
                <a
                  href="#"
                  className="inline-flex items-center gap-2 text-sm font-bold tracking-wider uppercase border-b-2 border-black pb-1 hover:text-gray-500 hover:border-gray-500 transition-colors"
                  data-testid="project-detail-link"
                >
                  View Project <ChevronRight className="w-4 h-4" />
                </a>
              </div>
              <div className="aspect-square rounded-2xl overflow-hidden">
                <img
                  src={projects[activeProject].image}
                  alt={projects[activeProject].name}
                  className="w-full h-full object-cover"
                  data-testid="project-detail-image"
                />
              </div>
            </motion.div>
          </AnimatePresence>
        </section>

        {/* All Projects Grid */}
        <section className="py-32 px-8 bg-white/50 backdrop-blur-sm border-t border-black/5" id="selected-work">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl font-serif font-bold mb-16 text-center">Selected Work</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {projects.map((project) => (
                <div
                  key={project.id}
                  className="group cursor-pointer"
                  onClick={() => {
                    goTo(projects.indexOf(project));
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  data-testid={`grid-card-${project.id}`}
                >
                  <div className="aspect-[4/3] rounded-xl overflow-hidden mb-6 relative">
                    <img
                      src={project.image}
                      alt={project.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                  <h4 className="text-2xl font-serif font-bold mb-2 group-hover:text-gray-500 transition-colors">
                    {project.name}
                  </h4>
                  <p className="text-sm text-gray-500">{project.platform}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* About Section */}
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

        {/* Contact Section */}
        <section id="contact" className="py-40 px-8 bg-black text-white text-center rounded-t-[3rem]">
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

      {/* Footer */}
      <footer className="bg-black text-white py-16 px-8 border-t border-white/10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          <div>
            <p className="text-lg font-serif font-bold mb-1">bloomhaus studio</p>
            <p className="text-sm text-gray-400">Craft-driven mobile &amp; web products for brands that mean it.</p>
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
          <p className="text-xs text-gray-600">© {new Date().getFullYear()} bloomhaus studio. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
