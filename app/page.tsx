"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

// ─── Types ───────────────────────────────────────────────────────────────────

type DriveInfo = { from?: string; to?: string; duration: string; distance?: string };

type TimelineEntry = {
  time: string;
  title: string;
  subtitle?: string;
  icon?: string;
  details?: string[];
  drive?: DriveInfo;
  location?: string;
};

type ReservationLevel = "required" | "recommended" | "not-needed";

type RestaurantRecommendation = {
  name: string;
  area: string;
  meal: "Esmorzar" | "Dinar" | "Sopar" | "Berena";
  cuisine: string;
  reservation: ReservationLevel;
  reservationNote: string;
  notes?: string;
  mapsQuery: string;
  priceLevel?: "€" | "€€" | "€€€";
};

type DayPlan = {
  id: number;
  slug?: string;
  weekday: string;
  date?: string;
  dateShort: string;
  label?: string;
  headline: string;
  title?: string;
  emoji: string;
  mood?: string;
  items: TimelineEntry[];
  restaurants: RestaurantRecommendation[];
};

type MapLocation = { id: string; name: string; query: string; lat: number; lng: number };

type GalleryPhoto = { id: string; src: string; alt: string };

// ─── Data ────────────────────────────────────────────────────────────────────

const days: DayPlan[] = [
  {
    id: 1,
    slug: "1",
    weekday: "Divendres",
    date: "7 d'agost",
    dateShort: "7 AGOST",
    label: "Dia 1",
    headline: "ARRIBADA + OIA",
    title: "Arribada + nit a Oia",
    emoji: "✈️",
    mood: "Aterrem, soparem a Oia i cap a dormir.",
    items: [
      { time: "15:35", title: "Vol Barcelona → Santorini", icon: "plane" },
      {
        time: "19:50",
        title: "Aeroport de Santorini",
        subtitle: "Arribada i recollida de maletes.",
        icon: "location",
        location: "Aeroport de Santorini",
      },
      {
        time: "20:00",
        title: "Cotxe de lloguer",
        subtitle: "Recollir el cotxe a l'aeroport.",
        icon: "car",
      },
      {
        time: "20:30",
        title: "Aeroport → Hotel",
        subtitle: "Mare Nostrum Santo, Baxedes Beach.",
        icon: "car",
        drive: { from: "Aeroport", to: "Hotel", duration: "20 min", distance: "17 km" },
        location: "Mare Nostrum Santo",
      },
      {
        time: "21:00",
        title: "Check-in hotel",
        subtitle: "Mare Nostrum Santo.",
        icon: "hotel",
        location: "Mare Nostrum Santo",
      },
      {
        time: "21:30",
        title: "Hotel → Oia",
        icon: "car",
        drive: { from: "Hotel", to: "Oia", duration: "6 min" },
      },
      {
        time: "21:45",
        title: "Passeig nocturn Oia",
        subtitle: "Castell, miradors, botigues, gelat o copa.",
        icon: "walk",
        location: "Oia",
      },
      { time: "22:30", title: "Sopar a Oia", icon: "food", location: "Oia" },
      {
        time: "00:00",
        title: "Oia → Hotel",
        icon: "car",
        drive: { from: "Oia", to: "Hotel", duration: "6 min" },
      },
    ],
    restaurants: [
      {
        name: "Karma",
        area: "Oia",
        meal: "Sopar",
        cuisine: "Cuina grega tradicional, terrassa amb vistes.",
        reservation: "recommended",
        reservationNote:
          "A l'agost convé reservar 2–3 dies abans. Si no hi ha taula, arribeu cap a les 21:00.",
        notes: "Opció més relaxed per al primer sopar després del vol.",
        mapsQuery: "Karma Restaurant Oia Santorini",
        priceLevel: "€€",
      },
      {
        name: "Pelekanos",
        area: "Oia",
        meal: "Sopar",
        cuisine: "Grec mediterrani, vistes a la caldera.",
        reservation: "required",
        reservationNote:
          "Reserva obligatòria a l'agost, especialment per sopar amb posta de sol.",
        notes: "Ideal si voleu sopar mirant la caldera el primer dia.",
        mapsQuery: "Pelekanos Restaurant Oia Santorini",
        priceLevel: "€€€",
      },
      {
        name: "Ambrosia & Nectar",
        area: "Oia",
        meal: "Sopar",
        cuisine: "Cuina grega i mediterrània, molt bon ambient.",
        reservation: "required",
        reservationNote:
          "Cal reservar amb antelació. Poques taules amb vistes.",
        mapsQuery: "Ambrosia and Nectar Oia Santorini",
        priceLevel: "€€€",
      },
    ],
  },
  {
    id: 2,
    slug: "2",
    weekday: "Dissabte",
    date: "8 d'agost",
    dateShort: "8 AGOST",
    label: "Dia 2",
    headline: "OIA + AMMOUDI + IMEROVIGLI",
    title: "Oia matí + Ammoudi + capvespre Imerovigli",
    emoji: "🌅",
    mood: "Oia de bon matí, mar a la tarda, capvespre a Imerovigli.",
    items: [
      { time: "07:30", title: "Esmorzar", icon: "food" },
      {
        time: "08:00",
        title: "Hotel → Oia",
        icon: "car",
        drive: { from: "Hotel", to: "Oia", duration: "6 min" },
      },
      {
        time: "08:10",
        title: "Visita Oia",
        subtitle: "Blue Domes, castell, molí, miradors.",
        icon: "walk",
        location: "Oia",
      },
      {
        time: "11:30",
        title: "Oia → Ammoudi Bay",
        icon: "car",
        drive: { from: "Oia", to: "Ammoudi Bay", duration: "5 min" },
      },
      {
        time: "12:00",
        title: "Dinar Ammoudi Bay",
        subtitle: "Peix fresc. Reservar abans.",
        icon: "food",
        location: "Ammoudi Bay",
      },
      {
        time: "14:00",
        title: "Ammoudi → Hotel",
        icon: "car",
        drive: { from: "Ammoudi Bay", to: "Hotel", duration: "10 min" },
      },
      { time: "14:15", title: "Descans / piscina", icon: "beach" },
      {
        time: "17:30",
        title: "Hotel → Imerovigli",
        icon: "car",
        drive: { from: "Hotel", to: "Imerovigli", duration: "15 min" },
      },
      {
        time: "18:00",
        title: "Imerovigli + caldera",
        subtitle: "Skaros Rock, miradors, capvespre.",
        icon: "sunset",
        location: "Imerovigli",
      },
      { time: "20:30", title: "Sopar Imerovigli", icon: "food" },
      {
        time: "22:30",
        title: "Imerovigli → Hotel",
        icon: "car",
        drive: { from: "Imerovigli", to: "Hotel", duration: "15 min" },
      },
    ],
    restaurants: [
      {
        name: "Dimitris Ammoudi Taverna",
        area: "Ammoudi Bay",
        meal: "Dinar",
        cuisine: "Peix i marisc fresc al port, molt típic.",
        reservation: "required",
        reservationNote:
          "Reserva imprescindible per dinar. Trucar o reservar online 1–2 dies abans.",
        notes: "Coincideix amb el dinar del planning. Arribeu 10 min abans.",
        mapsQuery: "Dimitris Ammoudi Taverna Santorini",
        priceLevel: "€€€",
      },
      {
        name: "Katina Fish Taverna",
        area: "Ammoudi Bay",
        meal: "Dinar",
        cuisine: "Taverna de peix al peu de les roques.",
        reservation: "required",
        reservationNote:
          "Molt concorreguda a l'agost. Reservar obligatori per dinar.",
        mapsQuery: "Katina Fish Taverna Ammoudi Santorini",
        priceLevel: "€€",
      },
      {
        name: "Mezzo Restaurant",
        area: "Imerovigli",
        meal: "Sopar",
        cuisine: "Grec modern, vistes espectaculars a la caldera.",
        reservation: "recommended",
        reservationNote:
          "Reserva molt recomanada per sopar (postes de sol). Sense reserva podeu esperar.",
        notes: "Perfecte per acabar el dia després del capvespre a Imerovigli.",
        mapsQuery: "Mezzo Restaurant Imerovigli Santorini",
        priceLevel: "€€€",
      },
      {
        name: "Avaton Restaurant",
        area: "Imerovigli",
        meal: "Sopar",
        cuisine: "Alta cuina grega, entorn molt cuidat.",
        reservation: "required",
        reservationNote:
          "Reserva necessària. Poques places i molt demandat a l'agost.",
        mapsQuery: "Avaton Restaurant Imerovigli Santorini",
        priceLevel: "€€€",
      },
    ],
  },
  {
    id: 3,
    slug: "3",
    weekday: "Diumenge",
    date: "9 d'agost",
    dateShort: "9 AGOST",
    label: "Dia 3",
    headline: "CATAMARÀ CALDERA",
    title: "Catamarà per la caldera",
    emoji: "⛵",
    mood: "El dia del catamarà. Res de córrer.",
    items: [
      { time: "09:00", title: "Esmorzar", icon: "food" },
      { time: "10:30", title: "Preparar excursió", icon: "beach" },
      {
        time: "11:00",
        title: "Hotel → Port Athinios",
        icon: "car",
        drive: { from: "Hotel", to: "Port Athinios", duration: "35 min" },
        location: "Port Athinios",
      },
      {
        time: "12:00",
        title: "Excursió catamarà",
        subtitle: "Caldera, volcà, platges, snorkel, dinar a bord.",
        icon: "boat",
      },
      {
        time: "18:00",
        title: "Tornada al port",
        icon: "location",
        location: "Port Athinios",
      },
      {
        time: "18:30",
        title: "Port → Hotel",
        icon: "car",
        drive: { from: "Port Athinios", to: "Hotel", duration: "35 min" },
      },
      { time: "19:15", title: "Dutxa + piscina", icon: "beach" },
      {
        time: "21:00",
        title: "Sopar",
        subtitle: "A prop de l'hotel o a Oia.",
        icon: "food",
        drive: { from: "Hotel", to: "Oia", duration: "6 min" },
      },
    ],
    restaurants: [
      {
        name: "Excursió en catamarà",
        area: "Caldera",
        meal: "Dinar",
        cuisine: "Dinar inclòs a bord (normalment bbq o grec).",
        reservation: "required",
        reservationNote:
          "La reserva del catamarà ja inclou el dinar. Confirmar hora de sortida i menú al reservar.",
        notes: "No cal reservar restaurant extra per dinar — ja esteu cobertes.",
        mapsQuery: "Port Athinios Santorini",
        priceLevel: "€€",
      },
      {
        name: "Thalassini",
        area: "Baxedes Beach",
        meal: "Sopar",
        cuisine: "Peix i marisc, molt a prop de l'hotel.",
        reservation: "recommended",
        reservationNote:
          "Reserva recomanada. A 5 min de l'hotel — ideal després del catamarà.",
        notes: "Opció còmoda si voleu sopar a prop sense tornar a pujar a Oia.",
        mapsQuery: "Thalassini Golden Beach Ftelos Santorini",
        priceLevel: "€€€",
      },
      {
        name: "Pitogyros Traditional Greek House",
        area: "Oia",
        meal: "Sopar",
        cuisine: "Gyros, souvlaki i plats grecs informal.",
        reservation: "not-needed",
        reservationNote:
          "Normalment sense reserva. Cua a l'agost, però es renova ràpid.",
        notes: "Bona opció ràpida i econòmica si arribeu cansades del catamarà.",
        mapsQuery: "Pitogyros Oia Santorini",
        priceLevel: "€",
      },
    ],
  },
  {
    id: 4,
    slug: "4",
    weekday: "Dilluns",
    date: "10 d'agost",
    dateShort: "10 AGOST",
    label: "Dia 4",
    headline: "AKROTIRI + PYRGOS + VINS",
    title: "Akrotiri + Red Beach + Pyrgos + Santo Wines",
    emoji: "🍷",
    mood: "Sud de l'illa, vi i capvespre.",
    items: [
      { time: "08:00", title: "Esmorzar", icon: "food" },
      {
        time: "08:45",
        title: "Hotel → Akrotiri",
        icon: "car",
        drive: { from: "Hotel", to: "Akrotiri", duration: "35 min", distance: "24 km" },
      },
      {
        time: "09:30",
        title: "Jaciment Akrotiri",
        subtitle: "Visita arqueològica.",
        icon: "location",
        location: "Akrotiri",
      },
      {
        time: "11:00",
        title: "Akrotiri → Far",
        icon: "car",
        drive: { from: "Akrotiri", to: "Far d'Akrotiri", duration: "7 min" },
      },
      {
        time: "11:15",
        title: "Far d'Akrotiri",
        subtitle: "Vistes al mar i fotos.",
        icon: "sunset",
        location: "Far d'Akrotiri",
      },
      {
        time: "11:45",
        title: "Far → Red Beach",
        icon: "car",
        drive: { from: "Far d'Akrotiri", to: "Red Beach", duration: "8 min" },
      },
      {
        time: "12:00",
        title: "Red Beach",
        subtitle: "Veure la platja i fotos.",
        icon: "beach",
        location: "Red Beach Santorini",
      },
      { time: "13:15", title: "Dinar prop Akrotiri", icon: "food" },
      {
        time: "15:30",
        title: "Red Beach → Pyrgos",
        icon: "car",
        drive: { from: "Red Beach", to: "Pyrgos", duration: "20 min" },
      },
      {
        time: "16:00",
        title: "Passeig Pyrgos",
        subtitle: "Castell, cafeteria, vistes.",
        icon: "walk",
        location: "Pyrgos Santorini",
      },
      {
        time: "18:00",
        title: "Pyrgos → Santo Wines",
        icon: "car",
        drive: { from: "Pyrgos", to: "Santo Wines", duration: "8 min" },
      },
      {
        time: "18:15",
        title: "Santo Wines",
        subtitle: "Vi, capvespre. Reservar abans.",
        icon: "sunset",
        location: "Santo Wines Santorini",
      },
      {
        time: "20:30",
        title: "Santo Wines → Hotel",
        icon: "car",
        drive: { from: "Santo Wines", to: "Hotel", duration: "20 min" },
      },
    ],
    restaurants: [
      {
        name: "To Psaraki",
        area: "Vlychada",
        meal: "Dinar",
        cuisine: "Peix i marisc premium, vistes al port.",
        reservation: "recommended",
        reservationNote:
          "Reserva molt recomanada per dinar. Trucar el mateix dia al matí si cal.",
        notes: "A prop d'Akrotiri — encaixa bé després de Red Beach.",
        mapsQuery: "To Psaraki Vlychada Santorini",
        priceLevel: "€€€",
      },
      {
        name: "The Cave of Nikolas",
        area: "Akrotiri",
        meal: "Dinar",
        cuisine: "Taverna de platja, peix fresc i ambdiente relaxed.",
        reservation: "not-needed",
        reservationNote:
          "Normalment no cal reserva per dinar entre setmana. A l'agost, arribar abans de les 13:00.",
        notes: "Alternativa més informal si no voleu reservar.",
        mapsQuery: "The Cave of Nikolas Akrotiri Santorini",
        priceLevel: "€€",
      },
      {
        name: "Metaxi Mas",
        area: "Pyrgos",
        meal: "Sopar",
        cuisine: "Cuina creativa grega, terrassa amb vistes.",
        reservation: "recommended",
        reservationNote:
          "Reserva recomanada per sopar. Podeu combinar-ho amb la visita a Pyrgos.",
        notes: "Opció si voleu sopar abans o després de Santo Wines.",
        mapsQuery: "Metaxi Mas Pyrgos Santorini",
        priceLevel: "€€",
      },
      {
        name: "Santo Wines",
        area: "Pyrgos",
        meal: "Berena",
        cuisine: "Tast de vins + plats per compartir amb vistes a la caldera.",
        reservation: "required",
        reservationNote:
          "Reserva necessària per la degustació al capvespre (ja al planning).",
        notes: "Podeu picar alguna cosa amb el vi — no cal sopar gros després.",
        mapsQuery: "Santo Wines Santorini",
        priceLevel: "€€",
      },
    ],
  },
  {
    id: 5,
    slug: "5",
    weekday: "Dimarts",
    date: "11 d'agost",
    dateShort: "11 AGOST",
    label: "Dia 5",
    headline: "TORNADA BARCELONA",
    title: "Tornada Barcelona",
    emoji: "🛫",
    mood: "Maletes, cotxe i cap a casa.",
    items: [
      { time: "08:00", title: "Esmorzar", icon: "food" },
      { time: "09:00", title: "Check-out", icon: "hotel" },
      {
        time: "09:30",
        title: "Hotel → Aeroport",
        icon: "car",
        drive: { from: "Hotel", to: "Aeroport", duration: "20 min" },
      },
      {
        time: "10:00",
        title: "Devolució cotxe",
        subtitle: "Aeroport de Santorini.",
        icon: "location",
        location: "Aeroport de Santorini",
      },
      { time: "12:25", title: "Vol Santorini → Barcelona", icon: "plane" },
      { time: "14:45", title: "Arribada Barcelona", icon: "location" },
    ],
    restaurants: [
      {
        name: "Galini Cafe",
        area: "Baxedes Beach",
        meal: "Esmorzar",
        cuisine: "Esmorzar grec, cafè, pastissos i sucs.",
        reservation: "not-needed",
        reservationNote:
          "No cal reserva. Ideal abans del check-out si l'hotel no inclou esmorzar.",
        notes: "A prop de l'hotel — ràpid abans de marxar a l'aeroport.",
        mapsQuery: "Galini Cafe Baxedes Santorini",
        priceLevel: "€",
      },
      {
        name: "Mare Nostrum Santo (hotel)",
        area: "Baxedes Beach",
        meal: "Esmorzar",
        cuisine: "Esmorzar a l'hotel si el teniu inclòs.",
        reservation: "not-needed",
        reservationNote:
          "Consultar horari d'esmorzar amb recepció la nit anterior.",
        notes: "La opció més còmoda el dia de la tornada.",
        mapsQuery: "Mare Nostrum Santo Santorini",
        priceLevel: "€€",
      },
    ],
  },
];

