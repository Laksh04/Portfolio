import { site } from "@/lib/content";

export function Arrow({ dir = "ne" }: { dir?: "ne" | "down" | "up" | "right" }) {
  const d = {
    ne: "M7 17 17 7M8.5 7H17v8.5",
    down: "M12 4v16M5.5 13.5 12 20l6.5-6.5",
    up: "M12 20V4M5.5 10.5 12 4l6.5 6.5",
    right: "M4 12h16M13.5 5.5 20 12l-6.5 6.5",
  }[dir];
  return (
    <svg className={`arrow arrow--${dir}`} viewBox="0 0 24 24" width="1em" height="1em" aria-hidden>
      <path d={d} fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="square" />
    </svg>
  );
}

type IconName = "mail" | "linkedin" | "github" | "resume";

export function Icon({ name }: { name: IconName }) {
  if (name === "linkedin")
    return (
      <svg className="icon" viewBox="0 0 24 24" aria-hidden>
        <path
          fill="currentColor"
          d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z"
        />
      </svg>
    );
  if (name === "github")
    return (
      <svg className="icon" viewBox="0 0 24 24" aria-hidden>
        <path
          fill="currentColor"
          d="M12 .3a12 12 0 0 0-3.8 23.38c.6.12.83-.26.83-.57l-.02-2.04c-3.34.72-4.04-1.6-4.04-1.6-.55-1.4-1.34-1.77-1.34-1.77-1.08-.74.09-.73.09-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.8 1.3 3.49 1 .1-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.1-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.28-1.55 3.29-1.23 3.29-1.23.64 1.66.24 2.88.12 3.18a4.65 4.65 0 0 1 1.23 3.22c0 4.61-2.8 5.63-5.48 5.92.42.36.81 1.1.81 2.22l-.01 3.29c0 .31.2.69.82.57A12 12 0 0 0 12 .3"
        />
      </svg>
    );
  if (name === "mail")
    return (
      <svg className="icon" viewBox="0 0 24 24" aria-hidden>
        <path d="M3 5.5h18v13H3z" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
        <path d="m3.5 6.5 8.5 6.5 8.5-6.5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
      </svg>
    );
  return (
    <svg className="icon" viewBox="0 0 24 24" aria-hidden>
      <path d="M14 2.5H5.5v19h13V7z" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
      <path d="M13.5 2.5V7.5h5M8.5 12.5h7M8.5 16h7" fill="none" stroke="currentColor" strokeWidth="1.7" />
    </svg>
  );
}

/** The four ways to reach Laksh, as labelled icon buttons. No raw addresses on the page. */
export const contactLinks: { icon: IconName; label: string; href: string; external: boolean }[] = [
  { icon: "mail", label: "Email", href: `mailto:${site.email}`, external: false },
  { icon: "linkedin", label: "LinkedIn", href: site.linkedin, external: true },
  { icon: "github", label: "GitHub", href: site.github, external: true },
  { icon: "resume", label: "Résumé", href: site.resume, external: true },
];

export function SectionHead({ index, label, aside }: { index: string; label: string; aside?: React.ReactNode }) {
  return (
    <div className="shead wrap" data-reveal>
      <span className="shead__idx">({index})</span>
      <span className="shead__label">{label}</span>
      <span className="shead__rule" aria-hidden />
      {aside && <span className="shead__aside">{aside}</span>}
    </div>
  );
}
