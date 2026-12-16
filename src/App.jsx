import { useState, useEffect, useRef } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import TrustedBy from "./components/TrustedBy";
import Services from "./components/Services";
import Skills from "./components/Skills";
import Journey from "./components/Journey";
import Testimonials from "./components/Testimonials";
import OurWork from "./components/OurWork";
import Teams from "./components/Teams";
import ContactUs from "./components/ContactUs";
import { Toaster } from "react-hot-toast";
import Footer from "./components/Footer";
import Loader from "./components/Loader";
import Projects from "./components/Projects";

const App = () => {
  const [theme, setTheme] = useState(
    () => localStorage.getItem("theme") || "light"
  );

  const [isLoading, setIsLoading] = useState(true);
  const [slideDown, setSlideDown] = useState(false);

  const dotRef = useRef(null);
  const outlineRef = useRef(null);
  const container = useRef(null);

  const mouse = useRef({ x: 0, y: 0 });
  const position = useRef({ x: 0, y: 0 });

  useEffect(() => {
    let rafId;
    const handleMouseMove = (e) => {
      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;
    };

    document.addEventListener("mousemove", handleMouseMove);

    const animate = () => {
      position.current.x += (mouse.current.x - position.current.x) * 0.1;
      position.current.y += (mouse.current.y - position.current.y) * 0.1;

      if (dotRef.current && outlineRef.current) {
        dotRef.current.style.transform = `translate3d(${mouse.current.x - 6}px, ${mouse.current.y - 6}px, 0)`;
        outlineRef.current.style.transform = `translate3d(${position.current.x - 20}px, ${position.current.y - 20}px, 0)`;
      }

      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    let locomotiveInstance = null;
    let cancelled = false;

    (async () => {
      try {
        const LocomotiveScroll = (await import("locomotive-scroll")).default;
        if (cancelled) return;
        locomotiveInstance = new LocomotiveScroll();
      } catch (error) {
        if (!cancelled) {
          console.error("Failed to initialize locomotive-scroll:", error);
        }
      }
    })();

    // 1. Hold for 1200ms, then slide down smoothly
    const slideTimer = setTimeout(() => {
      if (!cancelled) setSlideDown(true);
    }, 1600);

    // 2. Remove from DOM after 700ms slide-down finishes (1200 + 700 = 1900ms)
    const unmountTimer = setTimeout(() => {
      if (!cancelled) setIsLoading(false);
    }, 2400);

    return () => {
      cancelled = true;
      clearTimeout(slideTimer);
      clearTimeout(unmountTimer);
      if (locomotiveInstance && typeof locomotiveInstance.destroy === "function") {
        locomotiveInstance.destroy();
      }
    };
  }, []);

  return (
    <div 
		ref={container} data-scroll-container className="relative">
      {isLoading && (
        <div
          className="fixed inset-0 z-[10000] overflow-hidden pointer-events-none"
	style={{
		transform: slideDown ? "translate3d(0, 100%, 0)" : "translate3d(0, 0, 0)",
		opacity: slideDown ? 0 : 1,
		transition: "transform 1200ms cubic-bezier(0.22, 1, 0.36, 1), opacity 900ms ease-out",
		willChange: "transform, opacity",
	}}
        >
          <Loader />
        </div>
      )}

      <div className="dark:bg-black relative">
        <Toaster />
        <Navbar theme={theme} setTheme={setTheme} />
        <Hero />
				<About />
				<Projects />
        <TrustedBy />
				<Journey />
        <Services />
				<Skills />
				{/* 
        <OurWork />
				*/}
        <Teams />
				<Testimonials />
        <ContactUs />
        <Footer theme={theme} />

        {/* Custom Cursor Ring */}
        <div
          ref={outlineRef}
          className="fixed top-0 left-0 h-10 w-10 rounded-full border border-primary pointer-events-none z-[9999]"
          style={{ transition: "transform 0.1s ease-out" }}
        ></div>

        {/* Custom Cursor Dot */}
        <div
          ref={dotRef}
          className="fixed top-0 left-0 h-3 w-3 rounded-full bg-primary pointer-events-none z-[9999]"
        ></div>
      </div>
    </div>
  );
};

export default App;
