import { Code2, Cpu, Gauge, Layers } from "lucide-react";

export default function Services() {
  const services = [
    {
      icon: <Code2 className="h-6 w-6 text-emerald-700" />,
      title: "SaaS & Offline PWA Engineering",
      description:
        "Architecting fast, installable React & Next.js web applications with IndexedDB offline resilience and responsive Tailwind UIs.",
    },
    {
      icon: <Cpu className="h-6 w-6 text-emerald-700" />,
      title: "Multi-Tenant Backend & Security",
      description:
        "Designing relational PostgreSQL schemas, Row-Level Security (RLS) policies, and serverless Edge Functions on Supabase & Node.js.",
    },
    {
      icon: <Layers className="h-6 w-6 text-emerald-700" />,
      title: "Fintech & Fiscal API Integrations",
      description:
        "Integrating Safaricom M-PESA Daraja (STK Push & C2B Till sync), KRA eTIMS tax invoicing, and automated webhook pipelines.",
    },
    {
      icon: <Gauge className="h-6 w-6 text-emerald-700" />,
      title: "Technical SEO & Performance",
      description:
        "Optimizing Core Web Vitals (97–100 Lighthouse scores), Schema.org structured data, and programmatic local landing pages.",
    },
  ];

  return (
    <section className="relative overflow-hidden bg-white px-6 py-20 md:px-12 lg:py-32">
      <div className="absolute top-0 left-1/2 -z-10 h-px w-full max-w-7xl -translate-x-1/2 bg-gradient-to-r from-transparent via-slate-200 to-transparent" />

      <div className="mx-auto mb-16 max-w-3xl text-center md:mb-24">
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-slate-400 md:text-sm">
          Expertise &amp; Capabilities
        </p>
        <h1 className="text-4xl font-black tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
          What I <span className="text-emerald-700">Deliver</span>
        </h1>
        <p className="mt-6 text-base leading-relaxed text-slate-600 sm:text-lg">
          Production-grade software architecture backed by strict security, offline reliability, and real-world payment &amp; compliance integrations.
        </p>
      </div>

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        {services.map((service, index) => (
          <div
            key={index}
            className="group relative rounded-2xl border border-slate-200/80 bg-slate-50/50 p-8 transition-all duration-300 hover:border-emerald-300 hover:bg-white hover:shadow-lg"
          >
            <div className="absolute top-4 right-4 font-mono text-[10px] font-bold text-slate-300 transition-colors group-hover:text-emerald-600">
              0{index + 1}
            </div>
            <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl border border-slate-100 bg-white shadow-2xs transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:shadow-md">
              {service.icon}
            </div>
            <h2 className="mb-3 text-lg font-bold tracking-tight text-slate-900">
              {service.title}
            </h2>
            <p className="text-sm leading-relaxed text-slate-500 group-hover:text-slate-600">
              {service.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}