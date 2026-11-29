import { useState } from "react";
import { motion } from "framer-motion";
import {
  CalendarDays,
  MapPin,
  BookOpen,
  Users,
  ArrowUpRight,
  X,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

// Images stored in public/images/experience/
const galleryImages = [
  {
    src: "/images/experience/pratibimb-editorial.png",
    title: "Pratibimb Editorial Board",
    description: "Original editorial board page featuring Ayush Kumar.",
  },
  {
    src: "/images/experience/pratibimb-cover.png",
    title: "Pratibimb Magazine",
    description: "June 2023 edition · NIT Patna",
  },
  {
    src: "/images/experience/foundation-day-certificate.png",
    title: "Contribution Certificate",
    description: "Institute Foundation Day · 28 January 2023",
  },
  {
    src: "/images/experience/magazine-team.jpg",
    title: "Magazine Team",
    description: "Team photograph from a magazine-related event.",
  },
  {
    src: "/images/experience/foundation-day-award.jpg",
    title: "Institute Foundation Day Award",
    description: "NIT Patna · 28 January 2023",
  },
];

export default function Experience() {
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [activeImage, setActiveImage] = useState(0);

  const openGallery = (index = 0) => {
    setActiveImage(index);
    setGalleryOpen(true);
  };

  const nextImage = () => {
    setActiveImage((current) => (current + 1) % galleryImages.length);
  };

  const previousImage = () => {
    setActiveImage(
      (current) => (current - 1 + galleryImages.length) % galleryImages.length,
    );
  };

  return (
    <section
      id="experience"
      className="relative z-10 mx-auto max-w-7xl px-6 py-24"
    >
      {/* Section Heading */}
      <div className="mb-16 text-center">
        <span className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-400">
          Leadership & Activities
        </span>

        <h2 className="mt-4 text-3xl font-bold sm:text-5xl">
          Leadership & Campus <span className="text-blue-400">Involvement</span>
        </h2>

        <p className="mx-auto mt-5 max-w-2xl leading-8 text-slate-400">
          Contributing, collaborating and growing beyond academics.
        </p>
      </div>

      <div className="relative space-y-10">
        {/* Pratibimb */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative overflow-hidden rounded-3xl border border-blue-400/20 bg-gradient-to-br from-blue-500/[0.08] via-white/[0.025] to-cyan-500/[0.05] p-6 shadow-xl shadow-blue-950/20 backdrop-blur-xl sm:p-9"
        >
          <div className="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-blue-500/10 blur-[100px]" />

          <div className="relative grid gap-8 lg:grid-cols-2">
            {/* Text */}
            <div>
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/20 text-lg font-bold text-blue-300">
                  01
                </div>

                <div>
                  <p className="text-xs uppercase tracking-widest text-blue-300">
                    Editorial & Content
                  </p>
                  <h3 className="text-xl font-bold sm:text-2xl">
                    Pratibimb — NIT Patna Magazine
                  </h3>
                </div>
              </div>

              <p className="text-lg font-medium text-cyan-300">
                Content Writer → Senior / Editorial Team
              </p>

              <ul className="mt-6 space-y-3 text-sm leading-7 text-slate-300">
                <li>
                  • Contributed to magazine content and editorial activities.
                </li>
                <li>
                  • Progressed from content writing to senior responsibilities.
                </li>
                <li>• Assigned work and coordinated team contributions.</li>
              </ul>

              <div className="mt-7 flex flex-wrap items-center gap-5 text-sm text-slate-400">
                <span>
                  <CalendarDays
                    size={16}
                    className="mr-2 inline text-blue-400"
                  />
                  Mar 2022 – Jul 2024
                </span>
                <span>
                  <MapPin size={16} className="mr-2 inline text-blue-400" />
                  NIT Patna
                </span>
              </div>

              {/* Gallery Buttons */}
              <div className="mt-8 flex flex-wrap gap-3">
                <button
                  onClick={() => openGallery(0)}
                  className="rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-500"
                >
                  <BookOpen size={16} className="mr-2 inline" />
                  View Editorial Board
                </button>

                <button
                  onClick={() => openGallery(1)}
                  className="rounded-xl border border-cyan-400/30 bg-cyan-400/[0.06] px-5 py-3 text-sm font-semibold text-cyan-300 transition hover:bg-cyan-400/15"
                >
                  View Magazine Gallery
                  <ArrowUpRight size={16} className="ml-2 inline" />
                </button>
              </div>
            </div>

            {/* Visual Preview */}
            <div className="grid grid-cols-2 gap-4">
              <button
                onClick={() => openGallery(0)}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-black/20"
              >
                <img
                  src="/images/experience/pratibimb-editorial.png"
                  alt="Original Pratibimb Editorial Board"
                  className="h-full min-h-[230px] w-full object-cover object-top transition duration-500 group-hover:scale-105"
                />
                <span className="absolute inset-x-0 bottom-0 bg-black/75 px-3 py-3 text-xs text-white backdrop-blur">
                  Editorial Board
                </span>
              </button>

              <button
                onClick={() => openGallery(1)}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-black/20"
              >
                <img
                  src="/images/experience/pratibimb-cover.png"
                  alt="Pratibimb magazine cover"
                  className="h-full min-h-[230px] w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <span className="absolute inset-x-0 bottom-0 bg-black/75 px-3 py-3 text-xs text-white backdrop-blur">
                  Magazine Edition
                </span>
              </button>
            </div>
          </div>
        </motion.div>

        {/* T&P Cell */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative overflow-hidden rounded-3xl border border-cyan-400/20 bg-gradient-to-br from-cyan-500/[0.07] via-white/[0.025] to-blue-500/[0.05] p-6 shadow-xl shadow-blue-950/20 backdrop-blur-xl sm:p-9"
        >
          <div className="absolute -right-20 -top-20 h-60 w-60 rounded-full bg-cyan-500/10 blur-[100px]" />

          <div className="relative grid items-center gap-8 lg:grid-cols-2">
            <div>
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-500/15 text-lg font-bold text-cyan-300">
                  02
                </div>

                <div>
                  <p className="text-xs uppercase tracking-widest text-cyan-300">
                    Media & Coordination
                  </p>
                  <h3 className="text-xl font-bold sm:text-2xl">
                    Training & Placement Cell
                  </h3>
                </div>
              </div>

              <p className="text-lg font-medium text-blue-300">
                Media Coordinator
              </p>

              <p className="mt-2 text-sm text-slate-400">
                National Institute of Technology, Patna
              </p>

              <ul className="mt-6 space-y-3 text-sm leading-7 text-slate-300">
                <li>• Contributed to media and communication activities.</li>
                <li>• Collaborated with the team on student outreach.</li>
                <li>• Supported placement-related events and updates.</li>
              </ul>

              <div className="mt-7 flex flex-wrap items-center gap-5 text-sm text-slate-400">
                <span>
                  <CalendarDays
                    size={16}
                    className="mr-2 inline text-cyan-400"
                  />
                  Jan 2023 – August 2024
                </span>
                <span>
                  <MapPin size={16} className="mr-2 inline text-cyan-400" />
                  NIT Patna
                </span>
              </div>
            </div>

            {/* No fake T&P image */}
            <div className="relative min-h-[230px] overflow-hidden rounded-2xl border border-cyan-400/15 bg-[#0b1930]/70">
              <img
                src="/images/tnp.jpg"
                alt="Training & Placement Cell NIT Patna"
                className="absolute inset-0 h-full w-full object-top"
              />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Gallery Modal */}
      {galleryOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 backdrop-blur-md"
          onClick={() => setGalleryOpen(false)}
        >
          <div
            className="relative flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-cyan-400/20 bg-[#081426] p-4 shadow-2xl sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between gap-4">
              <div>
                <h3 className="text-lg font-semibold text-white sm:text-xl">
                  {galleryImages[activeImage].title}
                </h3>
                <p className="mt-1 text-sm text-slate-400">
                  {galleryImages[activeImage].description}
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
                className="absolute left-2 z-10 rounded-full bg-black/70 p-3 text-white hover:bg-blue-600"
                aria-label="Previous image"
              >
                <ChevronLeft size={24} />
              </button>

              <img
                src={galleryImages[activeImage].src}
                alt={galleryImages[activeImage].title}
                className="max-h-[65vh] max-w-full rounded-xl object-contain"
              />

              <button
                onClick={nextImage}
                className="absolute right-2 z-10 rounded-full bg-black/70 p-3 text-white hover:bg-blue-600"
                aria-label="Next image"
              >
                <ChevronRight size={24} />
              </button>
            </div>

            <div className="mt-4 flex justify-center gap-2">
              {galleryImages.map((image, index) => (
                <button
                  key={image.src}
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
