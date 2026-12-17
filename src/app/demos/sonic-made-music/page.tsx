"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  Check,
  Disc3,
  Headphones,
  MessageCircle,
  Pause,
  Play,
  Search,
  Sparkles,
  Volume2,
} from "lucide-react";

interface BeatTrack {
  id: string;
  title: string;
  genre: "Afrobeats" | "Amapiano" | "Afro-Trap";
  bpm: number;
  musicalKey: string;
  mp3Price: number;
  baseFreq: number;
  tags: string[];
}

const TRACKS: BeatTrack[] = [
  {
    id: "lagos-nights",
    title: "Lagos Nights (Wizkid x Tems Vibe)",
    genre: "Afrobeats",
    bpm: 102,
    musicalKey: "F#m",
    mp3Price: 25000,
    baseFreq: 185,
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
    tags: ["High Energy", "Synth", "Trap"],
  },
];

const LICENSES = [
  {
    name: "MP3 Lease",
    price: "₦25,000",
    perks: ["Untagged 320kbps MP3", "Up to 50,000 streams", "Music video rights"],
  },
  {
    name: "WAV + Stems",
    price: "₦75,000",
    highlight: true,
    perks: ["24-bit WAV + Trackout Stems", "500,000 streams", "Commercial radio & shows"],
  },
  {
    name: "Exclusive Rights",
    price: "₦250,000",
    perks: ["Full exclusive ownership", "Unlimited streams & sales", "Removed from store"],
  },
];

const GENRES = ["All", "Afrobeats", "Amapiano", "Afro-Trap"] as const;

