import Link from "next/link"
import { Instagram, Linkedin, Twitter } from "lucide-react"

export default function Footer(){
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-brand-500/20 bg-black/70 py-8">
      <div className="container grid gap-6 md:grid-cols-3 text-sm">
        <div>
          <div className="text-lg font-semibold">Graphix.Com</div>
          <p className="mt-2 text-xs text-white/70">
            We craft modern digital experiences and provide reliable managed hosting for your apps and services.
          </p>
        </div>
        <div>
          <div className="font-semibold text-sm">Quick Links</div>
          <div className="mt-2 flex flex-col gap-1 text-xs text-white/70">
            <Link href="/">Home</Link>
            <Link href="/about">About</Link>
            <Link href="/services">Services</Link>
            <Link href="/pricing">Hosting</Link>
            <Link href="/reviews">Reviews</Link>
            <Link href="/contact">Contact</Link>
          </div>
        </div>
        <div>
          <div className="font-semibold text-sm">Connect</div>
          <div className="mt-3 flex gap-3 text-white/80">
            <a href="#" aria-label="Twitter">
              <Twitter className="h-4 w-4" />
            </a>
            <a href="#" aria-label="LinkedIn">
              <Linkedin className="h-4 w-4" />
            </a>
            <a href="#" aria-label="Instagram">
              <Instagram className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
      <div className="container mt-6 text-center text-[11px] text-white/50">
        © {year} Graphix.Com — All rights reserved.
      </div>
    </footer>
  );
}
