"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X } from "lucide-react"
import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/pricing", label: "Hosting" },
  { href: "/reviews", label: "Reviews" },
  { href: "/contact", label: "Contact" }
];

export default function Navbar(){
  const pathname = usePathname();
  const [open,setOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-40 border-b border-brand-500/30 bg-black/60 backdrop-blur">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-brand-500 to-brand-300 text-black font-bold text-xl">
            G
          </div>
          <div>
            <div className="text-lg font-semibold">Graphix.Com</div>
            <div className="text-[11px] uppercase tracking-[0.18em] text-white/60 -mt-1">
              Design • Build • Host
            </div>
          </div>
        </Link>

        <div className="hidden md:flex items-center gap-6 text-sm">
          {links.map(link => (
            <Link
              key={link.href}
              href={link.href}
              className={`relative px-1 py-1 transition-colors ${
                pathname === link.href ? "text-white" : "text-white/70 hover:text-white"
              }`}
            >
              {link.label}
              {pathname === link.href && (
                <span className="absolute left-0 -bottom-1 h-0.5 w-full rounded bg-brand-500" />
              )}
            </Link>
          ))}
          <Link
            href="/contact"
            className="ml-3 rounded-full border border-brand-500/70 bg-brand-500/90 px-4 py-2 text-xs font-semibold text-black shadow shadow-brand-500/40"
          >
            Get in touch
          </Link>
        </div>

        <button
          aria-label="Toggle navigation"
          className="md:hidden p-2"
          onClick={() => setOpen(o => !o)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden border-t border-white/10 bg-black/90"
          >
            <div className="container flex flex-col gap-1 py-3 text-sm">
              {links.map(link => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`py-2 ${
                    pathname === link.href ? "text-white" : "text-white/75"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
