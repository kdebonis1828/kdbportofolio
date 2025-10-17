// app/portfolio/contact/page.tsx
"use client";
import { motion } from "framer-motion";

export default function Contact() {
  return (
    <motion.div
      className="min-h-screen flex flex-col items-center justify-center bg-[var(--background)] px-6 py-12"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <h1 className="text-4xl font-bold text-[var(--text)] mb-8">
        Get in Touch
      </h1>

      <form
        className="w-full max-w-lg bg-[var(--secondary)] p-8 rounded-2xl shadow-xl space-y-6"
        onSubmit={(e) => e.preventDefault()} // quitar cuando agregues lógica
      >
        <div className="flex flex-col">
          <label htmlFor="name" className="text-[var(--text)] mb-2 font-semibold">
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            placeholder="Your full name"
            className="p-3 rounded-lg bg-transparent border border-[var(--buttons)] text-[var(--text)] focus:outline-none focus:ring-2 focus:ring-[var(--buttons)] transition-all"
            required
          />
        </div>

        <div className="flex flex-col">
          <label htmlFor="email" className="text-[var(--text)] mb-2 font-semibold">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="you@example.com"
            className="p-3 rounded-lg bg-transparent border border-[var(--buttons)] text-[var(--text)] focus:outline-none focus:ring-2 focus:ring-[var(--buttons)] transition-all"
            required
          />
        </div>

        <div className="flex flex-col">
          <label htmlFor="message" className="text-[var(--text)] mb-2 font-semibold">
            Message
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            placeholder="Write your message..."
            className="p-3 rounded-lg bg-transparent border border-[var(--buttons)] text-[var(--text)] focus:outline-none focus:ring-2 focus:ring-[var(--buttons)] transition-all resize-none"
            required
          />
        </div>

        <button
          type="submit"
          className="w-full p-3 mt-4 bg-[var(--buttons)] text-white font-bold rounded-lg hover:opacity-90 transition-opacity duration-300"
        >
          Send Message
        </button>
      </form>
    </motion.div>
  );
}
