
import { Navbar } from "../ui/Navbar";
import { motion } from "framer-motion";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative overflow-hidden">
      <div
        className="absolute inset-0 bg-[url('/bg-general.jpg')] bg-cover bg-center md:bg-[url('/bg-desktop.jpg')]"
      >
        <div className="absolute inset-0 bg-black/30" />
      </div>
      <div className="relative z-10 flex flex-col-reverse sm:flex-col min-h-screen">
        <Navbar />
        <main className="flex-1">{children}</main>
      </div>
    </div>
  );
}