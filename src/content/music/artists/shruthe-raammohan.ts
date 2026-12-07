import { CHENNAI_FESTIVALS_GUIDE_PATH } from "@/content/guides/chennai-festivals-calendar";
import { MARGAZHI_DESK_PATH } from "@/content/compulsive/margazhi-desk";
import type { MusicArtist, MusicConcert } from "@/content/music/types";

const POSTER = {
  src: "/images/music/shruthe-raammohan-margazhi-schedule-2026-27.png",
  alt: "Margazhi schedule 2026-27 for Shruthe Raammohan. The portrait shows her in dance costume, with dates from 11 December 2026 to 17 January 2027.",
};

const HALL_NOTE = "The sheet does not print a street number or PIN.";
const NO_START =
  "The sheet does not print a start time, so this date stays off the Chennai events calendar.";

function chennaiDate(
  concert: Omit<MusicConcert, "city" | "holdHours" | "venueAddress" | "localityLabel" | "withLine"> & {
    localityLabel?: string;
  },
): MusicConcert {
  const locality = concert.localityLabel ?? "Chennai";
  const place = locality === "Chennai" ? "Chennai" : `${locality}, Chennai`;
  return {
    ...concert,
    withLine: null,
    holdHours: 3,
    venueAddress: `${concert.venueName}, ${place}`,
    localityLabel: locality,
    city: "Chennai",
    note: concert.note ? `${concert.note} ${HALL_NOTE}` : HALL_NOTE,
  };
}

/**
 * Facts are the Margazhi schedule 2026 - 27 for Shruthe Raammohan.
 * The header prints MARGAZHI. The script prints Shruthe and the capitals print RAAMMOHAN.
 * The sheet does not print a dance style, a fare, a finish, accompanists, or a ticket link.
 * 11–13 December is one line and prints no clock time.
 */
export const shrutheRaammohan: MusicArtist = {
  slug: "shruthe-raammohan",
  name: "Shruthe Raammohan",
  role: "Dance",
  summary:
    "Margazhi schedule 2026 - 27 from the sheet for Shruthe Raammohan. The header prints MARGAZHI. The script prints Shruthe and the capitals print RAAMMOHAN. Five lines run from 11 December 2026 to 17 January 2027. 11–13 December is one line, Chinta, A Dance Experiments Festival, curator Art Kin Centre, and prints no clock time, so that line stays on this page. The other four lines print a start: Isai Natya Nataka Vizha, solo performance, Narada Gana Sabha, 1:00 PM; Mylapore Festival, Tirupugazh, group production, landmark Kapali Temple, 8:00 PM; Brahma Gana Sabha, solo performance, P S Tag Auditorium, 7:30 PM; Yuva Kala Vaibhavam, group performance, Bharat Kalachar, 7:15 PM. The sheet does not print a dance style, accompanists, a fare, a closing time, a street, or a ticket link.",
  ticketUrl: null,
  ticketLabel: null,
  poster: POSTER,
  sourceNote:
    "Dates, programmes, halls, and start times are taken from the Margazhi schedule 2026 - 27 for Shruthe Raammohan. The header prints MARGAZHI. Spellings stay as printed, including Shruthe, RAAMMOHAN, Tirupugazh, and P S Tag. mychennaicity.in does not sell these tickets.",
  concerts: [
    chennaiDate({
      id: "chinta",
      title: "Chinta, A Dance Experiments Festival",
      date: "2026-12-11",
      startHour: null,
      startMinute: null,
      venueName: "Art Kin Centre",
      eventSlug: null,
      organiser: null,
      note: `The sheet prints DEC 11 - 13 as one line: Chinta, A Dance Experiments Festival, Curator Art Kin Centre. ${NO_START}`,
    }),
    chennaiDate({
      id: "isai-natya-nataka-vizha",
      title: "Isai Natya Nataka Vizha",
      date: "2026-12-23",
      startHour: 13,
      startMinute: 0,
      venueName: "Narada Gana Sabha",
      eventSlug: "shruthe-raammohan-isai-natya-nataka-vizha-narada-gana-sabha-december-2026",
      organiser: null,
      note: "The sheet prints Isai Natya Nataka Vizha, Solo Performance, Narada Gana Sabha, 1:00 PM.",
    }),
    chennaiDate({
      id: "mylapore-festival",
      title: "Mylapore Festival — Tirupugazh",
      date: "2027-01-08",
      startHour: 20,
      startMinute: 0,
      venueName: "Kapali Temple",
      localityLabel: "Mylapore",
      eventSlug: "shruthe-raammohan-mylapore-festival-tirupugazh-kapali-temple-january-2027",
      organiser: "Mylapore Festival",
      note: "The sheet prints Mylapore Festival, Tirupugazh, Group Production, Landmark: Kapali Temple, 8:00 PM.",
    }),
    chennaiDate({
      id: "brahma-gana-sabha",
      title: "Brahma Gana Sabha",
      date: "2027-01-11",
      startHour: 19,
      startMinute: 30,
      venueName: "P S Tag Auditorium",
      eventSlug: "shruthe-raammohan-brahma-gana-sabha-ps-tag-auditorium-january-2027",
      organiser: "Brahma Gana Sabha",
      note: "The sheet prints Brahma Gana Sabha, Solo Performance, P S Tag Auditorium, 7:30 PM.",
    }),
    chennaiDate({
      id: "yuva-kala-vaibhavam",
      title: "Yuva Kala Vaibhavam",
      date: "2027-01-17",
      startHour: 19,
      startMinute: 15,
      venueName: "Bharat Kalachar",
      eventSlug: "shruthe-raammohan-yuva-kala-vaibhavam-bharat-kalachar-january-2027",
      organiser: "Yuva Kala Vaibhavam",
      note: "The sheet prints Yuva Kala Vaibhavam, Group Performance, Bharat Kalachar, 7:15 PM.",
    }),
  ],
  related: [
    { href: "/chennai-local-events", label: "Chennai local events" },
    { href: MARGAZHI_DESK_PATH, label: "Margazhi kutcheri desk" },
    { href: CHENNAI_FESTIVALS_GUIDE_PATH, label: "Chennai festivals calendar" },
  ],
};