export default function SonicMadeMusicDemoPage() {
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

      // Kick / log-drum pulse on downbeats
      if (step % 2 === 0) {
        const kick = ctx.createOscillator();
        const kGain = ctx.createGain();
        kick.type = "sine";
        kick.frequency.setValueAtTime(110, now);
        kick.frequency.exponentialRampToValueAtTime(42, now + 0.14);
        kGain.gain.setValueAtTime(0.22, now);
        kGain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
        kick.connect(kGain);
        kGain.connect(ctx.destination);
        kick.start(now);
        kick.stop(now + 0.17);
      }

      // Melodic synth pluck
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

  function buildLicenseUrl(track: BeatTrack) {
    const msg = `Hello SonicMadeMusic! I'd like to license "${track.title}" (${track.bpm} BPM, ${selectedLicense}) via your beat store.`;
    return `https://wa.me/?text=${encodeURIComponent(msg)}`;
  }

  return (
    <div className="min-h-screen bg-[#07080d] text-slate-100">
      {/* Preview Banner */}
      <div className="border-b border-indigo-500/20 bg-indigo-500/10 px-4 py-2 text-center text-xs text-indigo-200">
        <span>
          Live beat store preview built for <strong>SonicMadeMusic</strong> by{" "}
          <Link href="/hire" className="underline hover:text-white">
            Alamutu Mubarak
          </Link>{" "}
          · Launch with your real catalog in 72h
        </span>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-slate-800/80 bg-[#07080d]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-500 text-white">
              <Disc3 className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-bold tracking-tight text-white">SonicMadeMusic</p>
              <p className="text-[11px] text-indigo-300">Lagos Record Label &amp; Beat Catalog</p>
            </div>
          </div>

          <a
            href="#licenses"
            className="rounded-xl bg-indigo-500 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-400"
          >
            Licensing Tiers
          </a>
        </div>
      </header>

      {/* Hero + Search */}
      <section className="mx-auto max-w-6xl px-5 pt-10 pb-8">
        <div className="rounded-3xl border border-slate-800 bg-gradient-to-br from-indigo-500/15 via-[#0e111b] to-[#07080d] p-7 sm:p-10">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-400/30 bg-indigo-500/15 px-3 py-1 text-xs font-medium text-indigo-200">
            <Headphones className="h-3.5 w-3.5" /> Instant Beat Previews · Paystack &amp; WhatsApp Ready
          </span>

          <h1 className="mt-4 max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Radio-Ready Afrobeats, Amapiano &amp; Afro-Trap Instrumentals.
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-400 sm:text-base">
            Tap Play on any track below to preview the groove, filter by sound, and license stems or
            exclusive rights without DM delays.
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-500" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search vibe, artist style, or BPM..."
                className="w-full rounded-xl border border-slate-800 bg-[#07080d] py-2.5 pr-4 pl-10 text-sm text-white placeholder:text-slate-500 focus:border-indigo-400 focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {GENRES.map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => setGenre(g)}
                  className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                    genre === g
                      ? "border-indigo-400 bg-indigo-500 text-white"
                      : "border-slate-800 bg-[#07080d] text-slate-400 hover:border-slate-700 hover:text-white"
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Track Catalog */}
      <section className="mx-auto max-w-6xl px-5 pb-14">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-bold text-white">Beat Catalog ({filtered.length})</h2>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Volume2 className="h-3.5 w-3.5 text-indigo-400" />
            Tap Play for live synthesized beat preview
          </span>
        </div>

        <div className="divide-y divide-slate-800/80 overflow-hidden rounded-2xl border border-slate-800 bg-[#0d1018]">
          {filtered.map((track) => {
            const isPlaying = playingId === track.id;
            return (
              <div
                key={track.id}
                className="flex flex-col justify-between gap-4 p-4 sm:flex-row sm:items-center sm:px-6"
              >
                <div className="flex items-center gap-4">
                  <button
                    type="button"
                    onClick={() => togglePlay(track)}
                    aria-label={isPlaying ? `Pause ${track.title}` : `Play ${track.title}`}
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition-colors cursor-pointer ${
                      isPlaying
                        ? "bg-emerald-500 text-slate-950"
                        : "bg-indigo-500 text-white hover:bg-indigo-400"
                    }`}
                  >
                    {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 pl-0.5" />}
                  </button>

                  <div>
                    <h3 className="text-sm font-semibold text-white">{track.title}</h3>
                    <div className="mt-1 flex flex-wrap items-center gap-2 text-[11px] text-slate-400">
                      <span className="text-indigo-300">{track.genre}</span>
                      <span>·</span>
                      <span>{track.bpm} BPM</span>
                      <span>·</span>
                      <span>Key {track.musicalKey}</span>
                      {isPlaying && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 text-emerald-300">
                          Playing Preview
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
                        className="rounded-md border border-slate-800 bg-[#07080d] px-2 py-0.5 text-[11px] text-slate-400"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <a
                    href={buildLicenseUrl(track)}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-white px-3.5 py-2 text-xs font-semibold text-slate-950 hover:bg-slate-200"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    <span>License · ₦{track.mp3Price.toLocaleString("en-NG")}+</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Licensing Tiers */}
      <section id="licenses" className="mx-auto max-w-6xl px-5 pb-20">
        <div className="mb-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-indigo-400">
            Transparent Licensing
          </p>
          <h2 className="mt-1 text-2xl font-bold text-white">Select a License Tier</h2>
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
                    ? "border-indigo-400 bg-indigo-500/10"
                    : "border-slate-800 bg-[#0d1018] hover:border-slate-700"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-white">{lic.name}</span>
                  {lic.highlight && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-indigo-500 px-2.5 py-0.5 text-[10px] font-semibold text-white">
                      <Sparkles className="h-2.5 w-2.5" /> Popular
                    </span>
                  )}
                </div>
                <p className="mt-3 text-2xl font-bold text-white">{lic.price}</p>
                <ul className="mt-4 space-y-2 text-xs text-slate-300">
                  {lic.perks.map((perk) => (
                    <li key={perk} className="flex items-center gap-2">
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      <span>{perk}</span>
                    </li>
                  ))}
                </ul>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
