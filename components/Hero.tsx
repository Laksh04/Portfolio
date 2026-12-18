import { hero, site } from "@/lib/content";
import FitText from "./FitText";
import { Arrow } from "./ui";

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="wrap hero__inner">
        <p className="hero__eyebrow">
          {site.role}
          <span className="hero__sep" aria-hidden>
            ·
          </span>
          <span className="nw">{site.location}</span>
        </p>

        <h1 className="hero__name">
          <FitText>
            <span className="w">
              <span style={{ ["--i" as string]: 0 }}>Laksh</span>
            </span>{" "}
            <span className="w">
              <span style={{ ["--i" as string]: 1 }}>Shrivastava</span>
            </span>
          </FitText>
        </h1>

        <div className="hero__row">
          <p className="hero__bio">{hero.intro}</p>
          <div className="hero__ctas">
            <a className="btn btn--ink" href="#work">
              Selected work <Arrow dir="down" />
            </a>
            <a className="btn btn--line" href={site.resume} target="_blank" rel="noreferrer">
              Résumé <Arrow />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
