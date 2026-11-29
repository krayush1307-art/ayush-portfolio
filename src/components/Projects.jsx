import { useState } from "react";
import { motion } from "framer-motion";
import { Code2, Sparkles, GitFork, ArrowUpRight, Play, X } from "lucide-react";
import projects from "../data/projects.js";
// Add your actual project links here whenever they are ready.
// Leave a value empty ("") to hide that button.
const projectResources = {
  voiceShopping: {
    github: "https://github.com/krayush1307-art/Vayukart",
    demo: "https://vayukart-mu.vercel.app/",
    video: "",
  },
  culinaryDelights: {
    github: "https://github.com/krayush1307-art/Vayukart",
    demo: "https://vayukart-mu.vercel.app/",
    video: "",
  },
  aayushman: {
    github: "https://github.com/krayush1307-art/AAYUSHMAN",
    demo: "https://aayushman-pink.vercel.app/",
    video: "",
  },
};

function ProjectActions({ resources, onPlayVideo }) {
  return (
    <div className="mt-6 flex flex-wrap gap-3">
      {resources.github && (
        <a
          href={resources.github}
          target="_blank"
          rel="noreferrer"
          className="rounded-full border border-blue-400/30 bg-blue-500/10 px-4 py-2 text-xs font-semibold text-blue-200 transition hover:border-cyan-400 hover:text-cyan-300"
        >
          <GitFork size={14} className="mr-2 inline" />
          GitHub
        </a>
      )}

      {resources.demo && (
        <a
          href={resources.demo}
          target="_blank"
          rel="noreferrer"
          className="rounded-full border border-cyan-400/30 bg-cyan-500/10 px-4 py-2 text-xs font-semibold text-cyan-200 transition hover:bg-cyan-500/20"
        >
          <ArrowUpRight size={14} className="mr-2 inline" />
          Live Demo
        </a>
      )}

      {resources.video && (
        <button
          onClick={() => onPlayVideo(resources.video)}
          className="rounded-full border border-cyan-400/30 bg-cyan-500/10 px-4 py-2 text-xs font-semibold text-cyan-200 transition hover:bg-cyan-500/20"
        >
          <Play size={14} className="mr-2 inline" />
          Watch Walkthrough
        </button>
      )}
    </div>
  );
}

export default function Projects() {
  const [activeVideo, setActiveVideo] = useState(null);

  return (
    <section
      id="projects"
      className="relative z-10 overflow-hidden px-6 py-20 sm:py-24"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute left-0 top-20 h-80 w-80 rounded-full bg-blue-600/10 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-80 w-80 rounded-full bg-cyan-500/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16 text-center"
        >
          <div className="mb-5 flex items-center justify-center gap-4">
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-cyan-400" />
            <span className="text-xs font-bold uppercase tracking-[0.35em] text-cyan-400">
              My Projects
            </span>
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-cyan-400" />
          </div>

          <h2 className="text-3xl font-bold text-white sm:text-5xl">
            Building Ideas into{" "}
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Reality
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
            A collection of projects exploring web technologies, problem-solving
            and creative ideas.
          </p>
        </motion.div>

        {/* Project Cards */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {projects.map((project, index) => (
            <motion.article
              key={project.number}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.12 }}
              className="group overflow-hidden rounded-3xl border border-blue-400/25 bg-[#0b1930]/80 transition duration-500 hover:-translate-y-2 hover:border-cyan-400/60 hover:shadow-[0_15px_45px_rgba(0,150,255,0.15)]"
            >
              {/* Project Image */}
              <div className="relative overflow-hidden border-b border-white/10 bg-[#07152b]">
                <div className="absolute left-4 top-4 z-10 rounded-full border border-cyan-400/40 bg-[#07152b]/90 px-4 py-2 text-sm font-bold text-cyan-300">
                  {project.number}
                </div>

                <img
                  src={project.image}
                  alt={project.imageAlt}
                  className="h-60 w-full object-cover transition duration-700 group-hover:scale-105"
                />

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b1930] via-transparent to-transparent" />
              </div>

              <div className="p-6">
                <span className="text-xs font-semibold uppercase tracking-widest text-cyan-400">
                  {project.category}
                </span>

                <h3 className="mt-3 text-xl font-bold leading-snug text-white">
                  {project.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-slate-400">
                  {project.description}
                </p>

                {/* Technology Tags */}
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-blue-400/20 bg-blue-500/10 px-3 py-2 text-xs font-medium text-blue-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Project Highlights */}
                <div className="mt-6 border-t border-white/10 pt-5">
                  <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-300">
                    Project Highlights
                  </p>

                  <ul className="space-y-3 text-sm text-slate-400">
                    {project.highlights.map((highlight) => (
                      <li key={highlight} className="flex gap-3">
                        <span className="text-cyan-400">✦</span>
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Project Status */}
                <div
                  className={`mt-6 inline-flex items-center gap-2 rounded-full border px-3 py-2 text-xs font-medium ${
                    project.statusType === "cyan"
                      ? "border-cyan-400/20 bg-cyan-400/5 text-cyan-300"
                      : "border-blue-400/20 bg-blue-400/5 text-blue-300"
                  }`}
                >
                  {project.statusType === "cyan" ? (
                    <span className="h-2 w-2 rounded-full bg-cyan-400" />
                  ) : project.resourceKey === "culinaryDelights" ? (
                    <Code2 size={14} />
                  ) : (
                    <Sparkles size={14} />
                  )}
                  {project.status}
                </div>

                {/* Optional GitHub, Demo and Video buttons */}
                <ProjectActions
                  resources={projectResources[project.resourceKey]}
                  onPlayVideo={setActiveVideo}
                />
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Video Walkthrough Modal */}
      {activeVideo && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          onClick={() => setActiveVideo(null)}
        >
          <div
            className="relative w-full max-w-4xl rounded-2xl border border-cyan-400/30 bg-[#08172b] p-3 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setActiveVideo(null)}
              className="absolute right-5 top-5 z-10 rounded-full bg-black/70 p-2 text-white hover:bg-blue-600"
              aria-label="Close video"
            >
              <X size={20} />
            </button>

            <video
              key={activeVideo}
              src={activeVideo}
              controls
              autoPlay
              playsInline
              className="max-h-[75vh] w-full rounded-xl bg-black"
            >
              Your browser does not support video playback.
            </video>
          </div>
        </div>
      )}
    </section>
  );
}