const galleryPhotos: GalleryPhoto[] = [
  { id: "s1", src: "/gallery/s1.jpg", alt: "Foto 1" },
  { id: "s2", src: "/gallery/s2.jpg", alt: "Foto 2" },
  { id: "s3", src: "/gallery/s3.jpg", alt: "Foto 3" },
  { id: "s4", src: "/gallery/s4.jpg", alt: "Foto 4" },
  { id: "s5", src: "/gallery/s5.jpg", alt: "Foto 5" },
  { id: "s6", src: "/gallery/s6.jpg", alt: "Foto 6" },
  { id: "s7", src: "/gallery/s7.jpg", alt: "Foto 7" },
  { id: "s8", src: "/gallery/s8.jpg", alt: "Foto 8" },
];

const mapLocations: MapLocation[] = [
  { id: "hotel", name: "Mare Nostrum Santo", query: "Mare Nostrum Santo Santorini", lat: 36.4612, lng: 25.3748 },
  { id: "oia", name: "Oia", query: "Oia Santorini", lat: 36.4618, lng: 25.3753 },
  { id: "ammoudi", name: "Ammoudi Bay", query: "Ammoudi Bay Santorini", lat: 36.4594, lng: 25.3689 },
  { id: "imerovigli", name: "Imerovigli", query: "Imerovigli Santorini", lat: 36.4317, lng: 25.4267 },
  { id: "port", name: "Port Athinios", query: "Port Athinios Santorini", lat: 36.3867, lng: 25.4292 },
  { id: "akrotiri", name: "Akrotiri", query: "Akrotiri Archaeological Site Santorini", lat: 36.3517, lng: 25.4033 },
  { id: "lighthouse", name: "Far d'Akrotiri", query: "Akrotiri Lighthouse Santorini", lat: 36.3389, lng: 25.3667 },
  { id: "red-beach", name: "Red Beach", query: "Red Beach Santorini", lat: 36.3489, lng: 25.3961 },
  { id: "pyrgos", name: "Pyrgos", query: "Pyrgos Santorini", lat: 36.3833, lng: 25.45 },
  { id: "santo-wines", name: "Santo Wines", query: "Santo Wines Santorini", lat: 36.3903, lng: 25.4236 },
  { id: "airport", name: "Aeroport de Santorini", query: "Santorini Airport", lat: 36.3992, lng: 25.4794 },
];

