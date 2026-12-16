import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

const leftPanelVariants = {
  closed: {
    opacity: 0,
    clipPath: "inset(0% 100% 0% 0%)",
    x: -24,
    transition: { duration: 0.45, ease: [0.4, 0, 0.2, 1] },
  },
  open: {
    opacity: 1,
    clipPath: "inset(0% 0% 0% 0%)",
    x: 0,
    transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function About() {
  const [isDark, setIsDark] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const leftPanelRef = useRef(null);

  useEffect(() => {
    const el = leftPanelRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      {
        threshold: 0.15,
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const stats = [
    { label: "Years Experience", val: "05", suffix: "+" },
    { label: "Projects Delivered", val: "100", suffix: "+" },
    { label: "Active Support", val: "24", suffix: "/7" },
  ];

  const highlights = [
    // "Custom AI & Automation Workflows",
    // "Scalable Full-Stack Cloud Architecture",
    // "Conversion-Focused UI/UX Engineering",
		""
  ];

  return (
    <section
      id="about"
      className={`relative overflow-x-clip py-16 transition-colors duration-500 sm:py-24 md:py-36 ${
        isDark ? "bg-slate-950 text-slate-100" : "bg-white text-slate-900"
      }`}
    >
      {/* Subtle Background Grid & Glow Orbs */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 bg-[size:3rem_3rem] sm:bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_65%_55%_at_50%_50%,#000_65%,transparent_100%)] ${
          isDark
            ? "bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] opacity-25"
            : "bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] opacity-45"
        }`}
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -left-24 top-1/4 h-72 w-72 rounded-full blur-[120px] transition-colors duration-500 sm:h-96 sm:w-96 ${
          isDark ? "bg-cyan-500/20" : "bg-sky-200/55"
        }`}
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -right-24 bottom-1/4 h-72 w-72 rounded-full blur-[120px] transition-colors duration-500 sm:h-96 sm:w-96 ${
          isDark ? "bg-indigo-600/20" : "bg-indigo-200/45"
        }`}
      />

      <div className="container relative z-10 mx-auto grid grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.05fr_1.15fr] lg:gap-24">
        {/* Left: Full Left Content Expanding Left-to-Right */}
        <div ref={leftPanelRef} className="order-2 min-w-0 lg:order-none">
          <motion.div
            variants={leftPanelVariants}
            initial="closed"
            animate={isInView ? "open" : "closed"}
            className="relative"
          >
            <div
              className={`relative rounded-[28px] p-[1.5px] transition-all duration-500 sm:rounded-[36px] ${
                isDark
                  ? "bg-gradient-to-br from-cyan-400/40 via-slate-800 to-indigo-500/40 shadow-2xl shadow-cyan-950/50"
                  : "bg-gradient-to-br from-blue-500/25 via-slate-200 to-cyan-400/30 shadow-[0_25px_60px_-15px_rgba(15,23,42,0.12)]"
              }`}
            >
              <div
                className={`relative rounded-[27px] p-4 backdrop-blur-xl transition-colors duration-500 sm:rounded-[35px] sm:p-8 ${
                  isDark ? "bg-slate-900/90" : "bg-white/95"
                }`}
              >
                {/* Embedded YouTube Showreel */}
                <div
                  className={`group relative aspect-video w-full overflow-hidden rounded-2xl border ${
                    isDark
                      ? "border-slate-800 bg-slate-950"
                      : "border-slate-200/80 bg-slate-100"
                  }`}
                >
<iframe
  src="https://www.youtube.com/embed/8oON21G1Bqg?rel=0&autoplay=1&mute=1&loop=1&playlist=8oON21G1Bqg"
  title="Creative Agency Showreel | Bee Social"
  className="h-full w-full border-0"
  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
  referrerPolicy="strict-origin-when-cross-origin"
  allowFullScreen
/>
                </div>

                <div
                  className={`mt-4 flex items-center gap-3.5 rounded-2xl border p-3.5 backdrop-blur-md transition-colors duration-500 sm:mt-5 sm:gap-4 sm:p-4 md:absolute md:-bottom-7 md:-left-6 md:mt-0 md:w-80 ${
                    isDark
                      ? "border-slate-800 bg-slate-950/90"
                      : "border-slate-200/90 bg-white/95 shadow-[0_18px_40px_-10px_rgba(15,23,42,0.14)]"
                  }`}
                >
                  <img
                    src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80"
                    alt="Client Avatar"
                    className={`h-11 w-11 shrink-0 rounded-full border-2 object-cover sm:h-12 sm:w-12 ${
                      isDark ? "border-cyan-400" : "border-blue-500"
                    }`}
                  />
                  <div className="min-w-0 flex-1">
                    <div
                      className={`flex items-center gap-0.5 text-xs ${
                        isDark ? "text-amber-400" : "text-amber-500"
                      }`}
                    >
                      {Array.from({ length: 5 }).map((_, idx) => (
                        <span key={idx}>★</span>
                      ))}
                    </div>
                    <p
                      className={`mt-1 text-xs font-semibold leading-snug ${
                        isDark ? "text-slate-200" : "text-slate-800"
                      }`}
                    >
                      “Delivered 2x faster than expected with rock-solid quality.”
                    </p>
                    <span
                      className={`mt-0.5 block truncate text-[11px] ${
                        isDark
                          ? "text-slate-400"
                          : "font-medium text-slate-500"
                      }`}
                    >
                      Sarah Jenkins · Product Lead
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right: Content & Interactive Stats */}
        <div className="min-w-0">
          {/* Eyebrow Pill */}
          <div
            className={`mb-4 inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[11px] font-bold tracking-widest uppercase sm:mb-5 sm:px-4 sm:text-xs ${
              isDark
                ? "border-cyan-500/30 bg-cyan-500/10 text-cyan-300"
                : "border-blue-200 bg-blue-50 text-blue-700"
            }`}
          >
            <span
              className={`h-2 w-2 animate-pulse rounded-full ${
                isDark ? "bg-cyan-400" : "bg-blue-600"
              }`}
            />
            <span>About Our Studio</span>
          </div>

          <h2
            className={`text-2xl font-black leading-tight tracking-tight sm:text-4xl lg:text-5xl ${
              isDark ? "text-white" : "text-slate-900"
            }`}
          >
            Crafting{" "}
            <span
              className={`bg-gradient-to-r bg-clip-text text-transparent ${
                isDark
                  ? "from-cyan-400 via-sky-400 to-indigo-400"
                  : "from-blue-600 via-sky-500 to-indigo-600"
              }`}
            >
              Intelligent Digital
            </span>{" "}
            Experiences That Scale
          </h2>

          <p
            className={`mt-4 text-base leading-relaxed sm:mt-6 sm:text-lg ${
              isDark ? "text-slate-300" : "text-slate-600"
            }`}
          >
            We blend modern software engineering with applied artificial
            intelligence to turn ambitious ideas into fast, resilient, and
            user-loved products.
          </p>

          <p
            className={`mt-3 text-sm leading-relaxed sm:mt-4 sm:text-base ${
              isDark ? "text-slate-400" : "text-slate-500"
            }`}
          >
            Whether launching a flagship SaaS platform or automating complex
            operations, our team obsesses over clean architecture, crisp motion,
            and measurable business growth.
          </p>

          {/* Feature Checklist */}
          <ul className="mt-6 space-y-2.5 sm:space-y-3">
            {highlights.map((item, idx) => (
              <li
                key={idx}
                className={`flex items-start gap-3 text-sm font-semibold sm:items-center ${
                  isDark ? "text-slate-200" : "text-slate-700"
                }`}
              >
                <span
                  className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ring-1 sm:mt-0 sm:h-6 sm:w-6 sm:text-xs ${
                    isDark
                      ? "bg-cyan-500/15 text-cyan-400 ring-cyan-500/40"
                      : "bg-blue-50 text-blue-600 ring-blue-200"
                  }`}
                >
                  ✓
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>

          {/* Stats Grid */}
          <div className="mt-8 grid grid-cols-1 gap-3.5 sm:mt-9 sm:grid-cols-3 sm:gap-4">
            {stats.map((s, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -6 }}
                className={`group relative overflow-hidden rounded-2xl border p-4 text-center transition-all sm:p-5 ${
                  isDark
                    ? "border-slate-800 bg-slate-900/70 backdrop-blur-sm hover:border-cyan-500/50 hover:bg-slate-900"
                    : "border-slate-200/90 bg-slate-50/70 shadow-sm hover:border-blue-300 hover:bg-white hover:shadow-md"
                }`}
              >
                <div className="flex items-baseline justify-center gap-1">
                  <span
                    className={`text-3xl font-black sm:text-4xl ${
                      isDark
                        ? "bg-gradient-to-b from-white to-slate-300 bg-clip-text text-transparent"
                        : "text-slate-900"
                    }`}
                  >
                    {s.val}
                  </span>
                  <span
                    className={`text-base font-extrabold ${
                      isDark ? "text-cyan-400" : "text-blue-600"
                    }`}
                  >
                    {s.suffix}
                  </span>
                </div>
                <p
                  className={`mt-1.5 text-[11px] font-bold tracking-widest uppercase sm:mt-2 ${
                    isDark ? "text-slate-400" : "text-slate-500"
                  }`}
                >
                  {s.label}
                </p>
                <div
                  className={`mt-1.5 flex justify-center gap-0.5 text-[11px] sm:mt-2 ${
                    isDark ? "text-amber-400/90" : "text-amber-500"
                  }`}
                >
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <span key={idx}>★</span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* CTA Buttons & Trust Rating */}
        </div>
      </div>
    </section>
  );
}
