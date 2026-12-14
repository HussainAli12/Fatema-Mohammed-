"use client";

import { useEffect, useState } from "react";

const units = ["Days", "Hours", "Minutes", "Seconds"] as const;

function remaining(target: number) {
  const diff = Math.max(0, target - Date.now());
  const days = Math.floor(diff / 86_400_000);
  const hours = Math.floor((diff % 86_400_000) / 3_600_000);
  const minutes = Math.floor((diff % 3_600_000) / 60_000);
  const seconds = Math.floor((diff % 60_000) / 1000);
  return [days, hours, minutes, seconds];
}

export function Countdown({ targetIso }: { targetIso: string }) {
  const target = new Date(targetIso).getTime();
  const [parts, setParts] = useState<number[] | null>(null);

  useEffect(() => {
    const tick = () => setParts(remaining(target));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [target]);

  const shown = parts ?? [0, 0, 0, 0];

  return (
    <div className="grid grid-cols-4 gap-2">
      {units.map((label, index) => (
        <div
          key={label}
          className="r r-tile rounded-xl border border-[#b19254]/30 bg-[#fbf7ef]/90 px-1 py-3 text-center shadow-[0_8px_18px_rgba(90,70,30,0.05)]"
        >
          <p className="font-serif text-[clamp(22px,7cqw,36px)] leading-none tabular-nums">
            <span key={shown[index]} className="tick inline-block">
              {String(shown[index]).padStart(2, "0")}
            </span>
          </p>
          <p className="font-label mt-2 text-[8px] tracking-[0.16em] uppercase text-[#6a5b38]">
            {label}
          </p>
        </div>
      ))}
    </div>
  );
}
