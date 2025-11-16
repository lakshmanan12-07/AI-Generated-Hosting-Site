"use client"
import { motion } from "framer-motion"
import Link from "next/link"

export default function Hero(){
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <motion.div
          className="h-full w-full bg-[radial-gradient(circle_at_top,rgba(248,113,113,0.18),transparent_55%),radial-gradient(circle_at_bottom_left,rgba(248,113,113,0.18),transparent_55%)]"
          initial={{ opacity: 0.4, scale: 1.05 }}
          animate={{ opacity: 0.9, scale: 1 }}
          transition={{ duration: 8, repeat: Infinity, repeatType: "reverse" }}
        />
      </div>

      <div className="container py-20 md:py-28">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          <p className="text-xs uppercase tracking-[0.3em] text-brand-300/80">
            Graphix.Com
          </p>
          <h1 className="mt-3 text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
            We Design, Build &{" "}
            <span className="text-brand-400">Host Powerful Apps</span>
            <span className="block text-base font-normal text-white/70 sm:text-lg">
              without blowing your budget.
            </span>
          </h1>
          <p className="mt-5 max-w-xl text-sm text-white/75 sm:text-base">
            From Android & iOS to full-stack web and backend systems, Graphix.Com delivers
            clean experiences on top of reliable hosting and managed maintenance.
          </p>

          <div className="mt-7 flex flex-wrap gap-4 text-sm">
            <Link
              href="/pricing"
              className="rounded-full bg-brand-500 px-6 py-3 font-semibold text-black shadow-lg shadow-brand-500/40"
            >
              View hosting plans
            </Link>
            <Link
              href="/contact"
              className="rounded-full border border-white/20 px-6 py-3 text-white/90"
            >
              Request a quote
            </Link>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 md:grid-cols-4 text-xs">
            {[
              "Web Development",
              "Mobile Apps",
              "Backend Systems",
              "Managed Hosting"
            ].map(label => (
              <motion.div
                key={label}
                whileHover={{ y: -4 }}
                className="rounded-lg border border-white/10 bg-black/40 px-4 py-3"
              >
                <div className="font-semibold text-white">{label}</div>
                <p className="mt-1 text-[11px] text-white/65">
                  Built for performance and long-term maintainability.
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
