import { CHENNAI_FESTIVALS_GUIDE_PATH } from "@/content/guides/chennai-festivals-calendar";
import { MARGAZHI_DESK_PATH } from "@/content/compulsive/margazhi-desk";
import type { MusicArtist, MusicConcert } from "@/content/music/types";

const POSTER = {
  src: "/images/music/akshay-sridhar-chennai-december-music-season-2026.png",
  alt: "Chennai December Music Season 2026 concert schedule for Akshay Sridhar, Carnatic Vocalist, with three dates from 22 to 25 December 2026",
};

function chennaiDate(
  concert: Omit<MusicConcert, "city" | "holdHours" | "localityLabel"> & {
    localityLabel?: string;
  },
): MusicConcert {
  return {
    ...concert,
    holdHours: 3,
    localityLabel: concert.localityLabel ?? "Mylapore",
    city: "Chennai",
  };
}

/**
 * Facts are Akshay Sridhar’s Chennai December Music Season 2026 Concert Schedule.
 * The sheet prints Carnatic Vocalist. Three dates, all in Mylapore.
 * 22 December prints 10 AM – 11:25 AM. 23 December prints 4 PM – 6 PM.
 * 25 December prints 10:15 AM and no finish.
 * Each hall prints a street. The sheet does not print a fare or a ticket link.
 * Spellings stay as printed, including Aakarsh Dhilip, Ananthalakshmi,
 * Dandibhotla, Vageesh Nanduri, GMS Lakshmanan, and Kattukoil Garden.
 */
export const akshaySridhar: MusicArtist = {
  slug: "akshay-sridhar",
  name: "Akshay Sridhar",
  role: "Carnatic Vocalist",
  summary:
    "Chennai December Music Season 2026 concert schedule from Akshay Sridhar’s sheet. The sheet prints Carnatic Vocalist. Three dates are in Mylapore, from 22 December 2026 to 25 December 2026. 22 December at Madhuradhwani, Arkay Convention Center, prints 10 AM – 11:25 AM. 23 December at Kartik Fine Arts, Bharatiya Vidya Bhavan Mini Hall, prints 4 PM – 6 PM. 25 December at Mylapore Fine Arts Club prints 10:15 AM and no finish. Each hall prints a street. The sheet does not print a fare or a ticket link.",
  ticketUrl: null,
  ticketLabel: null,
  poster: POSTER,
  sourceNote:
    "Dates, accompanists, halls, streets, start times, and the printed finishes on 22 and 23 December are taken from Akshay Sridhar’s Chennai December Music Season 2026 Concert Schedule. Spellings stay as printed, including Aakarsh Dhilip, Ananthalakshmi, Dandibhotla, Vageesh Nanduri, GMS Lakshmanan, and Kattukoil Garden. mychennaicity.in does not sell these tickets.",
  concerts: [
    chennaiDate({
      id: "madhuradhwani",
      title: "Madhuradhwani",
      date: "2026-12-22",
      startHour: 10,
      startMinute: 0,
      printedEndHour: 11,
      printedEndMinute: 25,
      venueName: "Arkay Convention Center",
      venueAddress:
        "Arkay Convention Center, 146, 3rd floor, GMS Lakshmanan, Royapettah High Rd, Mylapore, Chennai, Tamil Nadu 600004, India",
      eventSlug: "akshay-sridhar-madhuradhwani-arkay-22-december-2026",
      withLine: "Sri Aakarsh Dhilip - Violin · Sri Rohit Ashok - Mridangam",
      organiser: "Madhuradhwani",
      note: "The sheet prints Madhuradhwani At Arkay Convention Center, and 10 AM – 11:25 AM.",
    }),
    chennaiDate({
      id: "kartik-fine-arts",
      title: "Kartik Fine Arts",
      date: "2026-12-23",
      startHour: 16,
      startMinute: 0,
      printedEndHour: 18,
      printedEndMinute: 0,
      venueName: "Bharatiya Vidya Bhavan Mini Hall",
      venueAddress:
        "Bharatiya Vidya Bhavan (Mini Hall), New No. 18 (Old No. 20), East Mada Street, Mylapore, Chennai 600004",
      eventSlug: "akshay-sridhar-kartik-fine-arts-bhavan-23-december-2026",
      withLine:
        "Parur Smt. MK Ananthalakshmi - Violin · Uzhavoor Sri PK Babu - Mridangam · Sri H Sivaramakrishnan - Ghatam",
      organiser: "Kartik Fine Arts",
      note: "The sheet prints Kartik Fine Arts At Bharatiya Vidya Bhavan Mini Hall, Mylapore, and 4 PM – 6 PM.",
    }),
    chennaiDate({
      id: "mylapore-fine-arts-club",
      title: "Mylapore Fine Arts Club",
      date: "2026-12-25",
      startHour: 10,
      startMinute: 15,
      venueName: "Mylapore Fine Arts Club",
      venueAddress:
        "Mylapore Fine Arts Club, 45, Musiri Subramaniam Rd, Kattukoil Garden, Mylapore, Chennai, Tamil Nadu 600004, India",
      eventSlug: "akshay-sridhar-mylapore-fine-arts-club-25-december-2026",
      withLine: "Sri Somanath Dandibhotla - Violin · Sri Vageesh Nanduri - Mridangam",
      organiser: "Mylapore Fine Arts Club",
      note: "The sheet prints 10:15 AM and does not print a finish.",
    }),
  ],
  related: [
    { href: "/chennai-local-events", label: "Chennai local events" },
    { href: MARGAZHI_DESK_PATH, label: "Margazhi kutcheri desk" },
    { href: CHENNAI_FESTIVALS_GUIDE_PATH, label: "Chennai festivals calendar" },
  ],
};
