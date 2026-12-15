/**
 * All guest-facing wording lives here.
 * Swap names, dates, venues, the photo, the WhatsApp number, or the song
 * without touching the card layout.
 */

export type Celebration = {
  id: string;
  weekday: string;
  day: string;
  suffix: string;
  monthYear: string;
  title: string;
  time: string;
  venue: string;
  note?: string;
  mapsUrl: string;
  /** Google Calendar UTC range, e.g. 20270115T033000Z/20270115T063000Z */
  calendarDates: string;
  location: string;
};

export const invitation = {
  groom: "Mohammed",
  bride: "Fatema",
  /** Shown Fatema first, then Mohammed */
  displayName: "Fatema & Mohammed",
  /** Arabic initials: ف Fatema, م Mohammed */
  sealInitials: "فم",
  groomLine: "Son of Mrs Tasneem Juzer Ghia",
  brideLine: "Daughter of Mrs Shirin Abbas Patrawala",
  place: "Nashik",
  hashtag: "#mf",
  arabic: "الْحَمْدُ لِلَّهِ وَالشُّكْرُ لِلَّهِ",
  blessing:
    "By the grace of Allah Ta’ala, Vasila-e-Panjatan Paak (A.S)",
  dua: "Dua Mubarak of His Holiness Syedna Aali Qadr Mufaddal Saifuddin (T.U.S)",
  invite:
    "We warmly invite you and your family to join us in celebrating the wedding of",
  coverDate: "Saturday, 10th April 2027",
  saveTheDate: {
    weekday: "Saturday",
    day: "10",
    monthYear: "April · 2027",
  },
  /** Countdown target: Khushi Nee Darees, 1:00 p.m. IST */
  countdownTo: "2027-04-10T13:00:00+05:30",
  countdownCaption: "Saturday, 10 April 2027 · Nashik",
  rsvpBy: "1 April 2027",
  closing: "Your presence will add so much joy to our celebration",
  compliments: "Ammar Abbas Patrawala",
  whatsapp: "919183565253",
  song: "/wedding-song.mp3",
  photo: {
    src: "https://media.aavjoo.in/photos/moments/57920cb3-5831-4853-8531-d1a751591b6c.jpg",
    alt: "Mohammed and Fatema",
  },
  celebrations: [
    {
      id: "katho",
      weekday: "Friday",
      day: "9",
      suffix: "th",
      monthYear: "April 2027",
      title: "Katho Mamero",
      time: "9:00 A.M. onwards",
      venue: "Maruti Wafers, Tapovan Road, Nashik",
      mapsUrl:
        "https://www.google.com/maps/search/?api=1&query=Maruti%20Wafers%20Tapovan%20Road%20Nashik",
      calendarDates: "20270409T033000Z/20270409T063000Z",
      location: "Maruti Wafers, Tapovan Road, Nashik",
    },
    {
      id: "dinner",
      weekday: "Friday",
      day: "9",
      suffix: "th",
      monthYear: "April 2027",
      title: "Dinner Night Party",
      time: "7:00 P.M. onwards",
      venue: "Burhani Hall, Kutbi Masjid, Nashik",
      mapsUrl:
        "https://www.google.com/maps/search/?api=1&query=Burhani%20Hall%20Kutbi%20Masjid%20Nashik",
      calendarDates: "20270409T133000Z/20270409T163000Z",
      location: "Burhani Hall, Kutbi Masjid, Nashik",
    },
    {
      id: "darees",
      weekday: "Saturday",
      day: "10",
      suffix: "th",
      monthYear: "April 2027",
      title: "Khushi Nee Darees",
      time: "1:00 P.M. onwards",
      venue: "Burhani Hall, Kutbi Masjid, Nashik",
      mapsUrl:
        "https://www.google.com/maps/search/?api=1&query=Burhani%20Hall%20Kutbi%20Masjid%20Nashik",
      calendarDates: "20270410T073000Z/20270410T103000Z",
      location: "Burhani Hall, Kutbi Masjid, Nashik",
    },
    {
      id: "shehergasht",
      weekday: "Saturday",
      day: "10",
      suffix: "th",
      monthYear: "April 2027",
      title: "Shehergasht Pannat Jaman",
      time: "7:00 P.M. onwards",
      venue: "Zakawi Hall, Nashik",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Zakawi%20Hall%20Nashik",
      calendarDates: "20270410T133000Z/20270410T163000Z",
      location: "Zakawi Hall, Nashik",
    },
  ] satisfies Celebration[] as Celebration[],
};

export function calendarHref(event: Celebration) {
  const text = encodeURIComponent(`${event.title} · ${invitation.displayName}`);
  const location = encodeURIComponent(event.location);
  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${text}&dates=${event.calendarDates}&location=${location}`;
}

export function whatsappHref(message: string) {
  return `https://wa.me/${invitation.whatsapp}?text=${encodeURIComponent(message)}`;
}
