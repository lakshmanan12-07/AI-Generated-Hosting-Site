"use client"

import { motion } from "framer-motion"
import { Globe2, Smartphone, Database, Server } from "lucide-react"

type Kind = "web" | "mobile" | "db" | "hosting"

const iconMap: Record<Kind, React.ComponentType<{ className?: string }>> = {
  web: Globe2,
  mobile: Smartphone,
  db: Database,
  hosting: Server
};

export default function ServiceCard({
  title,
  desc,
  kind
}: {
  title: string;
  desc: string;
  kind: Kind;
}){
  const Icon = iconMap[kind];

  return (
    <motion.div
      whileHover={{ y: -6 }}
      className="flex h-full flex-col justify-between rounded-xl border border-white/10 bg-black/60 p-5 text-sm"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-base font-semibold text-white">{title}</h3>
          <p className="mt-2 text-xs text-white/70">{desc}</p>
        </div>
        <Icon className="h-5 w-5 text-brand-400" />
      </div>
    </motion.div>
  );
}
