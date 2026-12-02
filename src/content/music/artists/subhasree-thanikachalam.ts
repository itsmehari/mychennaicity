import { CHENNAI_FESTIVALS_GUIDE_PATH } from "@/content/guides/chennai-festivals-calendar";
import { MARGAZHI_DESK_PATH } from "@/content/compulsive/margazhi-desk";
import type { MusicArtist, MusicConcert } from "@/content/music/types";

const POSTER = {
  src: "/images/music/subhasree-thanikachalam-music-season-2026-27.png",
  alt: "Subhasree Thanikachalam's music season 2026-27. The portrait card lists 11 Dec, 19 December, 21 Dec, and 23 Dec.",
};

/**
 * The Margazhi Maha Utsavam poster already lists this slot as BHARA"THEE"
 * at Youth Hostel Auditorium, Indra Nagar, 6:45 pm, with Vidya, Vinaya & Saindhavi.
 * Her card prints a different spelling and the longer names.
 */
export const SUBHASREE_MAHA_UTSAVAM_EVENT_SLUG =
  "subhasree-thanikachalam-bharathee-indra-nagar-11-dec-2026";

const NO_STREET = "The sheet does not print a street.";
const NO_FINISH = "The sheet does not print a finish.";
const NO_START =
  "The sheet does not print a start time, so this date stays off the Chennai events calendar.";

function row(
  concert: Omit<
    MusicConcert,
    "city" | "holdHours" | "venueAddress" | "localityLabel" | "eventSlug"
  > & {
    localityLabel?: string;
    venueAddress?: string;
    eventSlug?: string | null;
    street?: boolean;
  },
): MusicConcert {
  const locality = concert.localityLabel ?? "Chennai";
  const place = locality === "Chennai" ? "Chennai" : `${locality}, Chennai`;
  const timed = concert.startHour != null && concert.startMinute != null;
  const extra = [concert.street ? null : NO_STREET, timed ? NO_FINISH : NO_START]
    .filter(Boolean)
    .join(" ");
  return {
    id: concert.id,
    title: concert.title,
    date: concert.date,
    startHour: concert.startHour,
    startMinute: concert.startMinute,
    holdHours: 3,
    venueName: concert.venueName,
    venueAddress: concert.venueAddress ?? `${concert.venueName}, ${place}`,
    localityLabel: locality,
    city: "Chennai",
    eventSlug: concert.eventSlug ?? null,
    withLine: concert.withLine,
    organiser: concert.organiser,
    note: concert.note ? `${concert.note} ${extra}` : extra,
  };
}

/**
 * Facts are Subhasree Thanikachalam's music season card, header 2026 - 27, mark #qfrlive.
 * The portrait card has four dates. A second card continues from 25 Dec through 14 Jan.
 * Date cells do not print a year. December is read as 2026 and January as 2027 from that header.
 * The portrait does not name an instrument. No finish, fare, or ticket link is printed.
 */
