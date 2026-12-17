"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  Check,
  Disc3,
  Headphones,
  MessageCircle,
  Mic2,
  Pause,
  Play,
  Search,
  Sparkles,
  Volume2,
} from "lucide-react";
import { formatDemoPrice, type ClientDemoConfig } from "@/data/clientDemos";

interface BeatTrack {
  id: string;
  title: string;
  genre: "Afrobeats" | "Amapiano" | "Afro-Trap";
  bpm: number;
  musicalKey: string;
  mp3Price: number;
  baseFreq: number;
  cover: string;
  tags: string[];
}

const TRACKS: BeatTrack[] = [
  {
    id: "lagos-nights",
    title: "Lagos Nights (Wizkid × Tems Vibe)",
    genre: "Afrobeats",
    bpm: 102,
    musicalKey: "F#m",
    mp3Price: 25000,
    baseFreq: 185,
    cover: "/demos/sonic/afrobeats-cover.jpg",
    tags: ["Smooth", "Guitar", "Summer"],
  },
  {
    id: "epe-logdrum",
    title: "Lekki Log Drum",
    genre: "Amapiano",
    bpm: 113,
    musicalKey: "Am",
    mp3Price: 25000,
    baseFreq: 220,
    cover: "/demos/sonic/hero-studio.jpg",
    tags: ["Club", "Log Drum", "Party"],
  },
  {
    id: "eko-bridge",
    title: "Eko Bridge Drill",
    genre: "Afro-Trap",
    bpm: 136,
    musicalKey: "Cm",
    mp3Price: 30000,
    baseFreq: 130.8,
    cover: "/demos/sonic/afrobeats-cover.jpg",
    tags: ["808", "Dark", "Street"],
  },
  {
    id: "palm-wine-bounce",
    title: "Palm Wine Bounce",
    genre: "Afrobeats",
    bpm: 106,
    musicalKey: "Dm",
    mp3Price: 25000,
    baseFreq: 146.8,
    cover: "/demos/sonic/hero-studio.jpg",
    tags: ["Melodic", "Sax", "Groove"],
  },
  {
    id: "island-amapiano",
    title: "VI Penthouse Groove",
    genre: "Amapiano",
    bpm: 115,
    musicalKey: "Gm",
    mp3Price: 30000,
    baseFreq: 196,
    cover: "/demos/sonic/afrobeats-cover.jpg",
    tags: ["Vocal Chop", "Shaker", "Bounce"],
  },
  {
    id: "mainland-anthem",
    title: "Mainland Anthem",
    genre: "Afro-Trap",
    bpm: 124,
    musicalKey: "Em",
    mp3Price: 25000,
    baseFreq: 164.8,
    cover: "/demos/sonic/hero-studio.jpg",
    tags: ["High Energy", "Synth", "Trap"],
  },
];

const LICENSES = [
  {
    name: "MP3 Lease",
    priceNgn: 25000,
    perks: ["Untagged 320kbps MP3", "Up to 50,000 streams", "Music video rights"],
  },
  {
    name: "WAV + Stems",
    priceNgn: 75000,
    highlight: true,
    perks: ["24-bit WAV + Trackout Stems", "500,000 streams", "Commercial radio & shows"],
  },
  {
    name: "Exclusive Rights",
    priceNgn: 250000,
    perks: ["Full exclusive ownership", "Unlimited streams & sales", "Removed from store"],
  },
];

const GENRES = ["All", "Afrobeats", "Amapiano", "Afro-Trap"] as const;

