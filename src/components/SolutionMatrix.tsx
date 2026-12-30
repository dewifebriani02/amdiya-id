"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  UtensilsCrossed,
  Landmark,
  Building2,
  GraduationCap,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";

const SEGMENTS = [
  {
    id: "fnb",
    label: "Bisnis Kuliner (F&B) & Outlet",
    icon: UtensilsCrossed,
    eyebrow: "BerkahFin F&B • Operasional & Akuntansi Kuliner",
    title: "Kendalikan HPP Resep (Food Cost), Kasir Outlet, & Laba Bersih Kuliner",
    description:
      "Dirancang khusus untuk restoran, kedai kopi, katering, dan jaringan outlet F&B agar penjualan harian, stok bahan baku dapur, hingga bagi hasil kemitraan tercatat presisi tanpa bercampur kas pribadi.",
    deliverables: [
      "Akses BerkahFin F&B (berkahfin.id) untuk Kasir & Keuangan Outlet",
      "Kalkulasi Otomatis HPP per Porsi Menu (Standard Recipe Costing)",
      "Rekonsiliasi Penjualan Tunai, QRIS, & Kanal Pesan-Antar Online",
      "Laporan Laba-Rugi & Arus Kas Real-Time per Cabang / Outlet",
    ],
    ctaLabel: "Pelajari BerkahFin F&B",
    ctaHref: "/solusi/#berkahfin",
  },
  {
    id: "umkm",
    label: "Koperasi Syariah, UMKM & Korporasi",
    icon: Building2,
    eyebrow: "Proyeksi-ERP • Keuangan Bisnis, Penganggaran & Kepatuhan Akad",
    title: "Integrasi Operasional, Proyeksi Arus Kas, & Pembukuan Akad Syariah",
    description:
      "Transformasi dari spreadsheet terpisah menuju Proyeksi-ERP yang mengintegrasikan pembelian, persediaan, penjualan, penganggaran, piutang Murabahah, bagi hasil Mudharabah/Musyarakah, hingga proyeksi keuangan masa depan.",
    deliverables: [
      "Implementasi Proyeksi-ERP sesuai Proses Bisnis & Struktur Unit Usaha",
      "Pemetaan Jurnal Akad Murabahah, Ijarah, Mudharabah, & Musyarakah",
      "Modul Penganggaran (Budgeting), Proyeksi Laba-Rugi, & Analisis Arus Kas",
      "Dashboard Business Intelligence Eksekutif & Pengendalian Anti-Fraud",
    ],
    ctaLabel: "Pelajari Proyeksi-ERP",
    ctaHref: "/solusi/#proyeksi-erp",
  },
  {
    id: "lembaga",
    label: "Yayasan, Masjid & Pesantren",
    icon: Landmark,
    eyebrow: "Tata Kelola Entitas Nonlaba & Dana Amanah Publik",
    title: "Pelaporan Keuangan ISAK 335, Pemisahan Dana Amanah, & SOP Kas Berlapis",
    description:
      "Pendampingan menyeluruh mulai dari perancangan Bagan Akun (COA) tanpa pembatasan vs dengan pembatasan (ISAK 335), SOP pencairan dana, hingga implementasi SIA yang transparan bagi pengurus dan donatur.",
    deliverables: [
      "Desain Master COA sesuai ISAK 335 & PSAK Syariah",
      "SOP Pengajuan Dana, Verifikasi Bukti, & Pertanggungjawaban (LPJ)",
      "Implementasi Modul Akuntansi Dana pada Proyeksi-ERP / Custom SIA",
      "Dashboard Transparansi Keuangan untuk Pengurus, Yayasan, & Pemangku Amanah",
    ],
    ctaLabel: "Konsultasi SIA & ISAK 335",
    ctaHref: "/solusi/#advisory",
  },
  {
    id: "kampus",
    label: "Kampus, Dosen & Peneliti",
    icon: GraduationCap,
    eyebrow: "Inovasi Kurikulum SIA & Produktivitas Tridharma AI",
    title: "Starter Kit Agen AI Akademisi, Otomasi Video Ajar, & Modul Praktikum SIA",
    description:
      "Dirancang oleh akademisi untuk akademisi: e-book terapan, starter kit membangun asisten AI pribadi untuk efisiensi pengajaran, riset, dan pengarsipan BKD, serta studi kasus prototipe SIA berbasis proyek.",
    deliverables: [
      "E-Book & Starter Kit Agen AI Dosen/Praktisi (Protokol Amanah Data)",
      "E-Book & Workflow Produksi Video Pembelajaran Kuliah Berbantuan AI",
      "Workshop In-House Fakultas & Program Studi Akuntansi / Ekonomi Islam",
      "Toolkit Modul Praktikum & Rubrik Evaluasi Akuntansi Prototipe SIA",
    ],
    ctaLabel: "Jelajahi E-Book & AMDIYA Academy",
    ctaHref: "/publikasi/",
  },
];

export function SolutionMatrix() {
  const [selectedId, setSelectedId] = useState<string>("fnb");
  const current = SEGMENTS.find((s) => s.id === selectedId) ?? SEGMENTS[0];

  return (
    <div className="space-y-8">
      {/* Segment Pill Selector */}
      <div
        className="flex flex-wrap gap-2.5"
        role="tablist"
        aria-label="Pilih Profil Bisnis atau Institusi"
      >
        {SEGMENTS.map((seg) => {
          const Icon = seg.icon;
          const active = seg.id === selectedId;
          return (
            <button
              key={seg.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedId(seg.id)}
              className={`inline-flex items-center gap-2.5 rounded-2xl border px-4.5 py-3 text-left text-[13.5px] font-semibold transition-all ${
                active
                  ? "border-[#062820] bg-[#062820] text-white shadow-md"
                  : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50"
              }`}
            >
              <Icon
                className={`h-4 w-4 shrink-0 ${
                  active ? "text-emerald-300" : "text-emerald-700"
                }`}
              />
              <span>{seg.label}</span>
            </button>
          );
        })}
      </div>

      {/* Active Segment Detail Panel */}
      <div className="grid grid-cols-1 gap-8 rounded-3xl border border-slate-200/90 bg-white p-6 shadow-xs sm:p-10 lg:grid-cols-12 lg:items-center">
        <div className="space-y-4 lg:col-span-6">
          <span className="inline-block text-xs font-bold tracking-wider text-emerald-700 uppercase">
            {current.eyebrow}
          </span>
          <h3 className="text-2xl leading-snug font-extrabold text-slate-950 sm:text-[26px]">
            {current.title}
          </h3>
          <p className="text-[15px] leading-relaxed text-slate-600">
            {current.description}
          </p>
          <div className="pt-2">
            <Link
              href={current.ctaHref}
              className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-5 py-2.5 text-sm font-bold text-[#062820] ring-1 ring-emerald-700/20 transition-all hover:bg-emerald-100"
            >
              <span>{current.ctaLabel}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-slate-50/80 p-6 lg:col-span-6">
          <div className="text-xs font-bold tracking-wider text-slate-500 uppercase">
            Keluaran &amp; Instrumen yang Diterima
          </div>
          <ul className="mt-4 space-y-3.5">
            {current.deliverables.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 text-sm font-medium text-slate-800"
              >
                <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0 text-emerald-600" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