export const subhasreeThanikachalam: MusicArtist = {
  slug: "subhasree-thanikachalam",
  name: "Subhasree Thanikachalam",
  role: "Music season",
  summary:
    "Music season 2026 - 27 from Subhasree Thanikachalam's card, marked #qfrlive. Nine dates run from 11 December 2026 to 14 January 2027. The year is printed once in the header, not on each date. Only 11 Dec (6.45 pm) and 19th DEC (9 am) print a start. The other seven dates stay on this page. The portrait does not name an instrument. Spellings stay as printed, including பார'தீ, SAMAVITHA, KALAYANRAMAN, KALAYANARAMAN, THRIUVAIYARU, Padhatti, RKAY Covention, and Channaiyil. The 11 Dec line links the Margazhi Maha Utsavam listing, which prints BHARA\"THEE\" and shorter accompanist names. No finish, fare, or ticket link is printed.",
  ticketUrl: null,
  ticketLabel: null,
  poster: POSTER,
  sourceNote:
    "Dates, programmes, halls, and the two printed start times are taken from Subhasree Thanikachalam's music season cards, header 2026 - 27. The second card is docs/music-season-sources/subhasree-thanikachalam-music-season-2026-27-card-2.png. Spellings stay as printed. The 11 December listing keeps the Margazhi Maha Utsavam poster's programme and accompanist line. mychennaicity.in does not sell these tickets.",
  concerts: [
    row({
      id: "margazhi-maha-utsavam",
      title: "பார'தீ - The multifacets of MAHAKAVI",
      date: "2026-12-11",
      startHour: 18,
      startMinute: 45,
      venueName: "Youth Hostel auditorium",
      localityLabel: "Indra Nagar",
      eventSlug: SUBHASREE_MAHA_UTSAVAM_EVENT_SLUG,
      withLine: "SAINDHAVI, VIDYA KALAYANRAMAN & VINAYA",
      organiser: "MARGAZHI MAHA UTSAVAM",
      note: "The card prints 11 Dec - 6.45 pm, at MARGAZHI MAHA UTSAVAM, Youth Hostel auditorium, Indra Nagar, and ALL ARE WELCOME. The Margazhi Maha Utsavam poster for this slot prints BHARA\"THEE\" / The Multifacets of Mahakavi and Vidya, Vinaya & Saindhavi. This card links that listing.",
    }),
    row({
      id: "vani-mahal",
      title: "Romancing with the ragas",
      date: "2026-12-19",
      startHour: 9,
      startMinute: 0,
      venueName: "VANI MAHAL",
      localityLabel: "T Nagar",
      eventSlug: "subhasree-thanikachalam-romancing-with-the-ragas-vani-mahal-19-dec-2026",
      withLine: "SAMAVITHA, SANTHOSH, VIGNESWAR & VENKAT",
      organiser: null,
      note: "The card prints 19th DEC - 9 am, காதலாகி கசிந்து…, Romancing with the ragas, A musical conversation and Demonstration #qfrlive, at VANI MAHAL, T NAGAR, and ALL ARE WELCOME. The Isai Vizha sheet lists a 6.30 PM concert at Vani Mahal on 19 December. That row is a different time.",
    }),
    row({
      id: "sankara-vidyashram",
      title: "ARAARO!! ARIRAARO!! - The lullabies of film music",
      date: "2026-12-21",
      startHour: null,
      startMinute: null,
      venueName: "Sankara Vidyashram",
      localityLabel: "Thiruvanmiyur",
      withLine: "SANTHOSH & RISHIPRIYA",
      organiser: null,
      note: "The card prints 21 DEC, An unplugged musical evening #qfrlive, at Sankara Vidyashram, Thiruvanmiyur, Chennai, and ALL ARE WELCOME.",
    }),
    row({
      id: "desiga-vidya-bhavanam",
      title: "CINEMAMUM SINGARAVELANUM - for the Padhatti festival",
      date: "2026-12-23",
      startHour: null,
      startMinute: null,
      venueName: "Desiga Vidya Bhavanam",
      venueAddress:
        "Desiga Vidya Bhavanam, 27 Venkatesa Agraharam Road, Mylapore, Chennai",
      localityLabel: "Mylapore",
      street: true,
      withLine: "SAINDHAVI & VINAYA",
      organiser: null,
      note: "The card prints 23 Dec, at Desiga Vidya Bhavanam, 27 Venkatesa Agraharam Road, Mylapore, and ALL ARE WELCOME.",
    }),
    row({
      id: "chennaiyil-thriuvaiyaru",
      title: "ANDRUM INDRUM - A fusion with film songs from various years",
      date: "2026-12-25",
      startHour: null,
      startMinute: null,
      venueName: "Kamarajar Arangam",
      localityLabel: "Chennai",
      withLine: "SANTHOSH, PAVITHRA, DISHA PRAKASH & MAGIZHAN PARITHI",
      organiser: "CHENNAIYIL THRIUVAIYARU",
      note: "The card prints 25 DEC, #qfrlive, at CHENNAIYIL THRIUVAIYARU, Kamarajar Arangam, Chennai, and ALL ARE WELCOME.",
    }),
    row({
      id: "gayathri-fine-arts",
      title:
        "“மாதர் திரை மாணிக்கங்கள் - திரையிசையில் மின்னிய கர்நாடக இசைக் குயில்கள்”",
      date: "2026-12-26",
      startHour: null,
      startMinute: null,
      venueName: "KRISHNA SARAS HALL",
      venueAddress: "KRISHNA SARAS HALL, P S SIVASAMY SALAI, CHENNAI",
      localityLabel: "Chennai",
      street: true,
      withLine: "VIDYA KALAYANARAMAN & SAMANVITHA, Vigneshwar V G and Venkat",
      organiser: "GAYATHRI FINE ARTS",
      note: "The card prints 26 DEC, #qfrlive, at GAYATHRI FINE ARTS, at KRISHNA SARAS HALL, P S SIVASAMY SALAI, CHENNAI.",
    }),
    row({
      id: "nada-brahmam-velachery",
      title: "NADA BRAHMAM VELACHERY - #qfrlive - CLASSIC CLASSICALS",
      date: "2026-12-27",
      startHour: null,
      startMinute: null,
      venueName: "NADA BRAHMAM VELACHERY",
      localityLabel: "Velachery",
      withLine: "SANTHOSH, SAMANVITHA & RISHIPRIYA",
      organiser: null,
      note: "The card prints 27 DEC and does not print a separate hall. Velachery is inside the programme line. The word Chennai is not on this line.",
    }),
    row({
      id: "cosmopolitan-club",
      title: "cosmopolitan club - Private event",
      date: "2027-01-09",
      startHour: null,
      startMinute: null,
      venueName: "Chennai Cosmopolitan Club",
      localityLabel: "Chennai",
      withLine:
        "SANTHOSH, SAI VIGNESH, PAVITHRA SHYAM, MANI, HARISH, KARTHIK, DURAI, KABILAN, VENKAT, SHRI HARI, LALIT, SHIVA",
      organiser: null,
      note: "The card prints 9 JAN, cosmopolitan club - Private event, at Chennai Cosmopolitan Club. The second and third name lines do not repeat with.",
    }),
    row({
      id: "rkay-covention",
      title: "RKAY Covention, Neelankarai- Channaiyil Sangeet Utsav",
      date: "2027-01-14",
      startHour: null,
      startMinute: null,
      venueName: "RKAY Covention",
      localityLabel: "Neelankarai",
      withLine: null,
      organiser: null,
      note: "The card prints jan 14 and the names Disha, Magizhan, Samanvitha, Santhosh. It does not print the word with.",
    }),
  ],
  related: [
    { href: "/chennai-local-events", label: "Chennai local events" },
    { href: MARGAZHI_DESK_PATH, label: "Margazhi kutcheri desk" },
    { href: CHENNAI_FESTIVALS_GUIDE_PATH, label: "Chennai festivals calendar" },
    { href: "/music#margazhi-maha-utsavam", label: "Margazhi Maha Utsavam sheet" },
  ],
};
