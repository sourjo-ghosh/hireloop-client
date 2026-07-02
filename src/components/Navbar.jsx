"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

const NAV_LINKS = [
  { label: "Browse Jobs", href: "/browse-jobs" },
  { label: "Company", href: "/company" },
  { label: "Pricing", href: "/pricing" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled ? "px-4 pt-3 sm:px-6" : "px-4 pt-5 sm:px-6"
        }`}
      >
        <nav
          aria-label="Main navigation"
          className={`mx-auto flex h-[68px] max-w-6xl items-center justify-between rounded-2xl px-5 transition-all duration-500 sm:px-8 ${
            scrolled
              ? "border border-white/10 bg-black/80 shadow-2xl shadow-black/60 backdrop-blur-xl"
              : "border border-white/5 bg-white/[0.04] shadow-lg shadow-black/30 backdrop-blur-md"
          }`}
        >
          {/* Logo */}
          <Link href="/" className="shrink-0 group">
            <Image
              src="/Images/logo.png"
              alt="Hireloop"
              width={154}
              height={44}
              priority
              className="h-8 w-auto sm:h-9 transition-opacity duration-200 group-hover:opacity-80"
            />
          </Link>

          {/* Desktop nav links */}
          <ul className="hidden items-center gap-1 md:flex">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="relative px-4 py-2 text-sm font-medium text-zinc-400 transition-colors duration-200 hover:text-white rounded-lg hover:bg-white/5 inline-block"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Desktop CTA */}
          <div className="hidden items-center gap-3 md:flex">
            <Link
              href="/auth/login"
              className="text-sm font-medium text-zinc-300 transition-colors duration-200 hover:text-white px-3 py-2"
            >
              Sign In
            </Link>
            <Link
              href="/auth/signup"
              id="navbar-get-started"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-600/30 transition-all duration-200 hover:shadow-indigo-500/50 hover:scale-[1.02] hover:from-indigo-500 hover:to-violet-500"
            >
              Get Started
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
          </div>

          {/* Mobile controls */}
          <div className="flex items-center gap-2 md:hidden">
            <Link
              href="/get-started"
              className="inline-flex items-center rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-4 py-2 text-sm font-semibold text-white shadow-md shadow-indigo-600/30 transition-all duration-200 hover:scale-[1.02]"
            >
              Get Started
            </Link>
            <button
              type="button"
              id="navbar-mobile-menu-toggle"
              aria-label={isOpen ? "Close menu" : "Open menu"}
              aria-expanded={isOpen}
              onClick={() => setIsOpen((o) => !o)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-zinc-200 transition-colors hover:bg-white/8"
            >
              <span className="relative flex h-5 w-5 flex-col justify-between">
                <span
                  className={`block h-0.5 w-full rounded-full bg-current transition-all duration-300 ${isOpen ? "translate-y-[9px] rotate-45" : ""}`}
                />
                <span
                  className={`block h-0.5 w-full rounded-full bg-current transition-all duration-300 ${isOpen ? "opacity-0 scale-x-0" : ""}`}
                />
                <span
                  className={`block h-0.5 w-full rounded-full bg-current transition-all duration-300 ${isOpen ? "-translate-y-[9px] -rotate-45" : ""}`}
                />
              </span>
            </button>
          </div>
        </nav>

        {/* Mobile drawer */}
        <div
          className={`mx-auto max-w-6xl overflow-hidden transition-all duration-300 ease-in-out md:hidden ${
            isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <ul className="mt-2 flex flex-col gap-1 rounded-2xl border border-white/8 bg-black/90 px-3 py-3 shadow-2xl shadow-black/60 backdrop-blur-xl">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="flex items-center rounded-xl px-4 py-3 text-sm font-medium text-zinc-300 transition-colors hover:bg-white/6 hover:text-white"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="mx-3 my-1 h-px bg-white/8" aria-hidden="true" />
            <li>
              <Link
                href="/sign-in"
                onClick={() => setIsOpen(false)}
                className="flex items-center rounded-xl px-4 py-3 text-sm font-medium text-violet-400 transition-colors hover:bg-violet-500/10 hover:text-violet-300"
              >
                Sign In
              </Link>
            </li>
          </ul>
        </div>
      </header>

      {/* Backdrop overlay for mobile menu */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm md:hidden"
          onClick={() => setIsOpen(false)}
          aria-hidden="true"
        />
      )}
    </>
  );
}
