import "./globals.css"
import type { ReactNode } from "react"
import Navbar from "../components/Navbar"
import Footer from "../components/Footer"
import Loader from "../components/Loader"

export const metadata = {
  title: "Graphix.Com — Design, Build & Host",
  description: "Graphix.Com builds and hosts modern web and mobile applications with reliable backend systems and managed hosting.",
}

export default function RootLayout({ children }: { children: ReactNode }){
  return (
    <html lang="en">
      <body>
        <Navbar />
        <Loader />
        <main className="min-h-screen pb-16">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
