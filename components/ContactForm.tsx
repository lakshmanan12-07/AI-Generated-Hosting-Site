"use client"

import { useState } from "react"

export default function ContactForm(){
  const [name,setName] = useState("");
  const [email,setEmail] = useState("");
  const [message,setMessage] = useState("");
  const [sent,setSent] = useState(false);

  function handleSubmit(e: React.FormEvent){
    e.preventDefault();
    setSent(true);
    setTimeout(() => {
      setName("");
      setEmail("");
      setMessage("");
      setSent(false);
    }, 1500);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3 text-sm">
      <input
        className="w-full rounded-lg border border-white/15 bg-black/60 px-3 py-2 outline-none focus:border-brand-400/80"
        placeholder="Your name"
        value={name}
        onChange={e => setName(e.target.value)}
        required
      />
      <input
        className="w-full rounded-lg border border-white/15 bg-black/60 px-3 py-2 outline-none focus:border-brand-400/80"
        placeholder="Email address"
        type="email"
        value={email}
        onChange={e => setEmail(e.target.value)}
        required
      />
      <textarea
        className="w-full rounded-lg border border-white/15 bg-black/60 px-3 py-2 outline-none focus:border-brand-400/80"
        placeholder="Tell us about your project"
        rows={5}
        value={message}
        onChange={e => setMessage(e.target.value)}
        required
      />
      <button
        type="submit"
        className="rounded-full bg-brand-500 px-5 py-2.5 text-sm font-semibold text-black shadow shadow-brand-500/40"
      >
        Send message
      </button>
      {sent && <div className="text-xs text-emerald-400">Message sent (demo only).</div>}
    </form>
  );
}
