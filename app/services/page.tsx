"use client";
import { motion } from "framer-motion"
import ServiceCard from "../../components/ServiceCard"

export default function ServicesPage(){
  return (
    <section className="container py-16">
      <motion.h1
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-3xl font-bold md:text-4xl"
      >
        Services
      </motion.h1>
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.05 }}
        className="mt-3 max-w-3xl text-sm text-white/75 md:text-base"
      >
        From the first wireframe to production-ready infrastructure, Graphix.Com can own the
        full lifecycle or plug into your existing team where you need extra hands.
      </motion.p>

      <div className="mt-8 grid gap-5 md:grid-cols-3">
        <ServiceCard
          title="Product design"
          desc="UX flows, UI systems and visual language for your brand and apps."
          kind="web"
        />
        <ServiceCard
          title="Web & backend"
          desc="Frontend in Next.js plus APIs in Node.js, Java or PHP with proper testing."
          kind="web"
        />
        <ServiceCard
          title="Android & iOS"
          desc="Native-feeling experiences with clean architecture and analytics built‑in."
          kind="mobile"
        />
        <ServiceCard
          title="Data layer"
          desc="Schema design, migrations, performance tuning for MySQL and PostgreSQL."
          kind="db"
        />
        <ServiceCard
          title="Managed hosting"
          desc="We provision, secure and monitor servers so your team can focus on features."
          kind="hosting"
        />
        <ServiceCard
          title="Maintenance"
          desc="Ongoing updates, dependency management and small enhancements each month."
          kind="hosting"
        />
      </div>
    </section>
  );
}
