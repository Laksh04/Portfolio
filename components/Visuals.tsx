/**
 * Illustrative recreations of client work. Client data is confidential, so every
 * figure and label here is a stand-in. Everything is sized in `em` against a stage
 * whose font-size is set in container-query units, so each visual scales like an image.
 */

import type { Project } from "@/lib/content";

/* ---------- shared bits ---------- */

function WinBar({ title, tag }: { title: string; tag?: string }) {
  return (
    <div className="win__bar">
      <span className="win__dots" aria-hidden>
        <i />
        <i />
        <i />
      </span>
      <span className="win__title">{title}</span>
      {tag && <b className="win__tag">{tag}</b>}
    </div>
  );
}

/* ---------- 01 · MetaBot ---------- */

function MetaBot() {
  return (
    <div className="stage stage--metabot">
      <div className="win">
        <WinBar title="MetaBot · Sales analytics" tag="Grounded in Power BI" />
        <div className="chat">
          <div className="msg msg--user">Why did North zone miss target in October?</div>

          <ol className="steps">
            <li style={{ ["--d" as string]: 0 }}>
              <span className="ck" /> Intent <b>variance vs target</b>
            </li>
            <li style={{ ["--d" as string]: 1 }}>
              <span className="ck" /> Entities <b>Zone = North · Month = Oct</b>
            </li>
            <li style={{ ["--d" as string]: 2 }}>
              <span className="ck" /> DAX <b>generated · validated</b>
            </li>
          </ol>

          <pre className="dax" aria-hidden>
            <code>
              <span className="k">EVALUATE</span>
              {"\n"}
              <span className="k">SUMMARIZECOLUMNS</span> (
              {"\n  "}Geo[Zone], &apos;Calendar&apos;[Month],
              {"\n  "}
              <span className="s">&quot;Sales&quot;</span>, <span className="m">[Net Sales]</span>,
              {"\n  "}
              <span className="s">&quot;Gap&quot;</span>, <span className="m">[Net Sales]</span> -{" "}
              <span className="m">[Target]</span>
              {"\n"})
            </code>
          </pre>

          <div className="msg msg--bot">
            <p>
              North closed <strong>6.4% below target</strong>. Two drivers explain most of the gap:
            </p>
            <div className="dbars">
              <div>
                <span>Modern trade</span>
                <i style={{ ["--w" as string]: "64%" }} />
                <b>−3.9 pts</b>
              </div>
              <div>
                <span>Distributor stock-outs</span>
                <i style={{ ["--w" as string]: "40%" }} />
                <b>−2.5 pts</b>
              </div>
            </div>
          </div>

          <div className="suggest" aria-hidden>
            <span>Break down by distributor</span>
            <span>Compare with September</span>
            <span>Top 10 SKUs</span>
          </div>
        </div>
        <div className="win__input">
          <span>Ask about sales, targets, SKUs…</span>
          <i aria-hidden>↑</i>
        </div>
      </div>
    </div>
  );
}

/* ---------- 02 · Forecast ---------- */

function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const FC = (() => {
  const rand = mulberry32(11);
  const H = 64; // history days
  const F = 30; // forecast horizon
  const N = H + F;
  const level = (t: number) => 100 + 0.22 * t + 11 * Math.sin((2 * Math.PI * t) / 7) + 6 * Math.sin((2 * Math.PI * t) / 30);
  const x = (t: number) => 24 + (t * 552) / (N - 1);
  const y = (v: number) => 258 - ((v - 74) * 226) / 100;
  const p = (pts: [number, number][]) => pts.map(([a, b], i) => `${i ? "L" : "M"}${a.toFixed(1)} ${b.toFixed(1)}`).join(" ");

  const actual: [number, number][] = [];
  for (let t = 0; t < H; t++) {
    const promo = t >= 39 && t <= 42 ? 20 - Math.abs(t - 40.5) * 6 : 0;
    actual.push([x(t), y(level(t) + (rand() - 0.5) * 14 + promo)]);
  }
  const p50: [number, number][] = [actual[H - 1]];
  const up: [number, number][] = [];
  const lo: [number, number][] = [];
  for (let t = H; t < N; t++) {
    const h = t - H + 1;
    const v = level(t);
    const w = 4 + 0.78 * h;
    p50.push([x(t), y(v)]);
    up.push([x(t), y(v + w * 1.15)]);
    lo.push([x(t), y(v - w * 0.9)]);
  }
  const band = `${p([actual[H - 1], ...up])} ${lo
    .reverse()
    .map(([a, b]) => `L${a.toFixed(1)} ${b.toFixed(1)}`)
    .join(" ")} Z`;

  return { actual: p(actual), p50: p(p50), band, today: x(H - 1), end: x(N - 1), last: actual[H - 1] };
})();

