"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "next-themes";
import { FiSun, FiMoon } from "react-icons/fi";
import { CustomConnectButton } from "./CustomConnectButton";

function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  return (
    <motion.button
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className="btn btn-ghost btn-circle text-base-content"
      whileHover={{ scale: 1.1, rotate: 15 }}
      whileTap={{ scale: 0.9 }}
    >
      <AnimatePresence mode="wait">
        {theme === "dark" ? (
          <motion.div
            key="sun"
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 20, opacity: 0 }}
          >
            <FiSun className="text-xl" />
          </motion.div>
        ) : (
          <motion.div
            key="moon"
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 20, opacity: 0 }}
          >
            <FiMoon className="text-xl" />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.button>
  );
}

function AnimatedLogotype() {
  const text = "Sumbangin";

  const containerVariants = {
    hover: {
      transition: {
        staggerChildren: 0.05, 
      },
    },
  };

  const letterVariants = {
    initial: { y: 0 },
    hover: {
      y: -4, 
      transition: {
        type: "spring" as "spring",
        stiffness: 300,
        damping: 10,
      },
    },
  };

  return (
    <motion.h1
      variants={containerVariants}
      initial="initial"
      whileHover="hover"
      className="font-heading text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-300 to-gray-400 animate-text-gradient cursor-pointer"
    >
      {text.split("").map((char, index) => (
        <motion.span
          key={index}
          variants={letterVariants}
          className="inline-block" 
        >
          {char === " " ? "\u00A0" : char} 
        </motion.span>
      ))}
    </motion.h1>
  );
}

export function FloatingNavbar() {
  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 300, damping: 30, delay: 0.5 }}
      className="fixed top-10 left-48 max-w-6xl w-auto md:w-10/12 z-50"
    >
      <div className="flex items-center justify-between p-2 premium-glass rounded-full">
        <div className="hidden md:flex pl-4">
          <AnimatedLogotype />
        </div>

        <div className="hidden md:block h-8 w-px bg-base-content/10 mx-4"></div>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <CustomConnectButton />
        </div>
      </div>
    </motion.nav>
  );
}

