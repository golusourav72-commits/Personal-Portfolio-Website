"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

/* Full-screen intro: a chrome-style mark appears, then the curtain slides
   up and the site is revealed. It is server-rendered visible, so the page
   never flashes before the intro. */
export default function Intro({ mark = "Sourav", caption = "Portfolio", duration = 2.1 }) {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("intro-lock");
    const t = setTimeout(() => setShow(false), duration * 1000);
    return () => {
      clearTimeout(t);
      root.classList.remove("intro-lock");
    };
  }, [duration]);

  useEffect(() => {
    if (!show) document.documentElement.classList.remove("intro-lock");
  }, [show]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="intro"
          aria-hidden
          exit={{ y: "-100%", transition: { duration: 0.9, ease: [0.76, 0, 0.24, 1] } }}
        >
          <div className="intro-glow" />
          <motion.div
            className="intro-mark"
            initial={{ opacity: 0, scale: 0.88, filter: "blur(14px)", letterSpacing: "0.08em" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)", letterSpacing: "-0.04em" }}
            transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
          >
            {mark}
          </motion.div>
          <motion.div
            className="intro-caption"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
          >
            {caption}
          </motion.div>
          <div className="intro-line">
            <motion.i
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: duration - 0.2, ease: "easeInOut" }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
