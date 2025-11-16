"use client";
import { motion } from "framer-motion"
import HostingPlans from "../../components/HostingPlans"

export default function PricingPage(){
  return (
    <section className="container py-16">
      <motion.h1
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-3xl font-bold md:text-4xl"
      >
        Hosting plans
      </motion.h1>
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.05 }}
        className="mt-3 max-w-3xl text-sm text-white/75 md:text-base"
      >
        All plans include managed updates, basic security hardening and monitoring. Upgrade or
        downgrade as you grow. For custom workloads, our Enterprise option is tailored to your
        traffic and compliance needs.
      </motion.p>

      <div className="mt-8">
        <HostingPlans />
      </div>
    </section>
  );
}
