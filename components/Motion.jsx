"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useScroll } from "framer-motion";

/* Soft white spotlight following the cursor. */
export function CursorGlow() {
  const x = useMotionValue(-400);
  const y = useMotionValue(-400);
  const sx = useSpring(x, { stiffness: 110, damping: 22, mass: 0.5 });
  const sy = useSpring(y, { stiffness: 110, damping: 22, mass: 0.5 });
  useEffect(() => {
    const move = (e) => { x.set(e.clientX - 300); y.set(e.clientY - 300); };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, [x, y]);
  return <motion.div className="cursor-glow" style={{ x: sx, y: sy }} aria-hidden />;
}

/* Thin progress line across the top. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  return <motion.div className="progress" style={{ scaleX: scrollYProgress }} aria-hidden />;
}

/* Fade + lift on scroll into view. */
export function Reveal({ children, delay = 0, className = "", y = 30 }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-70px" }}
      transition={{ duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

/* Word-by-word headline reveal. Wrap a word in *stars* for the italic serif accent. */
export function SplitText({ lines, className = "", delay = 0, as = "h1" }) {
  const Tag = motion[as];
  let n = 0;
  return (
    <Tag className={className} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-60px" }}>
      {lines.map((line, li) => (
        <span className="line" key={li}>
          {line.split(" ").map((w) => {
            const italic = w.startsWith("*") && w.endsWith("*");
            const word = italic ? w.slice(1, -1) : w;
            const i = n++;
            return (
              <span className="word-mask" key={i}>
                <motion.span
                  className={`word ${italic ? "serif" : ""}`}
                  variants={{ hidden: { y: "110%" }, show: { y: 0 } }}
                  transition={{ duration: 0.85, delay: delay + i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                >
                  {word}
                </motion.span>
              </span>
            );
          })}
        </span>
      ))}
    </Tag>
  );
}

/* Infinite marquee. */
export function Marquee({ items }) {
  const row = [...items, ...items];
  return (
    <div className="marquee" aria-label="Tech stack">
      <div className="marquee-track">
        {row.map((s, i) => (
          <span key={i} aria-hidden={i >= items.length}>{s}<i /></span>
        ))}
      </div>
    </div>
  );
}

/* Counts up when scrolled into view. */
export function CountUp({ value }) {
  const m = String(value).match(/^([\d.]+)(.*)$/);
  const target = m ? parseFloat(m[1]) : null;
  const suffix = m ? m[2] : "";
  const [n, setN] = useState(0);
  const ref = useRef(null);
  useEffect(() => {
    if (target === null) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const step = (now) => {
        const k = Math.min((now - start) / 1200, 1);
        setN(target * (1 - Math.pow(1 - k, 3)));
        if (k < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [target]);
  if (target === null) return <span>{value}</span>;
  return <span ref={ref}>{Math.round(n)}{suffix}</span>;
}
