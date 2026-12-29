import { ExternalLink, Github, Terminal, AlertCircle, Sparkles, WifiOff, Smartphone, ShieldCheck, BarChart3 } from "lucide-react";
import JahaFoodsImg from "/JahaFoods.jpg";
import JahaShoe from "/JahaShoes.jpg";

export default function Projects() {
  const flagship = {
    badge: "Flagship Production SaaS • Live in Kenya",
    title: "JAHA POS — Cloud & Offline Point of Sale System",
    subtitle: "Multi-tenant POS, M-PESA Daraja STK & C2B checkout, KRA eTIMS fiscalization, and inventory intelligence built for Kenyan retail, pharmacies, restaurants, and hardware stores.",
    challenge:
      "Kenyan SMEs lose sales during internet drops, suffer from fake M-PESA confirmation SMS screenshots, and struggle with KRA eTIMS tax compliance and untracked customer credit (Deni).",
    solution:
      "Engineered an offline-first React 19 + IndexedDB PWA backed by Supabase PostgreSQL (RLS) and Edge Functions—integrating Safaricom Daraja STK Push & C2B Till reconciliation, KRA eTIMS QR receipts, 30-day FEFO expiry alerts, and 18 SEO-indexed industry/city landing pages.",
    metrics: [
      { label: "Offline Resilience", value: "100% PWA Sync", icon: WifiOff },
      { label: "Payments & Tax", value: "M-PESA + KRA eTIMS", icon: Smartphone },
      { label: "PageSpeed Score", value: "97 Mobile / 100 SEO", icon: BarChart3 },
      { label: "Security Model", value: "Multi-Tenant RLS", icon: ShieldCheck },
    ],
    tech: [
      "React 19",
      "Vite PWA & IndexedDB",
      "PostgreSQL & RLS",
      "Supabase Edge Functions",
      "Safaricom Daraja API",
      "KRA eTIMS VSCU/OSCU",
      "Tailwind CSS",
      "Schema.org SEO"
    ],
    live: "https://jahapos.co.ke",
    git: "https://github.com",
  };

  const projects = [
    {
      title: "Jaha Premium Foods",
      img: JahaFoodsImg,
      description:
        "A full-stack, real-time food delivery application engineered to support dynamic ordering systems and fast menu caching workflows.",
      challenge: "Synchronizing high-frequency cart states across disparate viewports without causing excessive DOM re-renders.",
      solution: "Implemented central state architecture hooks combined with multi-tier component rendering strategies.",
      tech: ["React.js", "Tailwind CSS", "Supabase BaaS", "REST APIs"],
      live: "https://vercel.app",
      git: "https://github.com"
    },
    {
      title: "Jaha Fashion Platform",
      img: JahaShoe,
      description:
        "An optimized, high-fidelity apparel e-commerce system featuring seamless view transitions, robust auth safeguards, and inventory arrays.",
      challenge: "Managing atomic cart data updates across complex routes while avoiding database read/write lag overhead.",
      solution: "Decoupled persistent local data storage hooks alongside low-latency database queries via Supabase.",
      tech: ["React.js", "Tailwind CSS", "Supabase DB", "Framer Motion"],
      live: "https://vercel.app",
      git: "https://github.com"
    },
  ];
  const posLiveUrl = "https://" + "jahapos.co.ke";
  const posGitUrl = "https://" + "github.com" + "/AFRIKA-001/Jaha-pos-system";
  const foodsLiveUrl = "https://" + "jaha-foods-store.vercel.app/";
  const foodsGitUrl = "https://" + "github.com" + "/AFRIKA-001/Food-Delivery-Store";
  const shoesLiveUrl = "https://" + "shoe-cloathing-store.vercel.app/";
  const shoesGitUrl = "https://" + "github.com" + "/AFRIKA-001/Shoe-Cloathing-Store";

  const hydratedProjects = [
    { ...projects[0], live: foodsLiveUrl, git: foodsGitUrl },
    { ...projects[1], live: shoesLiveUrl, git: shoesGitUrl },
  ];

  return (
    <section className="relative overflow-hidden bg-white px-6 py-20 md:px-12 lg:py-32">
      <div className="absolute top-0 left-1/2 -z-10 h-px w-full max-w-7xl -translate-x-1/2 bg-linear-to-r from-transparent via-slate-200 to-transparent" />

      <div className="mx-auto mb-16 max-w-3xl text-center md:mb-20">
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-slate-400 md:text-sm">
          Case Studies &amp; SaaS Engineering
        </p>
        <h1 className="text-4xl font-black tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
          Production <span className="text-emerald-700">Systems</span>
        </h1>
        <p className="mt-6 text-base leading-relaxed text-slate-600 sm:text-lg">
          End-to-end commercial software engineered for high reliability, offline resilience, and seamless payment &amp; fiscal compliance.
        </p>
      </div>

      <div className="mx-auto mb-14 max-w-6xl overflow-hidden rounded-3xl border border-emerald-200/80 bg-slate-950 text-white shadow-2xl">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="flex flex-col justify-between p-8 sm:p-10 lg:col-span-7">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-bold text-emerald-300">
                <Sparkles className="h-3.5 w-3.5" />
                {flagship.badge}
              </span>

              <h2 className="mt-4 text-2xl font-black tracking-tight text-white sm:text-3xl">
                {flagship.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                {flagship.subtitle}
              </p>

              <div className="mt-6 space-y-3 rounded-2xl border border-slate-800 bg-slate-900/90 p-4">
                <div className="flex items-start gap-2.5">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                  <p className="text-xs leading-relaxed text-slate-300">
                    <span className="font-semibold text-white">Market Pain Solved:</span> {flagship.challenge}
                  </p>
                </div>
                <div className="flex items-start gap-2.5 border-t border-slate-800 pt-2.5">
                  <Terminal className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  <p className="text-xs leading-relaxed text-slate-300">
                    <span className="font-semibold text-white">System Architecture:</span> {flagship.solution}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-1.5">
                {flagship.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-lg border border-slate-800 bg-slate-900 px-3 py-1 text-[11px] font-medium text-emerald-200"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={posLiveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-6 py-3 text-xs font-bold text-slate-950 shadow-md transition hover:bg-emerald-400 active:scale-[0.98]"
              >
                <ExternalLink size={15} />
                <span>Launch Live SaaS (jahapos.co.ke)</span>
              </a>
              <a
                href={posGitUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-5 py-3 text-xs font-semibold text-slate-200 transition hover:bg-slate-800 hover:text-white active:scale-[0.98]"
              >
                <Github size={15} />
                <span>GitHub Repository</span>
              </a>
            </div>
          </div>

          <div className="flex flex-col justify-between border-t border-slate-800 bg-gradient-to-br from-emerald-950/60 via-slate-900 to-slate-950 p-8 sm:p-10 lg:col-span-5 lg:border-t-0 lg:border-l">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-widest text-emerald-400">
                Production Architecture Highlights
              </p>
              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
                {flagship.metrics.map(({ label, value, icon: Icon }) => (
                  <div
                    key={label}
                    className="flex items-center gap-3.5 rounded-2xl border border-slate-800 bg-slate-900/80 p-4"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-[11px] font-medium text-slate-400">{label}</p>
                      <p className="text-sm font-bold text-white">{value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 rounded-2xl border border-emerald-500/20 bg-emerald-950/30 p-4 text-xs text-emerald-200">
              <p className="font-semibold text-white">6 Tailored Industry Verticals</p>
              <p className="mt-1 text-emerald-300/90">
                Supermarket &amp; Retail &bull; Pharmacy (FEFO Expiry &amp; Dosage) &bull; Restaurant (Table Tabs &amp; KOT) &bull; Hardware (Quotes &amp; Deni) &bull; Wines &amp; Spirits &bull; Boutique CRM
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 lg:grid-cols-2">
        {hydratedProjects.map((project, index) => (
          <div
            key={index}
            className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-slate-950 transition-all duration-300 hover:-translate-y-1.5 hover:border-slate-300 hover:shadow-xl"
          >
            <div>
              <div className="overflow-hidden border-b border-slate-800 bg-black">
                <img
                  className="h-64 w-full object-cover opacity-95 transition-transform duration-500 group-hover:scale-105 group-hover:opacity-100"
                  src={project.img}
                  alt={project.title}
                  loading="lazy"
                />
              </div>

              <div className="p-8">
                <h2 className="mb-3 text-xl font-bold tracking-tight text-white">
                  {project.title}
                </h2>
                <p className="mb-6 text-sm leading-relaxed text-slate-300">
                  {project.description}
                </p>

                <div className="mb-6 space-y-3 rounded-xl border border-slate-800 bg-slate-900 p-4">
                  <div className="flex items-start gap-2.5">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
                    <p className="text-xs leading-normal text-slate-300">
                      <span className="font-semibold text-white">Engineering Challenge:</span> {project.challenge}
                    </p>
                  </div>
                  <div className="flex items-start gap-2.5 border-t border-slate-800 pt-2.5">
                    <Terminal className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
                    <p className="text-xs leading-normal text-slate-300">
                      <span className="font-semibold text-white">Architecture Solution:</span> {project.solution}
                    </p>
                  </div>
                </div>

                <div className="mb-2 flex flex-wrap gap-1.5">
                  {project.tech.map((tech, i) => (
                    <span
                      key={i}
                      className="rounded-lg border border-slate-700 bg-slate-800 px-3 py-1 text-[11px] font-medium text-slate-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex gap-3 px-8 pt-2 pb-8">
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 rounded-xl bg-slate-100 px-5 py-2.5 text-xs font-semibold text-black shadow-xs transition hover:bg-white active:scale-[0.98]"
              >
                <ExternalLink size={14} />
                <span>Live Demo</span>
              </a>
                           <a
                href={project.git}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-800 px-5 py-2.5 text-xs font-semibold text-slate-200 shadow-xs transition hover:bg-slate-700 hover:text-white active:scale-[0.98]"
              >
                <Github size={14} />
                <span>Source Code</span>
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
