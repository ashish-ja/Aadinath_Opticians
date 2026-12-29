"use client";

import { useState } from "react";
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  ChevronDown,
} from "lucide-react";
import { STORE_CONFIG } from "@/lib/storeConfig";

const FAQS = [
  {
    q: "Do you offer eye testing at your Vigyan Nagar store?",
    a: "Yes! Visit Aadinath Opticians at 1-N-22, Vigyan Nagar, Kota for computerized eye testing and frame fitting assistance.",
  },
  {
    q: "Can I order frames with prescription power or blue-cut lenses?",
    a: "Yes. On any product page you can select Frame Only, Blue-Cut Zero Power, or Anti-Glare Power Lens, or share your power details after checkout.",
  },
  {
    q: "How fast is delivery in Kota and across India?",
    a: "Same-day / next-day express delivery is available in Kota, Rajasthan, and 3–5 business days standard delivery across India (free over ₹999).",
  },
];

const GOOGLE_MAPS_EMBED_URL =
  "https://maps.google.com/maps?q=1-N-22+Vigyan+Nagar+Kota+Rajasthan+Chasme+ki+dukaan&t=&z=16&ie=UTF8&iwloc=&output=embed";

const GOOGLE_MAPS_DIRECTIONS_URL =
  "https://www.google.com/maps/search/?api=1&query=1-N-22+Vigyan+Nagar+Kota+Rajasthan";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [fieldErrors, setFieldErrors] = useState({});
  const [errorMsg, setErrorMsg] = useState("");
  const [ticket, setTicket] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFieldErrors({});
    setErrorMsg("");
    setSubmitting(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        if (data.fieldErrors) setFieldErrors(data.fieldErrors);
        setErrorMsg(data.error || "Failed to send message.");
      } else {
        setTicket(data);
        setForm({ name: "", email: "", subject: "", message: "" });
      }
    } catch {
      setErrorMsg("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="max-w-2xl">
        <span className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
          Aadinath Opticians • Chasme Ki Dukaan
        </span>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Contact &amp; Visit Us in Kota
        </h1>
        <p className="mt-2 text-base text-slate-600">
          Drop by our Vigyan Nagar showroom for frame trials and eye checkups,
          or send us a message below for lens power and order inquiries.
        </p>
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-3">
        {/* Store Info + Small Google Map + FAQ */}
        <div className="space-y-6">
          <div className="space-y-4 rounded-2xl border border-slate-200 bg-slate-50 p-6">
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-indigo-600" />
              <div>
                <p className="text-sm font-semibold text-slate-900">
                  Aadinath Opticians (Chasme Ki Dukaan)
                </p>
                <p className="text-sm text-slate-600">
                  1-N-22, Vigyan Nagar, Kota, Rajasthan 324005
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Phone className="mt-0.5 h-5 w-5 shrink-0 text-indigo-600" />
              <div>
                <p className="text-sm font-semibold text-slate-900">Phone</p>
                <p className="text-sm text-slate-600">+91 98290 12345</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Mail className="mt-0.5 h-5 w-5 shrink-0 text-indigo-600" />
              <div>
                <p className="text-sm font-semibold text-slate-900">Email</p>
                <p className="text-sm text-slate-600">
                  care@aadinathopticians.demo
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Clock className="mt-0.5 h-5 w-5 shrink-0 text-indigo-600" />
              <div>
                <p className="text-sm font-semibold text-slate-900">
                  Store Hours
                </p>
                <p className="text-sm text-slate-600">
                  Mon–Sun, 10:00 AM – 8:30 PM IST
                </p>
              </div>
            </div>
            <a
              href={`https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
                "Hello Aadinath Opticians! I have an enquiry about frames / eye testing."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700"
            >
              <MessageCircle className="h-4 w-4" />
              Chat with Store on WhatsApp
            </a>
          </div>

          {/* Embedded Small Google Map */}
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3">
              <div>
                <h2 className="text-sm font-bold text-slate-900">
                  Store Location Map
                </h2>
                <p className="text-xs text-slate-500">
                  Chasme Ki Dukaan • Vigyan Nagar, Kota
                </p>
              </div>
              <a
                href={GOOGLE_MAPS_DIRECTIONS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-lg bg-indigo-50 px-2.5 py-1.5 text-xs font-semibold text-indigo-700 hover:bg-indigo-100"
              >
                Directions
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
            <div className="h-56 w-full bg-slate-100">
              <iframe
                title="Aadinath Opticians - Chasme Ki Dukaan, 1-N-22 Vigyan Nagar, Kota, Rajasthan"
                src={GOOGLE_MAPS_EMBED_URL}
                className="h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>

          {/* FAQ */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <h2 className="text-base font-bold text-slate-900">Quick FAQ</h2>
            <div className="mt-4 divide-y divide-slate-200">
              {FAQS.map((item, idx) => (
                <div key={item.q} className="py-3">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                    className="flex w-full items-center justify-between text-left text-sm font-semibold text-slate-900"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-slate-400 transition-transform ${
                        openFaq === idx ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {openFaq === idx && (
                    <p className="mt-2 text-xs leading-relaxed text-slate-600">
                      {item.a}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-2">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
            {ticket ? (
              <div className="py-8 text-center">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <h2 className="text-2xl font-bold text-slate-900">
                  Message Received!
                </h2>
                <p className="mt-2 text-sm text-slate-600">{ticket.message}</p>
                <p className="mt-3 inline-block rounded-lg bg-slate-100 px-3 py-1.5 font-mono text-xs font-semibold text-slate-800">
                  Ticket ID: {ticket.ticketId}
                </p>
                <div className="mt-6">
                  <button
                    type="button"
                    onClick={() => setTicket(null)}
                    className="rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
                  >
                    Send Another Message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <h2 className="text-xl font-bold text-slate-900">
                  Send us a message
                </h2>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) =>
                        setForm({ ...form, name: e.target.value })
                      }
                      placeholder="Aarav Jain"
                      className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-indigo-500 focus:outline-none"
                    />
                    {fieldErrors.name && (
                      <p className="mt-1 text-xs text-rose-600">
                        {fieldErrors.name}
                      </p>
                    )}
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) =>
                        setForm({ ...form, email: e.target.value })
                      }
                      placeholder="you@example.com"
                      className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-indigo-500 focus:outline-none"
                    />
                    {fieldErrors.email && (
                      <p className="mt-1 text-xs text-rose-600">
                        {fieldErrors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Subject *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.subject}
                    onChange={(e) =>
                      setForm({ ...form, subject: e.target.value })
                    }
                    placeholder="Prescription lens inquiry / Eye test booking"
                    className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-indigo-500 focus:outline-none"
                  />
                  {fieldErrors.subject && (
                    <p className="mt-1 text-xs text-rose-600">
                      {fieldErrors.subject}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Message *
                  </label>
                  <textarea
                    rows={5}
                    required
                    value={form.message}
                    onChange={(e) =>
                      setForm({ ...form, message: e.target.value })
                    }
                    placeholder="Tell us about your frame preference or lens power..."
                    className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-indigo-500 focus:outline-none"
                  />
                  {fieldErrors.message && (
                    <p className="mt-1 text-xs text-rose-600">
                      {fieldErrors.message}
                    </p>
                  )}
                </div>

                {errorMsg && (
                  <p className="text-xs font-medium text-rose-600">
                    {errorMsg}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-60"
                >
                  <Send className="h-4 w-4" />
                  {submitting ? "Sending..." : "Send Message"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
