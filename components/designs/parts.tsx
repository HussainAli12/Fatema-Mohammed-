"use client";

import { useRef, useState } from "react";
import { invitation } from "@/lib/invitation";

export function MusicButton({ className }: { className: string }) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);

  function toggle() {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      audio.volume = 0.9;
      audio.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
    } else {
      audio.pause();
      setPlaying(false);
    }
  }

  return (
    <>
      <audio ref={audioRef} src={invitation.song} loop preload="none" playsInline />
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Pause music" : "Play music"}
        className={className}
      >
        {playing ? "Pause" : "Music"}
      </button>
    </>
  );
}

export function Credit({ className }: { className: string }) {
  return (
    <p className={className}>
      This card is designed and created by
      <span className="mt-1 block tracking-[0.22em] uppercase">Husaini IT Services</span>
    </p>
  );
}

export function CouplePhoto({ frame }: { frame: string }) {
  return (
    <div className={frame}>
      <img
        src="/couple.jpg"
        alt="Fatema and Mohammed"
        className="aspect-[4/5] w-full object-cover object-top"
      />
    </div>
  );
}
