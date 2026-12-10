"use client";

import { FormEvent, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { FileText, Mail, Send } from "lucide-react";
import { GithubIcon, InstagramIcon, LinkedinIcon } from "./BrandIcons";
import { SectionHeading } from "./SectionHeading";

const CONTACT_LINKS = [
  {
    label: "EMAIL",
    value: "riturajsanjay53@gmail.com",
    href: "mailto:riturajsanjay53@gmail.com",
    icon: Mail,
    external: false,
  },
  {
    label: "GITHUB",
    value: "github.com/codewithrituraj",
    href: "https://github.com/codewithrituraj",
    icon: GithubIcon,
    external: true,
  },
  {
    label: "LINKEDIN",
    value: "linkedin.com/in/ritu-raj-sanjay-54939633b",
    href: "https://www.linkedin.com/in/ritu-raj-sanjay-54939633b/",
    icon: LinkedinIcon,
    external: true,
  },
  {
    label: "INSTAGRAM",
    value: "@rituraj_.21",
    href: "https://www.instagram.com/rituraj_.21",
    icon: InstagramIcon,
    external: true,
  },
  {
    label: "RESUME",
    value: "Download PDF Resume",
    href: "/resume.pdf",
    icon: FileText,
    external: false,
    download: true,
  },
];

export function ContactSection() {
  const prefersReducedMotion = useReducedMotion();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("Ready to send.");
  const [statusType, setStatusType] = useState<"idle" | "sending" | "success" | "error">("idle");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!name.trim() || !email.trim() || !subject.trim() || !message.trim()) {
      setStatusType("error");
      setStatus("Please fill in all fields.");
      return;
    }

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (!emailValid) {
      setStatusType("error");
      setStatus("Please enter a valid email address.");
      return;
    }

    const formspreeId = process.env.NEXT_PUBLIC_FORMSPREE_ID;

    if (!formspreeId) {
      const mailtoSubject = encodeURIComponent(subject.trim());
      const mailtoBody = encodeURIComponent(
        `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`
      );
      window.location.href = `mailto:riturajsanjay53@gmail.com?subject=${mailtoSubject}&body=${mailtoBody}`;
      setStatusType("success");
      setStatus("Opened your email client!");
      return;
    }

    try {
      setStatusType("sending");
      setStatus("Sending...");

      const res = await fetch(`https://formspree.io/f/${formspreeId}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          subject: subject.trim(),
          message: message.trim(),
        }),
      });

      if (!res.ok) {
        throw new Error("Submission failed");
      }

      setStatusType("success");
      setStatus("Message sent!");
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
    } catch {
      setStatusType("error");
      setStatus("Could not send. Try emailing directly.");
    }
  };

  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          number="06"
          title="CONTACT"
          subtitle="[ GET IN TOUCH ]"
        />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5"
          >
            <h3 className="font-[family-name:var(--font-display)] text-3xl font-bold leading-tight sm:text-4xl">
              <span className="block text-white">Let&apos;s build something</span>
              <span className="block text-violet-400">extraordinary.</span>
            </h3>

            <p className="mt-4 text-sm leading-relaxed text-gray-400 sm:text-base">
              Have a project in mind, an idea to bring to life, or just want to
              connect? My inbox is always open.
            </p>

            <div className="mt-7 space-y-3">
              {CONTACT_LINKS.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noopener noreferrer" : undefined}
                    download={item.download ? "Rituraj_Resume.pdf" : undefined}
                    className="glass-card flex items-center gap-4 rounded-xl px-4 py-3.5 transition-all hover:-translate-y-0.5"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-violet-400">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] tracking-[0.2em] text-gray-500 uppercase">
                        {item.label}
                      </p>
                      <p className="truncate text-sm font-medium text-gray-200">
                        {item.value}
                      </p>
                    </div>
                  </a>
                );
              })}
            </div>
          </motion.div>

          {/* Right column: Terminal-style form window */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#08080f]/90 shadow-2xl backdrop-blur-xl">
              {/* Terminal header bar */}
              <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.02] px-5 py-3.5">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-red-500/80" />
                  <span className="h-3 w-3 rounded-full bg-yellow-500/80" />
                  <span className="h-3 w-3 rounded-full bg-emerald-500/80" />
                </div>
                <span className="font-mono text-[11px] tracking-[0.22em] text-gray-400 uppercase">
                  GET IN TOUCH
                </span>
                <div className="w-12" />
              </div>

              <form onSubmit={handleSubmit} className="space-y-5 p-6 sm:p-8" noValidate>
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-2 block font-mono text-[11px] tracking-[0.18em] text-gray-400 uppercase"
                    >
                      YOUR NAME
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Enter your name"
                      className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-gray-600 focus:border-violet-500/70 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-2 block font-mono text-[11px] tracking-[0.18em] text-gray-400 uppercase"
                    >
                      YOUR EMAIL
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@email.com"
                      className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-gray-600 focus:border-violet-500/70 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="mb-2 block font-mono text-[11px] tracking-[0.18em] text-gray-400 uppercase"
                  >
                    SUBJECT
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="e.g. Internship opportunity"
                    className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-gray-600 focus:border-violet-500/70 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-2 block font-mono text-[11px] tracking-[0.18em] text-gray-400 uppercase"
                  >
                    MESSAGE
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell me about your project, internship or idea..."
                    className="w-full resize-none rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-gray-600 focus:border-violet-500/70 focus:outline-none"
                  />
                </div>

                <div className="flex flex-col gap-4 pt-1 sm:flex-row sm:items-center sm:justify-between">
                  <p
                    className={`font-mono text-xs ${
                      statusType === "error"
                        ? "text-red-400"
                        : statusType === "success"
                        ? "text-emerald-400"
                        : "text-gray-400"
                    }`}
                  >
                    {status}
                  </p>

                  <button
                    type="submit"
                    disabled={statusType === "sending"}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-violet-600 to-blue-600 px-6 py-3 font-mono text-xs font-medium tracking-wider text-white uppercase shadow-[0_0_24px_rgba(124,58,237,0.4)] transition-all hover:scale-[1.02] hover:shadow-[0_0_32px_rgba(124,58,237,0.6)] disabled:opacity-60"
                  >
                    <span>SEND MESSAGE</span>
                    <Send className="h-3.5 w-3.5" />
                  </button>
                </div>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
