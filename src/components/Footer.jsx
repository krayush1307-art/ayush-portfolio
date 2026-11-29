import { motion } from "framer-motion";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaArrowUp,
  FaHeart,
} from "react-icons/fa";

const socialLinks = [
  {
    name: "GitHub",
    icon: FaGithub,
    url: "https://github.com/krayush1307-art/",
  },
  {
    name: "LinkedIn",
    icon: FaLinkedin,
    url: "https://www.linkedin.com/in/kumar13ayush07/",
  },
  {
    name: "Email",
    icon: FaEnvelope,
    url: "mailto:krayush1307@gmail.com",
  },
];

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer
      className="relative overflow-hidden border-t
    border-white/10 bg-[#070B14] px-5 md:px-10"
    >
      {/* Background Glow */}
      <div
        className="absolute bottom-0 left-1/2
      -translate-x-1/2 w-96 h-40 bg-cyan-500/10
      blur-[100px] pointer-events-none"
      />

      <div className="relative max-w-6xl mx-auto py-12">
        {/* Main Footer */}
        <div
          className="flex flex-col md:flex-row
        items-center justify-between gap-8"
        >
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <a href="#home" className="text-2xl font-bold text-white">
              Ayush<span className="text-cyan-400">.</span>
            </a>

            <p className="text-gray-500 text-sm mt-2">
              Building ideas into digital experiences.
            </p>
          </motion.div>

          {/* Social Links */}
          <div className="flex items-center gap-3">
            {socialLinks.map((social) => {
              const Icon = social.icon;

              return (
                <a
                  key={social.name}
                  href={social.url}
                  target={social.name === "Email" ? undefined : "_blank"}
                  rel="noreferrer"
                  aria-label={social.name}
                  title={social.name}
                  className="w-11 h-11 flex items-center
                  justify-center rounded-xl border
                  border-white/10 bg-white/[0.03]
                  text-gray-400 hover:text-cyan-300
                  hover:border-cyan-400/40
                  hover:bg-cyan-400/10 transition-all duration-300"
                >
                  <Icon size={19} />
                </a>
              );
            })}
          </div>

          {/* Back To Top */}
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 px-4 py-2.5
            rounded-xl border border-cyan-400/20
            bg-cyan-400/5 text-cyan-300 text-sm
            hover:bg-cyan-400/15 transition-all"
          >
            Back to Top
            <FaArrowUp size={14} />
          </button>
        </div>

        {/* Bottom Footer */}
        <div
          className="border-t border-white/10 mt-10 pt-6
        flex flex-col md:flex-row items-center
        justify-between gap-3 text-xs text-gray-500"
        >
          <p>© {new Date().getFullYear()} Ayush. All rights reserved.</p>

          <p className="flex items-center gap-1.5">
            Designed & Developed with
            <FaHeart className="text-red-400" />
            by Ayush
          </p>
        </div>
      </div>
    </footer>
  );
}
