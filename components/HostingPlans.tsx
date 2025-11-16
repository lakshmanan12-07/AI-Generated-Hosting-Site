"use client"

import { motion } from "framer-motion"

type Plan = {
  name: string;
  price: string;
  periodicity?: string;
  highlight?: boolean;
  badge?: string;
  features: string[];
  cta?: string;
};

const plans: Plan[] = [
  {
    name: "Starter",
    price: "₹199",
    periodicity: "/month",
    features: ["1 website", "2 GB SSD storage", "1 MySQL/PostgreSQL DB", "Email support"],
    cta: "Choose Starter"
  },
  {
    name: "Pro",
    price: "₹399",
    periodicity: "/month",
    highlight: true,
    badge: "20% OFF",
    features: ["5 websites", "10 GB SSD storage", "3 databases", "Priority email support"],
    cta: "Start Pro"
  },
  {
    name: "Business",
    price: "₹799",
    periodicity: "/month",
    features: ["25 websites", "50 GB SSD storage", "5 databases", "Uptime monitoring"],
    cta: "Go Business"
  },
  {
    name: "Enterprise",
    price: "Custom",
    features: [
      "Custom infrastructure",
      "Isolated environments",
      "Dedicated DevOps support",
      "SLA & compliance options"
    ],
    cta: "Contact sales"
  }
];

export default function HostingPlans(){
  return (
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
      {plans.map(plan => (
        <motion.div
          key={plan.name}
          whileHover={{ y: -6 }}
          className={`relative flex h-full flex-col rounded-2xl border bg-black/70 p-5 text-sm ${
            plan.highlight
              ? "border-brand-400 shadow-lg shadow-brand-500/40"
              : "border-white/12"
          }`}
        >
          {plan.badge && (
            <div className="absolute right-4 top-4 rounded-full bg-brand-500 px-2 py-0.5 text-[10px] font-semibold text-black">
              {plan.badge}
            </div>
          )}
          <div className="text-xs uppercase tracking-[0.18em] text-white/60">
            {plan.name}
          </div>
          <div className="mt-3 flex items-baseline gap-1">
            <div className="text-2xl font-semibold text-brand-400">
              {plan.price}
            </div>
            {plan.periodicity && (
              <div className="text-[11px] text-white/60">{plan.periodicity}</div>
            )}
          </div>
          <ul className="mt-4 flex-1 space-y-1.5 text-[11px] text-white/75">
            {plan.features.map(f => (
              <li key={f}>• {f}</li>
            ))}
          </ul>
          <button className="mt-4 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-[11px] font-semibold text-white hover:border-brand-400 hover:bg-brand-500/10">
            {plan.cta || "Talk to us"}
          </button>
        </motion.div>
      ))}
    </div>
  );
}
