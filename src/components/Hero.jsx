"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const TRENDING_JOBS = [
  "Product Designer",
  "AI Engineering",
  "DevOps Engineer",
  "Full Stack",
  "Data Scientist",
];

const STATS = [
  { value: "50K+", label: "Active Jobs" },
  { value: "12K", label: "Companies" },
  { value: "2M+", label: "Job Seekers" },
  { value: "97%", label: "Satisfaction" },
];

const TRUSTED_LOGOS = [
  { name: "Google", src: "/logo/google.png" },
  { name: "Amazon", src: "/logo/amazon.png" },
  { name: "Microsoft", src: "/logo/microsoft.png" },
  { name: "Apple", src: "/logo/apple.png" },
  { name: "Meta", src: "/logo/meta.png" },
  { name: "Netflix", src: "/logo/netflix.png" },
  { name: "Adobe", src: "/logo/adobe.png" },
  { name: "Nvidia", src: "/logo/nvidia.png" },
  { name: "Spotify", src: "/logo/spotify.png" },
  { name: "Uber", src: "/logo/uber.png" },
  { name: "Tesla", src: "/logo/tesla.png" },
  { name: "Airbnb", src: "/logo/airbnb.png" },
];

export default function Hero() {
  const [searchQuery, setSearchQuery] = useState("");
  const [location, setLocation] = useState("");

  return (
    <section className="relative min-h-screen overflow-hidden bg-black text-white">
      {/* Globe background — positioned at center-bottom */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[75%] bg-contain bg-bottom bg-no-repeat"
        style={{
          backgroundImage: "url('/Images/globe.png')",
          opacity: 0.65,
          maskImage: "linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.5) 50%, transparent 90%)",
          WebkitMaskImage: "linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.5) 50%, transparent 90%)",
        }}
      />

      {/* Radial glow effects matching globe's purple/pink hue */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/3 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          background: "radial-gradient(ellipse at center, rgba(109,40,217,0.18) 0%, rgba(139,92,246,0.08) 40%, transparent 70%)",
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute left-1/2 -translate-x-1/2 bottom-0 h-[400px] w-[800px] rounded-full"
        style={{
          background: "radial-gradient(ellipse at center bottom, rgba(99,55,219,0.22) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      {/* Top fade-from-black overlay */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0.6) 30%, rgba(0,0,0,0.3) 60%, rgba(0,0,0,0.85) 100%)",
        }}
        aria-hidden="true"
      />

      {/* Main content */}
      <div className="relative mx-auto max-w-6xl px-4 pb-32 pt-36 sm:px-6 sm:pt-44 lg:pb-40 lg:pt-48">

        {/* Badge */}
        <div className="mb-8 flex justify-center">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-violet-500/25 bg-violet-500/10 px-4 py-2 backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-violet-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-violet-400" />
            </span>
            <span className="text-xs font-semibold tracking-widest text-violet-300 uppercase sm:text-[13px]">
              50,000+ New Jobs This Month
            </span>
          </div>
        </div>

        {/* Headline */}
        <div className="mb-10 text-center">
          <h1
            className="mb-5 text-4xl font-extrabold tracking-tight sm:text-6xl lg:text-7xl"
            style={{
              background:
                "linear-gradient(135deg, #ffffff 0%, #c4b5fd 45%, #818cf8 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              lineHeight: 1.1,
            }}
          >
            Find Your Dream Job
            <br />
            <span style={{ WebkitTextFillColor: "white" }}>Today</span>
          </h1>
          <p className="mx-auto max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
            HireLoop connects top talent with world-class companies. Browse
            thousands of curated opportunities and land your next role —{" "}
            <span className="text-zinc-200">faster.</span>
          </p>
        </div>

        {/* Search bar */}
        <div className="mx-auto mb-7 max-w-3xl">
          <div
            className="flex flex-col gap-2 rounded-2xl border border-white/10 p-2 shadow-2xl shadow-black/60 backdrop-blur-md md:flex-row"
            style={{
              background:
                "linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.02) 100%)",
            }}
          >
            <label htmlFor="hero-search-job" className="sr-only">Job title, skill or company</label>
            <div className="relative flex-1">
              <svg
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.35-4.35" />
              </svg>
              <input
                id="hero-search-job"
                type="text"
                placeholder="Job title, skill or company"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-xl border border-transparent bg-zinc-800/70 py-4 pl-11 pr-5 text-sm text-white placeholder-zinc-500 outline-none transition-all duration-200 focus:border-violet-500/60 focus:bg-zinc-800 focus:ring-1 focus:ring-violet-500/30"
              />
            </div>
            <label htmlFor="hero-search-location" className="sr-only">Location or Remote</label>
            <div className="relative flex-1">
              <svg
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              <input
                id="hero-search-location"
                type="text"
                placeholder="Location or Remote"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full rounded-xl border border-transparent bg-zinc-800/70 py-4 pl-11 pr-5 text-sm text-white placeholder-zinc-500 outline-none transition-all duration-200 focus:border-violet-500/60 focus:bg-zinc-800 focus:ring-1 focus:ring-violet-500/30"
              />
            </div>
            <button
              id="hero-search-button"
              type="button"
              className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-8 py-4 text-sm font-semibold text-white shadow-lg shadow-indigo-600/30 transition-all duration-200 hover:from-indigo-500 hover:to-violet-500 hover:shadow-indigo-500/50 hover:scale-[1.02]"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.35-4.35" />
              </svg>
              Search
            </button>
          </div>
        </div>

        {/* Trending tags */}
        <div className="mb-20 flex flex-wrap items-center justify-center gap-2">
          <span className="text-xs font-medium uppercase tracking-wider text-zinc-500">Trending:</span>
          {TRENDING_JOBS.map((job) => (
            <button
              key={job}
              type="button"
              className="rounded-full border border-zinc-700/70 bg-zinc-900/60 px-4 py-1.5 text-xs font-medium text-zinc-300 transition-all duration-200 hover:border-violet-500/50 hover:bg-violet-500/10 hover:text-violet-300 backdrop-blur-sm"
            >
              {job}
            </button>
          ))}
        </div>

        {/* Stats */}
        <div className="relative">
          <div className="mx-auto mb-16 grid max-w-3xl grid-cols-2 gap-4 md:grid-cols-4">
            {STATS.map((stat) => (
              <div
                key={stat.label}
                className="group flex flex-col items-center justify-center rounded-2xl border border-white/8 bg-white/[0.04] p-6 text-center backdrop-blur-sm transition-all duration-300 hover:border-violet-500/30 hover:bg-violet-500/8"
              >
                <div
                  className="mb-1 text-3xl font-extrabold md:text-4xl"
                  style={{
                    background: "linear-gradient(135deg, #fff 0%, #c4b5fd 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  {stat.value}
                </div>
                <div className="text-xs font-medium uppercase tracking-wide text-zinc-500 text-center">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          {/* Trusted by logos — infinite marquee */}
          <div className="text-center">
            <p className="mb-7 text-xs font-semibold uppercase tracking-widest text-zinc-500">
              Trusted by 12,000+ companies worldwide
            </p>
            <div className="relative overflow-hidden">
              {/* Fades at edges */}
              <div
                className="pointer-events-none absolute inset-y-0 left-0 w-24 z-10"
                style={{ background: "linear-gradient(to right, black, transparent)" }}
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute inset-y-0 right-0 w-24 z-10"
                style={{ background: "linear-gradient(to left, black, transparent)" }}
                aria-hidden="true"
              />

              <div className="flex animate-marquee gap-12 whitespace-nowrap">
                {[...TRUSTED_LOGOS, ...TRUSTED_LOGOS].map((logo, i) => (
                  <Image
                    key={`${logo.name}-${i}`}
                    src={logo.src}
                    alt={logo.name}
                    width={120}
                    height={40}
                    className="h-6 w-auto flex-none object-contain opacity-55 transition-opacity duration-200 hover:opacity-100 sm:h-7"
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CSS for marquee animation */}
      <style jsx global>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 28s linear infinite;
          will-change: transform;
        }
        .animate-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
}
