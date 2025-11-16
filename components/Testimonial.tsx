"use client"

import Image from "next/image"
import { motion } from "framer-motion"

export default function Testimonial({
  img,
  name,
  role,
  text,
  rating = 5
}: {
  img: string;
  name: string;
  role?: string;
  text: string;
  rating?: number;
}){
  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="flex h-full flex-col rounded-xl border border-white/10 bg-black/60 p-5 text-sm"
    >
      <div className="flex items-center gap-3">
        <Image
          src={img}
          alt={name}
          width={48}
          height={48}
          className="rounded-full object-cover"
        />
        <div>
          <div className="text-sm font-semibold">{name}</div>
          {role && <div className="text-[11px] text-white/70">{role}</div>}
        </div>
      </div>
      <p className="mt-3 flex-1 text-xs text-white/75">“{text}”</p>
      <div className="mt-3 text-xs text-amber-400" aria-label={`${rating} star rating`}>
        {Array.from({ length: rating }).map((_, i) => (
          <span key={i}>★</span>
        ))}
      </div>
    </motion.div>
  );
}