function Forecast() {
  return (
    <div className="stage stage--forecast">
      <div className="win">
        <WinBar title="Demand forecast · SKU 0412 · All India" tag="Quantile model" />
        <div className="fc">
          <div className="fc__top">
            <div className="seg" aria-hidden>
              <span>7D</span>
              <span>14D</span>
              <span className="on">30D</span>
            </div>
            <div className="legend">
              <span>
                <i className="l-act" /> Actual
              </span>
              <span>
                <i className="l-p50" /> P50
              </span>
              <span>
                <i className="l-band" /> P10 – P90
              </span>
            </div>
          </div>

          <svg className="fc__chart" viewBox="0 0 600 300" aria-hidden>
            {[48, 102, 156, 210].map((gy) => (
              <line key={gy} x1="24" x2="576" y1={gy} y2={gy} className="grid" />
            ))}
            <line x1="24" x2="576" y1="258" y2="258" className="axis" />
            <rect x={FC.today} y="22" width={FC.end - FC.today} height="236" className="future" />
            <path d={FC.band} className="band" />
            <path d={FC.actual} className="act" pathLength={1} />
            <path d={FC.p50} className="p50" pathLength={1} />
            <line x1={FC.today} x2={FC.today} y1="22" y2="258" className="today" />
            <circle cx={FC.last[0]} cy={FC.last[1]} r="4.5" className="dot" />
            <text x={FC.today + 6} y="34" className="lbl lbl--today">
              TODAY
            </text>
            <text x="24" y="284" className="lbl">
              −60d
            </text>
            <text x={(24 + FC.today) / 2} y="284" className="lbl" textAnchor="middle">
              −30d
            </text>
            <text x={FC.today} y="284" className="lbl" textAnchor="middle">
              0
            </text>
            <text x="576" y="284" className="lbl" textAnchor="end">
              +30d
            </text>
          </svg>

          <div className="fc__foot">
            <div className="kv">
              <span>Model</span>
              <b>LightGBM · quantile</b>
            </div>
            <div className="kv">
              <span>Validation</span>
              <b>Rolling-origin backtest</b>
            </div>
            <div className="kv kv--drivers">
              <span>Top drivers · SHAP</span>
              <ul>
                {[
                  ["Promotion", 92],
                  ["Price", 71],
                  ["Festive calendar", 55],
                  ["Rainfall", 34],
                ].map(([k, w], i) => (
                  <li key={k} style={{ ["--w" as string]: `${w}%`, ["--d" as string]: i }}>
                    <span>{k}</span>
                    <i />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- 03 · Shelf compliance ---------- */

type Item = { w: number; h: number; c: number; kind?: "bottle" | "box"; tag?: string; flag?: "miss" | "wrong" };

const SHELVES: { base: number; items: Item[] }[] = [
  {
    base: 118,
    items: [
      { w: 40, h: 84, c: 0, kind: "bottle", tag: "0.96" },
      { w: 40, h: 84, c: 0, kind: "bottle" },
      { w: 40, h: 84, c: 0, kind: "bottle" },
      { w: 50, h: 70, c: 1, tag: "0.94" },
      { w: 50, h: 70, c: 1 },
      { w: 44, h: 78, c: 2, kind: "bottle" },
      { w: 44, h: 78, c: 2, kind: "bottle", tag: "0.91" },
      { w: 44, h: 78, c: 2, kind: "bottle" },
    ],
  },
  {
    base: 238,
    items: [
      { w: 56, h: 64, c: 3, tag: "0.97" },
      { w: 56, h: 64, c: 3 },
      { w: 52, h: 64, c: 3, flag: "miss" },
      { w: 46, h: 76, c: 4, kind: "bottle" },
      { w: 46, h: 76, c: 4, kind: "bottle", tag: "0.93" },
      { w: 46, h: 76, c: 4, kind: "bottle" },
      { w: 50, h: 60, c: 5 },
    ],
  },
  {
    base: 358,
    items: [
      { w: 62, h: 78, c: 6 },
      { w: 62, h: 78, c: 6, tag: "0.95" },
      { w: 48, h: 70, c: 1, flag: "wrong" },
      { w: 62, h: 78, c: 6 },
      { w: 54, h: 70, c: 5, tag: "0.92" },
      { w: 54, h: 70, c: 5 },
    ],
  },
];

const SHELF_COLORS = ["#9A3F2A", "#C4943E", "#66713F", "#D8CCB2", "#7D4A31", "#41564A", "#B0603F"];

function Shelf() {
  return (
    <div className="stage stage--shelf">
      <div className="shelf">
        <div className="shelf__photo">
          <svg viewBox="0 0 400 380" aria-hidden preserveAspectRatio="xMidYMid slice">
            <defs>
              <linearGradient id="shelf-light" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0" stopColor="#3A342D" />
                <stop offset="1" stopColor="#221F1B" />
              </linearGradient>
              <linearGradient id="scan" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0" stopColor="#FF5B1F" stopOpacity="0" />
                <stop offset="1" stopColor="#FF5B1F" stopOpacity=".55" />
              </linearGradient>
            </defs>
            <rect width="400" height="380" fill="url(#shelf-light)" />
            {SHELVES.map((s, si) => {
              let cx = 14;
              return (
                <g key={si}>
                  {s.items.map((it, ii) => {
                    const x = cx;
                    cx += it.w + 5;
                    const top = s.base - it.h;
                    const fill = SHELF_COLORS[it.c];
                    if (it.flag === "miss") {
                      return (
                        <g key={ii} className="det det--miss" style={{ ["--d" as string]: si * 3 + ii }}>
                          <rect x={x} y={top} width={it.w} height={it.h} rx="3" />
                          <text x={x + it.w / 2} y={top + it.h / 2 + 3} textAnchor="middle">
                            EMPTY
                          </text>
                        </g>
                      );
                    }
                    const neck = it.kind === "bottle" ? 16 : 0;
                    return (
                      <g key={ii}>
                        {neck > 0 && <rect x={x + it.w * 0.32} y={top} width={it.w * 0.36} height={neck + 2} rx="2" fill={fill} />}
                        <rect x={x} y={top + neck} width={it.w} height={it.h - neck} rx="4" fill={fill} />
                        <rect x={x} y={top + neck + (it.h - neck) * 0.34} width={it.w} height={(it.h - neck) * 0.28} fill="#fff" opacity=".16" />
                        <rect x={x + 4} y={top + neck + 4} width="3" height={(it.h - neck) * 0.5} fill="#fff" opacity=".12" rx="1.5" />
                        {it.tag && (
                          <g className="det" style={{ ["--d" as string]: si * 3 + ii }}>
                            <rect x={x - 2} y={top - 2} width={it.w + 4} height={it.h + 4} rx="4" className="det__box" />
                            <rect x={x - 2} y={top - 14} width="30" height="12" className="det__tag" />
                            <text x={x + 1} y={top - 5}>
                              {it.tag}
                            </text>
                          </g>
                        )}
                        {it.flag === "wrong" && (
                          <g className="det det--wrong" style={{ ["--d" as string]: si * 3 + ii }}>
                            <rect x={x - 2} y={top - 2} width={it.w + 4} height={it.h + 4} rx="4" />
                            <text x={x + it.w / 2} y={top - 6} textAnchor="middle">
                              MISPLACED
                            </text>
                          </g>
                        )}
                      </g>
                    );
                  })}
                  <rect x="0" y={s.base} width="400" height="12" fill="#5E4F40" />
                  <rect x="0" y={s.base} width="400" height="2" fill="#7D6B57" />
                </g>
              );
            })}
            <rect className="scan" x="0" y="-60" width="400" height="60" fill="url(#scan)" />
          </svg>
          <span className="shelf__file">IMG_2231.jpg · Outlet 0187</span>
        </div>

        <div className="shelf__panel">
          <span className="eyebrow">Compliance score</span>
          <div className="ring">
            <svg viewBox="0 0 80 80" aria-hidden>
              <circle cx="40" cy="40" r="32" className="ring__bg" />
              <circle cx="40" cy="40" r="32" className="ring__fg" pathLength={100} />
            </svg>
            <b>
              82<small>/100</small>
            </b>
          </div>
          <ul className="checks">
            <li className="ok">Planogram order</li>
            <li className="ok">Share of shelf</li>
            <li className="ok">Price tag OCR</li>
            <li className="bad">Empty facing · 1</li>
            <li className="bad">Misplaced SKU · 1</li>
          </ul>
          <div className="sos">
            <span className="eyebrow">Share of shelf</span>
            <div className="sos__bar" aria-hidden>
              <i style={{ ["--w" as string]: "46%" }} />
              <i style={{ ["--w" as string]: "31%" }} />
              <i style={{ ["--w" as string]: "23%" }} />
            </div>
            <div className="sos__leg">
              <span>
                <i /> Brand 46%
              </span>
              <span>
                <i /> Others 54%
              </span>
            </div>
          </div>
          <div className="pipe">
            <span>OpenCV</span>
            <span>CLIP</span>
            <span>OCR</span>
            <span>SKU match</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- 04 · Pipeline ---------- */

type Node = { id: string; x: number; y: number; w: number; h: number; t: string; s: string; kind?: "src" | "core" | "out" };

const NODES: Node[] = [
  { id: "sap", x: 16, y: 64, w: 128, h: 54, t: "SAP HANA", s: "FBL3H · MM60", kind: "src" },
  { id: "bizom", x: 16, y: 178, w: 128, h: 54, t: "Bizom CRM", s: "orders · visits", kind: "src" },
  { id: "veh", x: 16, y: 292, w: 128, h: 54, t: "Vehiculum", s: "ERP feed", kind: "src" },
  { id: "etl", x: 186, y: 112, w: 124, h: 54, t: "Extract", s: "Python · SAP GUI", kind: "core" },
  { id: "kafka", x: 186, y: 246, w: 124, h: 54, t: "Kafka", s: "event streams", kind: "core" },
  { id: "wh", x: 346, y: 140, w: 112, h: 132, t: "Warehouse", s: "Azure SQL", kind: "core" },
  { id: "pbi", x: 496, y: 64, w: 128, h: 54, t: "Power BI", s: "dashboards", kind: "out" },
  { id: "xls", x: 496, y: 178, w: 128, h: 54, t: "Excel", s: "auto-distribution", kind: "out" },
  { id: "l34", x: 496, y: 292, w: 128, h: 54, t: "L34", s: "stock movement", kind: "out" },
];

const EDGES: [string, string][] = [
  ["sap", "etl"],
  ["bizom", "etl"],
  ["veh", "kafka"],
  ["etl", "wh"],
  ["kafka", "wh"],
  ["wh", "pbi"],
  ["wh", "xls"],
  ["wh", "l34"],
];

function edgePath(a: Node, b: Node) {
  const x1 = a.x + a.w;
  const y1 = a.y + a.h / 2;
  const x2 = b.x;
  const y2 = b.y + b.h / 2;
  const mx = (x1 + x2) / 2;
  return `M${x1} ${y1} C${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2}`;
}

function Pipeline() {
  const byId = Object.fromEntries(NODES.map((n) => [n.id, n]));
  return (
    <div className="stage stage--pipeline">
      <div className="win">
        <WinBar title="Multi-ERP platform · DAG overview" tag="Scheduled" />
        <div className="pl">
          <svg viewBox="0 0 640 410" aria-hidden>
            <rect x="170" y="40" width="156" height="330" rx="14" className="pl__airflow" />
            <text x="184" y="62" className="pl__label">
              AIRFLOW · DAGs
            </text>
            <text x="16" y="40" className="pl__label">
              SOURCES
            </text>
            <text x="496" y="40" className="pl__label">
              CONSUMERS
            </text>

            {EDGES.map(([a, b], i) => (
              <g key={i}>
                <path d={edgePath(byId[a], byId[b])} className="pl__edge" />
                <path d={edgePath(byId[a], byId[b])} className="pl__flow" style={{ ["--d" as string]: i }} />
              </g>
            ))}

            {NODES.map((n) => (
              <g key={n.id} className={`pl__node pl__node--${n.kind}`}>
                <rect x={n.x} y={n.y} width={n.w} height={n.h} rx="10" />
                <text x={n.x + 12} y={n.id === "wh" ? n.y + 26 : n.y + 23} className="pl__t">
                  {n.t}
                </text>
                <text x={n.x + 12} y={n.id === "wh" ? n.y + 42 : n.y + 40} className="pl__s">
                  {n.s}
                </text>
                {n.id === "wh" && (
                  <g className="pl__chips">
                    {["delta loads", "audit trail", "validation"].map((c, i) => (
                      <g key={c}>
                        <rect x={n.x + 10} y={n.y + 58 + i * 22} width={n.w - 20} height="16" rx="8" />
                        <text x={n.x + 18} y={n.y + 69.5 + i * 22}>
                          {c}
                        </text>
                      </g>
                    ))}
                  </g>
                )}
              </g>
            ))}
          </svg>
          <div className="pl__foot">
            <span className="eyebrow">Data latency</span>
            <span className="pl__lat">
              <s>Days</s>
              <i aria-hidden>→</i>
              <b>Hours</b>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- 05 · Portal ---------- */

const BOARD = [
  {
    name: "To do",
    cards: [
      { t: "Holiday calendar 2027", tag: "HR" },
      { t: "Reimbursement approvals", tag: "Finance" },
      { t: "Policy docs v2", tag: "HR" },
    ],
  },
  {
    name: "In progress",
    cards: [
      { t: "Payslip PDF template", tag: "Payroll" },
      { t: "RBAC for documents", tag: "Platform" },
    ],
  },
  {
    name: "Done",
    cards: [
      { t: "Leave summary emails", tag: "HR" },
      { t: "Daily MongoDB backups", tag: "Infra" },
      { t: "Caddy HTTPS", tag: "Infra" },
    ],
  },
];

function Portal() {
  return (
    <div className="stage stage--portal">
      <div className="win">
        <WinBar title="Symnax Portal · Scrum board" />
        <div className="portal">
          <aside className="portal__side">
            <b className="portal__logo">
              <i /> Portal
            </b>
            <ul>
              {["Dashboard", "Scrum board", "Leave", "Reimbursements", "Payroll", "Payslips", "Documents", "Policies", "Users"].map(
                (x) => (
                  <li key={x} className={x === "Scrum board" ? "on" : undefined}>
                    {x}
                  </li>
                ),
              )}
            </ul>
            <span className="portal__role">Role · Admin</span>
          </aside>
          <div className="portal__main">
            <div className="portal__head">
              <div>
                <b>Sprint 14</b>
                <span>8 tasks · 3 people</span>
              </div>
              <span className="avatars" aria-hidden>
                <i>LS</i>
                <i>AK</i>
                <i>RM</i>
              </span>
            </div>
            <div className="cols">
              {BOARD.map((col, ci) => (
                <div className="col" key={col.name}>
                  <h5>
                    {col.name} <span>{col.cards.length}</span>
                  </h5>
                  {col.cards.map((c, i) => (
                    <div className={`card${ci === 2 ? " card--done" : ""}`} key={c.t} style={{ ["--d" as string]: ci * 3 + i }}>
                      <em>{c.tag}</em>
                      <p>{c.t}</p>
                      <span className="card__line" />
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="toast">
          <span className="ck" /> Payroll run · November · completed
        </div>
      </div>
    </div>
  );
}

/* ---------- switch ---------- */

export default function ProjectVisual({ kind }: { kind: Project["visual"] }) {
  switch (kind) {
    case "metabot":
      return <MetaBot />;
    case "forecast":
      return <Forecast />;
    case "shelf":
      return <Shelf />;
    case "pipeline":
      return <Pipeline />;
    case "portal":
      return <Portal />;
  }
}
