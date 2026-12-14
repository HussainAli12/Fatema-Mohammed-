"use client";

import { invitation } from "@/lib/invitation";

/** Lowest point of the photographed flap, where the envelope opens. */
const TIP = "61.8%";
const FLAP = `polygon(0 0, 100% 0, 100% 34%, 50% ${TIP}, 0 34%)`;
const BODY = `polygon(0 34%, 50% ${TIP}, 100% 34%, 100% 100%, 0 100%)`;

const PHOTO = {
  backgroundImage: "url(/chameli-envelope.jpg)",
  backgroundSize: "cover",
  backgroundPosition: "center top",
} as const;

const SPARKS = [
  { x: -22, y: -34, d: 1.05, s: 1.1 },
  { x: 18, y: -40, d: 1.12, s: 1.5 },
  { x: -8, y: -48, d: 1.2, s: 0.9 },
  { x: 30, y: -28, d: 1.08, s: 1.3 },
  { x: -32, y: -18, d: 1.18, s: 1.2 },
  { x: 8, y: -52, d: 1.28, s: 0.8 },
  { x: -16, y: -26, d: 1.15, s: 1.4 },
  { x: 26, y: -46, d: 1.24, s: 1 },
];

const PETALS = [
  { x: -36, y: -20, d: 1.1, s: 2.2, blush: false },
  { x: 32, y: -30, d: 1.16, s: 2.6, blush: true },
  { x: -18, y: -44, d: 1.22, s: 1.8, blush: false },
  { x: 14, y: -36, d: 1.08, s: 2.1, blush: true },
  { x: 40, y: -14, d: 1.3, s: 1.7, blush: false },
  { x: -42, y: -8, d: 1.26, s: 2, blush: true },
];

const STREAKS = [
  "M50 76 C 20 64, 80 50, 40 34 S 70 12, 55 -4",
  "M50 76 C 85 66, 25 52, 68 36 S 30 14, 46 -6",
  "M50 76 C 40 56, 95 54, 80 30 S 92 10, 78 -8",
];

export function Envelope({
  opening,
  onOpen,
}: {
  opening: boolean;
  onOpen: () => void;
}) {
  return (
    <div className={`fixed inset-0 z-50 flex justify-center bg-[#e6dcc8] ${opening ? "envelope-leave" : ""}`}>
      <div
        className={`invite-sheet relative h-dvh overflow-hidden bg-[#f3ece0] shadow-[0_0_40px_rgba(90,70,30,0.18)] [perspective:1100px] ${opening ? "envelope-lift" : ""}`}
      >
        <div className="envelope-art" style={{ clipPath: FLAP }}>
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: "url(/chameli-paper.jpg)",
              backgroundSize: "100% 100%",
              filter: "brightness(.84) sepia(.18)",
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(60,42,15,.3), rgba(60,42,15,.06) 60%, rgba(60,42,15,.25))",
            }}
          />
          {opening ? <div className="inner-glow absolute inset-0" /> : null}
        </div>

        <div className="envelope-art" style={{ ...PHOTO, backgroundSize: "100% 100%", clipPath: BODY }} />

        <div
          className={`absolute inset-0 origin-top [transform-style:preserve-3d] ${opening ? "flap-open" : ""}`}
        >
          <div className="envelope-art">
            <div className="absolute inset-0" style={{ ...PHOTO, backgroundSize: "100% 100%", clipPath: FLAP }} />
            {opening ? <div className="flap-shine absolute inset-0" style={{ clipPath: FLAP }} /> : null}
            <button
              type="button"
              onClick={onOpen}
              disabled={opening}
              aria-label="Tap the seal to open"
              className={`absolute top-[61.8%] left-1/2 z-20 size-[20cqw] -mt-[10cqw] -ml-[10cqw] cursor-pointer rounded-full disabled:cursor-default ${opening ? "seal-pop" : "seal-idle"}`}
            >
              <WaxSeal />
            </button>
          </div>
        </div>

        <div
          className={`pointer-events-none absolute inset-x-0 top-[9%] z-20 text-center ${opening ? "names-away" : ""}`}
        >
          <p className="font-label text-[2.9cqw] tracking-[0.34em] text-[#6a5b38] uppercase">
            A special invitation awaits
          </p>
          <p className="font-pinyon mt-[3cqw] text-[10cqw] leading-none text-[#4f4020]">
            {invitation.bride} <span className="text-[#b19254]">&</span> {invitation.groom}
          </p>
        </div>

        {opening ? <OpenBloom /> : null}

        <button
          type="button"
          onClick={onOpen}
          disabled={opening}
          className={`font-serif absolute bottom-[max(1.35rem,env(safe-area-inset-bottom))] left-1/2 z-30 flex -translate-x-1/2 items-center gap-2 rounded-full bg-[#3c342c] px-[clamp(1rem,4cqw,1.4rem)] py-[clamp(0.7rem,2cqw,0.9rem)] text-[clamp(13px,3.4cqw,17px)] whitespace-nowrap text-[#f6efe2] shadow-[0_8px_18px_rgba(40,30,10,0.28)] transition active:scale-95 disabled:opacity-0 ${opening ? "pointer-events-none" : ""}`}
        >
          <svg viewBox="0 0 24 24" className="size-[18px]" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
            <path d="M9 11V5.5a1.5 1.5 0 0 1 3 0V11m0-1.5a1.5 1.5 0 0 1 3 0V11m0-.5a1.5 1.5 0 0 1 3 0v3.5a6 6 0 0 1-6 6h-.6a5 5 0 0 1-3.9-1.9L4.6 15a1.5 1.5 0 0 1 2.3-1.9L9 15" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Tap the seal to open
        </button>
      </div>
    </div>
  );
}

