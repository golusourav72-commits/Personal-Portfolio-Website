"use client";

import { useEffect, useState } from "react";

const links = [
  ["work", "Work"],
  ["aws", "AWS"],
  ["opensource", "Open Source"],
  ["journey", "Journey"],
  ["contact", "Contact"],
];

export default function Nav() {
  const [active, setActive] = useState("");

  useEffect(() => {
    const els = links.map(([id]) => document.getElementById(id)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <header className="nav">
      <a href="#top" className="logo" aria-label="Back to top">S<span>.</span></a>
      <i className="sep" />
      <nav>
        {links.map(([id, label]) => (
          <a key={id} href={`#${id}`} className={active === id ? "on" : ""}>{label}</a>
        ))}
      </nav>
      <i className="sep hide-sm" />
      <span className="open hide-sm"><b /> Open to internships</span>
    </header>
  );
}
