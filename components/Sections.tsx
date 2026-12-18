import Image from "next/image";
import { about, experience, marquee, projects, site, toolkit, webtalker } from "@/lib/content";
import Clock from "./Clock";
import FitText from "./FitText";
import ProjectVisual from "./Visuals";
import { Arrow, Icon, SectionHead, contactLinks } from "./ui";

/* ---------------- Marquee ---------------- */

export function Marquee() {
  const row = (
    <div className="marquee__row" aria-hidden>
      {marquee.map((m) => (
        <span key={m}>
          {m}
          <svg viewBox="0 0 24 24" className="marquee__star">
            <path d="M12 0v24M0 12h24M3.5 3.5l17 17M20.5 3.5l-17 17" stroke="currentColor" strokeWidth="2.4" />
          </svg>
        </span>
      ))}
    </div>
  );
  return (
    <div className="marquee" role="presentation">
      <div className="marquee__track">
        {row}
        {row}
      </div>
    </div>
  );
}

/* ---------------- About ---------------- */

export function About() {
  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <SectionHead index="01" label="About" aside="Data · ML · GenAI" />
      <div className="wrap">
        <h2 id="about-title" className="sr-only">
          About
        </h2>
        <p className="about__statement" data-reveal>
          {about.statement.map((s, i) => (
            <span key={i} className={s.serif ? "serif" : s.muted ? "muted" : undefined}>
              {s.t}
            </span>
          ))}
        </p>

        <dl className="stats">
          {about.stats.map((s, i) => (
            <div key={s.label} className="stat" data-reveal style={{ ["--d" as string]: i }}>
              <dt>{s.label}</dt>
              <dd>
                {s.value}
                {s.unit && <small>{s.unit}</small>}
              </dd>
            </div>
          ))}
        </dl>

        <div className="principles">
          <h3 className="eyebrow" data-reveal>
            Principles I build by
          </h3>
          <ol>
            {about.principles.map((p, i) => (
              <li key={p.title} data-reveal style={{ ["--d" as string]: i }}>
                <span className="principles__n">0{i + 1}</span>
                <h4>{p.title}</h4>
                <p>{p.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Work ---------------- */

export function Work() {
  return (
    <section id="work" className="section work" aria-labelledby="work-title">
      <SectionHead index="02" label="Selected work" aside="2024 — 2026" />
      <div className="wrap work__intro">
        <h2 id="work-title" className="display" data-reveal>
          Selected <em>work</em>
          <sup>{String(projects.length + 1).padStart(2, "0")}</sup>
        </h2>
        <p className="work__note" data-reveal>
          Client work is under NDA. The visuals are illustrative recreations, and no production data is shown.
        </p>
      </div>

      <div className="projects">
        {projects.map((p) => (
          <article key={p.id} id={p.id} className="proj wrap" aria-labelledby={`${p.id}-title`}>
            <header className="proj__bar" data-reveal>
              <span className="proj__idx">{p.index}</span>
              <span>{p.discipline}</span>
              <span className="proj__client">{p.client}</span>
              <span className="proj__year">{p.year}</span>
            </header>

            <div className="proj__grid">
              <div className="proj__text" data-reveal>
                <h3 id={`${p.id}-title`} className="proj__title">
                  {p.title}
                </h3>
                <p className="proj__sub">{p.subtitle}</p>
                <p className="proj__summary">{p.summary}</p>

                <ul className="proj__built">
                  {p.built.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>

                {p.metrics && (
                  <dl className="proj__metrics">
                    {p.metrics.map((m) => (
                      <div key={m.label}>
                        <dd>{m.value}</dd>
                        <dt>{m.label}</dt>
                      </div>
                    ))}
                  </dl>
                )}

                <ul className="chips" aria-label="Stack">
                  {p.stack.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </div>

              <figure
                className={`proj__visual canvas canvas--${p.visual}`}
                data-reveal
                role="img"
                aria-label={`Illustrative interface for ${p.title}: ${p.subtitle}`}
              >
                <ProjectVisual kind={p.visual} />
              </figure>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

/* ---------------- WebTalker (finale of the work section) ---------------- */

export function WebTalker() {
  return (
    <section id="webtalker" className="wt" aria-labelledby="wt-title">
      <div className="wrap">
        <header className="wt__bar" data-reveal>
          <span className="proj__idx">{webtalker.index}</span>
          <span>{webtalker.kind}</span>
          <span className="hide-sm">Llama 3.3 · RAG</span>
          <a href={webtalker.demo} target="_blank" rel="noreferrer">
            Live <span className="live-dot" aria-hidden />
          </a>
        </header>

        <div className="wt__head">
          <h3 id="wt-title" className="wt__title" data-reveal>
            {webtalker.title}
          </h3>
          <div className="wt__lead" data-reveal>
            <p className="wt__tag">{webtalker.tagline}</p>
            <p>{webtalker.summary}</p>
            <div className="wt__ctas">
              <a className="btn btn--accent" href={webtalker.demo} target="_blank" rel="noreferrer">
                Try the live demo <Arrow />
              </a>
              <a className="btn btn--ghost" href={webtalker.source} target="_blank" rel="noreferrer">
                Source code <Arrow />
              </a>
            </div>
          </div>
        </div>

        <figure className="wt__shot" data-reveal>
          <div className="browser">
            <div className="browser__bar">
              <span className="win__dots" aria-hidden>
                <i />
                <i />
                <i />
              </span>
              <span className="browser__url">
                <svg viewBox="0 0 24 24" aria-hidden>
                  <path d="M7 11V8a5 5 0 0 1 10 0v3M5 11h14v10H5z" fill="none" stroke="currentColor" strokeWidth="2" />
                </svg>
                webtalker.streamlit.app
              </span>
              <span className="browser__sp" />
            </div>
            <Image
              src={webtalker.image}
              alt="WebTalker in use: the Streamlit app answering a question about a website from its own content"
              width={3119}
              height={1548}
              sizes="(max-width: 900px) 100vw, 1400px"
              quality={90}
            />
          </div>
        </figure>

        <ol className="flow" data-reveal aria-label="How WebTalker works">
          {webtalker.flow.map((f, i) => (
            <li key={f} style={{ ["--d" as string]: i }}>
              <span className="flow__n">{String(i + 1).padStart(2, "0")}</span>
              <span className="flow__t">{f}</span>
            </li>
          ))}
          <span className="flow__pulse" aria-hidden />
        </ol>

        <div className="wt__points">
          {webtalker.points.map((p, i) => (
            <div key={p.label} data-reveal style={{ ["--d" as string]: i }}>
              <h4>{p.label}</h4>
              <p>{p.body}</p>
            </div>
          ))}
        </div>

        <ul className="chips chips--night" aria-label="Stack">
          {webtalker.stack.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------------- Experience ---------------- */

export function Experience() {
  return (
    <section id="experience" className="section" aria-labelledby="xp-title">
      <SectionHead index="03" label="Experience" aside="1.5+ years in production" />
      <div className="wrap">
        <h2 id="xp-title" className="display" data-reveal>
          Where I’ve <em>shipped</em>
        </h2>
        <ol className="xp">
          {experience.map((x) => (
            <li key={x.period} className="xp__row" data-reveal>
              <span className="xp__period">{x.period}</span>
              <div className="xp__who">
                <h3>{x.role}</h3>
                <p>
                  {x.org} <span>· {x.place}</span>
                </p>
                <p className="xp__clients">{x.clients}</p>
              </div>
              {x.points.length > 0 ? (
                <ul className="xp__pts">
                  {x.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              ) : (
                <span />
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------------- Toolkit ---------------- */

export function Toolkit() {
  const total = toolkit.reduce((n, g) => n + g.items.length, 0);
  return (
    <section id="toolkit" className="section toolkit" aria-labelledby="tk-title">
      <SectionHead index="04" label="Toolkit" aside={`${total} tools · ${toolkit.length} areas`} />
      <div className="wrap">
        <h2 id="tk-title" className="display" data-reveal>
          The <em>toolkit</em>
        </h2>
        <div className="tk">
          {toolkit.map((g, i) => (
            <div key={g.group} className="tk__group" data-reveal style={{ ["--d" as string]: i % 4 }}>
              <h3>
                {g.group}
                <span>{String(g.items.length).padStart(2, "0")}</span>
              </h3>
              <ul>
                {g.items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Contact + Footer ---------------- */

export function Contact() {
  const year = new Date().getFullYear();
  return (
    <>
      <section id="contact" className="contact" aria-labelledby="contact-title">
        <div className="wrap">
          <div className="contact__bar">
            <span>(05)</span>
            <span>Contact</span>
            <span className="hide-sm">
              {site.location} · <Clock />
            </span>
          </div>

          <p className="contact__kicker" data-reveal>
            Got data that should be <em>doing more?</em>
          </p>

          <h2 id="contact-title" className="sr-only">
            Contact
          </h2>
          <a className="contact__big" href={`mailto:${site.email}`} aria-label="Email Laksh">
            <FitText className="contact__fit">
              Let’s talk
              <Arrow />
            </FitText>
          </a>

          <ul className="links" aria-label="Contact links">
            {contactLinks.map((l, i) => (
              <li key={l.label}>
                <a
                  className={`link-btn${i === 0 ? " link-btn--solid" : ""}`}
                  href={l.href}
                  {...(l.external ? { target: "_blank", rel: "noreferrer" } : {})}
                >
                  <Icon name={l.icon} />
                  <span>{l.label}</span>
                  <Arrow />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <footer className="foot">
        <div className="wrap foot__in">
          <span>
            © {year} {site.name}
          </span>
          <a href="#top">
            Back to top <Arrow dir="up" />
          </a>
        </div>
      </footer>
    </>
  );
}
