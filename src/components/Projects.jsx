"use client";

import React, { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaExternalLinkAlt,
  FaCode,
  FaPaintBrush,
  FaMobileAlt,
  FaGlobe,
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa";

export const projectsData = {
  "ux-ui": [
    {
      title: "Activity Zone (Student Activity Management System)",
      image: "https://picsum.photos/seed/activity-zone-ui/800/600",
      link: "https://www.behance.net/gallery/232592407/Activity-Zone-%28Student-Activity-Management-System%29",
    },
    {
      title: "Dahbawi Travel App UI/UX",
      image: "https://picsum.photos/seed/dahbawi-travel-ui/800/600",
      link: "https://www.behance.net/gallery/231076207/Dahbawi-Travel-app-uiux",
    },
  ],
  websites: [
    {
      title: "Invento App (Inventory System)",
      image: "https://picsum.photos/seed/invento-web/800/600",
      link: "https://github.com/rafathanna/invento-app",
    },
    {
      title: "Technova Official Portal",
      image: "https://picsum.photos/seed/technova-portal/800/600",
      link: "#",
    },
  ],
  "mobile-apps": [
    {
      title: "MedMisr Direct (Medical Services)",
      image: "https://picsum.photos/seed/medmisr-app/800/600",
      link: "https://play.google.com/store/apps/details?id=com.medmisr.direct",
    },
    {
      title: "MN – CS 1 (Educational Resources)",
      image: "https://picsum.photos/seed/mncs1-app/800/600",
      link: "https://play.google.com/store/apps/details?id=com.mnu_app_year1.learntrain",
    },
    {
      title: "MN – CS 2 (Student Portal)",
      image: "https://picsum.photos/seed/mncs2-app/800/600",
      link: "https://play.google.com/store/apps/details?id=com.mnu_app_year2.learntrain",
    },
    {
      title: "الابداع (El Ebdaa Educational Platform)",
      image: "https://picsum.photos/seed/elebdaa-app/800/600",
      link: "https://play.google.com/store/apps/details?id=com.mickode.elebdaa",
    },
  ],
};

const DEFAULT_T = {
  projects: {
    label: "Portfolio",
    title: "Selected Work",
    explore: "Explore Projects",
    categories: ["All", "UX/UI", "Mobile Apps", "Websites"],
  },
};

export default function Projects({ t = DEFAULT_T, data = projectsData }) {
  const [index, setIndex] = useState(0);
  const [filter, setFilter] = useState("All");
  const [isMobile, setIsMobile] = useState(false);

  const labels = t?.projects ?? DEFAULT_T.projects;

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const categories = useMemo(
    () => [
      { name: labels.categories?.[0] || "All", id: "All", icon: <FaCode /> },
      { name: labels.categories?.[1] || "UX/UI", id: "ux-ui", icon: <FaPaintBrush /> },
      {
        name: labels.categories?.[2] || "Mobile Apps",
        id: "mobile-apps",
        icon: <FaMobileAlt />,
      },
      { name: labels.categories?.[3] || "Websites", id: "websites", icon: <FaGlobe /> },
    ],
    [labels]
  );

  const allItems = useMemo(() => {
    const groups = ["ux-ui", "websites", "mobile-apps"];
    return groups.flatMap((catKey) =>
      (data?.[catKey] || []).map((item, idx) => ({
        ...item,
        id: `${catKey}-${idx}`,
        category: item.category || catKey,
        desc:
          item.desc ||
          `${item.title} — crafted with modern architecture and clean user experience.`,
      }))
    );
  }, [data]);

  const filteredItems = useMemo(() => {
    if (filter === "All") return allItems;
    return allItems.filter((item) => item.category === filter);
  }, [allItems, filter]);

  useEffect(() => {
    setIndex(0);
  }, [filter, filteredItems.length]);

  const count = filteredItems.length;

  const nextProject = () => {
    if (count === 0) return;
    setIndex((prev) => (prev + 1) % count);
  };

  const prevProject = () => {
    if (count === 0) return;
    setIndex((prev) => (prev - 1 + count) % count);
  };

  const getProjectIcon = (cat = "") => {
    if (cat.includes("ux")) return <FaPaintBrush />;
    if (cat.includes("mobile")) return <FaMobileAlt />;
    if (cat.includes("web")) return <FaGlobe />;
    return <FaCode />;
  };

  const getSignedOffset = (itemIdx) => {
    let diff = (itemIdx - index + count) % count;
    if (diff > Math.floor(count / 2)) {
      diff -= count;
    }
    return diff;
  };

  const getCardTransform = (offset) => {
    const xOffset = isMobile ? 120 : 350;
    const zOffset = isMobile ? -100 : -200;
    const farXOffset = isMobile ? 220 : 600;

    if (offset === 0) {
      return { x: 0, z: 200, rotateY: 0, opacity: 1, scale: 1 };
    }
    if (offset === 1) {
      return { x: xOffset, z: 0, rotateY: -35, opacity: 0.55, scale: 0.8 };
    }
    if (offset === -1) {
      return { x: -xOffset, z: 0, rotateY: 35, opacity: 0.55, scale: 0.8 };
    }
    if (offset === 2) {
      return { x: farXOffset, z: zOffset, rotateY: -50, opacity: 0.25, scale: 0.6 };
    }
    if (offset === -2) {
      return { x: -farXOffset, z: zOffset, rotateY: 50, opacity: 0.25, scale: 0.6 };
    }
    return {
      x: offset > 0 ? farXOffset : -farXOffset,
      z: zOffset - 100,
      rotateY: offset > 0 ? -55 : 55,
      opacity: 0,
      scale: 0.45,
    };
  };

  return (
    <section
      id="our-work"
      // id="projects"
      className="relative overflow-hidden bg-[var(--bg-deep)] py-[60px] md:py-[120px]"
    >
      <div className="mx-auto w-full max-w-[1200px] px-4">
        <div className="text-center">
          <motion.span
            className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-[var(--primary-accent)]"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            {labels.label}
          </motion.span>
          <motion.h2
            className="mt-2 text-3xl font-black text-[var(--text-main)] md:text-5xl"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            {labels.title}
          </motion.h2>

          <div className="mt-[25px] mb-[40px] flex flex-wrap justify-center gap-[5px] sm:gap-[10px]">
            {categories.map((cat) => {
              const isActive = filter === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setFilter(cat.id)}
                  className={`flex cursor-pointer items-center gap-2 rounded-full border text-[0.65rem] font-bold transition-all duration-300 sm:text-[0.75rem] px-[10px] py-[4px] sm:px-[16px] sm:py-[6px] ${
                    isActive
                      ? "border-[var(--primary-accent)] bg-[var(--primary-accent)] text-white shadow-[0_0_20px_rgba(37,99,235,0.3)] dark:shadow-[0_0_20px_rgba(0,242,255,0.3)]"
                      : "border-[var(--glass-border)] bg-[var(--glass)] text-[var(--text-dim)] hover:border-[var(--primary-accent)]"
                  }`}
                >
                  {cat.icon}
                  <span>{cat.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[1200px]">
          <div className="relative mt-[20px] flex h-[360px] w-full items-center justify-center [perspective:1000px] sm:h-[420px] lg:mt-[50px] lg:h-[500px] xl:h-[600px] xl:[perspective:2000px]">
            <div className="relative flex h-full w-full items-center justify-center [transform-style:preserve-3d]">
              {count === 0 ? (
                <p className="text-sm text-[var(--text-dim)]">
                  No projects in this category.
                </p>
              ) : (
                <AnimatePresence mode="popLayout" initial={false}>
                  {filteredItems.map((project, i) => {
                    const offset = getSignedOffset(i);
                    if (Math.abs(offset) > 2) return null;

                    const target = getCardTransform(offset);
                    const isCenter = offset === 0;

                    return (
                      <motion.div
                        key={project.id}
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{
                          x: target.x,
                          z: target.z,
                          rotateY: target.rotateY,
                          opacity: target.opacity,
                          scale: target.scale,
                        }}
                        exit={{ opacity: 0, scale: 0.5 }}
                        transition={{
                          type: "spring",
                          stiffness: 120,
                          damping: 20,
                        }}
                        style={{
                          position: "absolute",
                          transformStyle: "preserve-3d",
                          zIndex: 50 - Math.abs(offset) * 10,
                          pointerEvents: isCenter ? "auto" : "none",
                          cursor: isCenter ? "default" : "pointer",
                        }}
                        onClick={() => !isCenter && setIndex(i)}
                        className={`group h-[340px] w-[220px] overflow-hidden rounded-[40px] border bg-[var(--bg-surface)] shadow-[var(--card-shadow)] transition-[border-color] duration-300 sm:h-[380px] sm:w-[260px] lg:h-[450px] lg:w-[320px] xl:h-[520px] xl:w-[400px] ${
                          isCenter
                            ? "border-[var(--primary-accent)]"
                            : "border-[var(--glass-border)]"
                        }`}
                      >
                        <div className="flex h-full flex-col">
                          <div className="relative flex h-[60%] items-center justify-center overflow-hidden bg-gradient-to-br from-[var(--bg-surface)] to-[var(--bg-deep)]">
                            <div className="flex h-full w-full items-center justify-center text-[6rem] text-[var(--primary-accent)] opacity-80 [filter:drop-shadow(0_0_20px_var(--primary-accent))]">
                              {project.image ? (
                                <img
                                  src={project.image}
                                  alt={project.title}
                                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                                />
                              ) : (
                                getProjectIcon(project.category)
                              )}
                            </div>

                            <div className="absolute inset-0 flex items-center justify-center bg-[#00f2ff]/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                              <a
                                href={project.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex h-[60px] w-[60px] items-center justify-center rounded-full bg-[var(--primary-accent)] text-[1.2rem] text-white shadow-[0_10px_20px_rgba(0,0,0,0.1)]"
                              >
                                <FaExternalLinkAlt />
                              </a>
                            </div>
                          </div>

                          <div className="flex-grow bg-[var(--bg-surface)] p-[20px] lg:p-[30px]">
                            <span className="text-[0.75rem] font-extrabold uppercase tracking-[2px] text-[var(--primary-accent)]">
                              {project.category.replace("-", " ")}
                            </span>
                            <h3 className="my-[10px] text-[1.2rem] font-black text-[var(--text-main)] lg:text-[1.6rem]">
                              {project.title}
                            </h3>
                            <p className="text-[0.85rem] leading-[1.6] text-[var(--text-dim)] lg:text-[0.95rem]">
                              {isMobile
                                ? `${project.desc.substring(0, 60)}...`
                                : project.desc}
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              )}
            </div>
          </div>

          {count > 0 && (
            <div className="mt-[20px] flex items-center justify-center gap-[15px] md:mt-[40px] md:gap-[30px]">
              <button
                type="button"
                onClick={prevProject}
                aria-label="Previous"
                className="flex h-[45px] w-[45px] cursor-pointer items-center justify-center rounded-full border border-[var(--glass-border)] bg-[var(--glass)] text-[1rem] text-[var(--text-main)] backdrop-blur-[10px] transition-all duration-300 hover:border-[var(--primary-accent)] hover:bg-[var(--primary-accent)] hover:text-black lg:h-[55px] lg:w-[55px] xl:h-[60px] xl:w-[60px] xl:text-[1.2rem]"
              >
                <FaChevronLeft className="mirror-rtl" />
              </button>

              <div className="hidden gap-[10px] sm:flex">
                {filteredItems.map((project, i) => {
                  const isCurrent = i === index;
                  return (
                    <button
                      key={project.id}
                      type="button"
                      onClick={() => setIndex(i)}
                      aria-label={`Go to project ${i + 1}`}
                      className={`h-[8px] cursor-pointer rounded-[10px] transition-all duration-300 ${
                        isCurrent
                          ? "w-[25px] bg-[var(--primary-accent)] shadow-[0_0_10px_var(--primary-accent)]"
                          : "w-[8px] bg-[var(--glass-border)]"
                      }`}
                    />
                  );
                })}
              </div>

              <button
                type="button"
                onClick={nextProject}
                aria-label="Next"
                className="flex h-[45px] w-[45px] cursor-pointer items-center justify-center rounded-full border border-[var(--glass-border)] bg-[var(--glass)] text-[1rem] text-[var(--text-main)] backdrop-blur-[10px] transition-all duration-300 hover:border-[var(--primary-accent)] hover:bg-[var(--primary-accent)] hover:text-black lg:h-[55px] lg:w-[55px] xl:h-[60px] xl:w-[60px] xl:text-[1.2rem]"
              >
                <FaChevronRight className="mirror-rtl" />
              </button>
            </div>
          )}
        </div>

        {count > 0 && (
          <div className="mx-auto mt-[60px] max-w-[400px] text-center">
            <div className="mb-[10px] text-[0.75rem] font-extrabold uppercase tracking-[2px] text-[var(--text-dim)]">
              {labels.explore}
            </div>
            <div className="mx-auto h-[4px] w-[200px] overflow-hidden rounded-[10px] bg-[var(--glass)]">
              <div
                className="h-full bg-[var(--gradient-tech)] transition-[width] duration-500 ease-[cubic-bezier(0.19,1,0.22,1)]"
                style={{
                  width: `${((index + 1) / count) * 100}%`,
                }}
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
