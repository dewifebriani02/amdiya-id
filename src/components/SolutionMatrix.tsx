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
    id: "properti",
    label: "Perusahaan Properti & Konstruksi",
    icon: Building2,
    eyebrow: "Proyeksi-ERP • Simple ERP Perusahaan Properti",
    title: "Integrasi RAB/RAP, Pengadaan Material, CRM Unit, & Job Costing Proyek",
    description:
      "Simple ERP yang dirancang ringkas dan aplikatif bagi developer, kontraktor, serta manajemen properti—menghubungkan estimator RAB/RAP, gudang lapangan, penjualan & sewa unit, hingga proyeksi arus kas dan buku besar perusahaan.",
    deliverables: [
      "Implementasi Proyeksi-ERP untuk Developer, Kontraktor & Manajemen Properti",
      "Kontrol Estimasi RAB/RAP, Pengadaan Material (PR–PO–GRN), & Stok Gudang",
      "Manajemen Listing Keagenan, Kontrak Sewa, & CRM Unit Pasca-Closing (IPL)",
      "Job Costing HPP per Proyek, Termin Piutang/Utang, Payroll Lapangan & Proyeksi Kas",
    ],
    ctaLabel: "Pelajari Proyeksi-ERP",
    ctaHref: "/solusi/#proyeksi-erp",
  },
  {
    id: "lembaga",
    label: "Koperasi Syariah, Yayasan & Masjid",
    icon: Landmark,
    eyebrow: "AMDIYA Advisory & Custom SIA • PSAK Syariah & ISAK 335",
    title: "Arsitektur COA Akad Syariah, Pelaporan ISAK 335, & Pengendalian Kas",
    description:
      "Pendampingan menyeluruh dan pengembangan Custom SIA bagi koperasi syariah, UMKM, yayasan pendidikan, pesantren, dan masjid—mulai dari pemisahan dana amanah (ISAK 335), jurnal akad Murabahah/Mudharabah, hingga SOP LPJ siap audit.",
    deliverables: [
      "Desain Master COA sesuai PSAK Syariah (Murabahah/Mudharabah) & ISAK 335",
      "SOP Pengajuan Dana, Matriks Otorisasi Berlapis, & Pertanggungjawaban (LPJ)",
      "Pengembangan Custom SIA & Modul Akuntansi Dana sesuai Proses Lembaga",
      "Dashboard Business Intelligence & Transparansi Keuangan Pemangku Amanah",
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
