"use client"

import Image from "next/image"
import { motion } from "framer-motion"

const members = [
  { name: "Ananya Rao", role: "Creative Director", img: "/images/team-1.jpg" },
  { name: "Rohan Gupta", role: "Lead Full-stack Engineer", img: "/images/team-2.jpg" },
  { name: "Priya Sharma", role: "Mobile Lead", img: "/images/team-3.jpg" },
  { name: "Arvind Menon", role: "DevOps & Hosting", img: "/images/team-4.jpg" }
];

export default function TeamGrid(){
  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
      {members.map(member => (
        <motion.div
          key={member.name}
          whileHover={{ scale: 1.03 }}
          className="overflow-hidden rounded-xl border border-white/10 bg-black/60 p-3"
        >
          <div className="relative h-32 w-full overflow-hidden rounded-lg">
            <Image
              src={member.img}
              alt={member.name}
              fill
              style={{ objectFit: "cover" }}
            />
          </div>
          <div className="mt-3">
            <div className="text-sm font-semibold">{member.name}</div>
            <div className="text-[11px] text-white/70">{member.role}</div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
