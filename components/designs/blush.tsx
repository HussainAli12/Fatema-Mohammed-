"use client";

import { calendarHref, invitation } from "@/lib/invitation";
import { Countdown } from "../countdown";
import { CouplePhoto, Credit, MusicButton } from "./parts";

export function BlushInvite() {
  return (
    <main className="min-h-svh bg-[#f7efe9] text-[#4a3b36]">
      <div className="mx-auto min-h-svh w-full max-w-[28rem] px-5 py-8">
        <div className="rounded-[32px] border border-[#eadfd6] bg-[#fffaf7] px-6 py-10 shadow-[0_18px_50px_rgba(120,80,60,0.08)]">
          <p className="font-arabic text-center text-[15px] text-[#b08b78]">{invitation.arabic}</p>
          <p className="font-label mt-6 text-center text-[10px] tracking-[0.38em] text-[#b08b78]">TOGETHER WITH THEIR FAMILIES</p>
          <h1 className="font-script mt-2 text-center text-[58px] leading-[0.9] text-[#5c463f]">{invitation.bride}</h1>
          <p className="font-pinyon text-center text-[26px] text-[#c4a090]">and</p>
          <h1 className="font-script text-center text-[58px] leading-[0.9] text-[#5c463f]">{invitation.groom}</h1>
          <p className="font-serif mt-3 text-center text-[15px] leading-relaxed text-[#8a736a] italic">{invitation.brideLine}</p>
          <p className="font-serif text-center text-[15px] leading-relaxed text-[#8a736a] italic">{invitation.groomLine}</p>
          <p className="mx-auto mt-6 w-fit rounded-full bg-[#f3e6df] px-4 py-2 font-label text-[11px] tracking-[0.16em]">{invitation.coverDate}</p>
          <p className="font-serif mt-2 text-center text-[17px] italic">{invitation.place}</p>
        </div>

        <section className="mt-4 rounded-[28px] bg-[#fffaf7]/80 px-6 py-8 text-center">
          <p className="font-serif text-[16px] leading-relaxed text-[#8a736a]">{invitation.blessing}</p>
          <p className="font-serif mt-3 text-[17px] leading-relaxed italic">{invitation.dua}</p>
          <p className="font-serif mx-auto mt-5 max-w-[24ch] text-[18px] leading-relaxed">{invitation.invite}</p>
        </section>

        <section className="mt-4 rounded-[28px] bg-[#5c463f] px-6 py-8 text-center text-[#fffaf7]">
          <p className="font-label text-[11px] tracking-[0.32em] text-[#e7cfc4]">SAVE THE DATE</p>
          <p className="font-serif text-[84px] leading-none">{invitation.saveTheDate.day}</p>
          <p className="font-label text-[12px] tracking-[0.22em]">{invitation.saveTheDate.weekday} · {invitation.saveTheDate.monthYear}</p>
        </section>

        <section className="mt-4 rounded-[28px] bg-[#fffaf7] px-5 py-7">
          <p className="font-label text-center text-[11px] tracking-[0.28em] text-[#b08b78]">COUNTING DOWN</p>
          <div className="mt-4">
            <Countdown targetIso={invitation.countdownTo} />
          </div>
          <p className="font-serif mt-3 text-center text-[15px] italic text-[#8a736a]">{invitation.countdownCaption}</p>
        </section>

        <section className="mt-6">
          <p className="font-label text-center text-[11px] tracking-[0.28em] text-[#b08b78]">THE CELEBRATIONS</p>
          <div className="mt-4 space-y-3">
            {invitation.celebrations.map((event) => (
              <article key={event.id} className="rounded-[24px] bg-[#fffaf7] px-5 py-5 text-center shadow-[0_8px_20px_rgba(120,80,60,0.05)]">
                <p className="font-label text-[10px] tracking-[0.14em] text-[#b08b78]">
                  {event.weekday} {event.day}{event.suffix} {event.monthYear}
                </p>
                <h2 className="font-script mt-1 text-[36px] leading-none">{event.title}</h2>
                <p className="font-serif mt-1 text-[16px]">{event.time}</p>
                <p className="font-serif text-[15px] italic text-[#8a736a]">{event.venue}</p>
                <div className="mt-3 flex justify-center gap-2">
                  <a href={event.mapsUrl} target="_blank" rel="noreferrer" className="rounded-full bg-[#5c463f] px-3 py-1.5 text-[12px] text-[#fffaf7]">Directions</a>
                  <a href={calendarHref(event)} target="_blank" rel="noreferrer" className="rounded-full border border-[#e7cfc4] px-3 py-1.5 text-[12px]">Save date</a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-8 text-center">
          <p className="font-label text-[11px] tracking-[0.28em] text-[#b08b78]">OUR MOMENTS</p>
          <CouplePhoto frame="mx-auto mt-4 w-[200px] rotate-1 rounded-[18px] bg-white p-2.5 pb-8 shadow-[0_16px_30px_rgba(120,80,60,0.12)]" />
        </section>

        <section className="mt-8 pb-16 text-center">
          <p className="font-serif mx-auto max-w-[24ch] text-[20px] leading-relaxed italic">{invitation.closing}</p>
          <p className="font-script mt-3 text-[42px] leading-none">{invitation.displayName}</p>
          <p className="font-label mt-1 text-[12px] tracking-[0.28em]">{invitation.hashtag}</p>
          <p className="font-label mt-8 text-[11px] tracking-[0.24em] text-[#b08b78]">BEST COMPLIMENTS</p>
          <p className="font-script mt-1 text-[30px]">{invitation.compliments}</p>
          <Credit className="font-serif mt-8 text-[12px] text-[#8a736a]" />
        </section>
      </div>
      <MusicButton className="font-serif fixed top-4 right-4 z-20 rounded-full bg-[#5c463f] px-4 py-2 text-[14px] text-[#fffaf7] shadow-lg" />
    </main>
  );
}
