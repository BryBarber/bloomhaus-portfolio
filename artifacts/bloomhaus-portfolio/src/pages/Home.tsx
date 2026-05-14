import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight } from "lucide-react";

export const projects = [
  {
    id: 1,
    name: "GrocerAI",
    tagline: "Smart meal planning that makes grocery shopping a seamless experience.",
    platform: "Mobile",
    color: "#BEFF6E",
    image: "/images/project-1.png",
  },
  {
    id: 2,
    name: "Bloom",
    tagline: "Virtual staging & listing photo enhancer.",
    platform: "Mobile",
    color: "#C9A6FF",
    image: "/images/project-2.png",
  },
  {
    id: 3,
    name: "VIZI",
    tagline: "The most analog (but digital) collage & vision board builder.",
    platform: "Mobile",
    color: "#FFB3D1",
    image: "/images/project-3.png",
  },
  {
    id: 4,
    name: "HypeLink",
    tagline: "More than just a link-in-bio builder.",
    platform: "Web + Mobile",
    color: "#A6D8FF",
    image: "/images/project-4.png",
  },
  {
    id: 5,
    name: "LoomaAgent",
    tagline: "Conversational dashboard builder, insight analyst, and AI agent.",
    platform: "Web",
    color: "#C9A6FF",
    image: "/images/project-5.png",
  },
  {
    id: 6,
    name: "QUE",
    tagline: "Your guide for finding vibey hangouts, to-die-for eats, exclusive lounges and favored food trucks.",
    platform: "Mobile",
    color: "#FFB3D1",
    image: "/images/project-6.png",
  },
  {
    id: 7,
    name: "ASL Live",
    tagline: "Learn American Sign Language through guided lessons.",
    platform: "Mobile",
    color: "#A6D8FF",
    image: "/images/project-7.png",
  },
  {
    id: 8,
    name: "CurbVision",
    tagline: "Simplify door-to-door remodel sales with AI-remodel previews & contact form.",
    platform: "Web",
    color: "#BEFF6E",
    image: "/images/project-8.png",
  },
  {
    id: 9,
    name: "HypeSync",
    tagline: "Skip complicated bluetooth pairing and simply share audio & video between devices.",
    platform: "Mobile",
    color: "#A6D8FF",
    image: "/images/project-9.png",
  },
  {
    id: 10,
    name: "Feedly",
    tagline: "Multi-profile management / Algorithm vault.",
    platform: "Mobile",
    color: "#C9A6FF",
    image: "/images/project-10.png",
  },
  {
    id: 11,
    name: "ChatLingual",
    tagline: "Conversational language learning by actually speaking.",
    platform: "Mobile",
    color: "#FFB3D1",
    image: "/images/project-11.png",
  },
  {
    id: 12,
    name: "Fractal",
    tagline: "Smart time-block task assistant.",
    platform: "Mobile + Web",
    color: "#BEFF6E",
    image: "/images/project-12.png",
  },
];

