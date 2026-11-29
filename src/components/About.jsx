import { Code2 } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="relative z-10 mx-auto max-w-7xl px-6 py-24">
      <div className="mb-14 text-center">
        <span className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-400">
          Get to know me
        </span>

        <h2 className="mt-4 text-3xl font-bold sm:text-5xl">
          About <span className="text-blue-400">Me</span>
        </h2>

        <p className="mx-auto mt-5 max-w-2xl leading-8 text-slate-400">
          A little about my background, interests and the journey that brought
          me here.
        </p>
      </div>

      <div className="grid items-stretch gap-8 lg:grid-cols-5">
        {/* Main Introduction */}
        <div className="rounded-3xl border border-white/10 bg-white/[0.035] p-8 backdrop-blur-xl lg:col-span-3">
          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-xl bg-blue-500/15 p-3 text-blue-300">
              <Code2 size={24} />
            </div>

            <div>
              <h3 className="text-xl font-semibold">Who Am I?</h3>
              <p className="text-sm text-slate-500">
                Engineer by education, curious by nature
              </p>
            </div>
          </div>

          <p className="leading-8 text-slate-400">
            I'm Ayush Kumar, a 2025 Electronics and Communication Engineering
            graduate from the National Institute of Technology, Patna.
          </p>

          <p className="mt-5 leading-8 text-slate-400">
            My engineering journey has helped me develop an interest in
            technology, logical thinking and problem solving. Alongside my
            academic background, I've explored software development through
            hands-on projects using Java and web technologies.
          </p>

          <p className="mt-5 leading-8 text-slate-400">
            I enjoy learning how things work, experimenting with ideas and
            gradually turning them into useful applications. I'm currently
            focused on strengthening my technical foundations and growing as a
            software professional.
          </p>
        </div>

        {/* Quick Information */}
        <div className="flex flex-col gap-5 lg:col-span-2">
          <div className="flex-1 rounded-3xl border border-blue-400/15 bg-gradient-to-br from-blue-500/10 to-transparent p-7">
            <p className="text-sm text-slate-400">My Education</p>
            <h3 className="mt-3 text-2xl font-bold">NIT Patna</h3>
            <p className="mt-2 text-sm text-slate-400">
              B.Tech · Electronics & Communication Engineering
            </p>
            <p className="mt-4 text-sm font-medium text-blue-300">
              Graduated in 2025
            </p>
          </div>

          <div className="flex-1 rounded-3xl border border-cyan-400/15 bg-gradient-to-br from-cyan-500/10 to-transparent p-7">
            <p className="text-sm text-slate-400">What interests me</p>
            <h3 className="mt-3 text-2xl font-bold">Technology & Building</h3>
            <p className="mt-3 text-sm leading-7 text-slate-400">
              Software development, problem solving, web applications and
              continuous learning.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
