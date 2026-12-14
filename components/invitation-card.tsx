"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { calendarHref, invitation } from "@/lib/invitation";
import { Countdown } from "./countdown";
import { Ornaments } from "./ornaments";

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

  return (
    <main className="card-arrive flex min-h-svh justify-center bg-[#efe6d4]">
      <div className="invite-sheet relative min-h-svh bg-[#f3ece0] shadow-[0_0_60px_rgba(90,70,30,0.12)]">
        <div className="pointer-events-none sticky top-0 z-0 h-svh">
          <img
            src="/chameli-paper.jpg"
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
          />
        </div>
        <div className="pointer-events-none sticky top-0 z-30 -mt-[100svh] h-svh">
          <Ornaments />
          {showHint ? (
            <button
              type="button"
              onClick={() => {
                setShowHint(false);
                window.scrollBy({ top: window.innerHeight * 0.72, behavior: "smooth" });
              }}
              className="font-serif pointer-events-auto absolute bottom-[4.5%] left-1/2 z-30 -translate-x-1/2 rounded-full bg-[#3a3124]/90 px-5 py-2 text-[13px] text-[#f6efe2] shadow-lg"
            >
              Scroll to see more <span aria-hidden>⌄</span>
            </button>
          ) : null}
          <button
            type="button"
            onClick={onToggleMusic}
            aria-label={playing ? "Pause music" : "Play music"}
            className="pointer-events-auto absolute right-4 bottom-[5.5%] z-30 grid size-11 place-items-center rounded-full bg-white text-[#4f4020] shadow-[0_6px_16px_rgba(60,40,10,0.2)]"
          >
            {playing ? <NoteIcon /> : <PlayIcon />}
          </button>
        </div>

        <div className="relative z-10 -mt-[100svh] pb-[calc(48cqw+1.25rem)]">
          <section className="relative flex min-h-svh flex-col items-center justify-center px-[12cqw] pt-[24cqw] pb-[44cqw] text-center">
            <p className="font-arabic text-[4cqw] text-[#b19254]">{invitation.arabic}</p>
            <p className="font-label mt-[4cqw] text-[3.6cqw] tracking-[0.2em] text-[#4f4020]">THE</p>
            <p className="font-script text-[15cqw] leading-none text-[#4f4020]">Wedding</p>
            <p className="font-label text-[3.6cqw] tracking-[0.2em] text-[#4f4020]">CELEBRATIONS</p>
            <Rule />
            <p className="font-label mt-[3cqw] text-[8cqw] leading-tight font-normal tracking-[0.22em] text-[#4f4020]">
              {invitation.bride.toUpperCase()}
            </p>
            <p className="font-script text-[8cqw] leading-tight text-[#b19254]">and</p>
            <p className="font-label text-[8cqw] leading-tight font-normal tracking-[0.22em] text-[#4f4020]">
              {invitation.groom.toUpperCase()}
            </p>
            <p className="font-label mt-[3cqw] text-[2.8cqw] tracking-[0.18em] text-[#4f4020] uppercase">
              {invitation.coverDate}
            </p>
            <p className="font-serif mt-[1.5cqw] text-[4cqw] text-[#4f4020] italic">{invitation.place}</p>
          </section>

          <section className="px-8 py-8 text-center">
            <p className="font-label text-[12px] leading-relaxed tracking-[0.16em] uppercase">
              {invitation.blessing}
            </p>
            <p className="font-serif mt-4 text-[18px] leading-relaxed text-[#6a5b38] italic">
              {invitation.dua}
            </p>
            <p className="font-serif mx-auto mt-8 max-w-[28ch] text-[18px] leading-relaxed">
              {invitation.invite}
            </p>
            <p className="font-script mt-6 text-[58px] leading-none">{invitation.bride}</p>
            {invitation.brideLine ? (
              <p className="font-serif mt-1 text-[16px] text-[#6a5b38] italic">{invitation.brideLine}</p>
            ) : null}
            <p className="font-script my-2 text-[30px] text-[#8a6840]">and</p>
            <p className="font-script text-[58px] leading-none">{invitation.groom}</p>
            {invitation.groomLine ? (
              <p className="font-serif mt-1 text-[16px] text-[#6a5b38] italic">{invitation.groomLine}</p>
            ) : null}
          </section>

          <section className="flex flex-col items-center px-8 py-8 text-center">
            <p className="font-label text-[12px] tracking-[0.32em]">SAVE THE DATE</p>
            <p className="font-label mt-4 text-[13px] tracking-[0.42em]">
              {invitation.saveTheDate.weekday.toUpperCase()}
            </p>
            <p className="font-serif text-[clamp(72px,22cqw,112px)] leading-none">{invitation.saveTheDate.day}</p>
            <p className="font-label text-[13px] tracking-[0.28em] uppercase">
              {invitation.saveTheDate.monthYear}
            </p>
            <p className="font-serif mt-3 text-[18px] italic text-[#6a5b38]">{invitation.place}</p>
          </section>

          <section className="px-7 py-8 text-center">
            <p className="font-label text-[11px] tracking-[0.28em]">COUNTING DOWN</p>
            <h2 className="font-label mt-1 text-[18px] tracking-[0.18em]">UNTIL WE SAY “I DO”</h2>
            <Rule />
            <Countdown targetIso={invitation.countdownTo} />
            <p className="font-serif mt-4 text-[16px] italic text-[#6a5b38]">
              {invitation.countdownCaption}
            </p>
          </section>

          <section className="px-6 py-8 text-center">
            <p className="font-label text-[11px] tracking-[0.28em]">THE CELEBRATIONS</p>
            <h2 className="font-label mt-1 text-[22px] tracking-[0.22em]">AT A GLANCE</h2>
            <Rule />
            <div className="grid gap-8 text-center">
              {invitation.celebrations.map((event) => (
                <article
                  key={event.id}
                  className="rounded-[18px] border border-[#b19254]/40 bg-[#fbf7ef]/82 px-5 py-6"
                >
                  <p className="font-label mx-auto w-fit bg-[#e8dcc1] px-4 py-1.5 text-[11px] tracking-[0.12em] uppercase">
                    {event.weekday}, {event.day}
                    <sup className="text-[0.65em]">{event.suffix}</sup> {event.monthYear}
                  </p>
                  <h3 className="font-script mt-3 text-[42px] leading-tight">{event.title}</h3>
                  <p className="font-label mt-1 text-[12px] tracking-[0.14em] uppercase">{event.time}</p>
                  <p className="font-serif mt-2 text-[17px] text-[#6a5b38] italic">{event.venue}</p>
                  {event.note ? (
                    <p className="font-serif mt-2 text-[15px] font-medium text-[#b19254]">{event.note}</p>
                  ) : null}
                  <div className="mt-5 flex flex-wrap justify-center gap-2">
                    <a
                      href={event.mapsUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#4f4020] px-4 py-2 text-[13px] text-[#f6efe2]"
                    >
                      <HeartIcon /> Directions
                    </a>
                    <a
                      href={calendarHref(event)}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#b19254] bg-[#fbf7ef] px-4 py-2 text-[13px]"
                    >
                      <CalIcon /> Save date
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="px-6 py-8 text-center">
            <p className="font-label text-[11px] tracking-[0.28em]">OUR MOMENTS</p>
            <h2 className="font-label mt-1 text-[20px] tracking-[0.16em]">BEFORE THE BIG DAY</h2>
            <Rule />
            <button
              type="button"
              aria-label="Open photo 1 of 1"
              onClick={() => setPhotoOpen(true)}
              className="mx-auto block w-[210px] -rotate-2 bg-[#fffdf8] px-2.5 pt-2.5 pb-9 shadow-[0_12px_24px_rgba(70,50,20,0.18)]"
            >
              <Image
                src="/couple.jpg"
                alt="Fatema and Mohammed"
                width={425}
                height={1024}
                unoptimized
                className="aspect-[4/5] w-full object-cover object-top"
              />
            </button>
          </section>

          <section className="px-8 py-8 text-center">
            <p className="font-serif mx-auto max-w-[24ch] text-[20px] leading-relaxed italic">
              {invitation.closing}
            </p>
            <p className="font-script mt-6 text-[42px] leading-none">
              {invitation.displayName}
            </p>
            <p className="font-label mt-3 text-[13px] tracking-[0.28em]">{invitation.hashtag}</p>
            <p className="font-label mt-10 text-[11px] tracking-[0.28em]">BEST COMPLIMENTS</p>
            <p className="font-script mt-3 text-[34px] leading-tight">{invitation.compliments}</p>
            <p className="font-serif mt-8 text-[11px] leading-relaxed text-[#8a7a58]">
              This card is designed and created by
              <span className="font-label mt-1 block text-[10px] tracking-[0.18em] text-[#6a5b38] uppercase">
                Husaini IT Services
              </span>
            </p>
          </section>
        </div>
      </div>

      {photoOpen ? (
        <button
          type="button"
          aria-label="Close photo"
          onClick={() => setPhotoOpen(false)}
          className="fixed inset-0 z-50 grid place-items-center bg-black/80 p-4"
        >
          <Image
            src="/couple.jpg"
            alt="Fatema and Mohammed"
            width={425}
            height={1024}
            unoptimized
            className="max-h-[70svh] w-auto max-w-[425px] object-contain"
          />
        </button>
      ) : null}
    </main>
  );
}

function Rule() {
  return (
    <div className="mx-auto my-5 flex w-[44%] items-center gap-2" aria-hidden>
      <span className="h-px flex-1 bg-[#b19254]" />
      <span className="size-1.5 rotate-45 bg-[#b19254]" />
      <span className="h-px flex-1 bg-[#b19254]" />
    </div>
  );
}

function HeartIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-3.5" fill="none" aria-hidden>
      <path
        d="M12.1 19.2C8.4 16.5 4.7 13.6 4.3 10.1 3.9 7.2 6 5.1 8.5 5.3c1.6.1 2.8.9 3.4 2.1.7-1.2 1.9-2 3.5-2.1 2.5-.2 4.6 1.9 4.2 4.8-.4 3.5-4.1 6.4-7.5 9.1Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M8.8 7.2c1 .4 1.9 1.2 2.4 2.2"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
        opacity="0.7"
      />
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
