"use client";

import { useState, type FormEvent } from "react";
import { invitation, whatsappHref } from "@/lib/invitation";

export function RsvpForm() {
  const [attending, setAttending] = useState(true);
  const [name, setName] = useState("");
  const [guests, setGuests] = useState(2);
  const [events, setEvents] = useState<string[]>([]);
  const [note, setNote] = useState("");
  const [error, setError] = useState("");

  function toggleEvent(title: string) {
    setEvents((current) =>
      current.includes(title) ? current.filter((item) => item !== title) : [...current, title],
    );
  }

  function submit(event: FormEvent) {
    event.preventDefault();
    const trimmed = name.trim();
    if (trimmed.length < 2) {
      setError("Please add the family or guest name.");
      return;
    }
    setError("");

    const lines = [
      "Hello!",
      "",
      `RSVP for the wedding of ${invitation.displayName}`,
      "",
      `Name: ${trimmed}`,
      attending ? "Reply: Joyfully accepting" : "Reply: Regretfully declining",
    ];

    if (attending) {
      lines.push(`Number of guests: ${guests}`);
      lines.push(
        events.length
          ? `Celebrating with us at: ${events.join(", ")}`
          : "Celebrating with us at: still deciding",
      );
    }

    if (note.trim()) lines.push(`Note: ${note.trim()}`);

    const url = whatsappHref(lines.join("\n"));
    const popup = window.open(url, "_blank", "noopener,noreferrer");
    if (!popup) window.location.assign(url);
  }

  return (
    <form
      onSubmit={submit}
      className="mt-8 space-y-5 rounded-[18px] border border-[#b19254]/40 bg-[#fbf7ef]/90 p-5"
    >
      <div className="grid grid-cols-2 gap-2">
        <Choice
          pressed={attending}
          onClick={() => setAttending(true)}
          label="Joyfully accept"
        />
        <Choice
          pressed={!attending}
          onClick={() => setAttending(false)}
          label="Regretfully decline"
        />
      </div>

      <label className="block">
        <span className="font-label text-[11px] tracking-[0.18em] uppercase">Your name</span>
        <input
          required
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Family name or person name"
          autoComplete="name"
          className="font-serif mt-2 w-full rounded-xl border border-[#b19254]/35 bg-white/70 px-4 py-3 text-[18px] outline-none placeholder:text-[#b3a48a] focus:border-[#b19254]"
        />
        {error ? <span className="mt-1 block text-sm text-[#8a4030]">{error}</span> : null}
      </label>

      {attending ? (
        <>
          <div>
            <p className="font-label text-[11px] tracking-[0.18em] uppercase">Number of guests</p>
            <div className="mt-2 flex items-center justify-between rounded-xl border border-[#b19254]/35 bg-white/50 px-2 py-1">
              <Stepper label="Fewer guests" onClick={() => setGuests((count) => Math.max(1, count - 1))}>
                −
              </Stepper>
              <span className="font-serif text-2xl tabular-nums">{guests}</span>
              <Stepper label="More guests" onClick={() => setGuests((count) => Math.min(20, count + 1))}>
                +
              </Stepper>
            </div>
          </div>

          <fieldset>
            <legend className="font-label text-[11px] tracking-[0.18em] uppercase">
              Celebrating with us at
            </legend>
            <p className="font-serif mt-1 text-[15px] text-[#6a5b38] italic">
              Tap each function you&apos;ll attend
            </p>
            <div className="mt-3 grid grid-cols-2 gap-2">
              {invitation.celebrations.map((item) => {
                const selected = events.includes(item.title);
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => toggleEvent(item.title)}
                    className={`min-h-14 rounded-xl border px-2 py-2 text-center font-serif text-[15px] leading-tight transition ${
                      selected
                        ? "border-[#8a6840] bg-[#e8dcc1] shadow-[0_2px_6px_rgba(79,64,32,0.16)]"
                        : "border-[#b19254]/40 bg-white/40"
                    }`}
                  >
                    {item.title}
                  </button>
                );
              })}
            </div>
          </fieldset>
        </>
      ) : (
        <p className="font-serif text-center text-[17px] text-[#6a5b38] italic">
          We will miss you, and we are grateful you let us know.
        </p>
      )}

      <label className="block">
        <span className="font-label text-[11px] tracking-[0.18em] uppercase">
          A note for the couple
        </span>
        <textarea
          value={note}
          onChange={(event) => setNote(event.target.value)}
          placeholder="Optional"
          rows={3}
          className="font-serif mt-2 w-full resize-none rounded-xl border border-[#b19254]/35 bg-white/70 px-4 py-3 text-[17px] outline-none placeholder:text-[#b3a48a] focus:border-[#b19254]"
        />
      </label>

      <button
        type="submit"
        className="font-serif w-full rounded-full bg-[#4f4020] px-4 py-3.5 text-[16px] text-[#f6efe2] transition active:scale-[0.98]"
      >
        Send RSVP on WhatsApp
      </button>
    </form>
  );
}

function Choice({
  pressed,
  onClick,
  label,
}: {
  pressed: boolean;
  onClick: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onClick}
      className={`min-h-14 rounded-xl border px-2 text-center font-serif text-[14px] leading-tight transition ${
        pressed
          ? "border-[#4f4020] bg-[#4f4020] text-[#f6efe2] shadow-[0_2px_6px_rgba(79,64,32,0.18)]"
          : "border-[#b19254]/45 bg-white/50 text-[#4f4020]"
      }`}
    >
      {label}
    </button>
  );
}

function Stepper({
  label,
  onClick,
  children,
}: {
  label: string;
  onClick: () => void;
  children: string;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="grid size-10 place-items-center rounded-full text-2xl text-[#4f4020]"
    >
      {children}
    </button>
  );
}
