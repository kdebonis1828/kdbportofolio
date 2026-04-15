"use client";

import { motion } from "framer-motion";
import { useActionState, useEffect, useRef } from "react";
import { toast } from "sonner";
import { sendEmailAction, type SendEmailState } from "@/app/actions/sendEmail";
import { FaPaperPlane, FaSpinner } from "react-icons/fa";

export const ContactForm = () => {
  const formRef = useRef<HTMLFormElement>(null);

  const initialState: SendEmailState = {
    success: false,
    error: null,
    timestamp: undefined,
  };

  const [state, formAction, isPending] = useActionState(
    sendEmailAction,
    initialState,
  );

  useEffect(() => {
    if (state.success && state.timestamp) {
      toast.success("Message sent successfully! I will get back to you soon.");
      formRef.current?.reset();
    } else if (state.error) {
      toast.error(state.error);
    }
  }, [state]);

  return (
    <motion.div
      className="w-full flex flex-col items-center justify-center px-6 py-12"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      <div className="text-center mb-8">
        <h1 className="text-4xl md:text-5xl font-extrabold text-[var(--buttons)] mb-2">
          Get in Touch
        </h1>
        <p className="text-lg text-[var(--text)]/80 max-w-md mx-auto">
          Have an interesting project or want to chat? Drop me a message below.
        </p>
      </div>

      <form
        ref={formRef}
        action={formAction}
        className="w-full max-w-lg bg-[var(--secondary)] p-8 rounded-2xl shadow-2xl border border-[var(--buttons)]/20 space-y-6"
      >
        <div className="flex flex-col">
          <label
            htmlFor="name"
            className="text-[var(--text)] mb-2 font-semibold"
          >
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            placeholder="Your full name"
            required
            disabled={isPending}
            className="p-3 rounded-lg bg-[var(--background)] border border-[var(--buttons)] text-[var(--text)] focus:outline-none focus:ring-2 focus:ring-[var(--buttons)] transition-all disabled:opacity-50"
          />
        </div>

        <div className="flex flex-col">
          <label
            htmlFor="email"
            className="text-[var(--text)] mb-2 font-semibold"
          >
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="you@example.com"
            required
            disabled={isPending}
            className="p-3 rounded-lg bg-[var(--background)] border border-[var(--buttons)] text-[var(--text)] focus:outline-none focus:ring-2 focus:ring-[var(--buttons)] transition-all disabled:opacity-50"
          />
        </div>

        <div className="flex flex-col">
          <label
            htmlFor="message"
            className="text-[var(--text)] mb-2 font-semibold"
          >
            Message
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            placeholder="Write your message here..."
            required
            disabled={isPending}
            className="p-3 rounded-lg bg-[var(--background)] border border-[var(--buttons)] text-[var(--text)] focus:outline-none focus:ring-2 focus:ring-[var(--buttons)] transition-all resize-none disabled:opacity-50"
          />
        </div>

        <button
          type="submit"
          disabled={isPending}
          className="w-full flex items-center justify-center space-x-2 p-4 mt-4 bg-[var(--buttons)] text-white font-bold rounded-lg hover:opacity-90 active:scale-95 transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed"
        >
          {isPending ? (
            <>
              <FaSpinner className="animate-spin" />
              <span>Sending...</span>
            </>
          ) : (
            <>
              <FaPaperPlane />
              <span>Send Message</span>
            </>
          )}
        </button>
      </form>
    </motion.div>
  );
};
