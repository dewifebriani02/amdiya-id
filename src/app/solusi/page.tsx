import React from "react";
import type { Metadata } from "next";
import {
  CheckCircle2,
  ArrowUpRight,
  UtensilsCrossed,
  Building2,
  BarChart3,
  ClipboardCheck,
  Workflow,
  ShieldCheck,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Produk BerkahFin F&B, Proyeksi-ERP Properti & Konsultasi SIA Syariah",
  description:
    "Katalog produk perangkat lunak AMDIYA Systems (BerkahFin F&B untuk bisnis kuliner, Proyeksi-ERP Simple ERP untuk perusahaan properti, serta Custom SIA & BI) dan layanan AMDIYA Standards & Advisory.",
};

const SAAS_PRODUCTS = [
  {
    id: "berkahfin",
    tag: "F&B POS, Recipe Costing & Culinary Finance",
    name: "BerkahFin F&B",
    domain: "berkahfin.id",
    icon: UtensilsCrossed,
    summary:
      "Platform kasir (POS), pengendalian HPP resep (food costing), dan manajemen keuangan khusus bisnis kuliner (Food & Beverage)—dirancang agar margin menu terjaga, stok bahan baku terkontrol, dan laporan laba-rugi outlet tersaji akurat.",
    features: [
      "Pencatatan penjualan kasir multi-kanal (Dine-In, Takeaway, & Delivery Online) beserta rekonsiliasi QRIS",
      "Kalkulasi otomatis HPP per porsi menu berbasis takaran resep (Bill of Materials dapur)",
      "Pemantauan stok bahan baku, pembelian supplier, & deteksi selisih pemakaian dapur",
      "Laporan Laba-Rugi, Arus Kas per Outlet, & perhitungan bagi hasil kemitraan kuliner yang tertib akad",
    ],
  },
  {
    id: "proyeksi-erp",
    tag: "Simple ERP for Property, Developer & Construction",
    name: "Proyeksi-ERP",
    domain: "Simple ERP Perusahaan Properti",
    icon: Building2,
    summary:
      "Simple ERP terpadu yang dirancang ringkas dan praktis khusus untuk perusahaan properti, developer, dan konstruksi—menyatukan perencanaan RAB/RAP, pengadaan material & gudang proyek, penjualan & CRM unit, hingga Job Costing dan proyeksi arus kas dalam satu sistem.",
    features: [
      "Perencanaan & Estimator Proyek: studi kelayakan, perhitungan AHSP/QTO, kontrol RAB/RAP, progres harian, QC mutu, hingga serah terima",
      "Pengadaan & Gudang (SCM): alur terstruktur PR, RFQ, Purchase Order (PO), penerimaan barang (GRN), dan mutasi stok material lapangan",
      "Pemasaran, Sewa & CRM Unit: pipeline penjualan, komisi keagenan listing, kontrak sewa, hingga pengelolaan pasca-closing (IPL & laporan kondisi unit)",
      "Akuntansi Proyek, Proyeksi Kas & SDM: Job Costing HPP per proyek, termin piutang klien (AR) & utang vendor (AP), buku besar, proyeksi arus kas, serta absensi & payroll lapangan",
    ],
  },
  {
    id: "custom-sia",
    tag: "Tailored SIA, Executive BI & AI Automation",
    name: "Custom SIA & Dashboard Business Intelligence",
    domain: "Rekayasa Kustom & Analitik AI",
    icon: BarChart3,
    summary:
      "Pengembangan Sistem Informasi Akuntansi kustom sesuai alur unik organisasi—baik koperasi syariah, yayasan pendidikan, pesantren, masjid (ISAK 335), maupun korporasi—dilengkapi dashboard eksekutif real-time serta otomasi pra-verifikasi dokumen berbantuan Agen AI.",
    features: [
      "Perancangan arsitektur aplikasi SIA & Master COA khusus mengikuti akad syariah, ISAK 335, dan proses bisnis organisasi",
      "Visualisasi KPI keuangan, rasio biaya operasional, & tren pendapatan lintas unit/cabang",
      "Asisten Agen AI (Human-in-the-Loop) untuk pra-pemeriksaan kelengkapan bukti LPJ & faktur",
      "Dokumentasi teknis, pelatihan tim akuntansi, & pendampingan purna-implementasi",
    ],
  },
];

const ADVISORY_STEPS = [
  {
    step: "01",
    title: "Diagnostik SIA, HPP & Pemetaan Akad",
    desc: "Evaluasi menyeluruh terhadap alur penerimaan-pengeluaran kas, struktur biaya/HPP usaha atau proyek, kepatuhan akad muamalah, serta titik rawan pengendalian internal organisasi.",
    icon: ClipboardCheck,
  },
  {
    step: "02",
    title: "Perancangan Master COA & SOP Keuangan",
    desc: "Penyusunan kodefikasi Bagan Akun (COA) berbasis PSAK Syariah & ISAK 335, matriks otorisasi pencairan dana, standar bukti transaksi, dan format LPJ.",
    icon: Workflow,
  },
  {
    step: "03",
    title: "Implementasi Sistem & Pendampingan Audit",
    desc: "Migrasi saldo awal ke BerkahFin F&B, Proyeksi-ERP, atau Custom SIA, pelatihan staf keuangan, serta peninjauan berkala hingga laporan keuangan tertib dan siap diaudit.",
    icon: ShieldCheck,
  },
];

