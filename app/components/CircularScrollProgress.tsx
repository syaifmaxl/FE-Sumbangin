"use client"; 

import { useEffect, useState } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import gsap from "gsap";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { FiArrowUp } from "react-icons/fi";

gsap.registerPlugin(ScrollToPlugin);

export function CircularScrollProgress() {
  const [isVisible, setIsVisible] = useState(false);
  const [percent, setPercent] = useState(0);

  const { scrollYProgress } = useScroll();

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    return smoothProgress.on("change", (latest) => {
      setPercent(Math.round(latest * 100));
    });
  }, [smoothProgress]);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 400) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };
    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    gsap.to(window, { duration: 1.5, scrollTo: 0, ease: "power3.inOut" });
  };

  const radius = 40;
  const pathLength = useTransform(smoothProgress, [0, 1], [0, 1]);

  return (
    <>
      {isVisible && (
        <motion.button
          onClick={scrollToTop}
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 25 }}
          className="fixed bottom-6 right-6 z-50 w-24 h-24 flex items-center justify-center group cursor-pointer"
        >
          <svg className="w-full h-full" viewBox="0 0 100 100">
            <circle
              cx="50"
              cy="50"
              r={radius}
              pathLength="1"
              className="stroke-base-content/10"
              style={{ strokeWidth: 8, fill: "none" }}
            />
            <motion.circle
              cx="50"
              cy="50"
              r={radius}
              pathLength="1"
              className="stroke-primary"
              style={{
                strokeWidth: 8,
                fill: "none",
                rotate: -90,
                scaleX: -1,
                strokeLinecap: "round",
                pathLength: pathLength,
              }}
            />
          </svg>
          <div className="absolute flex items-center justify-center">
            <span className="text-xl font-bold text-base-content transition-opacity duration-300 group-hover:opacity-0">
              {percent}%
            </span>
            <motion.div className="absolute text-3xl text-base-content opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              <FiArrowUp />
            </motion.div>
          </div>
        </motion.button>
      )}
    </>
  );
}
