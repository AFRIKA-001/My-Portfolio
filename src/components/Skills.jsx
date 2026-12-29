import { motion } from "framer-motion";
import ReactIcon from "/react.svg";
import NextIcon from "/nextdotjs.svg";
import TailwindIcon from "/tailwindcss.svg";
import GitIcon from "/git.svg";
import GithubIcon from "/github.svg";
import LinuxIcon from "/linux.svg";
import postgresqlIcon from "/postgresql.svg";
import MySQLIcon from "/mysql.svg";
import supabaseIcon from "/supabase.svg";

const skillCategories = [
  {
    title: "Frontend & Offline PWA Engineering",
    skills: [
      { name: "React 19", icon: ReactIcon },
      { name: "Next.js", icon: NextIcon },
      { name: "JavaScript (ES2024)", icon: null },
      { name: "Tailwind CSS", icon: TailwindIcon },
      { name: "Offline PWA / IndexedDB", icon: null },
      { name: "Framer Motion", icon: null },
    ],
  },
  {
    title: "Backend, Databases & Multi-Tenancy",
    skills: [
      { name: "Node.js", icon: null },
      { name: "Express.js", icon: null },
      { name: "PostgreSQL & RLS", icon: postgresqlIcon },
      { name: "MySQL", icon: MySQLIcon },
      { name: "Supabase Edge Functions", icon: supabaseIcon },
      { name: "Relational Schema Design", icon: null },
    ],
  },
  {
    title: "Fintech APIs, DevOps & Security",
    skills: [
      { name: "M-PESA Daraja API", icon: null },
      { name: "KRA eTIMS Integration", icon: null },
      { name: "REST & Webhook APIs", icon: null },
      { name: "Git Version Control", icon: GitIcon },
      { name: "GitHub CI/CD", icon: GithubIcon },
      { name: "Linux & Vercel Cloud", icon: LinuxIcon },
    ],
  },
];

export default function Skills() {
  return (
    <section className="relative overflow-hidden bg-white px-6 py-20 md:px-12 lg:py-32">
      <div className="absolute top-0 left-1/2 -z-10 h-px w-full max-w-7xl -translate-x-1/2 bg-gradient-to-r from-transparent via-slate-200 to-transparent" />

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto mb-16 max-w-3xl text-center md:mb-24"
      >
        <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.28em] text-slate-400 md:text-sm">
          Technical Inventory
        </p>
        <h1 className="text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
          Tech Stack &amp; <span className="text-red-600">Ecosystem</span>
        </h1>
        <p className="mt-6 text-base leading-relaxed text-slate-600 sm:text-lg">
          Production frameworks, relational databases, and payment/fiscal integrations powering my commercial systems.
        </p>
      </motion.div>

      <div className="mx-auto max-w-6xl space-y-14">
        {skillCategories.map((category, catIdx) => (
          <motion.div
            key={catIdx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: catIdx * 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-6"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h2 className="font-mono text-xs font-bold uppercase tracking-widest text-slate-500">
                {category.title}
              </h2>
              <span className="font-mono text-[11px] text-slate-300">0{catIdx + 1}</span>
            </div>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
              {category.skills.map((skill, index) => (
                <motion.div
                  key={index}
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.2 }}
                  className="group flex min-h-[112px] flex-col items-center justify-center rounded-2xl border border-slate-200/80 bg-slate-50/40 p-5 text-center transition-colors duration-200 hover:border-slate-900 hover:bg-white hover:shadow-md"
                >
                  {skill.icon ? (
                    <img
                      className="h-7 w-7 object-contain transition-transform duration-300 group-hover:scale-110"
                      src={skill.icon}
                      alt={skill.name}
                    />
                  ) : (
                    <div className="h-2.5 w-2.5 rounded-full bg-red-600/70 transition-transform duration-200 group-hover:scale-125 group-hover:bg-red-600" />
                  )}

                  <span className="mt-3 font-mono text-xs font-semibold tracking-tight text-slate-700 transition-colors group-hover:text-slate-950">
                    {skill.name}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}