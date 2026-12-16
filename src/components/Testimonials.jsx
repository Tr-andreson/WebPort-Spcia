"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const testimonialsData = [
  {
    id: 1,
    name: "Sarah Jenkins",
    role: "VP of Product",
    company: "NovaScale AI",
    avatar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
    rating: 5,
    metric: "+142% Conversion Lift",
    project: "AI SaaS Platform & Brand Redesign",
    quote:
      "They completely re-engineered our flagship web experience. Within six weeks of launch, our demo bookings more than doubled and page load times dropped under 600ms.",
  },
  {
    id: 2,
    name: "Marcus Vance",
    role: "Co-Founder & CTO",
    company: "FinPulse Cloud",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
    rating: 5,
    metric: "3.2x Faster Time-to-Market",
    project: "Full-Stack Architecture & Design System",
    quote:
      "Rarely do you find an agency that combines sharp visual taste with deep systems engineering. Their component architecture cut our frontend release cycle in half.",
  },
  {
    id: 3,
    name: "Elena Rostova",
    role: "Head of Digital Growth",
    company: "Lumina Commerce",
    avatar:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80",
    rating: 5,
    metric: "$4.8M Attributed Pipeline",
    project: "Interactive Web Experience & Funnel Optimization",
    quote:
      "From the very first strategy sprint, they understood our buyers better than we did. Every interaction feels intentional, fast, and effortlessly persuasive.",
  },
];

