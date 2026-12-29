import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Mail, Terminal, CheckCircle2, ArrowUpRight } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function HeroSection() {
  const posUrl = "https://" + "jahapos.co.ke";
  const techStack = [
    "React 19 / Next.js",
    "PostgreSQL & Supabase RLS",
    "Offline-First PWAs",
    "M-PESA Daraja & KRA eTIMS",
    "Node.js / Edge Functions",
    "Tailwind CSS",
    "REST & Webhook APIs",
  ];

  return (
    <section className="relative flex min-h-[90vh] items-center justify-center overflow-hidden bg-white px-6 py-20 md:px-12">
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,#f1f5f9_1px,transparent_1px),linear-gradient(to_bottom,#f1f5f9_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_65%_55%_at_50%_0%,#000_70%,transparent_100%)]" />
      <div className="absolute top-0 right-1/4 -z-10 h-[380px] w-[380px] rounded-full bg-red-50/60 blur-3xl" />
      <div className="absolute top-24 left-1/4 -z-10 h-[300px] w-[300px] rounded-full bg-slate-100/80 blur-3xl" />

      <div className="mx-auto max-w-4xl text-center">
        <motion.div
          custom={0}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="mx-auto mb-6 flex w-fit flex-wrap items-center justify-center gap-2 rounded-full border border-slate-200 bg-slate-50/90 px-4 py-1.5 font-mono text-[11px] font-medium text-slate-700 shadow-2xs"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-500 opacity-75"></span>
            <span className="relative inline-flex h-2 w-2 rounded-full bg-red-600"></span>
          </span>
          <span>Founder @ JahaTech Solutions &bull; Available for Engineering Roles &amp; Contracts</span>
        </motion.div>

        <motion.p
          custom={0.08}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="mb-4 font-mono text-xs font-semibold uppercase tracking-[0.28em] text-slate-400 md:text-sm"
        >
          Full-Stack Software Engineer &bull; Kenya
        </motion.p>

        <motion.h1
          custom={0.16}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="text-4xl font-extrabold tracking-tight text-slate-950 sm:text-6xl lg:text-7xl"
        >
          Hi, I&apos;m{" "}
          <span className="text-red-600">
            Shikuku Gabriel
          </span>
        </motion.h1>

        <motion.p
          custom={0.24}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg lg:text-xl"
        >
          I architect and deploy production-grade web applications, offline-first PWAs, and fintech-integrated platforms—including{" "}
          <a
            href={posUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-slate-950 underline decoration-red-500 decoration-2 underline-offset-4 transition-colors hover:text-red-600"
          >
            JAHA POS
          </a>
          , powering retail, pharmacy, restaurant, and enterprise operations across Kenya.
        </motion.p>

        <motion.div
          custom={0.32}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="mt-10 flex flex-col items-center justify-center gap-3.5 sm:flex-row"
        >
          <Link
            to="/projects"
            className="group flex w-full items-center justify-center gap-2 rounded-xl bg-slate-950 px-8 py-3.5 text-sm font-semibold text-white shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-slate-800 hover:shadow-xl active:scale-[0.98] sm:w-auto"
          >
            <span>Explore Case Studies</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>

          <a
            href={posUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex w-full items-center justify-center gap-1.5 rounded-xl border border-slate-900 bg-white px-7 py-3.5 text-sm font-semibold text-slate-950 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-slate-950 hover:text-white active:scale-[0.98] sm:w-auto"
          >
            <span>Launch JAHA POS</span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>

          <Link
            to="/contacts"
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-7 py-3.5 text-sm font-semibold text-slate-700 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:bg-slate-50 hover:text-slate-950 active:scale-[0.98] sm:w-auto"
          >
            <Mail className="h-4 w-4 text-slate-400" />
            <span>Get in Touch</span>
          </Link>
        </motion.div>

        <motion.div
          custom={0.4}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="mt-20 border-t border-slate-100 pt-10"
        >
          <div className="flex items-center justify-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-widest text-slate-400">
            <Terminal className="h-3.5 w-3.5 text-red-600" />
            <span>Production Stack &amp; Integrations</span>
          </div>

          <div className="mx-auto mt-6 flex max-w-3xl flex-wrap justify-center gap-2.5">
            {techStack.map((tech, i) => (
              <motion.div
                key={tech}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: 0.45 + i * 0.04 }}
                className="group flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-2 font-mono text-xs font-medium text-slate-700 transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-900 hover:bg-white hover:text-slate-950 hover:shadow-sm"
              >
                <CheckCircle2 className="h-3.5 w-3.5 text-red-600" />
                {tech}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}