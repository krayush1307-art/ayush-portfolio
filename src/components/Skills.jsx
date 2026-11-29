import { motion } from "framer-motion";
import { Code2, Globe, Server, Database, Wrench } from "lucide-react";
import {
  SiJavascript,
  SiHtml5,
  SiReact,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiMysql,
  SiGit,
  SiGithub,
} from "react-icons/si";
import { VscCode } from "react-icons/vsc";

import { FaJava, FaCss3 } from "react-icons/fa";
const skillGroups = [
  {
    title: "Programming Languages",
    icon: Code2,
    color: "cyan",
    skills: [
      { name: "Java", icon: FaJava, brand: "#F89820" },
      { name: "JavaScript", icon: SiJavascript, brand: "#F7DF1E" },
      { name: "SQL", icon: SiMysql, brand: "#4479A1" },
    ],
  },
  {
    title: "Frontend Development",
    icon: Globe,
    color: "blue",
    skills: [
      { name: "HTML", icon: SiHtml5, brand: "#E34F26" },
      { name: "CSS", icon: FaCss3, brand: "#1572B6" },
      { name: "React.js", icon: SiReact, brand: "#61DAFB" },
      { name: "Tailwind CSS", icon: SiTailwindcss, brand: "#38BDF8" },
    ],
  },
  {
    title: "Backend Development",
    icon: Server,
    color: "violet",
    skills: [
      { name: "Node.js", icon: SiNodedotjs, brand: "#68A063" },
      { name: "Express.js", icon: SiExpress, brand: "#FFFFFF" },
    ],
  },
  {
    title: "Databases",
    icon: Database,
    color: "emerald",
    skills: [
      { name: "MongoDB", icon: SiMongodb, brand: "#47A248" },
      { name: "MySQL", icon: SiMysql, brand: "#4479A1" },
    ],
  },
  {
    title: "Tools & Technologies",
    icon: Wrench,
    color: "orange",
    skills: [
      { name: "Git", icon: SiGit, brand: "#F05032" },
      { name: "GitHub", icon: SiGithub, brand: "#FFFFFF" },
      {
        name: "VS Code",
        icon: VscCode,
        brand: "#007ACC",
      },
      ,
    ],
  },
];

const colorStyles = {
  cyan: "text-cyan-400 group-hover:border-cyan-400/40 group-hover:bg-cyan-400/10",
  blue: "text-blue-400 group-hover:border-blue-400/40 group-hover:bg-blue-400/10",
  violet:
    "text-violet-400 group-hover:border-violet-400/40 group-hover:bg-violet-400/10",
  emerald:
    "text-emerald-400 group-hover:border-emerald-400/40 group-hover:bg-emerald-400/10",
  orange:
    "text-orange-400 group-hover:border-orange-400/40 group-hover:bg-orange-400/10",
};

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative overflow-hidden px-6 py-24 md:px-12"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/5 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14 text-center"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">
            My Technical Arsenal
          </p>

          <h2 className="text-4xl font-bold text-white md:text-5xl">
            Skills & <span className="text-cyan-400">Technologies</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-gray-400">
            Technologies and tools I have been learning and working with
            throughout my development journey.
          </p>
        </motion.div>

        {/* Skill categories */}
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {skillGroups.map((group, index) => {
            const GroupIcon = group.icon;

            return (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="group rounded-2xl border border-white/10 bg-[#0b1220]/80 p-6 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/30 hover:shadow-[0_0_35px_rgba(34,211,238,0.08)]"
              >
                {/* Category title */}
                <div className="mb-6 flex items-center gap-3">
                  <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                    <GroupIcon className="h-5 w-5 text-cyan-400" />
                  </div>

                  <h3 className="text-lg font-semibold text-white">
                    {group.title}
                  </h3>
                </div>

                {/* Individual skills */}
                <div className="flex flex-wrap gap-3">
                  {group.skills.map((skill) => {
                    const SkillIcon = skill.icon;

                    return (
                      <motion.div
                        key={skill.name}
                        whileHover={{ scale: 1.08, y: -3 }}
                        className={`group/skill flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2.5 transition-all duration-300 ${colorStyles[group.color]}`}
                      >
                        {/* Actual technology logo */}
                        <SkillIcon
                          className="h-5 w-5 shrink-0 transition-all duration-300 group-hover/skill:scale-125"
                          style={{
                            color: skill.brand,
                            filter: `drop-shadow(0 0 0px ${skill.brand})`,
                          }}
                        />

                        <span className="text-sm font-medium text-gray-300 transition-colors group-hover/skill:text-white">
                          {skill.name}
                        </span>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom accent */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mx-auto mt-14 h-px max-w-3xl bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent"
        />
      </div>
    </section>
  );
}
