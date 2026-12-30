"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight, ShieldCheck, GraduationCap } from "lucide-react";
import { AmdiyaLogo } from "./AmdiyaLogo";

const NAV_LINKS = [
  { href: "/", label: "Beranda" },
  { href: "/solusi/", label: "Produk & Solusi" },
  { href: "/publikasi/", label: "Academy & E-Book" },
  { href: "/wawasan/", label: "Wawasan" },
  { href: "/tentang/", label: "Tentang & Legalitas" },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname?.startsWith(href.replace(/\/$/, ""));
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200/75 bg-white/85 backdrop-blur-xl">
      {/* Subtle Top Institutional Announcement Strip */}
      <div className="border-b border-slate-100 bg-[#06221c] text-emerald-50/90">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-1.5 text-[11.5px] sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 truncate">
            <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
            <span className="truncate font-medium">
              PT Amdiya Digital Indonesia &bull; Badan Hukum Resmi SK Kemenkum RI &amp; NIB Terverifikasi
            </span>
          </div>
          <div className="hidden items-center gap-4 text-emerald-200/80 md:flex">
            <a
              href="https://lms.amdiya.id"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-amber-300 transition-colors hover:text-amber-200"
            >
              <span>LMS: lms.amdiya.id</span>
              <ArrowUpRight className="h-3 w-3" />
            </a>
            <span className="text-emerald-700">|</span>
            <span className="font-mono-code text-[11px]">NIB: 2912260089617</span>
            <span className="text-emerald-700">|</span>
            <a
              href="mailto:info@amdiya.id"
              className="transition-colors hover:text-white"
            >
              info@amdiya.id
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="group focus:outline-none">
          <AmdiyaLogo
            variant="badge"
            size={40}
            subtitle="Islamic Accounting Systems & Applied AI"
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Navigasi Utama">
          {NAV_LINKS.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-4 py-2 text-[13.5px] font-semibold transition-all ${
                  active
                    ? "bg-emerald-950/6 text-[#06221c]"
                    : "text-slate-600 hover:bg-slate-100/80 hover:text-slate-950"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-2.5 lg:flex">
          <a
            href="https://lms.amdiya.id"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50/70 px-4 py-2 text-[13px] font-semibold text-[#062820] shadow-2xs transition-all hover:border-emerald-300 hover:bg-emerald-100/70"
          >
            <GraduationCap className="h-3.5 w-3.5 text-emerald-700" />
            <span>LMS Academy</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-emerald-700" />
          </a>
          <a
            href="https://wa.me/628567712914?text=Assalamu%27alaikum%20Tim%20AMDIYA%2C%20saya%20ingin%20berkonsultasi%20mengenai%20layanan%20dan%20solusi%20AMDIYA."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#062820] px-4.5 py-2.5 text-[13px] font-semibold text-white shadow-sm transition-all hover:bg-[#0a3a2e] hover:shadow-md"
          >
            <span>Jadwalkan Konsultasi</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-emerald-300" />
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="inline-flex items-center justify-center rounded-xl border border-slate-200 p-2 text-slate-700 hover:bg-slate-50 lg:hidden"
          aria-label="Buka menu navigasi"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200/80 bg-white px-4 pt-3 pb-6 shadow-xl lg:hidden">
          <div className="flex flex-col space-y-1">
            {NAV_LINKS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-xl px-4 py-3 text-sm font-semibold ${
                    active
                      ? "bg-emerald-50 text-[#062820]"
                      : "text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
          <div className="mt-4 flex flex-col gap-2.5 border-t border-slate-100 pt-4">
            <a
              href="https://lms.amdiya.id"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-bold text-[#062820]"
            >
              <GraduationCap className="h-4 w-4 text-emerald-700" />
              <span>Buka LMS Academy (lms.amdiya.id)</span>
              <ArrowUpRight className="h-4 w-4 text-emerald-700" />
            </a>
            <a
              href="https://wa.me/628567712914"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-xl bg-[#062820] px-4 py-3 text-sm font-semibold text-white"
            >
              <span>Konsultasi via WhatsApp</span>
              <ArrowUpRight className="h-4 w-4 text-emerald-300" />
            </a>
            <a
              href="mailto:info@amdiya.id"
              className="flex items-center justify-center rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700"
            >
              Email: info@amdiya.id
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
