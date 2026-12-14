"use client";

import { calendarHref, invitation } from "@/lib/invitation";
import { Countdown } from "../countdown";
import { CouplePhoto, Credit, MusicButton } from "./parts";

export function IvoryInvite() {
  return (
    <main className="min-h-svh bg-[#f4efe6] text-[#3c3428]">
      <div className="mx-auto min-h-svh w-full max-w-[28rem] bg-[#fffdf9] px-7 py-12 shadow-[0_0_40px_rgba(80,60,30,0.06)]">
        <p className="font-arabic text-center text-[15px] text-[#a08b62]">{invitation.arabic}</p>
        <p className="font-label mt-8 text-center text-[11px] tracking-[0.42em] text-[#a08b62]">THE WEDDING</p>
        <h1 className="font-pinyon mt-3 text-center text-[56px] leading-[0.9] text-[#3c3428]">{invitation.bride}</h1>
        <p className="font-script text-center text-[30px] leading-none text-[#a08b62]">&</p>
        <p className="font-pinyon text-center text-[56px] leading-[0.9] text-[#3c3428]">{invitation.groom}</p>
        <p className="font-serif mt-2 text-center text-[16px] text-[#6d6254] italic">{invitation.brideLine}</p>
        <p className="font-serif text-center text-[16px] text-[#6d6254] italic">{invitation.groomLine}</p>
        <p className="font-label mt-8 text-center text-[12px] tracking-[0.28em]">{invitation.coverDate}</p>
        <p className="font-serif mt-1 text-center text-[18px] italic text-[#6d6254]">{invitation.place}</p>

        <div className="mx-auto my-8 h-px w-16 bg-[#a08b62]" />

        <p className="font-serif text-center text-[15px] leading-relaxed text-[#6d6254]">{invitation.blessing}</p>
        <p className="font-serif mt-3 text-center text-[16px] leading-relaxed italic">{invitation.dua}</p>
        <p className="font-serif mx-auto mt-6 max-w-[26ch] text-center text-[18px] leading-relaxed">{invitation.invite}</p>

        <section className="mt-10 text-center">
          <p className="font-label text-[11px] tracking-[0.32em] text-[#a08b62]">SAVE THE DATE</p>
          <p className="font-serif text-[88px] leading-none">{invitation.saveTheDate.day}</p>
          <p className="font-label text-[12px] tracking-[0.24em]">{invitation.saveTheDate.monthYear}</p>
        </section>

        <section className="mt-10">
          <p className="font-label text-center text-[11px] tracking-[0.28em]">COUNTING DOWN</p>
          <div className="mt-4">
            <Countdown targetIso={invitation.countdownTo} />
          </div>
          <p className="font-serif mt-3 text-center text-[15px] italic text-[#6d6254]">{invitation.countdownCaption}</p>
        </section>

        <section className="mt-12">
          <p className="font-label text-center text-[11px] tracking-[0.28em]">THE CELEBRATIONS</p>
          <div className="mt-6 space-y-6">
            {invitation.celebrations.map((event) => (
              <article key={event.id} className="border-t border-[#e6dcc8] pt-5 text-center">
                <p className="font-label text-[11px] tracking-[0.16em] text-[#a08b62]">
                  {event.weekday}, {event.day}
                  {event.suffix} {event.monthYear}
                </p>
                <h2 className="font-script mt-1 text-[40px] leading-none">{event.title}</h2>
                <p className="font-label mt-1 text-[11px] tracking-[0.14em]">{event.time}</p>
                <p className="font-serif mt-1 text-[16px] italic text-[#6d6254]">{event.venue}</p>
                <a href={event.mapsUrl} target="_blank" rel="noreferrer" className="font-label mt-3 inline-block text-[11px] tracking-[0.18em] underline decoration-[#a08b62] underline-offset-4">
                  Directions
                </a>
                <a href={calendarHref(event)} target="_blank" rel="noreferrer" className="font-label ml-4 inline-block text-[11px] tracking-[0.18em] underline decoration-[#a08b62] underline-offset-4">
                  Save date
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-12 text-center">
          <p className="font-label text-[11px] tracking-[0.28em]">OUR MOMENTS</p>
          <CouplePhoto frame="mx-auto mt-5 w-[200px] -rotate-1 bg-white px-2.5 pt-2.5 pb-8 shadow-[0_14px_30px_rgba(70,50,20,0.12)]" />
        </section>

        <section className="mt-12 text-center">
          <p className="font-serif mx-auto max-w-[24ch] text-[20px] leading-relaxed italic">{invitation.closing}</p>
          <p className="font-pinyon mt-4 text-[40px] leading-none">{invitation.displayName}</p>
          <p className="font-label mt-2 text-[12px] tracking-[0.28em]">{invitation.hashtag}</p>
          <p className="font-label mt-8 text-[11px] tracking-[0.28em] text-[#a08b62]">BEST COMPLIMENTS</p>
          <p className="font-script mt-2 text-[32px] leading-tight">{invitation.compliments}</p>
          <Credit className="font-serif mt-10 text-[12px] leading-relaxed text-[#8a7d6a]" />
        </section>
      </div>
      <MusicButton className="font-label fixed top-4 right-4 z-20 rounded-full bg-[#3c3428] px-4 py-2 text-[11px] tracking-[0.16em] text-[#fffdf9] shadow-lg" />
    </main>
  );
}
