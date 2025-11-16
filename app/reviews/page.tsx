"use client";
import { motion } from "framer-motion"
import Testimonial from "../../components/Testimonial"

export default function ReviewsPage(){
  return (
    <section className="container py-16">
      <motion.h1
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-3xl font-bold md:text-4xl"
      >
        Client reviews
      </motion.h1>
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.05 }}
        className="mt-3 max-w-3xl text-sm text-white/75 md:text-base"
      >
        A quick look at how teams use Graphix.Com to keep design, engineering and hosting aligned.
      </motion.p>

      <div className="mt-8 grid gap-5 md:grid-cols-3">
        <Testimonial
          img="/images/team-1.jpg"
          name="Ayesha Khan"
          role="Founder, D2C brand"
          text="Graphix.Com handled our storefront revamp and hosting migration without any downtime. Their team is sharp and easy to work with."
        />
        <Testimonial
          img="/images/team-2.jpg"
          name="Vikram Desai"
          role="Engineering Manager"
          text="We rely on their Pro hosting plan for multiple services. Monitoring and performance have been consistently solid."
        />
        <Testimonial
          img="/images/team-3.jpg"
          name="Neha Patel"
          role="Product Designer"
          text="They speak both design and dev, which makes collaboration smoother and timelines more predictable."
        />
      </div>
    </section>
  );
}