const locationQueryMap: Record<string, string> = Object.fromEntries(
  mapLocations.map((loc) => [loc.name, loc.query]),
);
locationQueryMap["Aeroport de Santorini"] = "Santorini Airport";
locationQueryMap["Mare Nostrum Santo"] = "Mare Nostrum Santo Santorini";
locationQueryMap["Akrotiri"] = "Akrotiri Archaeological Site Santorini";
locationQueryMap["Far d'Akrotiri"] = "Akrotiri Lighthouse Santorini";
locationQueryMap["Red Beach"] = "Red Beach Santorini";
locationQueryMap["Red Beach Santorini"] = "Red Beach Santorini";
locationQueryMap["Pyrgos"] = "Pyrgos Santorini";
locationQueryMap["Pyrgos Santorini"] = "Pyrgos Santorini";
locationQueryMap["Santo Wines"] = "Santo Wines Santorini";
locationQueryMap["Santo Wines Santorini"] = "Santo Wines Santorini";
locationQueryMap["Port Athinios"] = "Port Athinios Santorini";

function getGoogleMapsUrl(query: string) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

const reservationLabels: Record<ReservationLevel, { label: string; className: string }> = {
  required: { label: "Reserva necessària", className: "border-fuchsia bg-fuchsia/10 text-fuchsia" },
  recommended: { label: "Reserva recomanada", className: "border-s-blue/25 bg-s-blue/5 text-s-blue-dark" },
  "not-needed": { label: "Sense reserva", className: "border-s-blue/15 text-stone" },
};

