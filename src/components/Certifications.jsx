import { useState } from "react";
import { motion } from "framer-motion";
import { Award, BrainCircuit, GraduationCap, Eye } from "lucide-react";

import CertificateModal from "./CertificateModal.jsx";

// Add your actual certificate PDF filenames here.
const certifications = [
  {
    title: "AI / ML Training",
    organization: "Artificial Intelligence & Machine Learning",
    description:
      "Training covering foundational Artificial Intelligence and Machine Learning concepts, algorithms and practical applications.",
    icon: BrainCircuit,
    color: "#22D3EE",
    file: "/certificates/ai-ml-training.pdf",
    type: "Training",
  },
  {
    title: "Udemy Courses",
    organization: "Udemy",
    description:
      "Online courses completed to strengthen programming knowledge and practical development skills.",
    icon: GraduationCap,
    color: "#A78BFA",
    file: "/certificates/udemy-courses.pdf",
    type: "Online Learning",
  },
];

export default function Certifications() {
  const [selectedCertificate, setSelectedCertificate] = useState(null);

  return (
    <>
      <section id="certifications" className="relative py-24 px-5 md:px-10">
        <div className="max-w-6xl mx-auto">
          {/* Section Heading */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <p
              className="text-cyan-400 uppercase tracking-[0.25em]
            text-sm mb-3"
            >
              Learning & Development
            </p>

            <h2 className="text-3xl md:text-5xl font-bold text-white">
              Certifications <span className="text-cyan-400">& Training</span>
            </h2>

            <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
              Continuous learning through training programs and online courses.
            </p>
          </motion.div>

          {/* Certification Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {certifications.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.12,
                  }}
                  whileHover={{ y: -6 }}
                  className="group relative overflow-hidden rounded-2xl
                  border border-white/10 bg-[#0B1220]/80 p-6
                  hover:border-cyan-400/40 transition-colors"
                >
                  {/* Background Glow */}
                  <div
                    className="absolute -top-20 -right-20 w-40 h-40
                    rounded-full blur-3xl opacity-10
                    group-hover:opacity-20 transition-opacity"
                    style={{ backgroundColor: item.color }}
                  />

                  <div className="relative z-10">
                    {/* Icon and Type */}
                    <div
                      className="flex justify-between
                    items-center mb-6"
                    >
                      <div
                        className="p-3 rounded-xl border border-white/10"
                        style={{
                          backgroundColor: `${item.color}15`,
                          color: item.color,
                        }}
                      >
                        <Icon size={28} />
                      </div>

                      <span
                        className="text-xs px-3 py-1 rounded-full
                      border border-white/10 text-gray-300"
                      >
                        {item.type}
                      </span>
                    </div>

                    {/* Details */}
                    <h3
                      className="text-xl font-semibold text-white mb-2
                    group-hover:text-cyan-300 transition-colors"
                    >
                      {item.title}
                    </h3>

                    <p className="text-sm text-cyan-400 mb-4">
                      {item.organization}
                    </p>

                    <p className="text-gray-400 text-sm leading-6">
                      {item.description}
                    </p>

                    {/* View Certificate */}
                    <button
                      onClick={() => setSelectedCertificate(item)}
                      className="inline-flex items-center gap-2 mt-7
                      px-4 py-2.5 rounded-lg text-sm font-medium
                      text-cyan-300 border border-cyan-400/30
                      bg-cyan-400/5 hover:bg-cyan-400/15
                      hover:border-cyan-400/60 transition-all"
                    >
                      <Eye size={16} />
                      View Certificate
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Certificate Preview Modal */}
      <CertificateModal
        certificate={selectedCertificate}
        onClose={() => setSelectedCertificate(null)}
      />
    </>
  );
}
