"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

import { site } from "@/data/site";

function NavIcon({ label, className }: { label: string; className?: string }) {
  const shared = className ?? "h-4 w-4";

  switch (label) {
    case "Home":
      return (
        <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className={shared}>
          <path
            d="M3 9.5 10 4l7 5.5"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M5.5 8.75V16h9V8.75"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "About":
      return (
        <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className={shared}>
          <circle cx="10" cy="6.2" r="2.1" stroke="currentColor" strokeWidth="1.6" />
          <path
            d="M5.5 15.5c.5-2.6 2.4-4 4.5-4s4 1.4 4.5 4"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );
    case "Services":
      return (
        <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className={shared}>
          <path d="M4 5.5h12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M4 10h12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M4 14.5h12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="6" cy="5.5" r="1" fill="currentColor" />
          <circle cx="11" cy="10" r="1" fill="currentColor" />
          <circle cx="8" cy="14.5" r="1" fill="currentColor" />
        </svg>
      );
    case "Products":
      return (
        <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className={shared}>
          <path
            d="m4.5 7.2 5.5-2.9 5.5 2.9-5.5 2.9-5.5-2.9Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path d="M4.5 7.2v5.6L10 15.7l5.5-2.9V7.2" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        </svg>
      );
    case "Expertise":
      return (
        <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className={shared}>
          <path
            d="M10 3.2 4.7 5.2V9c0 3.6 2.4 6.7 5.3 8 2.9-1.3 5.3-4.4 5.3-8V5.2L10 3.2Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path d="m8.4 10 1.2 1.2 2.6-2.9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "Why Choose Us":
      return (
        <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className={shared}>
          <path d="M10 3.5 12.4 7l4 .7-2.9 2.7.7 3.9L10 12.5 6 14.3l.7-3.9L3.8 7.7l4-.7L10 3.5Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        </svg>
      );
    case "Contact":
      return (
        <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className={shared}>
          <path
            d="M4.5 5.8c0-1 .8-1.8 1.8-1.8h7.4c1 0 1.8.8 1.8 1.8v6.9c0 1-.8 1.8-1.8 1.8H9.3L6 16.7v-2.2H6.3c-1 0-1.8-.8-1.8-1.8V5.8Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path d="M7 7.8h6M7 10h4.2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    default:
      return null;
  }
}

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 bg-white/90 shadow-[0_1px_0_rgba(15,23,42,0.02)] backdrop-blur-md">
      <div className="mx-auto flex min-h-[72px] w-full max-w-7xl items-center justify-between gap-3 px-4 py-4 sm:px-6 md:px-8 lg:px-12">
        <Link
          href="/"
          className="flex max-w-[min(220px,70vw)] shrink-0 items-center gap-2 whitespace-nowrap text-[16px] font-semibold tracking-tight text-slate-950 transition-colors duration-200 hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-4 sm:max-w-none sm:text-[18px] lg:text-[20px]"
        >
          <Image
            src="/brand/techvanta-mark.png"
            alt=""
            aria-hidden="true"
            width={32}
            height={32}
            className="h-7 w-7 shrink-0 rounded-full object-cover object-[50%_55%] bg-white sm:h-8 sm:w-8"
            priority
          />
          <span className="truncate">{site.companyInfo.name}</span>
        </Link>

        <nav className="hidden flex-1 items-center justify-center gap-6 xl:gap-8 xl:flex">
          {site.navLinks.map((link) => {
            const active = pathname === link.href;

            return (
              <Link
                key={link.label}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`group inline-flex items-center gap-2 whitespace-nowrap text-[14px] font-medium transition-colors duration-200 lg:text-[15px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-4 ${
                  active ? "text-blue-700" : "text-slate-600 hover:text-blue-700"
                }`}
              >
                <NavIcon
                  label={link.label}
                  className={`h-4 w-4 shrink-0 opacity-75 transition-all duration-300 group-hover:rotate-[360deg] group-hover:scale-110 group-hover:opacity-100 motion-reduce:transform-none ${
                    active ? "opacity-100" : ""
                  }`}
                />
                <span className="inline-block transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                  {link.label}
                </span>
              </Link>
            );
          })}
        </nav>

        <div className="hidden shrink-0 xl:block">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-5 py-2.5 text-[15px] font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-4"
          >
            Get Started
            <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-4 w-4">
              <path
                d="M4 10h9m0 0-4-4m4 4-4 4"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setIsOpen((open) => !open)}
          className="ml-auto inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-slate-200 text-slate-700 transition-colors hover:border-blue-200 hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-4 xl:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={isOpen}
        >
          <span className="flex flex-col gap-1.5">
            <span className="h-0.5 w-5 rounded-full bg-current" />
            <span className="h-0.5 w-5 rounded-full bg-current" />
            <span className="h-0.5 w-5 rounded-full bg-current" />
          </span>
        </button>
      </div>

      <div
        className={`border-t border-slate-200 bg-white xl:hidden ${
          isOpen ? "block" : "hidden"
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 md:px-8 lg:px-12">
          <div className="rounded-[1.5rem] border border-slate-200 bg-white/95 p-3 shadow-[0_16px_40px_rgba(15,23,42,0.08)] backdrop-blur-sm sm:p-4 md:p-5">
            <div className="grid gap-2 sm:gap-3 md:grid-cols-2 lg:grid-cols-3 landscape:max-h-[calc(100svh-72px)] landscape:overflow-y-auto">
              {site.navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  aria-current={pathname === link.href ? "page" : undefined}
                  className={`group flex items-center gap-3 rounded-2xl border px-4 py-3 text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-4 landscape:py-2.5 landscape:text-[13px] ${
                    pathname === link.href
                      ? "border-blue-200 bg-blue-50 text-blue-700 shadow-sm"
                      : "border-slate-200 bg-slate-50 text-slate-700 hover:border-blue-100 hover:bg-blue-50 hover:text-blue-700"
                  }`}
                >
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border transition-colors duration-300 ${
                      pathname === link.href
                        ? "border-blue-200 bg-white text-blue-700"
                        : "border-transparent bg-white text-slate-500 group-hover:border-blue-100 group-hover:text-blue-700"
                    }`}
                  >
                    <NavIcon
                      label={link.label}
                      className="h-4 w-4 transition-transform duration-300 group-hover:rotate-[360deg] group-hover:scale-110 motion-reduce:transform-none"
                    />
                  </span>
                  <span className="inline-block whitespace-nowrap transition-transform duration-300 group-hover:translate-x-0.5">
                    {link.label}
                  </span>
                </Link>
              ))}
              <Link
                href="/contact"
                onClick={() => setIsOpen(false)}
                className="mt-1 inline-flex items-center justify-center gap-2 rounded-2xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-4 md:col-span-2 lg:col-span-3"
              >
                Get Started
                <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-4 w-4">
                  <path
                    d="M4 10h9m0 0-4-4m4 4-4 4"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
