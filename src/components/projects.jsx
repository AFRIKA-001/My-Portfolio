import { motion } from "framer-motion";
import { ArrowUpRight, Github, Terminal, AlertCircle, WifiOff, Smartphone, ShieldCheck, BarChart3 } from "lucide-react";
import JahaFoodsImg from "/JahaFoods.jpg";
import JahaShoe from "/JahaShoes.jpg";

export default function Projects() {
  const posLiveUrl = "https://" + "jahapos.co.ke";
  const posGitUrl = "https://" + "github.com" + "/AFRIKA-001/Jaha-pos-system";
  const foodsLiveUrl = "https://" + "jaha-foods-store.vercel.app/";
  const foodsGitUrl = "https://" + "github.com" + "/AFRIKA-001/Food-Delivery-Store";
  const shoesLiveUrl = "https://" + "shoe-cloathing-store.vercel.app/";
  const shoesGitUrl = "https://" + "github.com" + "/AFRIKA-001/Shoe-Cloathing-Store";

  const flagship = {
    badge: "FLAGSHIP PRODUCTION SYSTEM • LIVE IN KENYA",
    title: "JAHA POS — Cloud & Offline Point of Sale Platform",
    subtitle: "Multi-tenant POS, M-PESA Daraja STK & C2B checkout, KRA eTIMS fiscalization, and inventory intelligence engineered for Kenyan retail, pharmacies, restaurants, and hardware stores.",
    challenge:
      "Kenyan SMEs lose sales during internet drops, suffer from fake M-PESA confirmation SMS screenshots, and struggle with KRA eTIMS tax compliance and untracked customer credit (Deni).",
    solution:
      "Engineered an offline-first React 19 + IndexedDB PWA backed by Supabase PostgreSQL (RLS) and Edge Functions—integrating Safaricom Daraja STK Push & C2B Till reconciliation, KRA eTIMS QR receipts, 30-day FEFO expiry alerts, and 18 SEO-indexed industry/city landing pages.",
    metrics: [
      { label: "Offline Resilience", value: "100% PWA Sync", icon: WifiOff },
      { label: "Payments & Tax", value: "M-PESA + KRA eTIMS", icon: Smartphone },
      { label: "Lighthouse Score", value: "97 Mobile / 100 SEO", icon: BarChart3 },
      { label: "Data Isolation", value: "Multi-Tenant RLS", icon: ShieldCheck },
    ],
    tech: [
      "React 19",
      "Vite PWA & IndexedDB",
      "PostgreSQL & RLS",
      "Supabase Edge Functions",
      "Safaricom Daraja API",
      "KRA eTIMS VSCU/OSCU",
      "Tailwind CSS",
      "Schema.org SEO",
    ],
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
      live: foodsLiveUrl,
      git: foodsGitUrl,
    },
    {
      title: "Jaha Fashion Platform",
      img: JahaShoe,
      description:
        "An optimized, high-fidelity apparel e-commerce system featuring seamless view transitions, robust auth safeguards, and inventory arrays.",
      challenge: "Managing atomic cart data updates across complex routes while avoiding database read/write lag overhead.",
      solution: "Decoupled persistent local data storage hooks alongside low-latency database queries via Supabase.",
      tech: ["React.js", "Tailwind CSS", "Supabase DB", "Framer Motion"],
      live: shoesLiveUrl,
      git: shoesGitUrl,
    },
  ];
  return (
    <section className="relative overflow-hidden bg-white px-6 py-20 md:px-12 lg:py-32">
      <div className="absolute top-0 left-1/2 -z-10 h-px w-full max-w-7xl -translate-x-1/2 bg-linear-to-r from-transparent via-slate-200 to-transparent" />

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto mb-16 max-w-3xl text-center md:mb-20"
      >
        <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.28em] text-slate-400 md:text-sm">
          Case Studies &amp; Systems Architecture
        </p>
        <h1 className="text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
          Production <span className="text-red-600">Systems</span>
        </h1>
        <p className="mt-6 text-base leading-relaxed text-slate-600 sm:text-lg">
          Commercial software engineered for offline resilience, multi-tenant data security, and seamless payment &amp; fiscal compliance.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto mb-14 max-w-6xl overflow-hidden rounded-3xl border border-slate-800 bg-slate-950 text-white shadow-2xl"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="flex flex-col justify-between p-8 sm:p-10 lg:col-span-7">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900 px-3.5 py-1 font-mono text-[11px] font-semibold tracking-wider text-slate-200">
                <span className="h-2 w-2 rounded-full bg-red-500" />
                {flagship.badge}
              </span>
              <h2 className="mt-5 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">{flagship.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">{flagship.subtitle}</p>
              <div className="mt-6 space-y-3 rounded-2xl border border-slate-800 bg-slate-900/90 p-4">
                <div className="flex items-start gap-2.5">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                  <p className="text-xs leading-relaxed text-slate-300"><span className="font-semibold text-white">Market Pain Solved:</span> {flagship.challenge}</p>
                </div>
                <div className="flex items-start gap-2.5 border-t border-slate-800 pt-2.5">
                  <Terminal className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
                  <p className="text-xs leading-relaxed text-slate-300"><span className="font-semibold text-white">System Architecture:</span> {flagship.solution}</p>
                </div>
              </div>
              <div className="mt-6 flex flex-wrap gap-1.5">
                {flagship.tech.map((t) => (
                  <span key={t} className="rounded-lg border border-slate-800 bg-slate-900 px-3 py-1 font-mono text-[11px] font-medium text-slate-200">{t}</span>
                ))}
              </div>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={posLiveUrl} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-2 rounded-xl bg-red-600 px-6 py-3 text-xs font-bold text-white shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-red-500 active:scale-[0.98]">
                <span>Launch Live System (jahapos.co.ke)</span>
                <ArrowUpRight size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a href={posGitUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-5 py-3 text-xs font-semibold text-slate-200 transition-all duration-200 hover:-translate-y-0.5 hover:bg-slate-800 hover:text-white active:scale-[0.98]">
                <Github size={15} />
                <span>GitHub Repository</span>
              </a>
            </div>
          </div>
          <div className="flex flex-col justify-between border-t border-slate-800 bg-gradient-to-br from-slate-900 via-slate-900 to-black p-8 sm:p-10 lg:col-span-5 lg:border-t-0 lg:border-l">
            <div>
              <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-slate-400">Architecture Benchmarks</p>
              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
                {flagship.metrics.map(({ label, value, icon: Icon }) => (
                  <div key={label} className="flex items-center gap-3.5 rounded-2xl border border-slate-800 bg-slate-950/90 p-4 transition-colors hover:border-slate-700">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-500/10 text-red-500"><Icon className="h-5 w-5" /></div>
                    <div>
                      <p className="font-mono text-[11px] font-medium text-slate-400">{label}</p>
                      <p className="text-sm font-bold text-white">{value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-6 rounded-2xl border border-slate-800 bg-slate-950/80 p-4 text-xs text-slate-300">
              <p className="font-semibold text-white">6 Industry Verticals Supported</p>
              <p className="mt-1 leading-relaxed text-slate-400">Supermarket &amp; Retail &bull; Pharmacy (FEFO Expiry &amp; Dosage) &bull; Restaurant (Table Tabs &amp; KOT) &bull; Hardware (Quotes &amp; Deni) &bull; Wines &amp; Spirits &bull; Boutique CRM</p>
            </div>
          </div>
        </div>
      </motion.div>
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 lg:grid-cols-2">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-slate-950 transition-all duration-300 hover:-translate-y-1.5 hover:border-slate-300 hover:shadow-xl"
          >
            <div>
              <div className="overflow-hidden border-b border-slate-800 bg-black">
                <img className="h-64 w-full object-cover opacity-95 transition-transform duration-500 group-hover:scale-105 group-hover:opacity-100" src={project.img} alt={project.title} loading="lazy" />
              </div>
              <div className="p-8">
                <h2 className="mb-3 text-xl font-bold tracking-tight text-white">{project.title}</h2>
                <p className="mb-6 text-sm leading-relaxed text-slate-300">{project.description}</p>
                <div className="mb-6 space-y-3 rounded-xl border border-slate-800 bg-slate-900 p-4">
                  <div className="flex items-start gap-2.5">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
                    <p className="text-xs leading-normal text-slate-300"><span className="font-semibold text-white">Engineering Challenge:</span> {project.challenge}</p>
                  </div>
                  <div className="flex items-start gap-2.5 border-t border-slate-800 pt-2.5">
                    <Terminal className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
                    <p className="text-xs leading-normal text-slate-300"><span className="font-semibold text-white">Architecture Solution:</span> {project.solution}</p>
                  </div>
                </div>
                <div className="mb-2 flex flex-wrap gap-1.5">
                  {project.tech.map((tech, i) => (
                    <span key={i} className="rounded-lg border border-slate-700 bg-slate-800 px-3 py-1 font-mono text-[11px] font-medium text-slate-200">{tech}</span>
                  ))}
                </div>
              </div>
            </div>
            <div className="flex gap-3 px-8 pt-2 pb-8">
              <a href={project.live} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 rounded-xl bg-white px-5 py-2.5 text-xs font-semibold text-slate-950 shadow-xs transition hover:bg-slate-100 active:scale-[0.98]">
                <span>Live Demo</span>
                <ArrowUpRight size={14} />
              </a>
              <a href={project.git} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-800 px-5 py-2.5 text-xs font-semibold text-slate-200 shadow-xs transition hover:bg-slate-700 hover:text-white active:scale-[0.98]">
                <Github size={14} />
                <span>Source Code</span>
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}