// ─── UI ────────────────────────────────────────────────────────────────────────

function HeroShellMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 80" fill="none" className={className} xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <circle cx="40" cy="40" r="36" stroke="currentColor" strokeWidth="0.75" />
      <circle cx="40" cy="40" r="32" stroke="currentColor" strokeWidth="0.75" />
      <path d="M40 18 C28 22 22 32 24 44 C26 54 32 60 40 62 C48 60 54 54 56 44 C58 32 52 22 40 18Z" stroke="currentColor" strokeWidth="0.9" strokeLinejoin="round" />
      {[22, 30, 38, 46, 54].map((y) => (
        <path key={y} d={`M28 ${y} Q40 ${y + 4} 52 ${y}`} stroke="currentColor" strokeWidth="0.6" strokeLinecap="round" />
      ))}
    </svg>
  );
}

function MapsLink({ query }: { query: string }) {
  return (
    <a href={getGoogleMapsUrl(query)} target="_blank" rel="noopener noreferrer" className="shrink-0 text-[10px] font-bold tracking-[0.2em] text-fuchsia md:text-xs">
      GOOGLE MAPS
    </a>
  );
}

function DriveChip({ drive }: { drive: DriveInfo }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-fuchsia/30 bg-fuchsia/5 px-3 py-1 text-xs font-bold text-fuchsia">
      🚗 {drive.duration.toUpperCase()}
      {drive.distance && <span className="text-s-blue-dark/50">· {drive.distance}</span>}
    </span>
  );
}

