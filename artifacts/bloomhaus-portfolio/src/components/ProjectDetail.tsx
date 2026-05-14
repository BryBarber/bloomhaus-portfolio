import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Plus, Minus } from "lucide-react";
import type { Project } from "@/data/projects";

function accentColor(color: string): string {
  switch (color) {
    case "#BEFF6E": return "#5c8a00";
    case "#C9A6FF": return "#7c3aed";
    case "#FFB3D1": return "#be185d";
    case "#A6D8FF": return "#0369a1";
    default: return color;
  }
}

function Divider() {
  return (
    <div className="max-w-6xl mx-auto px-8">
      <div className="h-px bg-black/8" />
    </div>
  );
}

export default function ProjectDetail({ project }: { project: Project }) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const accent = accentColor(project.color);

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={project.id}
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -16 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="bg-white"
      >

        {/* ── 1. Project intro header ── */}
        <section className="pt-20 pb-16 px-8 max-w-6xl mx-auto">
          <div className="flex flex-wrap gap-2 mb-8">
            <span
              className="text-xs font-bold tracking-[0.2em] uppercase px-3 py-1.5 rounded-full border"
              style={{ color: accent, borderColor: accent }}
            >
              {project.platform}
            </span>
            {project.year && (
              <span className="text-xs font-medium tracking-wider px-3 py-1.5 rounded-full bg-black/5 text-gray-500">
                {project.year}
              </span>
            )}
            {project.role?.map((r) => (
              <span
                key={r}
                className="text-xs font-medium tracking-wider px-3 py-1.5 rounded-full bg-black/5 text-gray-500"
              >
                {r}
              </span>
            ))}
          </div>
          <h1
            className="font-serif font-bold text-black mb-6 leading-none"
            style={{ fontSize: "clamp(3rem, 8vw, 6.5rem)" }}
            data-testid="project-detail-name"
          >
            {project.name}
          </h1>
          <p
            className="text-xl md:text-2xl text-gray-500 font-sans leading-relaxed max-w-3xl"
            data-testid="project-detail-tagline"
          >
            {project.tagline}
          </p>
        </section>

        <Divider />

        {/* ── 2. Overview ── */}
        {project.overview && (
          <section className="py-20 px-8 max-w-6xl mx-auto">
            <span className="block text-xs font-bold tracking-[0.2em] uppercase mb-6 text-gray-400">
              Overview
            </span>
            <p className="text-xl md:text-2xl text-gray-800 font-sans leading-relaxed max-w-4xl">
              {project.overview}
            </p>
          </section>
        )}

        {/* ── 3. Main image ── */}
        <div className="px-8 max-w-6xl mx-auto mb-20">
          <div className="rounded-3xl overflow-hidden" style={{ aspectRatio: "16/9" }}>
            <img
              src={project.image}
              alt={project.name}
              className="w-full h-full object-cover"
              data-testid="project-detail-image"
            />
          </div>
        </div>

        {/* ── 4. Stats row ── */}
        {project.stats && project.stats.length > 0 && (
          <section className="py-16 px-8 max-w-6xl mx-auto">
            <div
              className="grid gap-8"
              style={{ gridTemplateColumns: `repeat(${project.stats.length}, 1fr)` }}
            >
              {project.stats.map((stat, i) => (
                <motion.div
                  key={i}
                  className="text-center"
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                >
                  <div
                    className="text-5xl md:text-6xl font-serif font-bold mb-2"
                    style={{ color: accent }}
                  >
                    {stat.value}
                  </div>
                  <div className="text-xs text-gray-500 tracking-[0.15em] uppercase font-medium">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </section>
        )}

        {/* ── 5. Challenge / Solution ── */}
        {(project.challenge || project.solution) && (
          <>
            <Divider />
            <section className="py-20 px-8 max-w-6xl mx-auto grid md:grid-cols-2 gap-16">
              {project.challenge && (
                <div>
                  <span className="block text-xs font-bold tracking-[0.2em] uppercase mb-6 text-gray-400">
                    The Challenge
                  </span>
                  <p className="text-lg text-gray-800 leading-relaxed">{project.challenge}</p>
                </div>
              )}
              {project.solution && (
                <div>
                  <span className="block text-xs font-bold tracking-[0.2em] uppercase mb-6 text-gray-400">
                    The Solution
                  </span>
                  <p className="text-lg text-gray-800 leading-relaxed">{project.solution}</p>
                </div>
              )}
            </section>
          </>
        )}

        {/* ── 6. Gallery (2-up) ── */}
        {project.gallery && project.gallery.length > 0 && (
          <div className="px-8 max-w-6xl mx-auto mb-20">
            <div className="grid grid-cols-2 gap-4">
              {project.gallery.map((img, i) => (
                <div key={i} className="rounded-2xl overflow-hidden" style={{ aspectRatio: "4/3" }}>
                  <img
                    src={img}
                    alt={`${project.name} ${i + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── 7. Timeline ── */}
        {project.timeline && project.timeline.length > 0 && (
          <>
            <Divider />
            <section className="py-20 px-8 max-w-6xl mx-auto">
              <span className="block text-xs font-bold tracking-[0.2em] uppercase mb-12 text-gray-400">
                Timeline
              </span>
              <div className="relative max-w-3xl">
                <div className="absolute left-[7px] top-2 bottom-2 w-px bg-black/10" />
                <div className="space-y-10">
                  {project.timeline.map((item, i) => (
                    <motion.div
                      key={i}
                      className="relative pl-10"
                      initial={{ opacity: 0, x: -16 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                    >
                      <div
                        className="absolute left-0 top-1.5 w-3.5 h-3.5 rounded-full border-2 border-white shadow-sm"
                        style={{ backgroundColor: accent }}
                      />
                      <span
                        className="block text-xs font-bold tracking-[0.15em] uppercase mb-1"
                        style={{ color: accent }}
                      >
                        {item.date}
                      </span>
                      <h4 className="text-lg font-serif font-bold text-black mb-2">{item.title}</h4>
                      <p className="text-gray-600 leading-relaxed">{item.description}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </section>
          </>
        )}

        {/* ── 8. Video placeholder ── */}
        <div className="px-8 max-w-6xl mx-auto mb-20">
          <div
            className="rounded-3xl overflow-hidden bg-black/90 flex flex-col items-center justify-center gap-4 relative cursor-pointer group"
            style={{ aspectRatio: "16/9" }}
          >
            <img
              src={project.image}
              alt=""
              aria-hidden
              className="absolute inset-0 w-full h-full object-cover opacity-25 blur-sm scale-105 pointer-events-none"
            />
            <div className="relative z-10 w-16 h-16 rounded-full bg-white/90 flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg">
              <Play className="w-6 h-6 text-black ml-1" fill="black" />
            </div>
            <span className="relative z-10 text-white/60 text-sm tracking-wider font-medium">
              Project walkthrough · add your video URL
            </span>
          </div>
        </div>

        {/* ── 9. Tech stack ── */}
        {project.techStack && project.techStack.length > 0 && (
          <>
            <Divider />
            <section className="py-16 px-8 max-w-6xl mx-auto">
              <span className="block text-xs font-bold tracking-[0.2em] uppercase mb-8 text-gray-400">
                Tech Stack
              </span>
              <div className="flex flex-wrap gap-3">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-4 py-2 rounded-full text-sm font-medium border"
                    style={{
                      borderColor: `${accent}50`,
                      color: accent,
                      backgroundColor: `${accent}12`,
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </section>
          </>
        )}

        {/* ── 10. Testimonial ── */}
        {project.testimonial && (
          <>
            <Divider />
            <section className="py-24 px-8 max-w-6xl mx-auto">
              <blockquote className="max-w-3xl mx-auto text-center">
                <div className="text-8xl font-serif leading-none mb-2" style={{ color: `${accent}25` }}>
                  "
                </div>
                <p className="text-2xl md:text-3xl font-serif italic text-black/80 leading-snug mb-10">
                  {project.testimonial.quote}
                </p>
                <footer>
                  <span className="block font-bold text-black text-sm tracking-[0.15em] uppercase mb-1">
                    {project.testimonial.author}
                  </span>
                  <span className="text-gray-500 text-sm">{project.testimonial.title}</span>
                </footer>
              </blockquote>
            </section>
          </>
        )}

        {/* ── 11. FAQ ── */}
        {project.faq && project.faq.length > 0 && (
          <>
            <Divider />
            <section className="py-20 px-8 max-w-6xl mx-auto">
              <span className="block text-xs font-bold tracking-[0.2em] uppercase mb-10 text-gray-400">
                FAQ
              </span>
              <div className="max-w-3xl space-y-0">
                {project.faq.map((item, i) => (
                  <div key={i} className="border-b border-black/8">
                    <button
                      onClick={() => setOpenFaq(openFaq === i ? null : i)}
                      className="w-full flex justify-between items-center py-5 text-left gap-6 group"
                    >
                      <span className="text-lg font-serif font-bold text-black group-hover:text-gray-600 transition-colors">
                        {item.question}
                      </span>
                      <span className="flex-shrink-0 w-6 h-6 rounded-full border border-black/20 flex items-center justify-center">
                        {openFaq === i ? (
                          <Minus className="w-3 h-3" />
                        ) : (
                          <Plus className="w-3 h-3" />
                        )}
                      </span>
                    </button>
                    <AnimatePresence>
                      {openFaq === i && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25 }}
                          className="overflow-hidden"
                        >
                          <p className="pb-6 text-gray-600 leading-relaxed">{item.answer}</p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}
              </div>
            </section>
          </>
        )}

        {/* Bottom spacer */}
        <div className="h-20" />
      </motion.div>
    </AnimatePresence>
  );
}
