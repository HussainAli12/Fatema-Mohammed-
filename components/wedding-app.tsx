"use client";

import { useRef, useState } from "react";
import { invitation } from "@/lib/invitation";
import { Envelope } from "./envelope";
import { InvitationCard } from "./invitation-card";

export function WeddingApp() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const shouldPlay = useRef(false);
  const [phase, setPhase] = useState<"sealed" | "opening" | "open">("sealed");
  const [playing, setPlaying] = useState(false);

  function playSong() {
    const audio = audioRef.current;
    if (!audio) return;
    shouldPlay.current = true;
    audio.volume = 0.9;
    audio
      .play()
      .then(() => {
        if (!shouldPlay.current) {
          audio.pause();
          setPlaying(false);
          return;
        }
        setPlaying(true);
      })
      .catch(() => setPlaying(false));
  }

  function stopSong() {
    const audio = audioRef.current;
    shouldPlay.current = false;
    if (!audio) return;
    audio.pause();
    setPlaying(false);
  }

  function openInvite() {
    if (phase !== "sealed") return;
    playSong();
    setPhase("opening");
    window.setTimeout(() => setPhase("open"), 2700);
  }

  function toggleMusic() {
    const audio = audioRef.current;
    if (!audio) return;
    if (shouldPlay.current || !audio.paused) stopSong();
    else playSong();
  }

  return (
    <>
      <audio ref={audioRef} src={invitation.song} loop preload="auto" playsInline />
      {phase !== "open" ? <Envelope opening={phase === "opening"} onOpen={openInvite} /> : null}
      {phase === "open" ? (
        <InvitationCard playing={playing} onToggleMusic={toggleMusic} />
      ) : null}
    </>
  );
}
