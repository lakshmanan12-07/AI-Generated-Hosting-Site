"use client";
import { motion } from "framer-motion"
import TeamGrid from "../../components/TeamGrid"

export default function AboutPage(){
  return (
    <section className="container py-16">
      <motion.h1
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-3xl font-bold md:text-4xl"
      >
        About Graphix.Com
      </motion.h1>
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.05 }}
        className="mt-4 max-w-3xl text-sm text-white/75 md:text-base"
      >
        Graphix.Com is a compact team of designers, full‑stack engineers and DevOps specialists
        who care about how your product looks <em>and</em> how it runs in production. We build
        Android, iOS and web apps backed by Node.js, Java or PHP, with MySQL and PostgreSQL at
        the data layer.
      </motion.p>
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="mt-3 max-w-3xl text-sm text-white/70 md:text-base"
      >
        Our mission is to give startups and growing teams an affordable way to ship polished
        software without compromising on uptime, performance or support.
      </motion.p>

      <div className="mt-10">
        <h2 className="text-2xl font-semibold md:text-3xl">The team</h2>
        <p className="mt-2 max-w-2xl text-xs text-white/70 md:text-sm">
          A tight-knit crew with experience across UI, backend architecture and infrastructure.
        </p>
        <div className="mt-4">
          <TeamGrid />
        </div>
      </div>
    </section>
  );
}