export default function SolusiPage() {
  return (
    <div className="bg-white">
      {/* Page Header */}
      <section className="border-b border-slate-200/80 bg-exec-grid py-16 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <span className="inline-block rounded-full bg-emerald-50 px-3.5 py-1 text-xs font-bold tracking-wider text-emerald-800 uppercase">
              Pilar 1 &amp; Pilar 2 &bull; Produk &amp; Layanan
            </span>
            <h1 className="text-3xl leading-tight font-extrabold tracking-tight text-slate-950 sm:text-5xl">
              Perangkat Lunak Keuangan Terapan &amp;{" "}
              <span className="font-editorial font-normal text-[#095c47] italic">
                Arsitektur SIA Siap Audit.
              </span>
            </h1>
            <p className="text-base leading-relaxed text-slate-600 sm:text-lg">
              Kombinasi produk{" "}
              <strong className="text-slate-900">BerkahFin F&amp;B</strong>{" "}
              (kuliner),{" "}
              <strong className="text-slate-900">Proyeksi-ERP</strong> (Simple
              ERP perusahaan properti), &amp; rekayasa SIA dari{" "}
              <strong className="text-slate-900">AMDIYA Systems</strong> bersama
              layanan konsultasi tata kelola dari{" "}
              <strong className="text-slate-900">AMDIYA Standards &amp; Advisory</strong>
              .
            </p>
          </div>
        </div>
      </section>

      {/* Pilar 1: AMDIYA Systems Products */}
      <section id="systems" className="py-18 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold tracking-widest text-emerald-700 uppercase">
                AMDIYA Systems &bull; KBLI 58290 &amp; 62199
              </span>
              <h2 className="mt-1 text-2xl font-extrabold text-slate-950 sm:text-3xl">
                Portofolio BerkahFin F&amp;B, Proyeksi-ERP &amp; Custom SIA
              </h2>
            </div>
          </div>

          <div className="space-y-8">
            {SAAS_PRODUCTS.map((prod) => {
              const Icon = prod.icon;
              return (
                <div
                  key={prod.id}
                  id={prod.id}
                  className="scroll-mt-28 rounded-3xl border border-slate-200/90 bg-white p-7 shadow-2xs sm:p-10"
                >
                  <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
                    <div className="space-y-4 lg:col-span-6">
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#062820] text-emerald-300">
                          <Icon className="h-5 w-5" />
                        </span>
                        <div>
                          <span className="text-xs font-bold tracking-wider text-emerald-700 uppercase">
                            {prod.tag}
                          </span>
                          <div className="font-mono-code text-xs text-slate-400">
                            {prod.domain}
                          </div>
                        </div>
                      </div>

                      <h3 className="text-2xl font-extrabold text-slate-950">
                        {prod.name}
                      </h3>
                      <p className="text-[15px] leading-relaxed text-slate-600">
                        {prod.summary}
                      </p>

                      <div className="pt-2">
                        <a
                          href={`https://wa.me/628567712914?text=Assalamu%27alaikum%20Tim%20AMDIYA%2C%20saya%20ingin%20berdiskusi%20%2F%20meminta%20demo%20untuk%20${encodeURIComponent(
                            prod.name
                          )}.`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full bg-[#062820] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0a3a2e]"
                        >
                          <span>Jadwalkan Demo / Diskusi Sistem</span>
                          <ArrowUpRight className="h-4 w-4 text-emerald-300" />
                        </a>
                      </div>
                    </div>

                    <div className="rounded-2xl border border-slate-200/80 bg-slate-50/80 p-6 lg:col-span-6">
                      <div className="text-xs font-bold tracking-wider text-slate-500 uppercase">
                        Kapabilitas Utama
                      </div>
                      <ul className="mt-4 space-y-3">
                        {prod.features.map((feat) => (
                          <li
                            key={feat}
                            className="flex items-start gap-3 text-sm font-medium text-slate-800"
                          >
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Pilar 2: AMDIYA Standards & Advisory */}
      <section
        id="advisory"
        className="scroll-mt-24 border-t border-slate-200/80 bg-slate-50/80 py-18 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-2">
            <span className="text-xs font-bold tracking-widest text-sky-800 uppercase">
              AMDIYA Standards &amp; Advisory &bull; KBLI 70209
            </span>
            <h2 className="text-3xl font-extrabold text-slate-950">
              Metodologi Pendampingan SIA &amp; Tata Kelola Syariah
            </h2>
            <p className="text-[15px] leading-relaxed text-slate-600">
              Pendekatan sistematis dalam 3 tahap untuk menertibkan struktur keuangan
              bisnis F&amp;B, perusahaan properti, UMKM, koperasi syariah, yayasan
              pendidikan, pesantren, dan masjid.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {ADVISORY_STEPS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="rounded-3xl border border-slate-200/90 bg-white p-7 shadow-2xs"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-sky-50 text-sky-800">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-mono-code text-sm font-bold text-slate-300">
                      TAHAP {item.step}
                    </span>
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-slate-950">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
