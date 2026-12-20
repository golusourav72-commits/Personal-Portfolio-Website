import {
  profile, marquee, learning, featured, projects, aws, openSource,
  roles, education, certifications,
} from "../lib/data";
import { CursorGlow, ScrollProgress, Reveal, SplitText, Marquee, CountUp } from "../components/Motion";
import Nav from "../components/Nav";
import Showcase from "../components/Showcase";
import Intro from "../components/Intro";

// Intro settings — edit these to change the opening animation.
const GREETINGS = ["Hello", "नमस्ते", "Hola", "Bonjour", "Ciao"];
const INTRO_NAME = "SOURAV";
const INTRO_CAPTION = "Developer · AWS SBGL · Founder";
const GREET_MS = 380; // time each greeting stays
const NAME_MS = 1700; // time the name stays
// Seconds before the hero starts revealing (intro length + a little overlap).
const T = (GREETINGS.length * GREET_MS + NAME_MS) / 1000 + 0.1;

const Arrow = ({ s = 16 }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M7 17L17 7M8 7h9v9" /></svg>
);

const Eyebrow = ({ n, children }) => (
  <div className="eyebrow"><span>{n}</span><i />{children}</div>
);

export default function Home() {
  const heroStats = [
    { num: "1", label: "Live product" },
    { num: String(roles.length - 1), label: "Leadership roles" },
    { num: String(certifications.length), label: "Certifications" },
    { num: "2029", label: "B.Tech batch" },
  ];

  return (
    <>
      <Intro
        greetings={GREETINGS}
        name={INTRO_NAME}
        caption={INTRO_CAPTION}
        greetMs={GREET_MS}
        nameMs={NAME_MS}
      />
      <CursorGlow />
      <ScrollProgress />
      <Nav />

      <main id="top">
        {/* ───────── HERO ───────── */}
        <section className="hero">
          <Reveal delay={T}>
            <div className="pill"><b /> Open to internships &amp; collaborations</div>
          </Reveal>

          <SplitText
            className="mega"
            lines={["I build things", "that *ship,*", "and *lead* builders."]}
            delay={T + 0.15}
          />

          <div className="hero-row">
            <Reveal delay={T + 0.5}>
              <p className="lede">
                {profile.degree} at HPTU — building full-stack products, contributing to open
                source and leading developer communities. Aiming for {profile.goal}.
              </p>
            </Reveal>
            <Reveal delay={T + 0.6}>
              <div className="cta">
                <a href="#work" className="btn solid">See the work <Arrow /></a>
                <a href={profile.resume} className="btn" download>Resume</a>
                <a href={profile.github} className="btn" target="_blank" rel="noreferrer">GitHub</a>
              </div>
            </Reveal>
          </div>

          <Reveal delay={T + 0.7} className="stats">
            {heroStats.map((s) => (
              <div key={s.label}>
                <div className="num"><CountUp value={s.num} /></div>
                <div className="cap">{s.label}</div>
              </div>
            ))}
          </Reveal>
        </section>

        <Marquee items={marquee} />

        {/* ───────── WORK ───────── */}
        <section id="work" className="section">
          <Reveal><Eyebrow n="01">Selected work</Eyebrow></Reveal>
          <SplitText as="h2" className="h2" lines={["Products, *shown live.*"]} />

          {/* Featured: Signal Check with browser demo */}
          <div className="feature">
            <Reveal className="feature-copy">
              <div className="meta"><span>01 / {String(projects.length + 1).padStart(2, "0")}</span><i />AI · FULL-STACK</div>
              <h3 className="title">{featured.title}<span className="serif">{featured.titleItalic}</span></h3>
              <p className="sub serif">{featured.subtitle}</p>
              <p className="body">{featured.desc}</p>
              <div className="chips">
                <span className="chip live"><b /> Live</span>
                {featured.tech.map((t) => <span className="chip" key={t}>{t}</span>)}
              </div>
              <div className="facts">
                {featured.facts.map((f) => (
                  <div key={f.k}><div className="cap">{f.k}</div><div className="val">{f.v}</div></div>
                ))}
              </div>
            </Reveal>
            <Reveal delay={0.1} className="feature-demo">
              <Showcase url={featured.demo} github={featured.github} />
            </Reveal>
          </div>

          {/* Other projects: numbered rows */}
          <div className="rows">
            {projects.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.06}>
                <a className="row" href={p.github} target="_blank" rel="noreferrer">
                  <span className="idx">{String(i + 2).padStart(2, "0")}</span>
                  <h3>{p.title}</h3>
                  <span className="rsub">{p.subtitle}</span>
                  <span className="go"><Arrow s={22} /></span>
                  <div className="reveal-more">
                    <div>
                      <p>{p.desc}</p>
                      <div className="chips">{p.tech.map((t) => <span className="chip" key={t}>{t}</span>)}</div>
                    </div>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ───────── AWS ───────── */}
        <section id="aws" className="section">
          <Reveal><Eyebrow n="02">Leadership</Eyebrow></Reveal>
          <div className="aws">
            <div className="aws-glow" aria-hidden />
            <div className="aws-top">
              <span className="aws-badge"><b /> {aws.org}</span>
              <span className="aws-role">SBGL</span>
            </div>
            <SplitText
              as="h2"
              className="h2 aws-h"
              lines={["Leading as an", "*AWS Student Builder.*"]}
            />
            <div className="aws-grid">
              <Reveal>
                <p className="aws-lead">{aws.role}</p>
                <div className="chips">{aws.tags.map((t) => <span className="chip" key={t}>{t}</span>)}</div>
              </Reveal>
              <Reveal delay={0.1}>
                <ul className="checks">
                  {aws.points.map((p) => (
                    <li key={p}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg><span>{p}</span></li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ───────── OPEN SOURCE ───────── */}
        <section id="opensource" className="section">
          <Reveal><Eyebrow n="03">Open source</Eyebrow></Reveal>
          <div className="oss">
            <div>
              <SplitText as="h2" className="h2" lines={[openSource.program]} />
              <Reveal><p className="body wide">{openSource.line}</p></Reveal>
            </div>
            <div className="road">
              {openSource.roadmap.map((r, i) => (
                <Reveal key={r.text} delay={i * 0.08}>
                  <div className="step">
                    <span className="idx">{String(i + 1).padStart(2, "0")}</span>
                    <div><div className="cap">{r.when}</div><div className="stext">{r.text}</div></div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ───────── JOURNEY ───────── */}
        <section id="journey" className="section">
          <Reveal><Eyebrow n="04">Journey</Eyebrow></Reveal>
          <SplitText as="h2" className="h2" lines={["Communities, *credentials.*"]} />

          <div className="journey">
            <div>
              <Reveal><h4 className="col">Roles &amp; communities</h4></Reveal>
              {roles.map((r, i) => (
                <Reveal key={r.org} delay={i * 0.04}>
                  <div className="trow">
                    <div>
                      <h3>{r.org}</h3>
                      <p>{r.role}</p>
                    </div>
                    <span className="date">{r.date}</span>
                  </div>
                </Reveal>
              ))}
            </div>

            <div>
              <Reveal><h4 className="col">Education</h4></Reveal>
              {education.map((e) => (
                <Reveal key={e.school}>
                  <div className="trow">
                    <div><h3>{e.school}</h3><p>{e.detail}</p></div>
                    <span className="date">{e.date}</span>
                  </div>
                </Reveal>
              ))}
              <Reveal><h4 className="col gap">Certifications</h4></Reveal>
              {certifications.map((c, i) => (
                <Reveal key={c.title} delay={i * 0.03}>
                  <div className="trow">
                    <div><h3>{c.title}</h3><p>{c.issuer}</p></div>
                    <span className="date">{c.date}</span>
                  </div>
                </Reveal>
              ))}
              <Reveal>
                <p className="learning">Learning now: {learning.join(" · ")}</p>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ───────── CONTACT ───────── */}
        <section id="contact" className="section contact">
          <Reveal><Eyebrow n="05">Contact</Eyebrow></Reveal>
          <SplitText as="h2" className="mega" lines={["Let’s build", "something *together.*"]} />
          <Reveal delay={0.2}>
            <a className="mail" href={`mailto:${profile.email}`}>{profile.email} <Arrow s={28} /></a>
            <div className="socials">
              <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
              <a href={profile.leetcode} target="_blank" rel="noreferrer">LeetCode</a>
              <a href={profile.resume} download>Resume</a>
            </div>
          </Reveal>
        </section>
      </main>

      <footer>
        <span>© {new Date().getFullYear()} Sourav</span>
        <span>HPTU · B.Tech CSE</span>
      </footer>
    </>
  );
}
