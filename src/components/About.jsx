import ProfilePic from "/gabrielprofile.jpeg";
import { motion } from "framer-motion";
import { Terminal, Award, BookOpen, GraduationCap } from "lucide-react";

export default function AboutPage() {
  const posUrl = "https://" + "jahapos.co.ke";
  const highlights = [
    { icon: <GraduationCap className="h-5 w-5 text-red-600" />, title: "Education", desc: "Computer Science (Maseno)" },
    { icon: <Terminal className="h-5 w-5 text-red-600" />, title: "Venture", desc: "Founder, JahaTech Solutions" },
    { icon: <BookOpen className="h-5 w-5 text-red-600" />, title: "Philosophy", desc: "Production-First Engineering" }
  ];

  return (
    <section className="relative overflow-hidden bg-white px-6 py-20 md:px-12 lg:py-32">
      <div className="absolute top-1/2 right-0 -z-10 h-96 w-96 -translate-y-1/2 rounded-full bg-red-50/40 blur-3xl" />

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="mb-16 text-center md:mb-24"
      >
        <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.28em] text-slate-400 md:text-sm">Get To Know Me</p>
        <h1 className="text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
          About <span className="text-red-600">Me</span>
        </h1>
      </motion.div>

      <div className="mx-auto grid max-w-6xl grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center gap-6 lg:col-span-5"
        >
          <div className="group relative">
            <div className="absolute -inset-2 rounded-2xl bg-slate-100 transition duration-300 group-hover:bg-red-50" />
            <img className="relative h-64 w-64 rounded-2xl object-cover shadow-md sm:h-72 sm:w-72 lg:h-80 lg:w-80" src={ProfilePic} alt="Shikuku Gabriel Profile" loading="lazy" />
          </div>
          <div className="mt-4 grid w-full max-w-md grid-cols-3 gap-3">
            {highlights.map((item, idx) => (
              <div key={idx} className="flex flex-col items-center justify-center rounded-xl border border-slate-200/80 bg-slate-50/70 p-3 text-center shadow-2xs transition hover:border-slate-300 hover:bg-white">
                {item.icon}
                <span className="mt-2 block text-xs font-semibold text-slate-900">{item.title}</span>
                <span className="mt-0.5 block text-[10px] leading-tight text-slate-500">{item.desc}</span>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="text-center lg:col-span-7 lg:text-left"
        >
          <h2 className="mb-6 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl lg:text-4xl">Full-Stack Software Engineer &amp; SaaS Founder</h2>
          <div className="space-y-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            <p>
              Hi! I&apos;m <span className="font-semibold text-slate-950">Shikuku Gabriel</span>, a Computer Science engineer and founder of{" "}
              <span className="font-semibold text-red-600">JahaTech Solutions</span> in Kenya, focused on architecting resilient, offline-capable web systems that solve real commercial workflows.
            </p>
            <p>
              My flagship platform,{" "}
              <a href={posUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-slate-950 underline decoration-red-500 decoration-2 underline-offset-4 hover:text-red-600">
                JAHA POS
              </a>
              , combines offline-first checkout, Safaricom M-PESA Daraja STK Push &amp; C2B reconciliation, KRA eTIMS fiscalization, and multi-branch profit analytics for Kenyan businesses.
            </p>
            <p>
              Beyond frontend engineering in React, I design multi-tenant PostgreSQL schemas hardened with Row-Level Security (RLS), serverless Edge Functions, and technical SEO architectures.
            </p>
          </div>
          <div className="mt-10 border-t border-slate-100 pt-8">
            <h3 className="mb-4 flex items-center justify-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-slate-400 lg:justify-start">
              <Award className="h-4 w-4 text-red-600" />
              <span>Core Technical Proficiencies</span>
            </h3>
            <div className="flex flex-wrap justify-center gap-2 lg:justify-start">
              {["React 19", "Next.js", "JavaScript (ES2024)", "Tailwind CSS", "PostgreSQL & RLS", "Supabase Edge Functions", "Offline PWA / IndexedDB", "M-PESA & KRA eTIMS APIs"].map((skill, i) => (
                <span key={i} className="rounded-lg border border-slate-200 bg-white px-4 py-1.5 font-mono text-xs font-medium text-slate-700 shadow-2xs transition hover:-translate-y-0.5 hover:border-slate-900 hover:text-slate-950">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}