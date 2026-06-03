"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Browse Jobs", href: "/browse-jobs" },
  { label: "Company", href: "/company" },
  { label: "Pricing", href: "/pricing" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="w-full bg-zinc-950 text-zinc-100">
      <div className="w-11/12 mx-auto flex h-20 items-center justify-between px-6">
        {/* Logo */}
        <Link href="/" className="flex items-center">
          <Image
            src="/images/logo.png"
            alt="Hireloop"
            width={154}
            height={44}
            priority
            className="h-9 w-auto"
          />
        </Link>

        {/* Nav links */}
        <ul className="hidden items-center gap-10 md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.label}>
              <Link
                href={link.href}
                className="text-sm text-zinc-300 transition-colors hover:text-white"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* CTA — both buttons on desktop, just "Get Started" on mobile/tablet */}
        <div className="hidden gap-3 lg:flex">
          <Link
            href="#post-a-job"
            className="inline-flex items-center gap-1.5 px-5
            py-2.5 text-sm font-medium text-emerald-500 border border-emerald-500 rounded-full"
          >
            Sign In
          </Link>
          <Link
            href="#post-a-job"
            className="inline-flex items-center gap-1.5 px-5
            py-2.5 text-sm font-medium text-white border  rounded-full transition-colors bg-emerald-400"
          >
            Get Started
          </Link>
        </div>

        {/* Mobile/tablet: single Get Started CTA + hamburger */}
        <div className="flex items-center gap-2 lg:hidden">
          <Link
            href="#post-a-job"
            className="inline-flex items-center gap-1.5 px-5 py-2.5 text-sm
              font-medium text-white border rounded-full transition-colors bg-emerald-400"
          >
            Get Started
          </Link>
          {/* Hamburger button (mobile only) */}
          <button
            type="button"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            onClick={() => setIsOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md
              text-zinc-100 transition-colors hover:bg-zinc-800 md:hidden"
        >
          {isOpen ? (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          ) : (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          )}
        </button>
        </div>
      </div>

      {/* Mobile/tablet menu panel */}
      <div
        className={`overflow-hidden transition-[max-height] duration-300 ease-in-out lg:hidden ${
          isOpen ? "max-h-96" : "max-h-0"
        }`}
      >
        <ul className="flex flex-col gap-1 border-t border-zinc-800 bg-zinc-950 px-6 py-4">
          {NAV_LINKS.map((link) => (
            <li key={link.label}>
              <Link
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block rounded-md px-3 py-3 text-sm text-zinc-300 transition-colors hover:bg-zinc-800 hover:text-white"
              >
                {link.label}
              </Link>
            </li>
          ))}
          <li className="pt-2">
            <Link
              href="#post-a-job"
              onClick={() => setIsOpen(false)}
              className="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-emerald-400 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-emerald-500"
            >
              Get Started
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}
