import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, SendHorizontal, ArrowUpRight } from "lucide-react";
import { supabase } from "../../supabaseClient";
import toast from "react-hot-toast";

export default function Contacts() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { error } = await supabase
        .from("form_submissions")
        .insert([formData]);

      if (error) {
        toast.error("Submission failed: " + error.message);
      } else {
        toast.success(`Thank you, ${formData.name}. Your message has been received!`);
        setFormData({ name: "", email: "", message: "" });
      }
    } catch (error) {
      console.error("Submission pipeline error: " + error);
      toast.error("A network error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const labelStyles = "block font-mono text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2";
  const inputStyles = "w-full h-12 px-4 rounded-xl border border-slate-200 bg-white text-slate-900 placeholder-slate-400 outline-none focus:border-slate-900 focus:ring-1 focus:ring-slate-900 transition-all text-sm shadow-2xs";

  return (
    <section className="relative overflow-hidden bg-white px-6 py-20 md:px-12 lg:py-32">
      <div className="absolute top-0 left-1/2 -z-10 h-px w-full max-w-7xl -translate-x-1/2 bg-linear-to-r from-transparent via-slate-200 to-transparent" />

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto mb-16 max-w-3xl text-center md:mb-24"
      >
        <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.28em] text-slate-400 md:text-sm">
          Get In Touch
        </p>
        <h1 className="text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
          Connect &amp; <span className="text-red-600">Collaborate</span>
        </h1>
        <p className="mt-6 text-base leading-relaxed text-slate-600 sm:text-lg">
          Available for full-stack engineering roles, SaaS architecture contracts, and JAHA POS enterprise deployments.
        </p>
      </motion.div>

      <div className="mx-auto grid max-w-6xl grid-cols-1 items-start gap-12 lg:grid-cols-12">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-8 lg:col-span-5"
        >
          <div>
            <h2 className="mb-4 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
              Let&apos;s build something scalable.
            </h2>
            <p className="text-base leading-relaxed text-slate-500">
              Have a product architecture roadmap, integration inquiry, or engineering role? Send a direct message into my database pipeline.
            </p>
          </div>

          <div className="space-y-4">
            <a
              href="mailto:shikukugabriel06@gmail.com"
              className="group flex items-center justify-between gap-4 rounded-xl border border-slate-200/80 bg-slate-50/50 p-4 transition-all hover:-translate-y-0.5 hover:border-slate-900 hover:bg-white hover:shadow-sm"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-100 bg-white shadow-2xs">
                  <Mail className="text-red-600" size={18} />
                </div>
                <div>
                  <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-400">Email Address</p>
                  <p className="text-sm font-semibold text-slate-800">shikukugabriel06@gmail.com</p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 text-slate-300 transition-colors group-hover:text-slate-900" />
            </a>

            <a
              href="tel:+254714058073"
              className="group flex items-center justify-between gap-4 rounded-xl border border-slate-200/80 bg-slate-50/50 p-4 transition-all hover:-translate-y-0.5 hover:border-slate-900 hover:bg-white hover:shadow-sm"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-100 bg-white shadow-2xs">
                  <Phone className="text-red-600" size={18} />
                </div>
                <div>
                  <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-400">Direct Line &amp; WhatsApp</p>
                  <p className="font-mono text-sm font-semibold text-slate-800">+254 714 058 073</p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 text-slate-300 transition-colors group-hover:text-slate-900" />
            </a>

            <div className="flex items-center gap-4 rounded-xl border border-slate-200/80 bg-slate-50/50 p-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-100 bg-white shadow-2xs">
                <MapPin className="text-red-600" size={18} />
              </div>
              <div>
                <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-400">Current Base</p>
                <p className="text-sm font-semibold text-slate-800">Kenya (Nairobi &amp; Kisumu)</p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-2xl border border-slate-200/80 bg-slate-50/50 p-8 shadow-xs transition-shadow hover:shadow-md lg:col-span-7"
        >
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className={labelStyles}>Full Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className={inputStyles}
                placeholder="John Doe"
              />
            </div>

            <div>
              <label className={labelStyles}>Email Address</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className={inputStyles}
                placeholder="johndoe@example.com"
              />
            </div>

            <div>
              <label className={labelStyles}>Your Message</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={5}
                className="w-full resize-none rounded-xl border border-slate-200 bg-white p-4 text-sm text-slate-900 placeholder-slate-400 shadow-2xs outline-none transition-all focus:border-slate-900 focus:ring-1 focus:ring-slate-900"
                placeholder="Provide details about your project timeline or role parameters..."
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="group flex w-full items-center justify-center gap-2 rounded-xl bg-slate-950 py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-red-600 disabled:opacity-50 active:scale-[0.99]"
            >
              {loading ? (
                <span>Processing Stream...</span>
              ) : (
                <>
                  <span>Send Message</span>
                  <SendHorizontal size={14} className="transition-transform group-hover:translate-x-0.5" />
                </>
              )}
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}