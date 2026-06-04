"use client";

import { useState } from "react";

type FormState = {
  name: string;
  email: string;
  message: string;
};

type Status = "idle" | "sending" | "sent" | "error";

export default function ContactForm() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState<Status>("idle");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");

    // Replace with your real API call:
    // await fetch("/api/contact", { method: "POST", body: JSON.stringify(form) });
    await new Promise((r) => setTimeout(r, 1000)); // simulate delay

    setStatus("sent");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="border border-gray-200 rounded-lg bg-gray-50 p-6 space-y-5"
    >
      {/* Name */}
      <div>
        <label className="block text-xs font-semibold tracking-widest text-gray-500 uppercase mb-2">
          Name
        </label>
        <input
          type="text"
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Your full name"
          required
          className="w-full px-4 py-2.5 border border-gray-200 rounded-md text-sm text-gray-800 bg-white placeholder-gray-400 focus:outline-none focus:border-indigo-400 focus:ring-1 focus:ring-indigo-400 transition"
        />
      </div>

      {/* Email */}
      <div>
        <label className="block text-xs font-semibold tracking-widest text-gray-500 uppercase mb-2">
          Email Address
        </label>
        <input
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="example@devlog.com"
          required
          className="w-full px-4 py-2.5 border border-gray-200 rounded-md text-sm text-gray-800 bg-white placeholder-gray-400 focus:outline-none focus:border-indigo-400 focus:ring-1 focus:ring-indigo-400 transition"
        />
      </div>

      {/* Message */}
      <div>
        <label className="block text-xs font-semibold tracking-widest text-gray-500 uppercase mb-2">
          Message
        </label>
        <textarea
          name="message"
          value={form.message}
          onChange={handleChange}
          placeholder="How can we help you?"
          required
          rows={6}
          className="w-full px-4 py-2.5 border border-gray-200 rounded-md text-sm text-gray-800 bg-white placeholder-gray-400 focus:outline-none focus:border-indigo-400 focus:ring-1 focus:ring-indigo-400 transition resize-none"
        />
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={status === "sending" || status === "sent"}
        className="bg-indigo-500 hover:bg-indigo-600 disabled:opacity-60 disabled:cursor-not-allowed text-white text-xs font-bold tracking-widest uppercase px-8 py-3 rounded-md transition-colors"
      >
        {status === "sending"
          ? "Sending..."
          : status === "sent"
            ? "Message Sent ✓"
            : "Send Message"}
      </button>

      {status === "error" && (
        <p className="text-sm text-red-500">
          Something went wrong. Please try again.
        </p>
      )}
    </form>
  );
}
