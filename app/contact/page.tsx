
"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  MessageCircle,
  Phone,
  CheckCircle2,
} from "lucide-react";
import { FaInstagram, FaFacebookF } from "react-icons/fa";

const WHATSAPP_NUMBER = "916374410059";

const machineryOptions = [
  "Injection Moulding",
  "PET Moulding",
  "Blow Moulding",
  "Auxiliary Equipment",
  "Genuine Parts",
  "Multiple Categories",
  "Other / Not Sure",
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    company: "",
    category: "",
    message: "",
  });

  const [error, setError] = useState("");

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (error) setError("");
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    const phoneRegex = /^[+]?[\d\s()-]{7,20}$/;

    if (!phoneRegex.test(formData.phone.trim())) {
      setError("Please enter a valid phone number.");
      return;
    }

    const whatsappMessage = `
Hello Keo Kartz! I would like to enquire about your machinery.

*Contact Details*
Name: ${formData.name}
Phone: ${formData.phone}
${formData.email ? `Email: ${formData.email}` : ""}
${formData.company ? `Company: ${formData.company}` : ""}

*Machinery Enquiry*
Category: ${formData.category}

*Message*
${formData.message}

Looking forward to hearing from you.
    `.trim();

    const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      whatsappMessage
    )}`;

    window.open(whatsappURL, "_blank", "noopener,noreferrer");
  };

  const inputClasses =
    "w-full rounded-lg border border-[#E5E7EB] bg-white px-4 py-3.5 text-sm text-[#1F2937] outline-none transition-all placeholder:text-[#94A3B8] focus:border-[#FF7A00] focus:ring-2 focus:ring-[#FF7A00]/10";

  return (
    <main className="overflow-hidden bg-white">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-[#0B2545]">
        <div className="hero-grid absolute inset-0 opacity-20" />

        <div className="relative mx-auto max-w-[1280px] px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28">
          <div className="max-w-3xl">
            <span className="mb-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#FF7A00]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF7A00]" />
              Contact Keo Kartz
            </span>

            <h1 className="font-heading text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
              Let's Talk About Your{" "}
              <span className="text-[#FF7A00]">Machinery Needs.</span>
            </h1>

            <p className="mt-6 max-w-2xl text-sm leading-7 text-white/70 sm:text-base sm:leading-8">
              Looking for the right industrial machinery or need more
              information? Get in touch with our team. We're here to help you
              explore the right solutions for your business.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3 text-sm text-white/60">
              <Link href="/" className="transition-colors hover:text-white">
                Home
              </Link>
              <span>/</span>
              <span className="text-[#FF7A00]">Contact</span>
            </div>
          </div>
        </div>

        <div className="absolute -bottom-24 -right-20 h-72 w-72 rounded-full bg-[#FF7A00]/10 blur-3xl" />
      </section>

      {/* CONTACT SECTION */}
      <section className="bg-[#F8FAFC] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
          {/* LEFT CONTACT INFORMATION */}
          <div className="relative overflow-hidden rounded-2xl bg-[#0B2545] p-7 text-white sm:p-9 lg:p-10">
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#FF7A00]/10 blur-3xl" />

            <div className="relative">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FF7A00]">
                Get in touch
              </span>

              <h2 className="mt-4 font-heading text-3xl font-bold leading-tight sm:text-4xl">
                We'd Love to Hear From You.
              </h2>

              <p className="mt-4 text-sm leading-7 text-white/65">
                Have a question about a machine, spare parts, or our services?
                Reach out to us through any of the channels below.
              </p>

              {/* CONTACT DETAILS */}
              <div className="mt-10 space-y-7">
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                    "Hello Keo Kartz! I would like to enquire about your industrial machinery. Please share more details."
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-4"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#FF7A00]/15 text-[#FF7A00] transition-colors group-hover:bg-[#FF7A00] group-hover:text-white">
                    <MessageCircle size={21} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-medium text-white/50">
                      WhatsApp
                    </p>
                    <p className="mt-1 break-words text-base font-semibold text-white">
                      +91 63744 10059
                    </p>
                    <p className="mt-1 text-xs text-white/50">
                      Chat with our team
                    </p>
                  </div>

                  <ArrowUpRight
                    size={18}
                    className="mt-1 text-white/40 transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#FF7A00]"
                  />
                </a>

                <a
                  href="tel:+916374410059"
                  className="group flex items-start gap-4"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#FF7A00]/15 text-[#FF7A00] transition-colors group-hover:bg-[#FF7A00] group-hover:text-white">
                    <Phone size={21} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-medium text-white/50">
                      Phone
                    </p>
                    <p className="mt-1 text-base font-semibold text-white">
                      +91 63744 10059
                    </p>
                    <p className="mt-1 text-xs text-white/50">
                      Give us a call
                    </p>
                  </div>

                  <ArrowUpRight
                    size={18}
                    className="mt-1 text-white/40 transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#FF7A00]"
                  />
                </a>
              </div>

              {/* SOCIAL MEDIA */}
              <div className="mt-12 border-t border-white/10 pt-8">
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-white/50">
                  Follow Us
                </p>

                <div className="mt-5 flex items-center gap-3">
                  <a
                    href="https://www.instagram.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 text-white transition-all hover:border-[#FF7A00] hover:bg-[#FF7A00] hover:text-white"
                  >
                    <FaInstagram size={19} />
                  </a>

                  <a
                    href="https://www.facebook.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                    className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 text-white transition-all hover:border-[#FF7A00] hover:bg-[#FF7A00] hover:text-white"
                  >
                    <FaFacebookF size={17} />
                  </a>

                  <a
                    href={`https://wa.me/${WHATSAPP_NUMBER}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="WhatsApp"
                    className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 text-white transition-all hover:border-[#FF7A00] hover:bg-[#FF7A00] hover:text-white"
                  >
                    <MessageCircle size={19} />
                  </a>
                </div>
              </div>

              {/* BOTTOM NOTE */}
              <div className="mt-10 flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-4">
                <CheckCircle2
                  size={20}
                  className="shrink-0 text-[#FF7A00]"
                />
                <p className="text-xs leading-5 text-white/65">
                  Have a specific machinery requirement? Send us an enquiry
                  and let's discuss it.
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT ENQUIRY FORM */}
          <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-sm sm:p-9 lg:p-10">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FF7A00]">
                Send an enquiry
              </span>

              <h2 className="mt-3 font-heading text-3xl font-bold text-[#0B2545] sm:text-4xl">
                Tell Us What You Need.
              </h2>

              <p className="mt-3 text-sm leading-7 text-[#64748B]">
                Fill in the details below to get in touch with our team.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="mt-9 space-y-5">
              {/* NAME AND PHONE */}
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="name"
                    className="mb-2 block text-sm font-semibold text-[#1F2937]"
                  >
                    Your Name <span className="text-[#FF7A00]">*</span>
                  </label>

                  <input
                    id="name"
                    name="name"
                    type="text"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={handleChange}
                    className={inputClasses}
                    required
                  />
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="mb-2 block text-sm font-semibold text-[#1F2937]"
                  >
                    Phone Number <span className="text-[#FF7A00]">*</span>
                  </label>

                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder="+91 98765 43210"
                    value={formData.phone}
                    onChange={handleChange}
                    className={inputClasses}
                    required
                  />
                </div>
              </div>

              {/* EMAIL AND COMPANY */}
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-sm font-semibold text-[#1F2937]"
                  >
                    Email Address
                  </label>

                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    className={inputClasses}
                  />
                </div>

                <div>
                  <label
                    htmlFor="company"
                    className="mb-2 block text-sm font-semibold text-[#1F2937]"
                  >
                    Company Name
                  </label>

                  <input
                    id="company"
                    name="company"
                    type="text"
                    placeholder="Your company name"
                    value={formData.company}
                    onChange={handleChange}
                    className={inputClasses}
                  />
                </div>
              </div>

              {/* MACHINERY CATEGORY */}
              <div>
                <label
                  htmlFor="category"
                  className="mb-2 block text-sm font-semibold text-[#1F2937]"
                >
                  Machinery Category{" "}
                  <span className="text-[#FF7A00]">*</span>
                </label>

                <select
                  id="category"
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className={`${inputClasses} ${
                    !formData.category ? "text-[#94A3B8]" : ""
                  }`}
                  required
                >
                  <option value="" disabled>
                    Select a machinery category
                  </option>

                  {machineryOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              {/* MESSAGE */}
              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-sm font-semibold text-[#1F2937]"
                >
                  Your Message <span className="text-[#FF7A00]">*</span>
                </label>

                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  placeholder="Tell us about the machinery you're looking for..."
                  value={formData.message}
                  onChange={handleChange}
                  className={`${inputClasses} resize-none`}
                  required
                />
              </div>

              {/* ERROR */}
              {error && (
                <p className="text-sm font-medium text-red-600">
                  {error}
                </p>
              )}

              {/* SUBMIT BUTTON */}
              <button
                type="submit"
                className="group flex w-full items-center justify-center gap-3 rounded-lg bg-[#FF7A00] px-6 py-4 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#e96d00] hover:shadow-lg hover:shadow-[#FF7A00]/20 focus:outline-none focus:ring-2 focus:ring-[#FF7A00] focus:ring-offset-2"
              >
                Send Enquiry
                <ArrowUpRight
                  size={19}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </button>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}
