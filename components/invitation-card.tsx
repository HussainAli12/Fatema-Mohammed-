"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { calendarHref, invitation, type Celebration } from "@/lib/invitation";
import { Countdown } from "./countdown";
import { Ornaments } from "./ornaments";
import { Reveal } from "./reveal";

/** The functions grouped by day, in the order they happen. */
const days = invitation.celebrations.reduce<{ key: string; events: Celebration[] }[]>(
  (groups, event) => {
    const key = `${event.weekday}-${event.day}`;
    const last = groups.at(-1);
    if (last?.key === key) last.events.push(event);
    else groups.push({ key, events: [event] });
    return groups;
  },
  [],
);

export function InvitationCard({
  playing,
  onToggleMusic,
}: {
  playing: boolean;
  onToggleMusic: () => void;
}) {
  const [showHint, setShowHint] = useState(true);
  const [photoOpen, setPhotoOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowHint(window.scrollY < 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!photoOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setPhotoOpen(false);
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [photoOpen]);

  return (
    <main className="card-arrive flex min-h-svh justify-center bg-[#efe6d4]">
      <div className="invite-sheet relative min-h-svh bg-[#f3ece0] shadow-[0_0_60px_rgba(90,70,30,0.12)]">
        {/* Zero-height sticky anchors, so the backdrop layers can follow the real
            screen height (iOS hides its toolbars on scroll) without moving the content. */}
        <div className="pointer-events-none sticky top-0 z-0 h-0">
          <div className="absolute inset-x-0 top-0 h-lvh">
            <img
              src="/chameli-paper.jpg"
              alt=""
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
        </div>
        <div className="pointer-events-none sticky top-0 z-30 h-0">
          <div className="absolute inset-x-0 top-0 h-dvh">
          <Petals />
          <Ornaments />
          {showHint ? (
            <button
              type="button"
              onClick={() => {
                setShowHint(false);
                window.scrollBy({ top: window.innerHeight * 0.72, behavior: "smooth" });
              }}
              className="hint-bob font-serif pointer-events-auto absolute bottom-[4.5%] left-1/2 z-30 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-[#3a3124]/90 px-5 py-2 text-[13px] whitespace-nowrap text-[#f6efe2] shadow-lg backdrop-blur-sm"
            >
              Scroll to see more <ChevronIcon />
            </button>
          ) : null}
          <button
            type="button"
            onClick={onToggleMusic}
            aria-label={playing ? "Pause music" : "Play music"}
            aria-pressed={playing}
            className="pointer-events-auto absolute right-4 bottom-[5.5%] z-30 grid size-11 place-items-center rounded-full bg-white/95 text-[#4f4020] shadow-[0_6px_16px_rgba(60,40,10,0.2)] transition active:scale-95"
          >
            {playing ? <span className="music-spin grid place-items-center"><NoteIcon /></span> : <PlayIcon />}
          </button>
          </div>
        </div>

        <div className="relative z-10 pb-[calc(48cqw+1.25rem)]">
          <Reveal className="relative flex min-h-svh flex-col items-center justify-center px-[12cqw] pt-[24cqw] pb-[44cqw] text-center">
            <p className="r font-arabic text-[4cqw] text-[#b19254]">{invitation.arabic}</p>
            <p className="r r-track font-label mt-[4cqw] text-[3.6cqw] tracking-[0.2em] text-[#4f4020]">THE</p>
            <p className="r r-ink font-script text-[15cqw] leading-none text-[#4f4020]">Wedding</p>
            <p className="r r-track font-label text-[3.6cqw] tracking-[0.2em] text-[#4f4020]">CELEBRATIONS</p>
            <Rule />
            <h1 className="mt-[3cqw] text-[#4f4020]">
              <span className="r r-track font-label block text-[8cqw] leading-tight font-normal tracking-[0.22em]">
                {invitation.bride.toUpperCase()}
              </span>
              <span className="r r-ink r-gold font-script block text-[8cqw] leading-tight text-[#b19254]">and</span>
              <span className="r r-track font-label block text-[8cqw] leading-tight font-normal tracking-[0.22em]">
                {invitation.groom.toUpperCase()}
              </span>
            </h1>
            <p className="r font-label mt-[3cqw] text-[2.8cqw] tracking-[0.18em] text-[#4f4020] uppercase">
              {invitation.coverDate}
            </p>
            <p className="r font-serif mt-[1.5cqw] text-[4cqw] text-[#4f4020] italic">{invitation.place}</p>
          </Reveal>

          <Reveal className="px-8 py-8 text-center">
            <p className="r font-label text-[12px] leading-relaxed tracking-[0.16em] uppercase">
              {invitation.blessing}
            </p>
            <p className="r font-serif mt-4 text-[18px] leading-relaxed text-[#6a5b38] italic">
              {invitation.dua}
            </p>
            <p className="r font-serif mx-auto mt-8 max-w-[28ch] text-[18px] leading-relaxed">
              {invitation.invite}
            </p>
            <p className="r r-ink font-script mt-6 text-[58px] leading-none">{invitation.bride}</p>
            {invitation.brideLine ? (
              <p className="r font-serif mt-1 text-[16px] text-[#6a5b38] italic">{invitation.brideLine}</p>
            ) : null}
            <p className="r r-ink r-gold font-script my-2 text-[30px] text-[#8a6840]">and</p>
            <p className="r r-ink font-script text-[58px] leading-none">{invitation.groom}</p>
            {invitation.groomLine ? (
              <p className="r font-serif mt-1 text-[16px] text-[#6a5b38] italic">{invitation.groomLine}</p>
            ) : null}
          </Reveal>

          <Reveal className="flex flex-col items-center px-8 py-8 text-center">
            <p className="r r-track font-label text-[12px] tracking-[0.32em]">SAVE THE DATE</p>
            <p className="r font-label mt-4 text-[13px] tracking-[0.42em]">
              {invitation.saveTheDate.weekday.toUpperCase()}
            </p>
            <p className="r r-zoom font-serif text-[clamp(72px,22cqw,112px)] leading-none">{invitation.saveTheDate.day}</p>
            <p className="r font-label text-[13px] tracking-[0.28em] uppercase">
              {invitation.saveTheDate.monthYear}
            </p>
            <p className="r font-serif mt-3 text-[18px] italic text-[#6a5b38]">{invitation.place}</p>
          </Reveal>

          <Reveal className="px-7 py-8 text-center">
            <p className="r r-track font-label text-[11px] tracking-[0.28em]">COUNTING DOWN</p>
            <h2 className="r font-label mt-1 text-[18px] tracking-[0.18em]">UNTIL WE SAY “I DO”</h2>
            <Rule />
            <Countdown targetIso={invitation.countdownTo} />
            <p className="r font-serif mt-4 text-[16px] italic text-[#6a5b38]">
              {invitation.countdownCaption}
            </p>
          </Reveal>

          <Reveal className="px-6 py-8 text-center" id="celebrations">
            <p className="r r-track font-label text-[11px] tracking-[0.28em]">THE CELEBRATIONS</p>
            <h2 className="r font-label mt-1 text-[22px] tracking-[0.22em]">AT A GLANCE</h2>
            <Rule />
            <div className="grid gap-10">
              {days.map((group, index) => {
                const first = group.events[0]!;
                return (
                  <div key={group.key}>
                    <p className="r r-track font-label text-[10px] tracking-[0.34em] text-[#8a6840] uppercase">
                      Day {index === 0 ? "One" : index === 1 ? "Two" : index + 1}
                    </p>
                    <p className="r r-zoom font-label mx-auto mt-2 w-fit rounded-full bg-[#e8dcc1] px-4 py-1.5 text-[11px] tracking-[0.12em] uppercase">
                      {first.weekday}, {first.day}
                      <sup className="text-[0.65em]">{first.suffix}</sup> {first.monthYear}
                    </p>
                    <div className="mt-4 grid gap-4">
                      {group.events.map((event, cardIndex) => (
                        <article
                          key={event.id}
                          className={`r ${cardIndex % 2 ? "r-right" : "r-left"} event-card rounded-[18px] border border-[#b19254]/40 bg-[#fbf7ef]/85 px-5 py-6 shadow-[0_10px_24px_rgba(90,70,30,0.06)]`}
                        >
                          <h3 className="font-script text-[42px] leading-tight text-balance">{event.title}</h3>
                          <p className="font-label mt-1 inline-flex items-center gap-1.5 text-[12px] tracking-[0.14em] uppercase">
                            <ClockIcon /> {event.time}
                          </p>
                          <p className="font-serif mt-2 text-[17px] text-[#6a5b38] italic">{event.venue}</p>
                          {event.note ? (
                            <p className="font-serif mt-2 text-[15px] font-medium text-[#b19254]">{event.note}</p>
                          ) : null}
                          <div className="mt-5 flex flex-wrap justify-center gap-2">
                            <a
                              href={event.mapsUrl}
                              target="_blank"
                              rel="noreferrer"
                              aria-label={`Directions to ${event.title}`}
                              className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-[#4f4020] px-4 py-2 text-[13px] text-[#f6efe2] transition hover:bg-[#3c3118] active:scale-95"
                            >
                              <PinIcon /> Directions
                            </a>
                            <a
                              href={calendarHref(event)}
                              target="_blank"
                              rel="noreferrer"
                              aria-label={`Add ${event.title} to your calendar`}
                              className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-[#b19254] bg-[#fbf7ef] px-4 py-2 text-[13px] transition hover:bg-[#f3e9d2] active:scale-95"
                            >
                              <CalIcon /> Save date
                            </a>
                          </div>
                        </article>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>

          <Reveal className="px-6 py-8 text-center">
            <p className="r r-track font-label text-[11px] tracking-[0.28em]">OUR MOMENTS</p>
            <h2 className="r font-label mt-1 text-[20px] tracking-[0.16em]">BEFORE THE BIG DAY</h2>
            <Rule />
            <div className="r r-drop">
            <button
              type="button"
              aria-label="View photo larger"
              onClick={() => setPhotoOpen(true)}
              className="polaroid mx-auto block w-[210px] -rotate-2 bg-[#fffdf8] px-2.5 pt-2.5 pb-3 shadow-[0_12px_24px_rgba(70,50,20,0.18)]"
            >
              <Image
                src="/couple.jpg"
                alt="Fatema and Mohammed"
                width={425}
                height={1024}
                unoptimized
                className="aspect-[4/5] w-full object-cover object-top"
              />
              <span className="font-script mt-2 block text-[24px] leading-none text-[#4f4020]">
                {invitation.displayName}
              </span>
            </button>
            </div>
          </Reveal>

          <Reveal className="px-8 py-8 text-center">
            <p className="r font-serif mx-auto max-w-[24ch] text-[20px] leading-relaxed italic">
              {invitation.closing}
            </p>
            <p className="r r-ink font-script mt-6 text-[42px] leading-none">
              {invitation.displayName}
            </p>
            <p className="r font-label mt-3 text-[13px] tracking-[0.28em]">{invitation.hashtag}</p>
            <p className="r r-track font-label mt-10 text-[11px] tracking-[0.28em]">BEST COMPLIMENTS</p>
            <p className="r r-ink font-script mt-3 text-[34px] leading-tight">{invitation.compliments}</p>
            <p className="r font-serif mt-8 text-[11px] leading-relaxed text-[#8a7a58]">
              This card is designed and created by
              <span className="font-label mt-1 block text-[10px] tracking-[0.18em] text-[#6a5b38] uppercase">
                Husaini IT Services
              </span>
            </p>
          </Reveal>
        </div>
      </div>

      {photoOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Photo of Fatema and Mohammed"
          onClick={() => setPhotoOpen(false)}
          className="lightbox-in fixed inset-0 z-50 grid place-items-center bg-[#1c160d]/85 p-5 backdrop-blur-sm"
        >
          <Image
            src="/couple.jpg"
            alt="Fatema and Mohammed"
            width={425}
            height={1024}
            unoptimized
            className="max-h-[82svh] w-auto max-w-full rounded-sm object-contain shadow-2xl"
          />
          <button
            type="button"
            autoFocus
            aria-label="Close photo"
            onClick={() => setPhotoOpen(false)}
            className="absolute top-[max(1rem,env(safe-area-inset-top))] right-4 grid size-11 place-items-center rounded-full bg-white/90 text-[#4f4020] shadow-lg"
          >
            <CloseIcon />
          </button>
        </div>
      ) : null}
    </main>
  );
}

function Rule() {
  return (
    <div className="r r-rule mx-auto my-5 flex w-[44%] items-center gap-2" aria-hidden>
      <span className="rule-line rule-line-l h-px flex-1 bg-[#b19254]" />
      <span className="rule-gem size-1.5 rotate-45 bg-[#b19254]" />
      <span className="rule-line rule-line-r h-px flex-1 bg-[#b19254]" />
    </div>
  );
}

const PETALS = [
  { left: 8, size: 9, duration: 17, delay: -2, blush: false },
  { left: 22, size: 7, duration: 21, delay: -11, blush: true },
  { left: 37, size: 10, duration: 19, delay: -6, blush: false },
  { left: 51, size: 6, duration: 23, delay: -15, blush: true },
  { left: 64, size: 8, duration: 18, delay: -9, blush: false },
  { left: 78, size: 7, duration: 22, delay: -4, blush: true },
  { left: 90, size: 9, duration: 20, delay: -13, blush: false },
];

/** A few jasmine petals drifting down behind the frame. */
function Petals() {
  return (
    <div className="petals absolute inset-0 overflow-hidden" aria-hidden>
      {PETALS.map((petal) => (
        <span
          key={petal.left}
          className="drift absolute -top-[4%] rounded-[60%_40%_60%_40%]"
          style={{
            left: `${petal.left}%`,
            width: petal.size,
            height: petal.size * 1.35,
            background: petal.blush
              ? "radial-gradient(circle at 30% 30%, #fde9ea, #eeb9c0)"
              : "radial-gradient(circle at 30% 30%, #ffffff, #eadfc6)",
            animationDuration: `${petal.duration}s`,
            animationDelay: `${petal.delay}s`,
          }}
        />
      ))}
    </div>
  );
}

function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Z" strokeLinejoin="round" />
      <circle cx="12" cy="10" r="2.3" />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-3.5 text-[#8a6840]" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" strokeLinecap="round" />
    </svg>
  );
}

function ChevronIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="m6 9 6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M6 6l12 12M18 6 6 18" strokeLinecap="round" />
    </svg>
  );
}

function CalIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M3 10h18M8 3v4M16 3v4" />
    </svg>
  );
}

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" aria-hidden>
      <path d="M9 7.5v9l8-4.5-8-4.5Z" />
    </svg>
  );
}

function NoteIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" aria-hidden>
      <path d="M9 17.5a2.5 2.5 0 1 1-2-2.45V6.8l10-2v8.15a2.5 2.5 0 1 1-2-2.45V7.2l-6 1.2v9.1Z" />
    </svg>
  );
}
