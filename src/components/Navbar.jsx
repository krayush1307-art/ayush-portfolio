import { useState } from "react";
import { ArrowUpRight, Menu, X, Download } from "lucide-react";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Education", href: "#education" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      {/* Fixed Navbar */}
      <header className="fixed top-0 left-0 right-0 z-[9999] w-full">
        <nav className="w-full min-h-[76px] sm:min-h-[82px] px-5 sm:px-8 lg:px-12 flex items-center justify-between bg-[#050B18]/95 backdrop-blur-xl border-b border-white/10 shadow-lg shadow-black/20">
          <div className="max-w-7xl mx-auto w-full min-h-[76px] sm:min-h-[82px] px-6 lg:px-8 flex items-center justify-between">
            {/* Logo */}
            <a href="#home" className="flex items-center shrink-0">
              <img
                src="/ayush-logo.svg"
                alt="Ayush Kumar"
                className="h-10 sm:h-14 w-auto object-contain transition-transform duration-300 hover:scale-110"
              />
            </a>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-8 xl:gap-10">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="relative text-sm font-medium text-gray-300 hover:text-cyan-400 transition-colors duration-300 group"
                >
                  {link.name}

                  <span className="absolute -bottom-2 left-0 w-0 h-[2px] bg-gradient-to-r from-cyan-400 to-blue-500 transition-all duration-300 group-hover:w-full" />
                </a>
              ))}
            </div>

            {/* Desktop Resume Button */}
            <div className="hidden lg:flex items-center">
              <a
                href="../public/Ayush_Kumar_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 rounded-full border border-cyan-400/40 text-cyan-300 text-sm font-semibold hover:bg-cyan-400 hover:text-[#050B18] hover:border-cyan-400 transition-all duration-300"
              >
                <Download size={16} />
                Resume
                <ArrowUpRight size={15} />
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              className="lg:hidden p-2 rounded-lg text-gray-200 hover:text-cyan-400 hover:bg-white/5 transition-all duration-300"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </nav>

        {/* Mobile / Tablet Menu */}
        <div
          className={`lg:hidden absolute top-full left-0 w-full bg-[#07101F]/98 backdrop-blur-xl border-b border-white/10 shadow-xl overflow-hidden transition-all duration-300 ${
            menuOpen
              ? "max-h-[420px] opacity-100 visible"
              : "max-h-0 opacity-0 invisible"
          }`}
        >
          <div className="px-6 py-5 flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={closeMenu}
                className="px-4 py-3 rounded-lg text-gray-300 hover:text-cyan-400 hover:bg-white/5 font-medium transition-all duration-300"
              >
                {link.name}
              </a>
            ))}

            <a
              href="/Ayush_Kumar_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMenu}
              className="mt-3 flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold hover:shadow-lg hover:shadow-cyan-500/20 transition-all duration-300"
            >
              <Download size={17} />
              Download Resume
              <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </header>

      {/* Space reserved for fixed navbar */}
      <div className="h-[76px] sm:h-[82px]" />
    </>
  );
}
