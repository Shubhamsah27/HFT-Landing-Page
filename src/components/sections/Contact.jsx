"use client";

import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", reason: "Institutional Inquiry" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email) return;
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setForm({ name: "", email: "", reason: "Institutional Inquiry" });
    }, 3000);
  };

  return (
    <section
      id="contact"
      className="py-24 px-6 md:px-12 bg-transparent relative z-10 w-full select-none"
    >
      <div className="max-w-7xl mx-auto flex flex-col justify-between min-h-[500px]">
        {/* Main grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start mb-20">
          {/* Left panel: Headline & Form */}
          <div className="lg:col-span-7">
            <div className="font-mono text-[10px] tracking-[0.25em] text-[#00D4FF] mb-4 uppercase">
              05 — GET IN TOUCH
            </div>
            <h2 className="font-display font-semibold text-2xl md:text-3xl text-[#F0F4FF] leading-tight mb-8 max-w-xl">
              {"If you're reading this page, you're probably worth talking to."}
            </h2>

            {submitted ? (
              <div className="border border-[#10B981] bg-[#10B981]/5 p-6 font-mono text-xs text-[#10B981] max-w-lg">
                &gt; MESSAGE TRANSMITTED. RESPONSE PROTOCOL INITIALIZED.
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6 max-w-lg">
                {/* Name */}
                <div className="flex flex-col">
                  <label className="font-mono text-[10px] tracking-wider text-[#5C6478] mb-1.5 uppercase">
                    NAME
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Enter name"
                    className="bg-[#040406] border border-[#1A1A2E] focus:border-[#00D4FF] focus:outline-none p-3 font-mono text-xs text-[#E8ECF4] placeholder-[#5C6478] transition-colors"
                  />
                </div>

                {/* Email */}
                <div className="flex flex-col">
                  <label className="font-mono text-[10px] tracking-wider text-[#5C6478] mb-1.5 uppercase">
                    EMAIL
                  </label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="Enter email address"
                    className="bg-[#040406] border border-[#1A1A2E] focus:border-[#00D4FF] focus:outline-none p-3 font-mono text-xs text-[#E8ECF4] placeholder-[#5C6478] transition-colors"
                  />
                </div>

                {/* What brings you here */}
                <div className="flex flex-col">
                  <label className="font-mono text-[10px] tracking-wider text-[#5C6478] mb-1.5 uppercase">
                    WHAT BRINGS YOU HERE?
                  </label>
                  <select
                    value={form.reason}
                    onChange={(e) => setForm({ ...form, reason: e.target.value })}
                    className="bg-[#040406] border border-[#1A1A2E] focus:border-[#00D4FF] focus:outline-none p-3 font-mono text-xs text-[#E8ECF4] transition-colors appearance-none cursor-pointer"
                  >
                    <option value="Institutional Inquiry">Institutional Inquiry</option>
                    <option value="Careers">Careers</option>
                    <option value="Technology Partnership">Technology Partnership</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="font-mono text-[10px] tracking-[0.2rem] font-bold bg-[#00D4FF] text-[#040406] hover:bg-[#00D4FF]/80 px-8 py-3.5 transition-colors w-full sm:w-auto"
                >
                  SEND MESSAGE
                </button>
              </form>
            )}
          </div>

          {/* Right panel: Details */}
          <div className="lg:col-span-5 space-y-8 lg:pt-16">
            <div>
              <div className="font-mono text-[9px] tracking-widest text-[#5C6478] uppercase mb-1">
                SECURE EMAIL
              </div>
              <a
                href="mailto:inbound@apexcapital.xyz"
                className="font-mono text-xs text-[#E8ECF4] hover:text-[#00D4FF] transition-colors"
              >
                inbound@apexcapital.xyz
              </a>
            </div>

            <div>
              <div className="font-mono text-[9px] tracking-widest text-[#5C6478] uppercase mb-1">
                PRIMARY INTERFACE NODE
              </div>
              <p className="font-mono text-xs text-[#E8ECF4] leading-relaxed">
                Equinix NY4 Tower,<br />
                755 Secaucus Road,<br />
                Secaucus, NJ 07094
              </p>
            </div>

            <div>
              <div className="font-mono text-[9px] tracking-widest text-[#5C6478] uppercase mb-1">
                NETWORKS
              </div>
              <a
                href="#"
                className="font-mono text-xs text-[#E8ECF4] hover:text-[#00D4FF] transition-colors"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </div>

        {/* Global Footer */}
        <div className="border-t border-[#1A1A2E] pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-[#5C6478] font-mono text-[9px] tracking-wider uppercase">
          <span>© 2026 Apex Capital Management LLC · All Rights Reserved</span>
          <div className="flex gap-6">
            <a href="#" className="hover:text-[#00D4FF] transition-colors">
              Disclaimer
            </a>
            <a href="#" className="hover:text-[#00D4FF] transition-colors">
              Privacy
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
