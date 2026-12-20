"use client";

import { useState } from "react";
import { motion } from "framer-motion";

/* Browser window that shows an illustrative UI of the project, and can
   swap to the real running app inside an iframe on demand. */
export default function Showcase({ url, github }) {
  const [live, setLive] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const host = url.replace(/^https?:\/\//, "");

  const bars = [
    ["Headline", 86],
    ["About", 72],
    ["Experience", 64],
    ["Skills", 91],
    ["ATS keyword match", 58],
  ];

  return (
    <div className="frame">
      <div className="frame-bar">
        <span className="dots"><i /><i /><i /></span>
        <span className="urlbox">
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4"><rect x="4" y="11" width="16" height="10" rx="2" /><path d="M8 11V7a4 4 0 018 0v4" /></svg>
          {host}
        </span>
        <button className="frame-btn" onClick={() => { setLive((v) => !v); setLoaded(false); }}>
          {live ? "Show preview" : "Try it live"}
        </button>
      </div>

      <div className="frame-body">
        {!live && (
          <div className="mock">
            <div className="mock-head">
              <div>
                <span className="mock-kicker">PROFILE DIAGNOSTIC</span>
                <h4>Signal Check</h4>
                <p>Paste a LinkedIn profile. Get a section-by-section score.</p>
              </div>
              <div className="ring" style={{ "--p": 82 }}>
                <b>82</b><small>/100</small>
              </div>
            </div>
            <div className="mock-bars">
              {bars.map(([label, val], i) => (
                <div className="mbar" key={label}>
                  <span>{label}</span>
                  <div className="track">
                    <motion.div
                      className="fill"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${val}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.1, delay: 0.2 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </div>
                  <em>{val}</em>
                </div>
              ))}
            </div>
            <div className="mock-tip">
              <b>Suggested rewrite</b>
              <p>Lead your headline with the role you want, then two proof points.</p>
            </div>
            <span className="mock-note">Illustrative UI — press “Try it live” for the real app</span>
          </div>
        )}

        {live && (
          <div className="live-wrap">
            {!loaded && <div className="live-loading">Waking up the live app… this can take a few seconds.</div>}
            <iframe
              src={url}
              title="Signal Check live demo"
              loading="lazy"
              sandbox="allow-scripts allow-forms allow-same-origin allow-popups"
              onLoad={() => setLoaded(true)}
            />
          </div>
        )}
      </div>

      <div className="frame-foot">
        <a href={url} target="_blank" rel="noreferrer">Open in new tab ↗</a>
        <a href={github} target="_blank" rel="noreferrer">Source on GitHub ↗</a>
      </div>
    </div>
  );
}
