"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

/* Full-screen intro: greetings flash one by one, then your name appears in
   chrome, then the curtain slides up and the site is revealed.
   It is server-rendered visible, so the page never flashes before the intro. */
export default function Intro({
  greetings = ["Hello"],
  name = "SOURAV",
  caption = "",
  greetMs = 380,
  nameMs = 1700,
}) {
  const [show, setShow] = useState(true);
  const [idx, setIdx] = useState(0); // 0..greetings.length-1 = greetings, greetings.length = name
  const total = greetings.length * greetMs + nameMs;

  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("intro-lock");

    const timers = [];
    for (let i = 1; i <= greetings.length; i++) {
      timers.push(setTimeout(() => setIdx(i), i * greetMs));
    }
    timers.push(setTimeout(() => setShow(false), total));

    return () => {
      timers.forEach(clearTimeout);
      root.classList.remove("intro-lock");
    };
  }, [greetings.length, greetMs, total]);

  useEffect(() => {
    if (!show) document.documentElement.classList.remove("intro-lock");
  }, [show]);

  const showingName = idx >= greetings.length;

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="intro"
          aria-hidden
          exit={{ y: "-100%", transition: { duration: 0.9, ease: [0.76, 0, 0.24, 1] } }}
        >
          <div className="intro-glow" />

          {!showingName && (
            <motion.div
              key={idx}
              className="intro-greet"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
            >
              <i /> {greetings[idx]}
            </motion.div>
          )}

          {showingName && (
            <>
              <motion.div
                className="intro-mark name"
                initial={{ opacity: 0, scale: 0.9, filter: "blur(14px)", letterSpacing: "0.12em" }}
                animate={{ opacity: 1, scale: 1, filter: "blur(0px)", letterSpacing: "-0.04em" }}
                transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
              >
                {name}
              </motion.div>
              {caption && (
                <motion.div
                  className="intro-caption"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.45, duration: 0.7 }}
                >
                  {caption}
                </motion.div>
              )}
            </>
          )}

          <div className="intro-line">
            <motion.i
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: total / 1000, ease: "linear" }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
