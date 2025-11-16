"use client";
import Hero from "../components/Hero"
import ServiceCard from "../components/ServiceCard"
import HostingPlans from "../components/HostingPlans"
import Testimonial from "../components/Testimonial"
import { motion } from "framer-motion"

export default function HomePage(){
  return (
    <>
      <Hero />

      <section className="container py-14" id="services">
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-2xl font-semibold md:text-3xl"
        >
          What we build
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.05 }}
          className="mt-2 max-w-2xl text-sm text-white/70 md:text-base"
        >
          Graphix.Com covers design, engineering and infrastructure — from mobile apps to
          full-stack web platforms, backed by secure databases and managed hosting.
        </motion.p>

        <div className="mt-6 grid gap-5 md:grid-cols-3">
          <ServiceCard
            title="Web experiences"
            desc="Modern React and Next.js frontends paired with robust backend APIs."
            kind="web"
          />
          <ServiceCard
            title="Mobile apps"
            desc="Production-ready Android & iOS apps built with clean architecture."
            kind="mobile"
          />
          <ServiceCard
            title="Data & hosting"
            desc="PostgreSQL/MySQL design plus fully managed Linux hosting."
            kind="db"
          />
        </div>
      </section>

      <section className="container py-14" id="hosting">
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-2xl font-semibold md:text-3xl"
        >
          Hosting plans that grow with you
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.05 }}
          className="mt-2 max-w-2xl text-sm text-white/70 md:text-base"
        >
          Start small, scale when you&apos;re ready. Transparent pricing for small projects,
          with a tailored enterprise option when you need dedicated infrastructure.
        </motion.p>
        <div className="mt-7">
          <HostingPlans />
        </div>
      </section>

      <section className="container py-14">
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-2xl font-semibold md:text-3xl"
        >
          Teams that trust Graphix.Com
        </motion.h2>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          <Testimonial
            img="/images/team-1.jpg"
            name="Rahul Verma"
            role="Founder, Retail startup"
            text="We migrated our entire stack to Graphix.Com hosting. The team handled everything from backend refactors to DNS."
          />
          <Testimonial
            img="/images/team-2.jpg"
            name="Sneha Iyer"
            role="Product Lead, SaaS"
            text="Clean code, consistent releases and a hosting setup that just works. Their Pro plan is perfect for us."
          />
          <Testimonial
            img="/images/team-3.jpg"
            name="Karthik N"
            role="CTO, Services firm"
            text="Having design, engineering and infrastructure under one roof saves us time on every project."
          />
        </div>
      </section>
    </>
  );
}
