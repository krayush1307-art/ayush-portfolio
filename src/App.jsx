import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Education from "./components/Education.jsx";
import Projects from "./components/Projects.jsx";
import Experience from "./components/Experience.jsx";
import Achievements from "./components/Achievements.jsx";
import Skills from "./components/Skills.jsx";
import Certifications from "./components/Certifications.jsx";
import Footer from "./components/Footer.jsx";
import Contact from "./components/Contact.jsx";
function App() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#080f1e] text-slate-100">
      {/* Background effects */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-40 left-1/4 h-96 w-96 rounded-full bg-blue-600/15 blur-[130px]" />
        <div className="absolute right-0 top-1/3 h-96 w-96 rounded-full bg-cyan-500/10 blur-[140px]" />
        <div className="absolute bottom-0 left-0 h-80 w-80 rounded-full bg-indigo-600/10 blur-[120px]" />
      </div>

      <Navbar />
      <Hero />
      <About />
      <Education />
      <Projects />
      <Experience />
      <Achievements />
      <Skills />
      <Certifications />
      <Contact />
      <Footer />
    </main>
  );
}

export default App;