export default function Home() {
  const [activeProject, setActiveProject] = useState(0);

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
      <nav className="fixed top-0 left-0 w-full z-50 bg-black text-white px-8 py-6 flex justify-between items-center mix-blend-difference">
        <div className="text-xl font-serif font-bold tracking-tight">bloomhaus studio</div>
        <div className="hidden md:flex items-center space-x-8 text-sm font-medium">
          <a href="#work" className="hover:opacity-70 transition-opacity">Work</a>
          <a href="#about" className="hover:opacity-70 transition-opacity">About</a>
          <a href="#contact" className="px-5 py-2 rounded-full border border-white hover:bg-white hover:text-black transition-colors">Let's Talk</a>
        </div>
      </nav>

      <main className="relative z-10">
        {/* Hero Section */}
        <section className="relative h-screen w-full flex items-center justify-center pt-20" id="work">
          <div className="w-full max-w-[1400px] mx-auto px-4 relative flex items-center justify-center">
            {projects.map((project, index) => {
              const isActive = index === activeProject;
              const isPrev = index === (activeProject - 1 + projects.length) % projects.length;
              const isNext = index === (activeProject + 1) % projects.length;
              
              if (!isActive && !isPrev && !isNext) return null;

              let x = 0;
              let scale = 1;
              let zIndex = 10;
              let opacity = 1;

              if (isPrev) { x = -400; scale = 0.8; zIndex = 0; opacity = 0.5; }
              if (isNext) { x = 400; scale = 0.8; zIndex = 0; opacity = 0.5; }

              return (
                <motion.div
                  key={project.id}
                  className={`absolute w-full max-w-[800px] aspect-[4/3] rounded-3xl overflow-hidden cursor-pointer shadow-2xl ${isActive ? 'shadow-black/10' : ''}`}
                  initial={false}
                  animate={{ x, scale, zIndex, opacity }}
                  transition={{ type: "spring", stiffness: 200, damping: 20 }}
                  onClick={() => setActiveProject(index)}
                  data-testid={`hero-card-${project.id}`}
                >
                  <img src={project.image} alt={project.name} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-black/20" />
                  {isActive && (
                    <motion.div 
                      className="absolute inset-x-0 bottom-0 p-12 bg-gradient-to-t from-black/80 via-black/40 to-transparent text-white"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 }}
                    >
                      <div className="flex items-center gap-3 mb-4">
                        <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-semibold tracking-wider uppercase">{project.platform}</span>
                      </div>
                      <h2 className="text-5xl font-serif font-bold mb-4">{project.name}</h2>
                      <p className="text-lg font-sans text-white/90 max-w-lg">{project.tagline}</p>
                    </motion.div>
                  )}
                </motion.div>
              );
            })}
          </div>
          <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex gap-4 items-center">
            <button 
              onClick={() => setActiveProject((prev) => (prev - 1 + projects.length) % projects.length)}
              className="w-12 h-12 rounded-full border border-black/10 flex items-center justify-center hover:bg-black/5 transition-colors"
              data-testid="carousel-prev"
            >
              <ChevronRight className="w-5 h-5 rotate-180" />
            </button>
            <div className="text-sm font-medium tracking-widest">{activeProject + 1} / {projects.length}</div>
            <button 
              onClick={() => setActiveProject((prev) => (prev + 1) % projects.length)}
              className="w-12 h-12 rounded-full border border-black/10 flex items-center justify-center hover:bg-black/5 transition-colors"
              data-testid="carousel-next"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </section>

        {/* Project Detail */}
        <section className="py-32 px-8 max-w-5xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeProject}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="grid md:grid-cols-2 gap-16 items-center"
            >
              <div>
                <span className="text-sm font-bold tracking-widest uppercase mb-4 block" style={{ color: projects[activeProject].color }}>
                  {projects[activeProject].platform}
                </span>
                <h3 className="text-5xl font-serif font-bold mb-6 text-black">{projects[activeProject].name}</h3>
                <p className="text-xl text-gray-600 font-sans mb-8 leading-relaxed">
                  {projects[activeProject].tagline}
                </p>
                <a href="#" className="inline-flex items-center gap-2 text-sm font-bold tracking-wider uppercase border-b-2 border-black pb-1 hover:text-gray-600 hover:border-gray-600 transition-colors">
                  View Project <ChevronRight className="w-4 h-4" />
                </a>
              </div>
              <div className="aspect-square rounded-2xl overflow-hidden">
                <img src={projects[activeProject].image} alt={projects[activeProject].name} className="w-full h-full object-cover" />
              </div>
            </motion.div>
          </AnimatePresence>
        </section>

        {/* All Projects Grid */}
        <section className="py-32 px-8 bg-white/50 backdrop-blur-sm border-t border-black/5">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl font-serif font-bold mb-16 text-center">Selected Work</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {projects.map((project) => (
                <div key={project.id} className="group cursor-pointer">
                  <div className="aspect-[4/3] rounded-xl overflow-hidden mb-6 relative">
                    <img src={project.image} alt={project.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                  <h4 className="text-2xl font-serif font-bold mb-2 group-hover:text-gray-600 transition-colors">{project.name}</h4>
                  <p className="text-sm text-gray-500">{project.platform}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-40 px-8 max-w-4xl mx-auto text-center">
          <h2 className="text-5xl md:text-6xl font-serif font-bold mb-12 leading-tight">
            We build digital products for brands that take craft seriously.
          </h2>
          <p className="text-xl md:text-2xl text-gray-600 font-sans leading-relaxed">
            bloomhaus studio is a creative development partner. We blend high-end editorial design with deep technical expertise to create web and mobile experiences that feel alive. We don't just write code; we craft digital spaces.
          </p>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-40 px-8 bg-black text-white text-center rounded-t-[3rem]">
          <h2 className="text-5xl md:text-7xl font-serif font-bold mb-12">Let's build something together.</h2>
          <a href="mailto:hello@bloomhaus.studio" className="inline-flex items-center gap-3 px-8 py-4 bg-white text-black rounded-full text-lg font-bold hover:bg-gray-200 transition-colors">
            hello@bloomhaus.studio
          </a>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-black text-gray-400 py-12 px-8 text-center border-t border-white/10">
        <p className="text-sm">© {new Date().getFullYear()} bloomhaus studio. All rights reserved.</p>
      </footer>
    </div>
  );
}