export function MusicStudioDemo({ client }: { client: ClientDemoConfig }) {
  const currency = client.currency ?? "NGN";
  const city = client.city ?? "Lagos";
  const [genre, setGenre] = useState<(typeof GENRES)[number]>("All");
  const [query, setQuery] = useState("");
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [selectedLicense, setSelectedLicense] = useState("WAV + Stems");

  const audioCtxRef = useRef<AudioContext | null>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  function stopAudio() {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    if (audioCtxRef.current) {
      audioCtxRef.current.close().catch(() => {});
      audioCtxRef.current = null;
    }
    setPlayingId(null);
  }

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      if (audioCtxRef.current) audioCtxRef.current.close().catch(() => {});
    };
  }, []);

  function togglePlay(track: BeatTrack) {
    if (playingId === track.id) {
      stopAudio();
      return;
    }
    stopAudio();

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    audioCtxRef.current = ctx;
    setPlayingId(track.id);

    let step = 0;
    const stepMs = Math.round((60 / track.bpm / 2) * 1000);
    const pattern = [1, 0, 1.25, 0, 1.5, 1.25, 0, 1.12];

    const playStep = () => {
      if (!audioCtxRef.current) return;
      const now = ctx.currentTime;
      const mult = pattern[step % pattern.length];

      if (step % 2 === 0) {
        const kick = ctx.createOscillator();
        const kGain = ctx.createGain();
        kick.type = "sine";
        kick.frequency.setValueAtTime(118, now);
        kick.frequency.exponentialRampToValueAtTime(42, now + 0.14);
        kGain.gain.setValueAtTime(0.24, now);
        kGain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
        kick.connect(kGain);
        kGain.connect(ctx.destination);
        kick.start(now);
        kick.stop(now + 0.17);
      }

      if (step % 4 === 1 || step % 4 === 3) {
        const rim = ctx.createOscillator();
        const rGain = ctx.createGain();
        rim.type = "square";
        rim.frequency.setValueAtTime(920, now);
        rGain.gain.setValueAtTime(0.03, now);
        rGain.gain.exponentialRampToValueAtTime(0.001, now + 0.04);
        rim.connect(rGain);
        rGain.connect(ctx.destination);
        rim.start(now);
        rim.stop(now + 0.045);
      }

      if (mult > 0) {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = track.genre === "Amapiano" ? "triangle" : "sine";
        osc.frequency.setValueAtTime(track.baseFreq * mult, now);
        gain.gain.setValueAtTime(0.11, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.23);
      }
      step += 1;
    };

    playStep();
    intervalRef.current = setInterval(playStep, stepMs);
  }

  const filtered = useMemo(() => {
    return TRACKS.filter((t) => {
      const okGenre = genre === "All" || t.genre === genre;
      const okQuery =
        !query.trim() ||
        t.title.toLowerCase().includes(query.toLowerCase()) ||
        t.tags.some((tag) => tag.toLowerCase().includes(query.toLowerCase()));
      return okGenre && okQuery;
    });
  }, [genre, query]);

  const activeTrack = TRACKS.find((t) => t.id === playingId) ?? null;

  function buildLicenseUrl(track: BeatTrack) {
    const msg = `Hello ${client.brandName}! I'd like to license "${track.title}" (${track.bpm} BPM, ${selectedLicense}) via your beat store.`;
    return `https://wa.me/${client.phone}?text=${encodeURIComponent(msg)}`;
  }

  const studioBookingUrl = `https://wa.me/${client.phone}?text=${encodeURIComponent(
    `Hello ${client.brandName}! I'd like to book a recording / mixing session at your ${client.location} studio.`,
  )}`;

  return (
    <div className="min-h-screen bg-[#050507] text-zinc-100">
      {/* Preview Attribution */}
      <div className="border-b border-white/10 bg-[#0D0E14] px-4 py-2 text-center text-[11px] text-zinc-400">
        <span>
          Custom studio &amp; beat store preview built for{" "}
          <strong className="text-white">{client.brandName}</strong> · Built by{" "}
          <Link href="/hire" className="underline text-[#C8FF00] hover:text-white">
            Alamutu Mubarak
          </Link>{" "}
          · Launch with your real catalog in 3–5 days
        </span>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#050507]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#C8FF00] text-[#050507]">
              <Disc3 className="h-5 w-5" />
            </div>
            <div>
              <p
                className="text-base font-extrabold tracking-tight text-white"
                style={{ fontFamily: "var(--font-syne), sans-serif" }}
              >
                {client.shortName}
              </p>
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#C8FF00]">
                {client.location}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="#studio"
              className="hidden text-xs font-semibold text-zinc-300 hover:text-white sm:inline"
            >
              Book Studio
            </a>
            <a
              href="#licenses"
              className="rounded-full bg-[#C8FF00] px-4 py-2 text-xs font-bold text-[#050507] transition-colors hover:bg-[#D7FF40]"
            >
              Licensing
            </a>
          </div>
        </div>
      </header>

      {/* Cinematic Night Studio Hero */}
      <section className="mx-auto max-w-6xl px-5 pt-6 pb-10">
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#0C0D12]">
          <div className="relative h-[400px] sm:h-[450px]">
            <Image
              src="/demos/sonic/hero-studio.jpg"
              alt={`${client.brandName} ${city} Recording Studio`}
              fill
              priority
              sizes="(max-width: 1200px) 100vw, 1200px"
              className="object-cover opacity-75"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#050507] via-[#050507]/75 to-transparent" />

            <div className="relative z-10 flex h-full flex-col justify-end p-6 sm:p-11">
              <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-[#C8FF00]/40 bg-[#C8FF00]/10 px-3 py-1 text-[11px] font-semibold text-[#C8FF00]">
                <Headphones className="h-3.5 w-3.5" /> {client.brandName} ·{" "}
                {currency === "NGN"
                  ? "Session Booking & Beat Licensing"
                  : "Instant Audio Previews & Direct Booking"}
              </span>

              <h1
                className="mt-4 max-w-2xl text-4xl font-extrabold leading-[1.03] tracking-tight text-white sm:text-6xl"
                style={{ fontFamily: "var(--font-syne), sans-serif" }}
              >
                {city} Sound, Ready to License in One Tap.
              </h1>

              <p className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-300">
                Preview radio-ready Afrobeats, Amapiano &amp; Afro-Trap instrumentals straight in
                your browser, select WAV stems or exclusives, and lock in your session without
                waiting.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => togglePlay(TRACKS[0])}
                  className="inline-flex items-center gap-2 rounded-full bg-[#C8FF00] px-5 py-3 text-xs font-bold text-[#050507] transition-transform hover:scale-[1.02] cursor-pointer"
                >
                  {playingId === TRACKS[0].id ? (
                    <>
                      <Pause className="h-4 w-4" />
                      <span>Pause Featured Beat</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-4 w-4 pl-0.5" />
                      <span>Play &ldquo;Lagos Nights&rdquo;</span>
                    </>
                  )}
                </button>
                <a
                  href="#catalog"
                  className="rounded-full border border-white/20 bg-black/50 px-5 py-3 text-xs font-semibold text-white backdrop-blur-sm hover:border-white"
                >
                  Explore {TRACKS.length} Beats
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Search & Beat Catalog */}
      <section id="catalog" className="mx-auto max-w-6xl px-5 pb-14">
        <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="relative max-w-md flex-1">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-zinc-500" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search mood, artist style, or BPM..."
              className="w-full rounded-full border border-white/10 bg-[#0D0E14] py-2.5 pr-4 pl-10 text-sm text-white placeholder:text-zinc-500 focus:border-[#C8FF00] focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {GENRES.map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => setGenre(g)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  genre === g
                    ? "bg-[#C8FF00] text-[#050507]"
                    : "border border-white/10 bg-[#0D0E14] text-zinc-400 hover:border-white/30 hover:text-white"
                }`}
              >
                {g}
              </button>
            ))}
          </div>
        </div>

        <div className="mb-3 flex items-center justify-between text-xs text-zinc-400">
          <span className="font-semibold uppercase tracking-wider text-white">
            {client.shortName} Catalog ({filtered.length} Beats)
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Volume2 className="h-3.5 w-3.5 text-[#C8FF00]" />
            Working Web Audio synth preview — tap Play
          </span>
        </div>

        <div className="divide-y divide-white/10 overflow-hidden rounded-2xl border border-white/10 bg-[#0B0C11]">
          {filtered.map((track) => {
            const isPlaying = playingId === track.id;
            return (
              <div
                key={track.id}
                className={`flex flex-col justify-between gap-4 p-4 transition-colors sm:flex-row sm:items-center sm:px-6 ${
                  isPlaying ? "bg-[#121520]" : "hover:bg-white/[0.02]"
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-white/10">
                    <Image
                      src={track.cover}
                      alt={track.title}
                      fill
                      sizes="56px"
                      className="object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => togglePlay(track)}
                      aria-label={isPlaying ? `Pause ${track.title}` : `Play ${track.title}`}
                      className={`absolute inset-0 flex items-center justify-center transition-colors cursor-pointer ${
                        isPlaying
                          ? "bg-[#C8FF00]/90 text-[#050507]"
                          : "bg-black/50 text-white hover:bg-black/30"
                      }`}
                    >
                      {isPlaying ? (
                        <Pause className="h-5 w-5" />
                      ) : (
                        <Play className="h-5 w-5 pl-0.5" />
                      )}
                    </button>
                  </div>

                  <div>
                    <h3 className="text-sm font-bold text-white">{track.title}</h3>
                    <div className="mt-1 flex flex-wrap items-center gap-2 text-[11px] text-zinc-400">
                      <span className="font-semibold text-[#C8FF00]">{track.genre}</span>
                      <span>·</span>
                      <span>{track.bpm} BPM</span>
                      <span>·</span>
                      <span>Key {track.musicalKey}</span>
                      {isPlaying && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#C8FF00]/15 px-2 py-0.5 text-[#C8FF00]">
                          Playing
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 sm:justify-end">
                  <div className="flex gap-1.5">
                    {track.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-white/10 bg-[#050507] px-2.5 py-0.5 text-[11px] text-zinc-400"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <a
                    href={buildLicenseUrl(track)}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-bold text-[#050507] transition-colors hover:bg-[#C8FF00]"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    <span>License · {formatDemoPrice(track.mp3Price, currency)}+</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Licensing Tiers */}
      <section id="licenses" className="mx-auto max-w-6xl px-5 pb-14">
        <div className="mb-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C8FF00]">
            Clear Beat Rights
          </p>
          <h2
            className="mt-1 text-2xl font-extrabold text-white sm:text-3xl"
            style={{ fontFamily: "var(--font-syne), sans-serif" }}
          >
            Select Your License Tier
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {LICENSES.map((lic) => {
            const active = selectedLicense === lic.name;
            return (
              <button
                key={lic.name}
                type="button"
                onClick={() => setSelectedLicense(lic.name)}
                className={`rounded-2xl border p-6 text-left transition-all cursor-pointer ${
                  active
                    ? "border-[#C8FF00] bg-[#C8FF00]/10"
                    : "border-white/10 bg-[#0B0C11] hover:border-white/25"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-white">{lic.name}</span>
                  {lic.highlight && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#C8FF00] px-2.5 py-0.5 text-[10px] font-bold text-[#050507]">
                      <Sparkles className="h-2.5 w-2.5" /> Most Popular
                    </span>
                  )}
                </div>
                <p className="mt-3 text-3xl font-extrabold text-white">
                  {formatDemoPrice(lic.priceNgn, currency)}
                </p>
                <ul className="mt-4 space-y-2 text-xs text-zinc-300">
                  {lic.perks.map((perk) => (
                    <li key={perk} className="flex items-center gap-2">
                      <Check className="h-3.5 w-3.5 text-[#C8FF00]" />
                      <span>{perk}</span>
                    </li>
                  ))}
                </ul>
              </button>
            );
          })}
        </div>
      </section>

      {/* Studio Session Booking Banner */}
      <section id="studio" className="mx-auto max-w-6xl px-5 pb-28">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-white/10 bg-gradient-to-r from-[#121420] to-[#0B0C11] p-7 sm:flex-row sm:items-center sm:p-10">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#C8FF00]">
              <Mic2 className="h-3.5 w-3.5" /> {client.location} Recording Studio
            </span>
            <h2
              className="mt-2 text-2xl font-extrabold text-white sm:text-3xl"
              style={{ fontFamily: "var(--font-syne), sans-serif" }}
            >
              Need Vocal Recording, Mixing or Custom Production?
            </h2>
            <p className="mt-1.5 text-sm text-zinc-400">
              Lock in studio hours directly with the {client.brandName} engineering team.
            </p>
          </div>

          <a
            href={studioBookingUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-xs font-bold text-[#050507] transition-colors hover:bg-[#1FB858]"
          >
            <MessageCircle className="h-4 w-4" />
            <span>Book Studio on WhatsApp</span>
          </a>
        </div>
      </section>

      {/* Sticky Bottom Now-Playing Bar */}
      {activeTrack && (
        <div className="fixed inset-x-0 bottom-4 z-40 mx-auto max-w-2xl px-4">
          <div className="flex items-center justify-between gap-4 rounded-2xl border border-[#C8FF00]/40 bg-[#0D0E14]/95 px-4 py-3 shadow-2xl backdrop-blur-md">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={() => togglePlay(activeTrack)}
                aria-label={`Pause ${activeTrack.title}`}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#C8FF00] text-[#050507] cursor-pointer"
              >
                <Pause className="h-4 w-4" />
              </button>
              <div className="min-w-0">
                <p className="truncate text-xs font-bold text-white">{activeTrack.title}</p>
                <p className="text-[11px] text-[#C8FF00]">
                  {activeTrack.genre} · {activeTrack.bpm} BPM · {selectedLicense}
                </p>
              </div>
            </div>

            <a
              href={buildLicenseUrl(activeTrack)}
              target="_blank"
              rel="noreferrer"
              className="shrink-0 rounded-full bg-white px-4 py-2 text-xs font-bold text-[#050507] hover:bg-[#C8FF00]"
            >
              License Now
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
