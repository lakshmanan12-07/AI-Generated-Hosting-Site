"use client";
import { motion } from "framer-motion"
import ContactForm from "../../components/ContactForm"
import Map from "../../components/Map"

export default function ContactPage(){
  return (
    <section className="container py-16">
      <motion.h1
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-3xl font-bold md:text-4xl"
      >
        Contact us
      </motion.h1>
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.05 }}
        className="mt-3 max-w-2xl text-sm text-white/75 md:text-base"
      >
        Share a little context about your project, timelines and current stack. We&apos;ll get
        back with a rough estimate and suggested next steps.
      </motion.p>

      <div className="mt-8 grid gap-8 md:grid-cols-2">
        <div>
          <ContactForm />
          <div className="mt-6 space-y-2 text-xs text-white/70 md:text-sm">
            <div>
              <strong>Address:</strong> 221 Tech Lane, Chennai, India
            </div>
            <div>
              <strong>Phone:</strong> +91 98XX-XXX-XXX
            </div>
            <div>
              <strong>Email:</strong> hello@graphix.com
            </div>
          </div>
        </div>
        <div>
          <Map />
        </div>
      </div>
    </section>
  );
}