export default function Testimonials() {
  const [isDark, setIsDark] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const activeItem = testimonialsData[activeIndex];

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % testimonialsData.length);
  };

  const handlePrev = () => {
    setActiveIndex(
      (prev) => (prev - 1 + testimonialsData.length) % testimonialsData.length
    );
  };

  return (
    <section
      id="testimonials"
      className={`relative overflow-x-clip py-20 transition-colors duration-500 sm:py-28 md:py-36 ${
        isDark ? "bg-slate-950 text-slate-100" : "bg-white text-slate-900"
      }`}
    >
      {/* Ambient Background Grid & Glow Orbs */}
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
        className={`pointer-events-none absolute -left-24 top-1/3 h-80 w-80 rounded-full blur-[130px] transition-colors duration-500 ${
          isDark ? "bg-cyan-500/20" : "bg-sky-200/55"
        }`}
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -right-24 bottom-1/4 h-80 w-80 rounded-full blur-[130px] transition-colors duration-500 ${
          isDark ? "bg-indigo-600/20" : "bg-indigo-200/45"
        }`}
      />

      <div className="container relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        {/* Top Header Row */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            {/* Eyebrow Pill */}
            <div
              className={`mb-4 inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[11px] font-bold tracking-widest uppercase sm:px-4 sm:text-xs ${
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
              <span>Client Stories</span>
            </div>

            <h2
              className={`text-3xl font-black leading-tight tracking-tight sm:text-4xl lg:text-5xl ${
                isDark ? "text-white" : "text-slate-900"
              }`}
            >
              Trusted by{" "}
              <span
                className={`bg-gradient-to-r bg-clip-text text-transparent ${
                  isDark
                    ? "from-cyan-400 via-sky-400 to-indigo-400"
                    : "from-blue-600 via-sky-500 to-indigo-600"
                }`}
              >
                Ambitious Teams
              </span>{" "}
              Worldwide
            </h2>
          </div>

          {/* Right Controls: Rating Summary + Theme Switch */}
          <div className="flex flex-wrap items-center gap-4">
            <div
              className={`flex items-center gap-2.5 rounded-full border px-4 py-2 text-xs font-semibold ${
                isDark
                  ? "border-slate-800 bg-slate-900/90 text-slate-300"
                  : "border-slate-200 bg-slate-50 text-slate-700"
              }`}
            >
              <div
                className={`flex gap-0.5 ${
                  isDark ? "text-amber-400" : "text-amber-500"
                }`}
              >
                {Array.from({ length: 5 }).map((_, i) => (
                  <span key={i}>★</span>
                ))}
              </div>
              <span className="font-bold">4.9/5</span>
              <span className="opacity-70">(100+ Reviews)</span>
            </div>

            <button
              type="button"
              role="switch"
              aria-checked={isDark}
              onClick={() => setIsDark((prev) => !prev)}
              className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-semibold transition ${
                isDark
                  ? "border-slate-700 bg-slate-800 text-slate-200 hover:border-cyan-400/60"
                  : "border-slate-200 bg-white text-slate-700 shadow-sm hover:border-blue-300"
              }`}
            >
              <span>{isDark ? "Dark" : "Light"}</span>
              <span
                className={`relative inline-flex h-4 w-8 items-center rounded-full transition-colors ${
                  isDark ? "bg-cyan-500" : "bg-blue-600"
                }`}
              >
                <span
                  className={`inline-block h-3 w-3 transform rounded-full bg-white transition-transform ${
                    isDark ? "translate-x-4" : "translate-x-1"
                  }`}
                />
              </span>
            </button>
          </div>
        </div>

        {/* Featured Spotlight Card */}
        <div
          className={`mt-12 rounded-[32px] p-[1.5px] transition-all duration-500 ${
            isDark
              ? "bg-gradient-to-br from-cyan-400/40 via-slate-800 to-indigo-500/40 shadow-2xl shadow-cyan-950/40"
              : "bg-gradient-to-br from-blue-500/25 via-slate-200 to-cyan-400/30 shadow-[0_25px_60px_-15px_rgba(15,23,42,0.1)]"
          }`}
        >
          <div
            className={`relative overflow-hidden rounded-[31px] p-6 backdrop-blur-xl transition-colors duration-500 sm:p-10 md:p-12 ${
              isDark ? "bg-slate-900/90" : "bg-white/95"
            }`}
          >
            {/* Decorative Oversized Quote Mark */}
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute right-8 top-4 select-none font-serif text-8xl leading-none sm:text-9xl ${
                isDark ? "text-cyan-400/10" : "text-blue-600/10"
              }`}
            >
              &ldquo;
            </span>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeItem.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.4fr_0.6fr]"
              >
                {/* Quote & Author */}
                <div>
                  <div className="mb-4 flex flex-wrap items-center gap-3">
                    <div
                      className={`flex items-center gap-1 text-base ${
                        isDark ? "text-amber-400" : "text-amber-500"
                      }`}
                    >
                      {Array.from({ length: activeItem.rating }).map((_, i) => (
                        <span key={i}>★</span>
                      ))}
                    </div>
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-bold ${
                        isDark
                          ? "bg-cyan-500/15 text-cyan-300 ring-1 ring-cyan-500/30"
                          : "bg-blue-50 text-blue-700 ring-1 ring-blue-200"
                      }`}
                    >
                      {activeItem.project}
                    </span>
                  </div>

                  <blockquote
                    className={`text-xl font-bold leading-snug tracking-tight sm:text-2xl md:text-3xl ${
                      isDark ? "text-white" : "text-slate-900"
                    }`}
                  >
                    &ldquo;{activeItem.quote}&rdquo;
                  </blockquote>

                  <div className="mt-7 flex items-center gap-4">
                    <img
                      src={activeItem.avatar}
                      alt={activeItem.name}
                      className={`h-14 w-14 rounded-full border-2 object-cover ${
                        isDark ? "border-cyan-400" : "border-blue-600"
                      }`}
                    />
                    <div>
                      <div
                        className={`text-base font-extrabold ${
                          isDark ? "text-white" : "text-slate-900"
                        }`}
                      >
                        {activeItem.name}
                      </div>
                      <div
                        className={`text-xs font-medium sm:text-sm ${
                          isDark ? "text-slate-400" : "text-slate-500"
                        }`}
                      >
                        {activeItem.role} ·{" "}
                        <span
                          className={
                            isDark
                              ? "font-semibold text-cyan-400"
                              : "font-semibold text-blue-600"
                          }
                        >
                          {activeItem.company}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Impact Metric Box & Arrows */}
                <div className="flex flex-col justify-between gap-6 lg:items-end">
                  <div
                    className={`w-full rounded-2xl border p-6 text-left lg:text-right ${
                      isDark
                        ? "border-slate-800 bg-slate-950/80"
                        : "border-slate-200/90 bg-slate-50/90"
                    }`}
                  >
                    <span
                      className={`text-[11px] font-bold tracking-widest uppercase ${
                        isDark ? "text-slate-400" : "text-slate-500"
                      }`}
                    >
                      Verified Outcome
                    </span>
                    <div
                      className={`mt-2 bg-gradient-to-r bg-clip-text text-2xl font-black text-transparent sm:text-3xl ${
                        isDark
                          ? "from-cyan-400 to-indigo-400"
                          : "from-blue-600 to-cyan-500"
                      }`}
                    >
                      {activeItem.metric}
                    </div>
                  </div>

                  {/* Prev / Next Navigation Buttons */}
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Previous testimonial"
                      className={`flex h-11 w-11 items-center justify-center rounded-full border text-base font-bold transition ${
                        isDark
                          ? "border-slate-700 bg-slate-800 text-white hover:border-cyan-400 hover:bg-slate-700"
                          : "border-slate-200 bg-white text-slate-800 shadow-sm hover:border-blue-400 hover:bg-blue-50"
                      }`}
                    >
                      ←
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Next testimonial"
                      className={`flex h-11 w-11 items-center justify-center rounded-full text-base font-bold text-white shadow-md transition ${
                        isDark
                          ? "bg-gradient-to-r from-cyan-500 to-blue-600 shadow-cyan-500/25 hover:opacity-90"
                          : "bg-gradient-to-r from-blue-600 to-cyan-500 shadow-blue-600/25 hover:opacity-90"
                      }`}
                    >
                      →
                    </button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Bottom Selector Cards */}
        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
          {testimonialsData.map((item, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <motion.button
                key={item.id}
                type="button"
                whileHover={{ y: -4 }}
                onClick={() => setActiveIndex(idx)}
                className={`flex flex-col justify-between rounded-2xl border p-5 text-left transition-all ${
                  isSelected
                    ? isDark
                      ? "border-cyan-400/70 bg-slate-900 shadow-lg shadow-cyan-950/40"
                      : "border-blue-500 bg-white shadow-md ring-1 ring-blue-500/20"
                    : isDark
                    ? "border-slate-800 bg-slate-900/50 opacity-75 hover:border-slate-700 hover:opacity-100"
                    : "border-slate-200/80 bg-slate-50/70 opacity-80 hover:border-blue-200 hover:bg-white hover:opacity-100"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div
                      className={`flex gap-0.5 text-xs ${
                        isDark ? "text-amber-400" : "text-amber-500"
                      }`}
                    >
                      {Array.from({ length: item.rating }).map((_, i) => (
                        <span key={i}>★</span>
                      ))}
                    </div>
                    <span
                      className={`text-[11px] font-bold ${
                        isDark ? "text-cyan-400" : "text-blue-600"
                      }`}
                    >
                      {item.metric}
                    </span>
                  </div>

                  <p
                    className={`mt-3 line-clamp-2 text-xs leading-relaxed sm:text-sm ${
                      isDark ? "text-slate-300" : "text-slate-600"
                    }`}
                  >
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-4 flex items-center gap-3 pt-2">
                  <img
                    src={item.avatar}
                    alt={item.name}
                    className="h-9 w-9 rounded-full object-cover"
                  />
                  <div className="min-w-0">
                    <div
                      className={`truncate text-xs font-bold ${
                        isDark ? "text-white" : "text-slate-900"
                      }`}
                    >
                      {item.name}
                    </div>
                    <div
                      className={`truncate text-[11px] ${
                        isDark ? "text-slate-400" : "text-slate-500"
                      }`}
                    >
                      {item.company}
                    </div>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
