// app/portfolio/contact/page.tsx
"use client";
import { ContactForm } from "@/app/ui/contact/ContactForm";


export default function Contact() {
  return (
      <div className="relative min-h-screen">
      <div className="absolute" />
      <div className="relative z-10 flex justify-center items-center min-h-screen">
        <ContactForm />
      </div>
</div>
  );
}
