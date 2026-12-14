"use client";

import { calendarHref, invitation } from "@/lib/invitation";
import { Countdown } from "../countdown";
import { CouplePhoto, Credit, MusicButton } from "./parts";

export function SageInvite() {
  return (
    <main className="min-h-svh bg-[#eef1ea] text-[#2e342c]">
      <div className="mx-auto min-h-svh w-full max-w-[30rem] bg-[#f8f7f2] px-6 py-10">
        <div className="border border-[#d5ddd0] px-5 py-8 text-center">
          <p className="font-arabic text-[15px] text-[#6f7d68]">{invitation.arabic}</p>
          <p className="font-label mt-6 text-[11px] tracking-[0.46em] text-[#6f7d68]">FATEMA</p>
          <p className="font-script text-[28px] leading-none text-[#8aa07a]">and</p>
          <p className="font-label text-[11px] tracking-[0.46em] text-[#6f7d68]">MOHAMMED</p>
          <div className="mx-auto my-5 h-8 w-px bg-[#6f7d68]" />
          <p className="font-serif text-[15px] leading-relaxed text-[#5d6658] italic">{invitation.brideLine}</p>
          <p className="font-serif text-[15px] leading-relaxed text-[#5d6658] italic">{invitation.groomLine}</p>
          <p className="font-label mt-6 text-[12px] tracking-[0.2em]">{invitation.coverDate}</p>
          <p className="font-serif mt-1 text-[18px]">{invitation.place}</p>
        </div>

        <section className="mt-8 px-2 text-center">
          <p className="font-serif text-[16px] leading-relaxed text-[#5d6658]">{invitation.blessing}</p>
          <p className="font-serif mt-3 text-[17px] leading-relaxed italic">{invitation.dua}</p>
          <p className="font-serif mx-auto mt-5 max-w-[26ch] text-[18px] leading-relaxed">{invitation.invite}</p>
        </section>

        <section className="mt-8 grid grid-cols-[auto_1fr] items-end gap-4 border-y border-[#d5ddd0] py-5">
          <p className="font-serif text-[92px] leading-none text-[#6f7d68]">{invitation.saveTheDate.day}</p>
          <div className="pb-2 text-left">
            <p className="font-label text-[11px] tracking-[0.28em] text-[#6f7d68]">SAVE THE DATE</p>
            <p className="font-serif text-[22px]">{invitation.saveTheDate.weekday}</p>
            <p className="font-label text-[12px] tracking-[0.16em]">{invitation.saveTheDate.monthYear}</p>
          </div>
        </section>

        <section className="mt-8">
          <p className="font-label text-center text-[11px] tracking-[0.28em] text-[#6f7d68]">COUNTING DOWN</p>
          <div className="mt-4">
            <Countdown targetIso={invitation.countdownTo} />
          </div>
          <p className="font-serif mt-3 text-center text-[15px] italic text-[#5d6658]">{invitation.countdownCaption}</p>
        </section>

        <section className="mt-10">
          <p className="font-label text-[11px] tracking-[0.28em] text-[#6f7d68]">THE CELEBRATIONS</p>
          <ol className="mt-5 space-y-0">
            {invitation.celebrations.map((event) => (
              <li key={event.id} className="border-b border-[#e1e6db] py-4">
                <p className="font-label text-[10px] tracking-[0.16em] text-[#6f7d68]">
                  {event.weekday} · {event.day}{event.suffix} {event.monthYear}
                </p>
                <h2 className="font-serif text-[28px] leading-tight">{event.title}</h2>
                <p className="font-serif text-[16px] text-[#5d6658]">{event.time}</p>
                <p className="font-serif text-[15px] italic text-[#5d6658]">{event.venue}</p>
                <p className="mt-2">
                  <a href={event.mapsUrl} target="_blank" rel="noreferrer" className="font-label text-[11px] tracking-[0.14em] text-[#6f7d68] underline underline-offset-4">Directions</a>
                  <a href={calendarHref(event)} target="_blank" rel="noreferrer" className="font-label ml-4 text-[11px] tracking-[0.14em] text-[#6f7d68] underline underline-offset-4">Save date</a>
                </p>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-10 text-center">
          <p className="font-label text-[11px] tracking-[0.28em] text-[#6f7d68]">OUR MOMENTS</p>
          <CouplePhoto frame="mx-auto mt-4 w-[200px] border border-[#d5ddd0] bg-white p-2 pb-8" />
        </section>

        <section className="mt-10 text-center">
          <p className="font-serif mx-auto max-w-[24ch] text-[20px] leading-relaxed italic">{invitation.closing}</p>
          <p className="font-label mt-4 text-[13px] tracking-[0.22em]">{invitation.displayName}</p>
          <p className="font-serif mt-1 text-[16px] text-[#6f7d68]">{invitation.hashtag}</p>
          <p className="font-label mt-8 text-[11px] tracking-[0.24em] text-[#6f7d68]">BEST COMPLIMENTS</p>
          <p className="font-serif mt-2 text-[22px] italic">{invitation.compliments}</p>
          <Credit className="font-serif mt-8 text-[12px] text-[#6d7668]" />
        </section>
      </div>
      <MusicButton className="font-label fixed top-4 right-4 z-20 rounded-full bg-[#6f7d68] px-4 py-2 text-[11px] tracking-[0.14em] text-[#f8f7f2] shadow-lg" />
    </main>
  );
}
