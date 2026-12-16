"use client";

import { createContext, useContext, useEffect, useRef, useState } from "react";

export const ScrollContext = createContext({
  scroll: 0,
});

export const useScrollContext = () => useContext(ScrollContext);

const opacityForBlock = (sectionProgress, blockNumber) => {
  const progress = sectionProgress - blockNumber;

  if (progress >= 0 && progress < 1) {
    return 1;
  }
  return 0.2;
};

const Skills = () => {
	const styles = {
		skills__text: "transition: opacity 0.4s"
	}
  const contextValue = useScrollContext();
  const [windowScroll, setWindowScroll] = useState(0);
  const refContainer = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setWindowScroll(window.scrollY);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scroll = contextValue?.scroll || windowScroll;

  const numberOfBlocks = 3;
  let progress = 0;

  if (refContainer.current && typeof window !== "undefined") {
    const { clientHeight, offsetTop } = refContainer.current;
    const screenHeight = window.innerHeight;
    const halfScreenHeight = screenHeight / 2;
    const percentY =
      Math.min(
        clientHeight + halfScreenHeight,
        Math.max(-screenHeight, scroll - offsetTop) + halfScreenHeight
      ) / clientHeight;

    progress = Math.min(
      numberOfBlocks - 0.5,
      Math.max(0.5, percentY * numberOfBlocks)
    );
  }



  return (
    <ScrollContext.Provider value={{ scroll }}>
      <section className="bg-black text-white" ref={refContainer}>
        <div className="max-w-5xl min-h-screen text-4xl font-semibold flex flex-col justify-center items-center tracking-tight mx-auto my-auto px-10 py-14 md:text-6xl lg:text-7xl lg:px-20">
          <div className="leading-[1.15]">
            <div
              className={`${styles.skills__text} transition-opacity duration-300`}
              style={{ opacity: opacityForBlock(progress, 0) }}
            >
              &ldquo;Great digital products start where sharp strategy meets
              relentless craft.&rdquo;
            </div>
            <span
              className={`${styles.skills__text} inline-block my-5 transition-opacity duration-300 after:content-['_']`}
              style={{ opacity: opacityForBlock(progress, 1) }}
            >
              &ldquo;Design is not just how it looks on screen—it&apos;s how
              effortlessly people move, trust, and convert.&rdquo;
            </span>
            <span
              className={`${styles.skills__text} inline-block transition-opacity duration-300`}
              style={{ opacity: opacityForBlock(progress, 2) }}
            >
              &ldquo;We ship fast, scalable web and brand experiences built to
              turn ambition into <strong>measurable</strong> growth.&rdquo;
            </span>
          </div>
        </div>
      </section>
    </ScrollContext.Provider>
  );
};

export default Skills;
