"use client";

import { useState } from "react";
import { MessageCircle, Mail } from "lucide-react";
import { siteConfig, waLink } from "@/data/content";

const needs = ["Education", "Mentorship", "Digital Agency", "Tech Products"];

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", phone: "", email: "", need: needs[0], message: "" });
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const summary = `Hi Jeevan, I am ${form.name || "(name)"}.\nI need help with: ${form.need}.\n${form.message}\nPhone: ${form.phone}\nEmail: ${form.email}`;

  async function onSubmit(e) {
    e.preventDefault();
    setStatus("sending");

    // OPTION A (recommended): free Web3Forms key sends the form to your email.
    // Put the key in a file called .env.local :  NEXT_PUBLIC_WEB3FORMS_KEY=your_key
    const key = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;
    if (key) {
      try {
        const res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            access_key: key,
            subject: `New enquiry from ${form.name}`,
            ...form,
          }),
        });
        const data = await res.json();
        setStatus(data.success ? "sent" : "error");
      } catch {
        setStatus("error");
      }
      return;
    }

    // OPTION B (works without any setup): opens the visitor's email app.
    const body = encodeURIComponent(summary);
    window.location.href = `mailto:${siteConfig.email}?subject=${encodeURIComponent(
      "New enquiry: " + form.need
    )}&body=${body}`;
    setStatus("sent");
  }

  const input =
    "w-full rounded-2xl border border-white/20 bg-black/30 px-4 py-3 text-white placeholder-white/40 outline-none transition focus:border-brand";

  return (
    <form onSubmit={onSubmit} className="glass animate-fadeUp rounded-[2rem] p-6 md:p-8">
      <div className="grid gap-4 md:grid-cols-2">
        <input required name="name" value={form.name} onChange={update} placeholder="Your name" className={input} />
        <input required name="phone" value={form.phone} onChange={update} placeholder="Phone / WhatsApp number" className={input} />
        <input name="email" type="email" value={form.email} onChange={update} placeholder="Email address" className={input} />
        <select name="need" value={form.need} onChange={update} className={input}>
          {needs.map((n) => (
            <option key={n} value={n} className="text-black">
              {n}
            </option>
          ))}
        </select>
      </div>
      <textarea
        required
        name="message"
        value={form.message}
        onChange={update}
        rows={5}
        placeholder="Tell us how we can help"
        className={`${input} mt-4`}
      />

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <button type="submit" disabled={status === "sending"} className="btn-primary justify-center">
          <Mail className="h-4 w-4" /> {status === "sending" ? "Sending..." : "Send Message"}
        </button>
        <a href={waLink(summary)} target="_blank" rel="noopener noreferrer" className="btn-ghost justify-center">
          <MessageCircle className="h-4 w-4" /> Send on WhatsApp
        </a>
      </div>

      {status === "sent" && (
        <p className="mt-4 text-sm text-green-400">Thank you! Your message is on its way. We will contact you soon.</p>
      )}
      {status === "error" && (
        <p className="mt-4 text-sm text-red-400">Something went wrong. Please use the WhatsApp button instead.</p>
      )}
    </form>
  );
}
