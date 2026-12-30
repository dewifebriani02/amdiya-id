"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  Sparkles,
  Building2,
  UtensilsCrossed,
  Bot,
  ShieldCheck,
  TrendingUp,
  FileSpreadsheet,
} from "lucide-react";

type TabKey = "berkahfin" | "proyeksi" | "agent";

export function InteractiveCockpit() {
  const [activeTab, setActiveTab] = useState<TabKey>("berkahfin");
  const [outletMode, setOutletMode] = useState<"single" | "multi">("single");

  const revenue = outletMode === "single" ? 142_500_000 : 418_000_000;
  const cogs = outletMode === "single" ? 44_745_000 : 129_580_000;
  const grossProfit = revenue - cogs;
  const foodCostPct = ((cogs / revenue) * 100).toFixed(1);

  return (
    <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
      {/* Soft executive ambient glow */}
      <div
        className="pointer-events-none absolute -inset-4 rounded-4xl bg-linear-to-tr from-emerald-500/12 via-sky-500/8 to-amber-400/12 blur-2xl"
        aria-hidden="true"
      />

      {/* Main Window Shell */}
      <div className="relative overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-[0_24px_60px_-15px_rgba(6,40,32,0.14)]">
        {/* Window Top Chrome & Interactive Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/80 bg-slate-50/90 px-4 py-3 sm:px-5">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
            <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
            <span className="ml-2 font-mono-code text-[11px] font-medium text-slate-500">
              cloud.amdiya.id
            </span>
          </div>

          {/* 3 Product Switcher Pills */}
          <div
            className="flex items-center gap-1 rounded-full border border-slate-200/90 bg-white p-1 text-xs"
            role="tablist"
            aria-label="Pratinjau Produk Ekosistem AMDIYA"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "berkahfin"}
              onClick={() => setActiveTab("berkahfin")}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-semibold transition-all ${
                activeTab === "berkahfin"
                  ? "bg-[#062820] text-white shadow-2xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <UtensilsCrossed className="h-3.5 w-3.5" />
              <span>BerkahFin F&amp;B</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "proyeksi"}
              onClick={() => setActiveTab("proyeksi")}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-semibold transition-all ${
                activeTab === "proyeksi"
                  ? "bg-[#062820] text-white shadow-2xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <Building2 className="h-3.5 w-3.5" />
              <span>Proyeksi-ERP</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "agent"}
              onClick={() => setActiveTab("agent")}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-semibold transition-all ${
                activeTab === "agent"
                  ? "bg-[#062820] text-white shadow-2xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <Bot className="h-3.5 w-3.5" />
              <span>Agen AI</span>
            </button>
          </div>
        </div>

        {/* Workspace Body */}
        <div className="p-5 sm:p-6">
          {activeTab === "berkahfin" && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="text-[11px] font-bold tracking-wider text-emerald-700 uppercase">
                    BerkahFin F&amp;B &bull; Kuliner &amp; Outlet
                  </span>
                  <h3 className="text-base font-bold text-slate-900">
                    Kendali Omzet Kasir, HPP Resep (Food Cost), &amp; Laba Outlet
                  </h3>
                </div>

                <div className="inline-flex rounded-full border border-slate-200 bg-slate-100 p-0.5 text-[11px] font-semibold">
                  <button
                    type="button"
                    onClick={() => setOutletMode("single")}
                    className={`rounded-full px-2.5 py-1 transition ${
                      outletMode === "single"
                        ? "bg-white text-slate-900 shadow-2xs"
                        : "text-slate-500"
                    }`}
                  >
                    1 Outlet Utama
                  </button>
                  <button
                    type="button"
                    onClick={() => setOutletMode("multi")}
                    className={`rounded-full px-2.5 py-1 transition ${
                      outletMode === "multi"
                        ? "bg-white text-slate-900 shadow-2xs"
                        : "text-slate-500"
                    }`}
                  >
                    3 Cabang F&amp;B
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-3.5">
                  <span className="text-[11px] font-medium text-slate-500">
                    Penjualan Bersih
                  </span>
                  <div className="mt-1 font-mono-code text-base font-extrabold text-slate-900">
                    Rp {(revenue / 1_000_000).toFixed(1).replace(".", ",")} Jt
                  </div>
                  <div className="mt-1 text-[11px] font-medium text-emerald-700">
                    QRIS &amp; Tunai Cocok 100%
                  </div>
                </div>

                <div className="rounded-2xl border border-amber-200/80 bg-amber-50/50 p-3.5">
                  <span className="text-[11px] font-medium text-amber-900">
                    HPP Bahan Baku
                  </span>
                  <div className="mt-1 font-mono-code text-base font-extrabold text-amber-950">
                    {foodCostPct}%{" "}
                    <span className="text-xs font-semibold text-amber-800">
                      Food Cost
                    </span>
                  </div>
                  <div className="mt-1 text-[11px] font-medium text-slate-600">
                    Target Ideal &le; 33,0%
                  </div>
                </div>

                <div className="rounded-2xl border border-emerald-200/80 bg-emerald-50/60 p-3.5">
                  <span className="text-[11px] font-semibold text-emerald-900">
                    Laba Kotor Outlet
                  </span>
                  <div className="mt-1 font-mono-code text-base font-extrabold text-[#062820]">
                    Rp {(grossProfit / 1_000_000).toFixed(1).replace(".", ",")} Jt
                  </div>
                  <div className="mt-1 inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700">
                    <TrendingUp className="h-3 w-3" />
                    <span>Margin Sehat</span>
                  </div>
                </div>
              </div>

              {/* Channel & Recipe Cost Breakdown */}
              <div className="rounded-2xl border border-slate-200 p-4">
                <div className="flex items-center justify-between text-xs font-semibold text-slate-700">
                  <span>Komposisi Biaya &amp; Margin Operasional F&amp;B</span>
                  <span className="font-mono-code text-emerald-700">Real-Time POS</span>
                </div>
                <div className="mt-2.5 flex h-3 w-full overflow-hidden rounded-full bg-slate-100">
                  <div className="w-[31%] bg-amber-500" title="HPP Resep & Kemasan 31%" />
                  <div className="w-[24%] bg-sky-500" title="Operasional Outlet & Kru 24%" />
                  <div className="w-[11%] bg-slate-400" title="Sewa & Utilitas Dapur 11%" />
                  <div className="w-[34%] bg-[#062820]" title="Surplus / Laba Bersih Usaha 34%" />
                </div>
                <div className="mt-3 grid grid-cols-2 gap-2 text-[11.5px] text-slate-600 sm:grid-cols-4">
                  <span className="flex items-center gap-1.5">
                    <i className="h-2 w-2 rounded-full bg-amber-500" /> HPP Resep 31%
                  </span>
                  <span className="flex items-center gap-1.5">
                    <i className="h-2 w-2 rounded-full bg-sky-500" /> Kru &amp; Ops 24%
                  </span>
                  <span className="flex items-center gap-1.5">
                    <i className="h-2 w-2 rounded-full bg-slate-400" /> Utilitas 11%
                  </span>
                  <span className="flex items-center gap-1.5 font-semibold text-slate-900">
                    <i className="h-2 w-2 rounded-full bg-[#062820]" /> Laba Bersih 34%
                  </span>
                </div>
              </div>
            </div>
          )}

          {activeTab === "proyeksi" && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="text-[11px] font-bold tracking-wider text-sky-800 uppercase">
                    Proyeksi-ERP &bull; Simple ERP Perusahaan Properti
                  </span>
                  <h3 className="text-base font-bold text-slate-900">
                    Kontrol RAB/RAP, Pengadaan Proyek, CRM Unit &amp; Job Costing
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-[11.5px] font-semibold text-emerald-800">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                  RAB vs Aktual Terkendali
                </span>
              </div>

              {/* KPI Mini Row */}
              <div className="grid grid-cols-3 gap-3">
                <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-3">
                  <span className="text-[11px] font-medium text-slate-500">
                    Nilai Proyek &amp; Unit
                  </span>
                  <p className="mt-1 font-mono-code text-sm font-bold text-slate-900">
                    Rp 4,85 M
                  </p>
                </div>
                <div className="rounded-2xl border border-emerald-200/70 bg-emerald-50/50 p-3">
                  <span className="text-[11px] font-medium text-emerald-800">
                    Serapan Job Costing
                  </span>
                  <p className="mt-1 font-mono-code text-sm font-bold text-[#062820]">
                    78,4% RAP
                  </p>
                </div>
                <div className="rounded-2xl border border-sky-200/70 bg-sky-50/50 p-3">
                  <span className="text-[11px] font-medium text-sky-900">
                    Proyeksi Kas Termin
                  </span>
                  <p className="mt-1 font-mono-code text-sm font-bold text-sky-900">
                    +Rp 640 Jt
                  </p>
                </div>
              </div>

              {/* Property ERP Module Activity Table */}
              <div className="overflow-hidden rounded-2xl border border-slate-200/90">
                <div className="grid grid-cols-12 bg-slate-50 px-3.5 py-2 text-[11px] font-bold tracking-wide text-slate-500 uppercase">
                  <div className="col-span-3">Modul</div>
                  <div className="col-span-5">Aktivitas Proyek &amp; Unit Properti</div>
                  <div className="col-span-2 text-right">Nilai</div>
                  <div className="col-span-2 text-right">Status</div>
                </div>
                <div className="divide-y divide-slate-100 text-xs">
                  <div className="grid grid-cols-12 items-center px-3.5 py-2.5">
                    <div className="col-span-3 font-mono-code font-semibold text-emerald-800">
                      SCM-PO04
                    </div>
                    <div className="col-span-5 font-medium text-slate-800">
                      Pengadaan Material &amp; GRN Gudang Proyek
                    </div>
                    <div className="col-span-2 text-right font-mono-code font-semibold text-slate-900">
                      320,0 Jt
                    </div>
                    <div className="col-span-2 text-right font-mono-code text-[11px] font-semibold text-emerald-700">
                      Sesuai RAP
                    </div>
                  </div>
                  <div className="grid grid-cols-12 items-center px-3.5 py-2.5">
                    <div className="col-span-3 font-mono-code font-semibold text-sky-800">
                      AR-TRM03
                    </div>
                    <div className="col-span-5 font-medium text-slate-700">
                      Tagihan Termin Konstruksi &amp; Booking Unit
                    </div>
                    <div className="col-span-2 text-right font-mono-code font-semibold text-slate-900">
                      485,0 Jt
                    </div>
                    <div className="col-span-2 text-right font-mono-code text-[11px] font-semibold text-sky-800">
                      Tertagih
                    </div>
                  </div>
                  <div className="grid grid-cols-12 items-center bg-slate-50/40 px-3.5 py-2.5">
                    <div className="col-span-3 font-mono-code font-semibold text-amber-800">
                      CRM-UNIT
                    </div>
                    <div className="col-span-5 font-medium text-slate-800">
                      Kontrak Sewa &amp; Tagihan IPL Pasca-Closing
                    </div>
                    <div className="col-span-2 text-right font-mono-code font-semibold text-slate-900">
                      64,5 Jt
                    </div>
                    <div className="col-span-2 text-right font-mono-code text-[11px] font-semibold text-emerald-700">
                      Lancar
                    </div>
                  </div>
                  <div className="grid grid-cols-12 items-center bg-slate-50/40 px-3.5 py-2.5">
                    <div className="col-span-3 font-mono-code font-semibold text-slate-600">
                      GL-HPP01
                    </div>
                    <div className="col-span-5 font-medium text-slate-700">
                      Job Costing HPP Proyek &amp; Payroll Lapangan
                    </div>
                    <div className="col-span-2 text-right font-mono-code font-semibold text-slate-900">
                      241,8 Jt
                    </div>
                    <div className="col-span-2 text-right font-mono-code text-[11px] font-semibold text-slate-700">
                      Posted
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between rounded-xl bg-[#062820] px-4 py-2.5 text-xs text-emerald-100">
                <span className="flex items-center gap-2">
                  <FileSpreadsheet className="h-3.5 w-3.5 text-amber-300" />
                  <span>Proyeksi-ERP: RAB/RAP, SCM Gudang, CRM Unit &amp; Akuntansi Properti</span>
                </span>
                <span className="font-mono-code text-[11px] text-emerald-300">
                  Simple ERP
                </span>
              </div>
            </div>
          )}

          {activeTab === "agent" && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="text-[11px] font-bold tracking-wider text-sky-700 uppercase">
                    AMDIYA Applied AI &bull; Human-in-the-Loop
                  </span>
                  <h3 className="text-base font-bold text-slate-900">
                    Asisten Verifikasi Bukti SIA &amp; Portofolio Akademik
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-sky-50 px-2.5 py-1 text-[11px] font-semibold text-sky-800">
                  <Sparkles className="h-3.5 w-3.5 text-sky-600" />
                  Privasi Data Terjaga
                </span>
              </div>

              <div className="space-y-2.5">
                <div className="flex items-start justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50/70 p-3.5">
                  <div className="space-y-1">
                    <div className="text-xs font-bold text-slate-900">
                      1. Pemeriksaan Otomatis Kelengkapan LPJ &amp; Bukti Kas
                    </div>
                    <p className="text-xs text-slate-600">
                      14 bukti transaksi dicocokkan terhadap pagu anggaran &amp; matriks
                      otorisasi SOP lembaga. Selisih Rp 0.
                    </p>
                  </div>
                  <span className="shrink-0 rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-bold text-emerald-800">
                    Valid
                  </span>
                </div>

                <div className="flex items-start justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50/70 p-3.5">
                  <div className="space-y-1">
                    <div className="text-xs font-bold text-slate-900">
                      2. Klasifikasi Bank Bukti Tridharma &amp; Surat Resmi Dosen
                    </div>
                    <p className="text-xs text-slate-600">
                      SK Pengajaran, publikasi riset, dan sertifikat profesi dipetakan
                      otomatis ke rubrik BKD semester berjalan.
                    </p>
                  </div>
                  <span className="shrink-0 rounded-full bg-sky-100 px-2.5 py-0.5 text-[11px] font-bold text-sky-800">
                    Tersusun
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between rounded-2xl border border-emerald-900/15 bg-emerald-50/60 px-4 py-3 text-xs text-emerald-950">
                <span className="flex items-center gap-2 font-medium">
                  <ShieldCheck className="h-4 w-4 text-emerald-700" />
                  <span>Persetujuan akhir tetap di tangan Pejabat / Dosen Berwenang</span>
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
