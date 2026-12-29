import ProfilePic from "/output.jpg";
import { Terminal, Award, BookOpen, GraduationCap } from "lucide-react";

export default function AboutPage() {
  const highlights = [
    { icon: <GraduationCap className="h-5 w-5 text-emerald-700" />, title: "Education", desc: "Computer Science (Maseno)" },
    { icon: <Terminal className="h-5 w-5 text-emerald-700" />, title: "Venture", desc: "Founder, JahaTech Solutions" },
    { icon: <BookOpen className="h-5 w-5 text-emerald-700" />, title: "Philosophy", desc: "Production-First Engineering" }
  ];

  return (
    <section className="relative overflow-hidden bg-white px-6 py-20 md:px-12 lg:py-32">
      <div className="absolute top-1/2 right-0 -z-10 h-96 w-96 -translate-y-1/2 rounded-full bg-emerald-50/40 blur-3xl" />

      <div className="mb-16 text-center md:mb-24">
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-slate-400 md:text-sm">
          Get To Know Me
        </p>
        <h1 className="text-4xl font-black tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
          About <span className="text-emerald-700">Me</span>
        </h1>
      </div>

      <div className="mx-auto grid max-w-6xl grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="flex flex-col items-center gap-6 lg:col-span-5">
          <div className="group relative">
            <div className="absolute -inset-2 rounded-2xl bg-emerald-100/70 transition duration-300 group-hover:bg-emerald-200/70" />
            <img
              className="relative h-64 w-64 rounded-2xl object-cover shadow-md sm:h-72 sm:w-72 lg:h-80 lg:w-80"
              src={ProfilePic}
              alt="Shikuku Gabriel Profile"
              loading="lazy"
            />
          </div>

          <div className="mt-4 grid w-full max-w-md grid-cols-3 gap-3">
            {highlights.map((item, idx) => (
              <div key={idx} className="flex flex-col items-center justify-center rounded-xl border border-slate-200/80 bg-slate-50/70 p-3 text-center shadow-2xs">
                {item.icon}
                <span className="mt-2 block text-xs font-semibold text-slate-900">{item.title}</span>
                <span className="mt-0.5 block text-[10px] leading-tight text-slate-500">{item.desc}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center lg:col-span-7 lg:text-left">
          <h2 className="mb-6 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl">
            Full-Stack Software Engineer &amp; SaaS Founder
          </h2>

          <div className="space-y-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            <p>
              Hi! I&apos;m <span className="font-semibold text-slate-900">Shikuku Gabriel</span>,
              a Computer Science engineer and founder of{" "}
              <span className="font-semibold text-emerald-700">JahaTech Solutions</span> in Kenya, driven by architecting resilient, offline-capable web applications that solve real commercial problems.
            </p>

            <p>
              My flagship system,{" "}
              <a
                href="https://jahapos.co.ke"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-slate-900 underline decoration-emerald-400 underline-offset-4"
              >
                JAHA POS
              </a>
              , bridges offline resilience, Safaricom M-PESA Daraja STK Push &amp; C2B reconciliation, KRA eTIMS fiscalization, and multi-branch inventory analytics for Kenyan businesses.
            </p>

            <p>
              Beyond frontend engineering in React, I design multi-tenant PostgreSQL schemas protected by Row-Level Security (RLS), serverless Edge Functions, and high-Lighthouse-scoring SEO architectures.
            </p>
          </div>

          <div className="mt-10 border-t border-slate-100 pt-8">
            <h3 className="mb-4 flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-400 lg:justify-start">
              <Award className="h-4 w-4 text-emerald-600" />
              <span>Core Technical Proficiencies</span>
            </h3>
            <div className="flex flex-wrap justify-center gap-2 lg:justify-start">
              {[
                "React 19",
                "Next.js",
                "JavaScript (ES2024)",
                "Tailwind CSS",
                "PostgreSQL & RLS",
                "Supabase Edge Functions",
                "Offline PWA / IndexedDB",
                "M-PESA & KRA eTIMS APIs"
              ].map((skill, i) => (
                <span
                  key={i}
                  className="rounded-lg border border-slate-200 bg-white px-4 py-1.5 text-xs font-medium text-slate-700 shadow-2xs transition hover:border-emerald-400 hover:text-slate-950"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}