function TimelineItem({ entry }: { entry: TimelineEntry }) {
  const locationQuery = entry.location ? locationQueryMap[entry.location] ?? null : null;
  const time = (entry.time.split(/[–-]/)[0]?.trim() ?? entry.time).toLowerCase();
  const subtitle = entry.subtitle ?? (entry.details?.length ? entry.details.join(". ") : undefined);

  return (
    <article className="grid grid-cols-[3.5rem_1fr] gap-x-4 gap-y-1 border-b border-s-blue/15 py-6 md:grid-cols-[4.5rem_1fr_auto] md:gap-x-6">
      <time className="pt-1 text-xs font-bold tabular-nums text-fuchsia md:text-sm">{time}</time>
      <div className="min-w-0">
        <h3 className="font-display text-lg leading-snug text-s-blue-dark md:text-xl">{entry.title}</h3>
        {subtitle && <p className="mt-1.5 text-sm leading-relaxed text-s-blue/70">{subtitle}</p>}
        {entry.drive && <div className="mt-3"><DriveChip drive={entry.drive} /></div>}
      </div>
      <div className="col-start-2 flex items-start justify-end md:col-start-3 md:row-span-2 md:pt-1">
        {locationQuery && <MapsLink query={locationQuery} />}
      </div>
    </article>
  );
}