function OpenBloom() {
  return (
    <div className="pointer-events-none absolute inset-0 z-20" aria-hidden>
      <div className="light-burst absolute top-[42%] left-1/2 size-[60cqw] -mt-[30cqw] -ml-[30cqw] rounded-full" />
      <svg className="absolute inset-0 size-full" viewBox="0 0 100 177" preserveAspectRatio="none">
        {STREAKS.map((d, index) => (
          <path
            key={d}
            d={d}
            pathLength={1}
            fill="none"
            stroke={index === 1 ? "#fff3cf" : "#f5d989"}
            strokeWidth="0.7"
            strokeLinecap="round"
            className="gold-streak"
            style={{ animationDelay: `${1.05 + index * 0.12}s` }}
          />
        ))}
      </svg>
      {SPARKS.map((spark) => (
        <span
          key={`${spark.x}-${spark.y}`}
          className="spark absolute top-[42%] left-1/2 rounded-full bg-[#fff6d6]"
          style={{
            width: `${spark.s}cqw`,
            height: `${spark.s}cqw`,
            ["--spark-x" as string]: `${spark.x}cqw`,
            ["--spark-y" as string]: `${spark.y}cqw`,
            animationDelay: `${spark.d}s`,
          }}
        />
      ))}
      {PETALS.map((petal) => (
        <span
          key={`${petal.x}-${petal.y}`}
          className="petal absolute top-[42%] left-1/2 rounded-[60%_40%_60%_40%]"
          style={{
            width: `${petal.s}cqw`,
            height: `${petal.s * 1.35}cqw`,
            background: petal.blush
              ? "radial-gradient(circle at 30% 30%, #fde0e3, #f1a7b2)"
              : "radial-gradient(circle at 30% 30%, #ffffff, #efe6d2)",
            ["--spark-x" as string]: `${petal.x}cqw`,
            ["--spark-y" as string]: `${petal.y}cqw`,
            animationDelay: `${petal.d}s`,
          }}
        />
      ))}
    </div>
  );
}

function WaxSeal() {
  return (
    <svg viewBox="0 0 120 120" className="size-full drop-shadow-[0_10px_14px_rgba(70,40,8,0.45)]" aria-hidden>
      <defs>
        <radialGradient id="wax" cx="34%" cy="28%" r="72%">
          <stop offset="0%" stopColor="#fff1c4" />
          <stop offset="28%" stopColor="#f0c85a" />
          <stop offset="62%" stopColor="#d4a03a" />
          <stop offset="100%" stopColor="#8a5a12" />
        </radialGradient>
      </defs>
      <path d={scallopPath()} fill="url(#wax)" />
      <circle cx="60" cy="60" r="34" fill="none" stroke="#7a4e10" strokeOpacity="0.45" strokeWidth="1.4" />
      <ellipse cx="46" cy="44" rx="16" ry="9" fill="white" opacity="0.35" />
      <text
        x="72"
        y="74"
        textAnchor="middle"
        fill="#5c3a12"
        style={{ fontFamily: "var(--font-seal), serif", fontSize: "40px", fontWeight: 700 }}
      >
        {invitation.sealInitials[0]}
      </text>
      <text
        x="48"
        y="62"
        textAnchor="middle"
        fill="#6a4214"
        style={{ fontFamily: "var(--font-seal), serif", fontSize: "36px", fontWeight: 700 }}
      >
        {invitation.sealInitials[1]}
      </text>
    </svg>
  );
}

function scallopPath() {
  const cx = 60;
  const cy = 60;
  const points = 16;
  const outer = 56;
  const inner = 46;
  let d = "";
  for (let i = 0; i < points; i++) {
    const a0 = (i / points) * Math.PI * 2 - Math.PI / 2;
    const am = ((i + 0.5) / points) * Math.PI * 2 - Math.PI / 2;
    const a1 = ((i + 1) / points) * Math.PI * 2 - Math.PI / 2;
    const at = (angle: number, radius: number) =>
      `${(cx + Math.cos(angle) * radius).toFixed(2)} ${(cy + Math.sin(angle) * radius).toFixed(2)}`;
    d += i === 0 ? `M ${at(a0, inner)}` : "";
    d += ` Q ${at(am, outer)} ${at(a1, inner)}`;
  }
  return `${d} Z`;
}
