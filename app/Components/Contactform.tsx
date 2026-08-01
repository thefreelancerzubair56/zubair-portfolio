"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, CheckCircle2 } from "lucide-react";

export default function ContactForm() {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.error || "Unable to send message.");
      }

      setSent(true);
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  if (sent) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="border border-accent/40 rounded-2xl p-10 text-center bg-panel"
      >
        <CheckCircle2 className="text-accent mx-auto mb-4" size={36} />
        <h3 className="font-display text-xl font-semibold">Message sent</h3>
        <p className="text-muted mt-2">
          Thanks for reaching out — I&apos;ll reply within a day or two.
        </p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label className="text-sm text-muted mb-2 block">Name</label>
          <input
            required
            name="name"
            type="text"
            value={formData.name}
            onChange={handleChange}
            placeholder="Your name"
            className="w-full bg-panel border border-line rounded-xl px-4 py-3 outline-none focus:border-accent transition-colors"
          />
        </div>
        <div>
          <label className="text-sm text-muted mb-2 block">Email</label>
          <input
            required
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="you@example.com"
            className="w-full bg-panel border border-line rounded-xl px-4 py-3 outline-none focus:border-accent transition-colors"
          />
        </div>
      </div>

      <div>
        <label className="text-sm text-muted mb-2 block">Subject</label>
        <input
          required
          name="subject"
          type="text"
          value={formData.subject}
          onChange={handleChange}
          placeholder="Project inquiry"
          className="w-full bg-panel border border-line rounded-xl px-4 py-3 outline-none focus:border-accent transition-colors"
        />
      </div>

      <div>
        <label className="text-sm text-muted mb-2 block">Message</label>
        <textarea
          required
          name="message"
          rows={5}
          value={formData.message}
          onChange={handleChange}
          placeholder="Tell me a bit about the project…"
          className="w-full bg-panel border border-line rounded-xl px-4 py-3 outline-none focus:border-accent transition-colors resize-none"
        />
      </div>

      {error ? (
        <p className="text-sm text-red-400">{error}</p>
      ) : null}

      <button
        type="submit"
        disabled={loading}
        className="fill-btn inline-flex items-center justify-center gap-2 text-sm font-semibold px-6 py-3.5 rounded-full disabled:opacity-60 mt-2"
      >
        <AnimatePresence mode="wait">
          {loading ? (
            <motion.span
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              Sending…
            </motion.span>
          ) : (
            <motion.span
              key="idle"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="inline-flex items-center gap-2"
            >
              Send Message <Send size={16} />
            </motion.span>
          )}
        </AnimatePresence>
      </button>
    </form>
  );
}