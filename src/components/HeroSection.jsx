import { Link } from "react-router-dom";
import { ArrowRight, Mail, Code2, CheckCircle2, ExternalLink, Sparkles } from "lucide-react";

export default function HeroSection() {
  const techStack = [
    { name: "React 19 / Next.js" },
    { name: "PostgreSQL & Supabase RLS" },
    { name: "Offline-First PWAs" },
    { name: "M-PESA Daraja & KRA eTIMS" },
    { name: "Node.js / Edge Functions" },
    { name: "Tailwind CSS" },
    { name: "REST & Webhook APIs" }
  ];

  return (
    <section className="relative flex min-h-[90vh] items-center justify-center overflow-hidden bg-white px-6 py-20 md:px-12">
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,#f0f0f0_1px,transparent_1px),linear-gradient(to_bottom,#f0f0f0_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
      <div className="absolute top-0 right-1/4 -z-10 h-[400px] w-[400px] rounded-full bg-emerald-50/70 blur-3xl" />
      <div className="absolute top-20 left-1/4 -z-10 h-[300px] w-[300px] rounded-full bg-slate-100/80 blur-3xl" />

      <div className="mx-auto max-w-4xl text-center">
        <div className="mx-auto mb-6 flex w-fit flex-wrap items-center justify-center gap-2 rounded-full border border-emerald-200 bg-emerald-50/80 px-4 py-1.5 text-xs font-semibold text-emerald-900 shadow-xs">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-600"></span>
          </span>
          <span>Founder @ JahaTech Solutions &bull; Open to Engineering Roles &amp; Contracts</span>
        </div>

        <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-slate-400 md:text-sm">
          Full-Stack Software Engineer &bull; Kenya
        </p>

        <h1 className="text-4xl font-black tracking-tight text-slate-900 sm:text-6xl lg:text-7xl">
          Hi, I&apos;m{" "}
          <span className="relative inline-block text-slate-950">
            Shikuku Gabriel
            <span className="absolute bottom-1 left-0 -z-10 h-3 w-full bg-emerald-200/70 md:h-4" />
          </span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg lg:text-xl">
          I architect and deploy production-ready SaaS platforms, offline-first PWAs, and fintech-integrated web systems—including{" "}
          <a
            href="https://jahapos.co.ke"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-emerald-700 underline decoration-emerald-300 underline-offset-4 hover:text-emerald-800"
          >
            JAHA POS
          </a>
          , powering retail, pharmacy, restaurant, and enterprise businesses across Kenya.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            to="/projects"
            className="group flex w-full items-center justify-center gap-2 rounded-xl bg-slate-950 px-8 py-3.5 text-sm font-semibold text-white shadow-md transition-all duration-200 hover:bg-slate-800 hover:shadow-xl active:scale-[0.98] sm:w-auto"
          >
            <span>Explore Case Studies</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>

          <a
            href="https://jahapos.co.ke"
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50/70 px-7 py-3.5 text-sm font-semibold text-emerald-900 shadow-xs transition-all duration-200 hover:bg-emerald-100 active:scale-[0.98] sm:w-auto"
          >
            <Sparkles className="h-4 w-4 text-emerald-600" />
            <span>Launch JAHA POS</span>
            <ExternalLink className="h-3.5 w-3.5 text-emerald-700" />
          </a>

          <Link
            to="/contacts"
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-7 py-3.5 text-sm font-semibold text-slate-700 shadow-xs transition-all duration-200 hover:bg-slate-50 hover:text-slate-950 active:scale-[0.98] sm:w-auto"
          >
            <Mail className="h-4 w-4 text-slate-400" />
            <span>Get in Touch</span>
          </Link>
        </div>

        <div className="mt-20 border-t border-slate-100 pt-10">
          <div className="flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
            <Code2 className="h-4 w-4 text-slate-400" />
            <span>Production Tech Stack &amp; Integrations</span>
          </div>

          <div className="mx-auto mt-6 flex max-w-3xl flex-wrap justify-center gap-2.5">
            {techStack.map((tech, i) => (
              <div
                key={i}
                className="group flex items-center gap-1.5 rounded-xl border border-slate-200/80 bg-slate-50/70 px-4 py-2 text-xs font-medium text-slate-700 shadow-2xs transition-all duration-200 hover:border-emerald-300 hover:bg-white hover:text-slate-950 hover:shadow-sm"
              >
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                {tech.name}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}