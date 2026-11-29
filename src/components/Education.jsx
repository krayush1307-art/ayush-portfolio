import { motion } from "framer-motion";
import {
  CalendarDays,
  BookOpen,
  Trophy,
  GraduationCap,
  Landmark,
} from "lucide-react";

export default function Education() {
  return (
    <section
      id="education"
      className="relative z-10 overflow-hidden px-6 py-16 sm:py-20"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-0 top-20 h-72 w-72 rounded-full bg-blue-600/10 blur-[120px]" />
        <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-cyan-500/10 blur-[120px]" />
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(59,130,246,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.5) 1px, transparent 1px)",
            backgroundSize: "70px 70px",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-14 text-center"
        >
          <div className="mb-5 flex items-center justify-center gap-4">
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-cyan-400" />
            <span className="text-xs font-bold uppercase tracking-[0.35em] text-cyan-400">
              The Learning Path
            </span>
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-cyan-400" />
          </div>

          <h2 className="text-3xl font-bold leading-tight text-white sm:text-5xl">
            From First Steps to{" "}
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              NIT Patna
            </span>
          </h2>

          <p className="mt-5 text-sm text-slate-400 sm:text-lg">
            A journey built on curiosity, consistency and learning.
          </p>

          <div className="mx-auto mt-8 flex items-center justify-center gap-3">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-blue-500" />
            <div className="h-2.5 w-2.5 rounded-full bg-cyan-400 shadow-[0_0_15px_#22d3ee]" />
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-blue-500" />
          </div>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Curved connecting line - desktop */}
          <div className="pointer-events-none absolute -top-16 left-0 hidden h-32 w-full md:block">
            <svg
              viewBox="0 0 1200 130"
              preserveAspectRatio="none"
              className="h-full w-full overflow-visible"
            >
              <defs>
                <linearGradient
                  id="educationLine"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="0%"
                >
                  <stop offset="0%" stopColor="#0891b2" />
                  <stop offset="50%" stopColor="#22d3ee" />
                  <stop offset="100%" stopColor="#2563eb" />
                </linearGradient>
                <filter id="educationGlow">
                  <feGaussianBlur stdDeviation="5" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              <path
                d="M 120 55 C 280 -5, 350 130, 600 100 S 920 -5, 1080 55"
                fill="none"
                stroke="url(#educationLine)"
                strokeWidth="3"
                filter="url(#educationGlow)"
              />
            </svg>
          </div>

          <div className="grid grid-cols-1 gap-16 md:grid-cols-3 md:gap-7">
            {/* Milestone 01 */}
            <motion.div
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative pt-3 md:pt-0"
            >
              <div className="relative z-10 mx-auto mb-6 flex h-12 w-12 items-center justify-center rounded-full border-[3px] border-cyan-400 bg-[#07172d] text-lg font-bold text-white shadow-[0_0_22px_rgba(34,211,238,0.8)] md:mb-5">
                01
              </div>

              <div className="group relative min-h-[340px] overflow-hidden rounded-[1.6rem] border border-cyan-400/60 bg-gradient-to-br from-blue-900/40 via-[#0c1c35] to-[#071629] p-7 shadow-[0_15px_50px_rgba(0,100,255,0.12)] transition duration-500 hover:-translate-y-2 hover:border-cyan-300 hover:shadow-[0_20px_55px_rgba(0,150,255,0.2)]">
                <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-blue-500/10 blur-3xl transition group-hover:bg-blue-400/20" />

                <div className="relative flex items-center justify-between">
                  <span className="flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/10 px-4 py-2 text-sm font-bold text-cyan-300">
                    <CalendarDays size={16} />
                    2018
                  </span>
                  <span className="text-sm text-slate-300">Class X</span>
                </div>

                <div className="relative my-7 flex flex-col items-center">
                  <BookOpen
                    size={76}
                    strokeWidth={1.5}
                    className="text-blue-400 drop-shadow-[0_0_12px_rgba(59,130,246,0.8)] transition duration-500 group-hover:scale-110"
                  />
                  <div className="mt-4 h-1 w-32 rounded-full bg-blue-500/30 blur-sm" />
                </div>

                <div className="relative text-center">
                  <h3 className="text-xl font-bold text-white">
                    Krishna Public School
                  </h3>
                  <p className="mt-2 text-sm text-blue-200/80">CBSE · Patna</p>
                </div>

                <div className="relative mt-7 flex items-end justify-between gap-3 border-t border-white/10 pt-5">
                  <div>
                    <p className="text-xs text-slate-400">Final Score</p>
                    <p className="mt-1 text-4xl font-bold text-white">97%</p>
                  </div>
                  <div className="flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-2 text-xs font-semibold text-emerald-300">
                    <Trophy size={15} />
                    School Topper
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Milestone 02 */}
            <motion.div
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="relative pt-3 md:pt-6"
            >
              <div className="relative z-10 mx-auto mb-6 flex h-12 w-12 items-center justify-center rounded-full border-[3px] border-cyan-400 bg-[#07172d] text-lg font-bold text-white shadow-[0_0_22px_rgba(34,211,238,0.8)] md:mb-5">
                02
              </div>

              <div className="group relative min-h-[340px] overflow-hidden rounded-[1.6rem] border border-cyan-400/60 bg-gradient-to-br from-blue-900/40 via-[#0c1c35] to-[#071629] p-7 shadow-[0_15px_50px_rgba(0,100,255,0.12)] transition duration-500 hover:-translate-y-2 hover:border-cyan-300 hover:shadow-[0_20px_55px_rgba(0,150,255,0.2)]">
                <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-cyan-500/10 blur-3xl transition group-hover:bg-cyan-400/20" />

                <div className="relative flex items-center justify-between">
                  <span className="flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-4 py-2 text-sm font-bold text-cyan-300">
                    <CalendarDays size={16} />
                    2020
                  </span>
                  <span className="text-sm text-slate-300">Class XII</span>
                </div>

                <div className="relative my-7 flex flex-col items-center">
                  <GraduationCap
                    size={80}
                    strokeWidth={1.5}
                    className="text-cyan-400 drop-shadow-[0_0_12px_rgba(34,211,238,0.8)] transition duration-500 group-hover:scale-110"
                  />
                  <div className="mt-4 h-1 w-32 rounded-full bg-cyan-500/30 blur-sm" />
                </div>

                <div className="relative text-center">
                  <h3 className="text-xl font-bold leading-snug text-white">
                    Holy Mission Senior Secondary School
                  </h3>
                  <p className="mt-2 text-sm text-blue-200/80">CBSE · Patna</p>
                </div>

                <div className="relative mt-7 border-t border-white/10 pt-5">
                  <p className="text-xs text-slate-400">Final Score</p>
                  <p className="mt-1 text-4xl font-bold text-white">96.2%</p>
                </div>
              </div>
            </motion.div>

            {/* Milestone 03 */}
            <motion.div
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="relative pt-3 md:pt-0"
            >
              <div className="relative z-10 mx-auto mb-6 flex h-12 w-12 items-center justify-center rounded-full border-[3px] border-blue-400 bg-[#07172d] text-lg font-bold text-white shadow-[0_0_22px_rgba(59,130,246,0.8)] md:mb-5">
                03
              </div>

              <div className="group relative min-h-[340px] overflow-hidden rounded-[1.6rem] border border-blue-400/60 bg-gradient-to-br from-blue-900/40 via-[#0c1c35] to-[#071629] p-7 shadow-[0_15px_50px_rgba(0,100,255,0.12)] transition duration-500 hover:-translate-y-2 hover:border-blue-300 hover:shadow-[0_20px_55px_rgba(0,100,255,0.2)]">
                <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-blue-500/10 blur-3xl transition group-hover:bg-blue-400/20" />

                <div className="relative flex items-center justify-between">
                  <span className="flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/10 px-3 py-2 text-sm font-bold text-cyan-300">
                    <CalendarDays size={16} />
                    2021 – 2025
                  </span>
                  <span className="text-sm text-slate-300">B.Tech</span>
                </div>

                <div className="relative my-7 flex flex-col items-center">
                  <Landmark
                    size={80}
                    strokeWidth={1.5}
                    className="text-blue-400 drop-shadow-[0_0_12px_rgba(59,130,246,0.8)] transition duration-500 group-hover:scale-110"
                  />
                  <div className="mt-4 h-1 w-32 rounded-full bg-blue-500/30 blur-sm" />
                </div>

                <div className="relative text-center">
                  <h3 className="text-xl font-bold leading-snug text-white">
                    National Institute of Technology, Patna
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-blue-200/80">
                    Electronics & Communication Engineering
                  </p>
                </div>

                <div className="relative mt-7 flex items-end justify-between gap-3 border-t border-white/10 pt-5">
                  <div>
                    <p className="text-xs text-slate-400">CGPA</p>
                    <p className="mt-1 text-4xl font-bold text-white">8.29</p>
                  </div>
                  <div className="flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/10 px-3 py-2 text-xs font-semibold text-cyan-300">
                    <GraduationCap size={16} />
                    Graduated 2025
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
