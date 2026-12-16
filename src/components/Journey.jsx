
import React, { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const journeyItems = [
  {
    year: "2021",
    title: "Corporate Conference Experiences",
    desc: "Started with a focused team of engineers and designers building fast, clean web applications and scalable design systems for startups.",
  },
  {
    year: "2023",
    title: "Automotive Events",
    desc: "Expanded into full-stack cloud architecture, high-converting digital storefronts, and performance optimization across high-traffic apps.",
  },
  {
    year: "2025",
    title: "Government Projects",
    desc: "Integrated intelligent workflows, AI-assisted product features, and automated pipelines that help teams ship faster with fewer bottlenecks.",
  },
  {
    year: "2026",
    title: "Sports & Ceremonial Events",
    desc: "Partnering with ambitious brands worldwide to deliver end-to-end product engineering, UI/UX craft, and 24/7 technical reliability.",
  },
  {
    year: "2026",
    title: "Exibitions and Showcases",
    desc: "Partnering with ambitious brands worldwide to deliver end-to-end product engineering, UI/UX craft, and 24/7 technical reliability.",
  },
  {
    year: "2026",
    title: "Brand Activations",
    desc: "Partnering with ambitious brands worldwide to deliver end-to-end product engineering, UI/UX craft, and 24/7 technical reliability.",
  },
];

export default function Journey() {
  const [isDark, setIsDark] = useState(false);
  const timelineRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start center", "end center"],
  });

  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      // id="journey"
      id="services"
      className={`relative overflow-x-clip py-24 transition-colors duration-500 md:py-36 ${
        isDark ? "bg-slate-950 text-slate-100" : "bg-white text-slate-900"
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6">
        {/* Section Header + Light/Dark Toggle */}
        <div className="text-center">
          <div className="mb-3 inline-flex items-center gap-3">

            <button
              type="button"
              role="switch"
              aria-checked={isDark}
              onClick={() => setIsDark((prev) => !prev)}
              className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold transition ${
                isDark
                  ? "border-slate-700 bg-slate-800 text-slate-200 hover:border-cyan-400/60"
                  : "border-slate-200 bg-slate-50 text-slate-700 hover:border-blue-300"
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

          <h2
            className={`text-3xl font-black tracking-tight sm:text-4xl lg:text-5xl ${
              isDark ? "text-white" : "text-slate-900"
            }`}
          >
            How We Built Our Craft
          </h2>
        </div>

        {/* Vertical Alternating Timeline */}
        <div
          ref={timelineRef}
          className="relative mx-auto mt-16 max-w-[1000px] py-10 md:mt-20"
        >
          {/* Base Vertical Line (Left on mobile, Center on md+) */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute bottom-0 left-[30px] top-0 z-[1] w-[2px] opacity-30 md:left-1/2 md:-translate-x-1/2 ${
              isDark
                ? "bg-gradient-to-b from-transparent via-cyan-400 to-transparent"
                : "bg-gradient-to-b from-transparent via-blue-600 to-transparent"
            }`}
          />

          {/* Vertical Scroll-Driven Active Line Going Down */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: lineScaleY, transformOrigin: "top" }}
            className={`pointer-events-none absolute bottom-0 left-[30px] top-0 z-[2] w-[2px] md:left-1/2 md:-translate-x-1/2 ${
              isDark
                ? "bg-gradient-to-b from-cyan-400 via-sky-400 to-indigo-500 shadow-[0_0_12px_rgba(34,211,238,0.6)]"
                : "bg-gradient-to-b from-blue-600 via-cyan-500 to-indigo-600 shadow-[0_0_12px_rgba(37,99,235,0.45)]"
            }`}
          />

          {journeyItems.map((item, i) => {
            const isEven = i % 2 === 0;

            return (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{ duration: 0.55, delay: i * 0.08 }}
                className={`relative z-[3] mb-10 w-full py-5 pl-[70px] pr-5 text-start md:w-1/2 md:px-10 ${
                  isEven
                    ? "md:ml-0 md:text-right"
                    : "md:ml-[50%] md:text-left"
                }`}
              >
                {/* Glowing Dot on Vertical Line */}
                <div
                  className={`absolute left-[20px] top-10 z-10 flex h-5 w-5 items-center justify-center rounded-full border-4 transition-colors duration-500 ${
                    isDark
                      ? "border-cyan-400 bg-slate-950 shadow-[0_0_15px_rgba(34,211,238,0.75)]"
                      : "border-blue-600 bg-white shadow-[0_0_15px_rgba(37,99,235,0.45)]"
                  } ${
                    isEven
                      ? "md:left-auto md:-right-[10px]"
                      : "md:-left-[10px]"
                  }`}
                >
                  <span
                    className={`h-full w-full animate-ping rounded-full opacity-60 ${
                      isDark ? "bg-cyan-400" : "bg-blue-600"
                    }`}
                  />
                </div>

                {/* Timeline Content Card */}
                <div
                  className={`relative rounded-[24px] border p-6 transition-all duration-300 hover:-translate-y-1.5 sm:p-8 ${
                    isDark
                      ? "border-slate-800 bg-slate-900/90 shadow-xl hover:border-cyan-400/70"
                      : "border-slate-200/90 bg-white shadow-[0_20px_45px_-15px_rgba(15,23,42,0.1)] hover:border-blue-400"
                  }`}
                >
                  <span
                    className={`mb-4 inline-block rounded-full border px-4 py-1.5 text-xs font-extrabold tracking-wider sm:text-sm ${
                      isDark
                        ? "border-cyan-400/60 bg-cyan-500/10 text-cyan-300"
                        : "border-blue-200 bg-blue-50 text-blue-700"
                    }`}
                  >
                    {item.year}
                  </span>

                  <h3
                    className={`mb-3 text-xl font-bold sm:text-2xl ${
                      isDark ? "text-white" : "text-slate-900"
                    }`}
                  >
                    {item.title}
                  </h3>

                  <p
                    className={`text-sm leading-relaxed sm:text-[0.95rem] ${
                      isDark ? "text-slate-400" : "text-slate-600"
                    }`}
                  >
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