function RestaurantList({ restaurants }: { restaurants: RestaurantRecommendation[] }) {
  if (!restaurants.length) return null;
  return (
    <section className="mt-14 border-t border-s-blue/15 pt-10">
      <h2 className="font-display text-2xl text-s-blue-dark md:text-3xl">On menjar</h2>
      <p className="mt-1 font-sans text-sm text-fuchsia">Recomanacions per aquest dia</p>
      <ul className="mt-6 space-y-4">
        {restaurants.map((r) => {
          const badge = reservationLabels[r.reservation];
          return (
            <li key={r.name} className="rounded-xl border border-s-blue/15 p-4 md:p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-sans text-base font-medium text-s-blue-dark md:text-lg">{r.name}</h3>
                    {r.priceLevel && <span className="font-sans text-xs text-stone">{r.priceLevel}</span>}
                  </div>
                  <p className="mt-1 font-sans text-xs uppercase tracking-[0.15em] text-fuchsia">{r.meal} · {r.area}</p>
                  <p className="mt-2 font-sans text-sm text-s-blue/80">{r.cuisine}</p>
                </div>
                <span className={`shrink-0 rounded-full border px-3 py-1 font-sans text-[10px] font-medium uppercase tracking-wide ${badge.className}`}>{badge.label}</span>
              </div>
              <p className="mt-3 font-sans text-sm leading-relaxed text-s-blue-dark/80">{r.reservationNote}</p>
              {r.notes && <p className="mt-2 font-sans text-sm leading-relaxed text-stone">{r.notes}</p>}
              <div className="mt-3"><MapsLink query={r.mapsQuery} /></div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

function DaySection({ day }: { day: DayPlan }) {
  return (
    <div className="pb-16 pt-10 md:pt-14">
      <div className="mx-auto max-w-5xl px-5 md:px-8">
        <div className="mb-10 border-b border-s-blue/15 pb-8">
          <p className="text-2xl md:text-3xl">{day.emoji}</p>
          <h2 className="font-display mt-2 text-[clamp(2.2rem,8vw,3.75rem)] leading-tight text-s-blue-dark">Dia {day.id}</h2>
          <p className="mt-3 text-xs font-bold uppercase tracking-[0.2em] text-fuchsia">{day.weekday} · {day.dateShort}</p>
          <p className="font-display mt-2 text-lg text-s-blue md:text-xl">{day.headline}</p>
        </div>
        <div>{day.items.map((item) => <TimelineItem key={`${day.id}-${item.time}-${item.title}`} entry={item} />)}</div>
        <RestaurantList restaurants={day.restaurants} />
      </div>
    </div>
  );
}

type AppView = "home" | "planning" | "mapa";

function TripMap({ visible }: { visible: boolean }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<import("leaflet").Map | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    let cancelled = false;

    void (async () => {
      await import("leaflet/dist/leaflet.css");
      const L = (await import("leaflet")).default;
      if (cancelled || !containerRef.current) return;

      const map = L.map(containerRef.current, { scrollWheelZoom: true }).setView([36.393, 25.42], 10);
      mapRef.current = map;
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
        maxZoom: 18,
      }).addTo(map);
      const icon = L.divIcon({
        className: "",
        html: '<span style="display:block;width:14px;height:14px;background:#00009c;border:3px solid #bc507e;border-radius:50%"></span>',
        iconSize: [14, 14],
        iconAnchor: [7, 7],
      });
      const bounds = L.latLngBounds([]);
      mapLocations.forEach((loc) => {
        const latLng = L.latLng(loc.lat, loc.lng);
        bounds.extend(latLng);
        L.marker(latLng, { icon }).addTo(map).bindPopup(
          `<strong>${loc.name}</strong><br/><a href="${getGoogleMapsUrl(loc.query)}" target="_blank" rel="noopener noreferrer">Google Maps</a>`,
        );
      });
      if (bounds.isValid()) map.fitBounds(bounds, { padding: [40, 40], maxZoom: 12 });
    })();

    return () => {
      cancelled = true;
      mapRef.current?.remove();
      mapRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!visible || !mapRef.current) return;
    const timer = window.setTimeout(() => mapRef.current?.invalidateSize(), 100);
    return () => window.clearTimeout(timer);
  }, [visible]);

  return <div ref={containerRef} className="relative z-0 h-[55vh] min-h-[320px] w-full overflow-hidden rounded-2xl md:h-[520px]" />;
}

function SiteHeader({
  view,
  activeDay,
  onViewChange,
  onDayChange,
}: {
  view: AppView;
  activeDay: number;
  onViewChange: (view: AppView) => void;
  onDayChange: (dayId: number) => void;
}) {
  return (
    <header className="sticky top-0 z-[100] border-b border-s-blue/10 bg-pastel/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 md:px-6">
        <button type="button" onClick={() => onViewChange("home")} className="font-display text-xl text-s-blue-dark md:text-2xl">
          Santorini
        </button>
        <nav className="flex items-center gap-6">
          <button
            type="button"
            onClick={() => onViewChange("planning")}
            className={`font-sans text-[11px] font-medium uppercase tracking-[0.25em] md:text-xs ${view === "planning" ? "text-fuchsia underline decoration-1 underline-offset-[5px]" : "text-s-blue-dark hover:text-fuchsia"}`}
          >
            Planning
          </button>
          <button
            type="button"
            onClick={() => onViewChange("mapa")}
            className={`font-sans text-[11px] font-medium uppercase tracking-[0.25em] md:text-xs ${view === "mapa" ? "text-fuchsia underline decoration-1 underline-offset-[5px]" : "text-s-blue-dark hover:text-fuchsia"}`}
          >
            Mapa
          </button>
        </nav>
      </div>
      {view === "planning" && (
        <div className="overflow-x-auto border-b border-s-blue/10 bg-pastel/80">
          <div className="mx-auto flex max-w-5xl gap-6 px-5 py-3 md:gap-10 md:px-8">
            {days.map((day) => (
              <button
                key={day.id}
                type="button"
                onClick={() => onDayChange(day.id)}
                className={`shrink-0 font-sans text-[11px] font-medium uppercase tracking-[0.2em] md:text-xs ${activeDay === day.id ? "text-fuchsia" : "text-stone hover:text-s-blue-dark"}`}
              >
                DIA {day.id}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}

function PhotoGallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const close = useCallback(() => setActiveIndex(null), []);
  const goPrev = useCallback(() => setActiveIndex((i) => (i === null ? null : (i - 1 + galleryPhotos.length) % galleryPhotos.length)), []);
  const goNext = useCallback(() => setActiveIndex((i) => (i === null ? null : (i + 1) % galleryPhotos.length)), []);
  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") close(); if (e.key === "ArrowLeft") goPrev(); if (e.key === "ArrowRight") goNext(); };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", onKey); };
  }, [activeIndex, close, goNext, goPrev]);
  const activePhoto = activeIndex !== null ? galleryPhotos[activeIndex] : null;

  return (
    <>
      <section id="descobrir" className="px-4 py-12 md:px-6 md:py-16">
        <div className="mx-auto max-w-6xl">
          <h2 className="font-display text-2xl text-s-blue-dark md:text-3xl">Descobrir</h2>
          <p className="mt-1 text-sm font-medium text-fuchsia">estiu · mediterrani · santorini</p>
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 md:gap-4">
            {galleryPhotos.map((photo, index) => (
              <button key={photo.id} type="button" onClick={() => setActiveIndex(index)} className="relative aspect-[3/4] cursor-pointer overflow-hidden rounded-lg bg-white" aria-label={`Obrir foto ${index + 1}`}>
                <Image src={photo.src} alt={photo.alt} fill className="object-cover" sizes="(max-width: 640px) 50vw, 25vw" />
              </button>
            ))}
          </div>
        </div>
      </section>
      {activePhoto && activeIndex !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-s-blue-dark/90 p-4" role="dialog" aria-modal onClick={close}>
          <button type="button" onClick={close} className="absolute right-4 top-4 p-2 text-white/80 hover:text-white" aria-label="Tancar"><X className="h-7 w-7" /></button>
          <button type="button" onClick={(e) => { e.stopPropagation(); goPrev(); }} className="absolute left-2 top-1/2 -translate-y-1/2 p-2 text-white/80 md:left-6"><ChevronLeft className="h-8 w-8 md:h-10 md:w-10" /></button>
          <div className="relative h-[70vh] w-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
            <Image src={activePhoto.src} alt={activePhoto.alt} fill className="object-contain" sizes="100vw" priority />
          </div>
          <button type="button" onClick={(e) => { e.stopPropagation(); goNext(); }} className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-white/80 md:right-6"><ChevronRight className="h-8 w-8 md:h-10 md:w-10" /></button>
          <p className="absolute bottom-6 text-sm font-medium text-white/70">{activeIndex + 1} / {galleryPhotos.length}</p>
        </div>
      )}
    </>
  );
}

// ─── Page ────────────────────────────────────────────────────────────────────

export default function Home() {
  const [view, setView] = useState<AppView>("home");
  const [activeDay, setActiveDay] = useState(1);
  const selectedDay = days.find((day) => day.id === activeDay) ?? days[0];

  const goToPlanning = () => {
    setView("planning");
    setActiveDay(1);
  };

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [view, activeDay]);

  return (
    <>
      <SiteHeader
        view={view}
        activeDay={activeDay}
        onViewChange={setView}
        onDayChange={setActiveDay}
      />
      <main className="relative z-0">
        {view === "home" && (
          <>
            <section className="relative flex min-h-[calc(100vh-72px)] flex-col items-center justify-center px-5 text-center">
              <div className="relative z-10 flex w-full max-w-2xl flex-col items-center">
                <HeroShellMark className="mb-5 h-14 w-14 text-s-blue-dark md:h-16 md:w-16" />
                <p className="font-script text-3xl leading-none text-s-blue-dark md:text-4xl">Viatge a</p>
                <h1 className="font-display mt-2 text-[clamp(2.8rem,11vw,5.5rem)] uppercase leading-none text-s-blue-dark">Santorini</h1>
                <p className="mt-5 max-w-xs text-[10px] font-medium uppercase tracking-[0.35em] text-s-blue md:text-[11px]">Oia · Caldera · Mar Egeu</p>
                <p className="font-script mt-4 text-xl text-fuchsia md:text-2xl">7 — 11 agost</p>
                <button
                  type="button"
                  onClick={goToPlanning}
                  className="mt-10 font-sans text-[10px] font-medium uppercase tracking-[0.3em] text-s-blue-dark underline decoration-fuchsia decoration-1 underline-offset-[6px] hover:text-fuchsia"
                >
                  Planning
                </button>
              </div>
              <div className="relative z-10 mt-16 flex flex-col items-center">
                <a href="#descobrir" className="font-sans text-[10px] font-medium uppercase tracking-[0.3em] text-fuchsia hover:text-s-blue-dark">
                  Descobrir ↓
                </a>
                <Image src="/shells-decor.png" alt="" width={424} height={898} aria-hidden className="mt-2 h-20 w-auto opacity-60 md:h-28" />
              </div>
            </section>
            <PhotoGallery />
          </>
        )}

        {view === "planning" && selectedDay && (
          <section className="border-t border-s-blue/10">
            <DaySection day={selectedDay} />
          </section>
        )}

        {view === "mapa" && (
          <section className="border-t border-s-blue/10 pb-10">
            <div className="px-5 py-10 md:px-8 md:py-12">
              <div className="mx-auto max-w-5xl">
                <h2 className="font-display text-[clamp(2.2rem,8vw,3.5rem)] leading-tight text-s-blue-dark">Mapa</h2>
                <p className="mt-3 max-w-md text-sm font-medium text-fuchsia">Tots els punts de l&apos;itinerari · clica per obrir Google Maps</p>
              </div>
            </div>
            <div className="relative z-0 mx-auto max-w-5xl px-5 pb-10 md:px-8">
              <div className="relative z-0 overflow-hidden rounded-2xl border border-s-blue/15 bg-white p-3 shadow-[3px_3px_0_0_#00009C] md:p-4">
                <TripMap visible={view === "mapa"} />
              </div>
              <ul className="mt-8 grid gap-2 pb-6 sm:grid-cols-2 lg:grid-cols-3">
                {mapLocations.map((location) => (
                  <li key={location.id}>
                    <a href={getGoogleMapsUrl(location.query)} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 rounded-xl border border-s-blue/15 bg-white px-4 py-3 text-sm font-bold text-s-blue-dark hover:border-fuchsia hover:text-fuchsia">
                      <span className="h-2 w-2 shrink-0 rounded-full bg-fuchsia" />
                      {location.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}
      </main>
    </>
  );
}
