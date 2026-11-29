import { useState } from "react";
import { motion } from "framer-motion";
import {
  Trophy,
  GraduationCap,
  Award,
  CalendarDays,
  MapPin,
  Image as ImageIcon,
  ChevronLeft,
  ChevronRight,
  X,
  Star,
} from "lucide-react";

const impulseGallery = [
  { src: "/images/impulse/impulse-paper-cutting.jpg", title: "Paper Cutting" },
  {
    src: "/images/impulse/impulse-certificate.jpg",
    title: "Certificate of Achievement",
  },
  { src: "/images/impulse/impulse-event.jpg", title: "Impulse'22 Event" },
  {
    src: "/images/impulse/impulse-award.jpg",
    title: "First Prize Recognition",
  },
];

function AcademicCard({ icon: Icon, label, value, detail, gold = false }) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      className={`group relative flex items-center gap-4 overflow-hidden rounded-2xl border p-5 backdrop-blur-xl transition duration-300 ${
        gold
          ? "border-amber-400/25 bg-gradient-to-br from-amber-500/[0.08] to-[#081326]"
          : "border-blue-400/20 bg-gradient-to-br from-blue-500/[0.07] to-[#081326]"
      }`}
    >
      <div
        className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-xl ${
          gold
            ? "bg-amber-400/10 text-amber-300"
            : "bg-blue-400/10 text-cyan-300"
        }`}
      >
        <Icon size={30} />
      </div>

      <div>
        <p className="text-xs text-slate-400">{label}</p>
        <h3
          className={`mt-1 text-xl font-bold ${gold ? "text-amber-300" : "text-white"}`}
        >
          {value}
        </h3>
        <p className="mt-1 text-xs text-slate-400">{detail}</p>
      </div>
    </motion.div>
  );
}

export default function Achievements() {
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [activeImage, setActiveImage] = useState(0);

  const nextImage = () =>
    setActiveImage((current) => (current + 1) % impulseGallery.length);

  const previousImage = () =>
    setActiveImage(
      (current) =>
        (current - 1 + impulseGallery.length) % impulseGallery.length,
    );

  return (
    <section
      id="achievements"
      className="relative z-10 mx-auto max-w-7xl overflow-hidden px-6 py-20 sm:py-24"
    >
      {/* Cinematic background illumination */}
      <div className="pointer-events-none absolute -left-32 top-20 h-96 w-96 rounded-full bg-blue-600/15 blur-[140px]" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-cyan-500/10 blur-[140px]" />

      {/* Heading */}
      <div className="relative mb-12 text-center">
        <p className="text-[10px] font-semibold uppercase tracking-[0.4em] text-cyan-400">
          Achievements
        </p>

        <h2 className="mt-3 text-3xl font-bold sm:text-5xl">
          Achievements &{" "}
          <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-500 bg-clip-text text-transparent">
            Awards
          </span>
        </h2>

        <p className="mt-4 text-sm text-slate-400 sm:text-base">
          Recognitions that inspire me to aim higher
        </p>
      </div>

      {/* Featured Impulse card */}
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.65 }}
        className="relative rounded-3xl p-[1px] shadow-[0_0_35px_rgba(0,140,255,0.15)]"
        style={{
          background:
            "linear-gradient(135deg, #0ea5ff, #164e9b55, #06e8ff, #164e9b55, #0ea5ff)",
        }}
      >
        <div className="relative overflow-hidden rounded-[23px] bg-[#061326]">
          {/* Animated blue glow */}
          <div className="pointer-events-none absolute -left-20 top-0 h-72 w-72 rounded-full bg-blue-500/20 blur-[110px]" />
          <div className="pointer-events-none absolute right-0 bottom-0 h-64 w-64 rounded-full bg-cyan-400/15 blur-[100px]" />

          <div className="relative grid gap-7 p-5 sm:p-7 lg:grid-cols-[220px_1fr_390px] lg:items-center lg:p-8">
            {/* Golden Trophy */}
            <div className="relative flex min-h-[250px] flex-col items-center justify-center overflow-hidden rounded-2xl border border-amber-400/20 bg-gradient-to-b from-amber-500/[0.09] via-[#08172b] to-[#061326]">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(255,190,50,0.14),transparent_55%)]" />

              {/* Trophy glow */}
              <div className="absolute top-12 h-28 w-28 rounded-full bg-amber-400/25 blur-[45px]" />

              <motion.div
                animate={{
                  filter: [
                    "drop-shadow(0 0 8px rgba(255,190,50,0.25))",
                    "drop-shadow(0 0 22px rgba(255,190,50,0.75))",
                    "drop-shadow(0 0 8px rgba(255,190,50,0.25))",
                  ],
                  scale: [1, 1.04, 1],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="relative"
              >
                <Trophy
                  size={100}
                  strokeWidth={1.5}
                  className="text-amber-300"
                />
              </motion.div>

              <div className="relative mt-5 text-center">
                <p className="text-2xl font-black tracking-wide text-amber-300">
                  IMPULSE'22
                </p>
                <p className="mt-2 text-[9px] uppercase tracking-[0.3em] text-slate-500">
                  Think · Discuss · Create
                </p>
              </div>

              {/* Trophy floor glow */}
              <div className="absolute bottom-5 h-[2px] w-32 bg-gradient-to-r from-transparent via-cyan-400 to-transparent shadow-[0_0_20px_#06b6d4]" />
            </div>

            {/* Achievement details */}
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/[0.08] px-3 py-1.5 text-xs font-medium text-amber-300">
                <Star size={13} />
                Major Achievement
              </div>

              <h3 className="text-2xl font-bold leading-tight sm:text-4xl">
                <span className="text-amber-300">1st Prize</span>
                <span className="text-white"> — Impulse'22</span>
              </h3>

              <p className="mt-3 text-sm font-medium text-slate-200 sm:text-base">
                PPT & Group Discussion Competition
              </p>

              <p className="mt-5 max-w-xl text-sm leading-7 text-slate-400">
                Secured first prize in the PPT and Group Discussion competition
                at Impulse'22, showcasing communication and presentation skills.
              </p>

              <div className="mt-5 flex flex-wrap gap-x-5 gap-y-3">
                <span className="inline-flex items-center gap-2 text-xs text-slate-400">
                  <CalendarDays size={14} className="text-cyan-400" />
                  2022
                </span>
                <span className="inline-flex items-center gap-2 text-xs text-slate-400">
                  <MapPin size={14} className="text-cyan-400" />
                  NIT Patna
                </span>
                <span className="inline-flex items-center gap-2 text-xs font-semibold text-amber-300">
                  <Trophy size={14} />
                  First Prize
                </span>
              </div>

              <button
                onClick={() => {
                  setActiveImage(0);
                  setGalleryOpen(true);
                }}
                className="mt-7 inline-flex items-center gap-2 rounded-full border border-cyan-400/40 bg-cyan-400/[0.08] px-5 py-3 text-sm font-semibold text-cyan-300 shadow-[0_0_15px_rgba(34,211,238,0.08)] transition hover:-translate-y-0.5 hover:border-cyan-300 hover:bg-cyan-400/[0.15] hover:shadow-[0_0_25px_rgba(34,211,238,0.18)]"
              >
                <ImageIcon size={17} />
                View Event Gallery
                <ChevronRight size={16} />
              </button>
            </div>

            {/* Four photos */}
            <div className="grid grid-cols-2 gap-3">
              {impulseGallery.map((photo, index) => (
                <button
                  key={photo.src}
                  onClick={() => {
                    setActiveImage(index);
                    setGalleryOpen(true);
                  }}
                  className="group relative aspect-[4/3] overflow-hidden rounded-xl border border-cyan-400/30 bg-[#020b18] shadow-[0_0_12px_rgba(34,211,238,0.04)] transition hover:border-cyan-300 hover:shadow-[0_0_20px_rgba(34,211,238,0.15)]"
                >
                  <img
                    src={photo.src}
                    alt={photo.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />

                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 to-transparent px-2 pb-2 pt-5 text-center text-[10px] font-medium text-white">
                    {photo.title}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Academic achievements — only once */}
      <div className="relative mt-8 grid gap-4 md:grid-cols-3">
        <AcademicCard
          icon={GraduationCap}
          label="Class X · CBSE"
          value="97%"
          detail="🏆 School Topper"
        />

        <AcademicCard
          icon={Award}
          label="Class XII · CBSE"
          value="96.2%"
          detail="CBSE Board"
        />

        <AcademicCard
          icon={Star}
          label="Institute Foundation Day"
          value="Recognition"
          detail="NIT Patna"
          gold
        />
      </div>

      {/* Gallery Modal */}
      {galleryOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 backdrop-blur-md"
          onClick={() => setGalleryOpen(false)}
        >
          <div
            className="relative flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-cyan-400/25 bg-[#071426] p-4 shadow-[0_0_40px_rgba(0,150,255,0.12)] sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between gap-4">
              <div>
                <h3 className="text-lg font-semibold text-white sm:text-xl">
                  {impulseGallery[activeImage].title}
                </h3>
                <p className="mt-1 text-sm text-slate-400">
                  Impulse'22 · {activeImage + 1} of {impulseGallery.length}
                </p>
              </div>

              <button
                onClick={() => setGalleryOpen(false)}
                className="rounded-full bg-white/10 p-2 text-white transition hover:bg-blue-500"
                aria-label="Close gallery"
              >
                <X size={22} />
              </button>
            </div>

            <div className="relative flex min-h-0 flex-1 items-center justify-center">
              <button
                onClick={previousImage}
                className="absolute left-2 z-10 rounded-full bg-black/70 p-3 text-white transition hover:bg-blue-600"
                aria-label="Previous image"
              >
                <ChevronLeft size={24} />
              </button>

              <img
                src={impulseGallery[activeImage].src}
                alt={impulseGallery[activeImage].title}
                className="max-h-[65vh] max-w-full rounded-xl object-contain"
              />

              <button
                onClick={nextImage}
                className="absolute right-2 z-10 rounded-full bg-black/70 p-3 text-white transition hover:bg-blue-600"
                aria-label="Next image"
              >
                <ChevronRight size={24} />
              </button>
            </div>

            <div className="mt-4 flex justify-center gap-2">
              {impulseGallery.map((photo, index) => (
                <button
                  key={photo.src}
                  onClick={() => setActiveImage(index)}
                  className={`h-2 rounded-full transition-all ${
                    index === activeImage
                      ? "w-8 bg-cyan-400"
                      : "w-2 bg-white/30 hover:bg-white/60"
                  }`}
                  aria-label={`Open image ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
