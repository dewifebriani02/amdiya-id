import React from "react";
import type { Metadata } from "next";
import { Sparkles, CheckCircle2, ArrowUpRight, GraduationCap } from "lucide-react";
import { DIGITAL_PRODUCTS } from "@/data/articles";

export const metadata: Metadata = {
  title: "AMDIYA Academy — E-Book Terapan, Starter Kit Agen AI & Toolkit SIA",
  description:
    "Katalog produk edukasi digital dan pelatihan terapan AMDIYA Academy: E-Book & Starter Kit Agen AI Dosen/Praktisi, Otomasi Video Pembelajaran, dan Toolkit SIA.",
};

export default function PublikasiPage() {
  return (
    <div className="bg-white">
      <section className="border-b border-slate-200/80 bg-exec-grid py-16 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <span className="inline-block rounded-full bg-amber-50 px-3.5 py-1 text-xs font-bold tracking-wider text-amber-900 uppercase">
              Pilar 3 &bull; AMDIYA Academy (KBLI 58110 &bull; 63900)
            </span>
            <h1 className="text-3xl leading-tight font-extrabold tracking-tight text-slate-950 sm:text-5xl">
              E-Book Terapan, Starter Kit Agen AI, &amp;{" "}
              <span className="font-editorial font-normal text-[#095c47] italic">
                Toolkit Praktikum SIA.
              </span>
            </h1>
            <p className="text-base leading-relaxed text-slate-600 sm:text-lg">
              Instrumen digital praktis siap pakai untuk mempercepat produktivitas
              Tridharma dosen, produksi media ajar, serta penguatan tata kelola
              keuangan lembaga dan usaha.
            </p>
          </div>
        </div>
      </section>

      {/* Catalog List */}
      <section className="py-18 sm:py-24">
        <div className="mx-auto max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8">
          {DIGITAL_PRODUCTS.map((pub) => (
            <article
              key={pub.id}
              className="rounded-3xl border border-slate-200/90 bg-white p-7 shadow-2xs sm:p-10"
            >
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                <div className="space-y-4 lg:col-span-7">
                  <div className="inline-flex items-center gap-2 rounded-full bg-amber-100/80 px-3 py-1 text-xs font-bold text-amber-950">
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>{pub.badge}</span>
                  </div>
                  <h2 className="text-2xl leading-snug font-extrabold text-slate-950">
                    {pub.title}
                  </h2>
                  <div className="flex flex-wrap items-baseline gap-x-1.5 text-xs">
                    <span className="font-semibold text-emerald-800">
                      Penyusun: {pub.authorAcademic}
                    </span>
                    {pub.authorCerts && (
                      <span className="text-[10.5px] font-normal text-slate-400">
                        {pub.authorCerts}
                      </span>
                    )}
                    <span className="text-slate-300">&bull;</span>
                    <span className="font-medium text-slate-500">{pub.format}</span>
                  </div>
                  <p className="text-[15px] leading-relaxed text-slate-600">
                    {pub.summary}
                  </p>
                  <div className="pt-2">
                    <a
                      href={`https://wa.me/628567712914?text=Assalamu%27alaikum%20AMDIYA%20Academy%2C%20saya%20ingin%20mengetahui%20akses%20produk%20digital%3A%20${encodeURIComponent(
                        pub.title
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[#062820] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0a3a2e]"
                    >
                      <span>Dapatkan Akses E-Book / Starter Kit</span>
                      <ArrowUpRight className="h-4 w-4 text-emerald-300" />
                    </a>
                  </div>
                </div>

                <div className="rounded-2xl border border-slate-200/80 bg-slate-50/80 p-6 lg:col-span-5">
                  <div className="text-xs font-bold tracking-wider text-slate-500 uppercase">
                    Cakupan Materi &amp; Instrumen Digital
                  </div>
                  <ul className="mt-4 space-y-3">
                    {pub.modules.map((mod) => (
                      <li
                        key={mod}
                        className="flex items-start gap-2.5 text-sm font-medium text-slate-800"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                        <span>{mod}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}

          {/* Academic Workshop Banner */}
          <div className="rounded-3xl border border-emerald-900/15 bg-linear-to-r from-[#062820] to-[#0b3b30] p-8 text-white sm:p-11">
            <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-2xl space-y-2">
                <div className="inline-flex items-center gap-2 text-xs font-bold tracking-wider text-amber-300 uppercase">
                  <GraduationCap className="h-4 w-4" />
                  <span>Kolaborasi Perguruan Tinggi &amp; Asosiasi Profesi</span>
                </div>
                <h3 className="text-2xl font-extrabold">
                  Undang Workshop In-House: Agen AI untuk Dosen &amp; Praktikum SIA
                  Syariah
                </h3>
                <p className="text-sm leading-relaxed text-emerald-100/85">
                  Tersedia untuk Fakultas Ekonomi &amp; Bisnis, Program Studi Akuntansi
                  Syariah, LPPM, serta lembaga pelatihan profesi.
                </p>
              </div>
              <a
                href="mailto:info@amdiya.id?subject=Undangan%20Workshop%20%2F%20Kuliah%20Tamu%20—%20AMDIYA%20Academy"
                className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-[#062820] transition hover:bg-emerald-50"
              >
                <span>Kirim Surat Undangan ke info@amdiya.id</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
