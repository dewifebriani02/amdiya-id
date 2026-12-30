import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Layers,
  ShieldCheck,
  GraduationCap,
  Compass,
  Cpu,
  Scale,
  Sparkles,
  CheckCircle2,
  Building,
  FileCheck2,
} from "lucide-react";
import { InteractiveCockpit } from "@/components/InteractiveCockpit";
import { SolutionMatrix } from "@/components/SolutionMatrix";
import { ARTICLES } from "@/data/articles";
import { AmdiyaLogo } from "@/components/AmdiyaLogo";

export default function HomePage() {
  return (
    <div className="overflow-x-hidden">
      {/* 1. FULL-BLEED EXECUTIVE SAAS HERO */}
      <section className="relative border-b border-slate-200/80 bg-exec-grid pt-10 pb-20 sm:pt-16 sm:pb-28">
        {/* Radial wash */}
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-112 bg-linear-to-b from-emerald-50/75 via-white/40 to-transparent"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Hero Left Copy */}
            <div className="space-y-6 lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-800/15 bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-[#062820] shadow-2xs">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                <span>Islamic Accounting Systems &amp; Applied AI</span>
              </div>

              <h1 className="text-4xl leading-[1.12] font-extrabold tracking-tight text-slate-950 sm:text-5xl lg:text-[52px]">
                Mempertemukan Ketelitian{" "}
                <span className="font-editorial font-normal text-[#095c47] italic">
                  Akuntansi Syariah
                </span>{" "}
                dengan Rekayasa Sistem &amp; AI.
              </h1>

              <p className="max-w-xl text-base leading-relaxed text-slate-600 sm:text-[17px]">
                <strong className="font-semibold text-slate-900">AMDIYA</strong>{" "}
                menghadirkan perangkat lunak keuangan terapan, rekayasa &amp;
                konsultasi arsitektur Sistem Informasi Akuntansi (SIA), serta
                edukasi kecerdasan buatan bagi bisnis kuliner (F&amp;B),
                perusahaan properti, UMKM, koperasi syariah, yayasan pendidikan,
                masjid, dan perguruan tinggi di Indonesia.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Link
                  href="/solusi/"
                  className="inline-flex items-center gap-2 rounded-full bg-[#062820] px-6 py-3.5 text-sm font-semibold text-white shadow-md transition-all hover:bg-[#0a3a2e] hover:shadow-lg"
                >
                  <span>Jelajahi Produk &amp; Solusi</span>
                  <ArrowRight className="h-4 w-4 text-emerald-300" />
                </Link>
                <a
                  href="https://wa.me/628567712914?text=Assalamu%27alaikum%20Tim%20AMDIYA%2C%20kami%20ingin%20berdiskusi%20mengenai%20solusi%20SIA%20%2F%20aplikasi%20keuangan%20AMDIYA."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-slate-800 transition-all hover:border-slate-400 hover:bg-slate-50"
                >
                  <span>Diskusi Kebutuhan Sistem</span>
                  <ArrowUpRight className="h-4 w-4 text-slate-500" />
                </a>
              </div>

              {/* Micro-Credentials */}
              <div className="grid grid-cols-3 gap-4 border-t border-slate-200/80 pt-6 text-xs">
                <div>
                  <div className="font-bold text-slate-900">PSAK &amp; ISAK 335</div>
                  <div className="mt-0.5 text-slate-500">Kepatuhan Akad &amp; HPP</div>
                </div>
                <div>
                  <div className="font-bold text-slate-900">Cloud &amp; Agen AI</div>
                  <div className="mt-0.5 text-slate-500">Otomasi Siap Jejak Audit</div>
                </div>
                <div>
                  <div className="font-bold text-slate-900">Berbasis Riset</div>
                  <div className="mt-0.5 text-slate-500">Dipimpin Akademisi IAI</div>
                </div>
              </div>
            </div>

            {/* Hero Right Interactive SaaS Cockpit */}
            <div className="lg:col-span-6">
              <InteractiveCockpit />
            </div>
          </div>
        </div>
      </section>

      {/* 2. INSTITUTIONAL STANDARDS STRIP */}
      <section className="border-b border-slate-200/75 bg-slate-50/70 py-5">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 text-xs font-semibold text-slate-500 sm:px-6 lg:px-8">
          <span className="tracking-wider text-slate-400 uppercase">
            Kerangka Standar &amp; Kompetensi Inti:
          </span>
          <div className="flex flex-wrap items-center gap-x-7 gap-y-2 text-slate-700">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
              PSAK Syariah (SAK Indonesia)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
              Pelaporan Entitas Nonlaba ISAK 335
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
              Akuntansi Biaya &amp; Pengendalian Internal SIA
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
              Human-in-the-Loop Applied AI
            </span>
          </div>
        </div>
      </section>

      {/* 3. ASYMMETRIC BENTO GRID: 3 PILAR EKOSISTEM AMDIYA */}
      <section id="pilar" className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3">
            <span className="text-xs font-bold tracking-widest text-emerald-700 uppercase">
              Arsitektur Tiga Pilar Bisnis
            </span>
            <h2 className="text-3xl leading-tight font-extrabold tracking-tight text-slate-950 sm:text-4xl">
              Satu Payung Institusi untuk{" "}
              <span className="font-editorial font-normal text-[#095c47] italic">
                Perangkat Lunak, Tata Kelola, &amp; Ilmu.
              </span>
            </h2>
            <p className="text-[15.5px] leading-relaxed text-slate-600">
              Tidak sekadar membangun aplikasi, AMDIYA memastikan fondasi perhitungan
              HPP, bagan akun, prosedur pengendalian internal, dan kapabilitas sumber
              daya manusianya berjalan selaras.
            </p>
          </div>

          {/* Bento Layout */}
          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Pilar 1 — Span 7 */}
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-slate-200/90 bg-linear-to-b from-white to-emerald-50/35 p-7 shadow-2xs transition-all hover:border-emerald-700/30 hover:shadow-md sm:p-9 lg:col-span-7">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100/90 px-3 py-1 text-xs font-bold text-emerald-900">
                    <Layers className="h-3.5 w-3.5" />
                    Pilar 1 &bull; Software &amp; Cloud SaaS
                  </span>
                  <span className="font-mono-code text-[11px] text-slate-400">
                    KBLI 58290 &bull; 62199
                  </span>
                </div>

                <h3 className="mt-5 text-2xl font-extrabold text-slate-950">
                  AMDIYA Systems
                </h3>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-[15px]">
                  Penerbitan perangkat lunak bisnis siap pakai dan rekayasa Sistem
                  Informasi Akuntansi (SIA) berbasis web yang dirancang ringkas,
                  akurat, serta tertib pengendalian internal sejak baris kode
                  pertama.
                </p>

                {/* Product Cards Mini Grid inside Bento */}
                <div className="mt-7 grid grid-cols-1 gap-3.5 sm:grid-cols-3">
                  <div className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-2xs">
                    <div className="text-xs font-bold text-emerald-700">
                      BerkahFin F&amp;B
                    </div>
                    <div className="mt-1 text-sm font-bold text-slate-900">
                      POS &amp; Keuangan Kuliner
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
                      Kasir outlet, kalkulasi HPP resep (<em>food cost</em>), &amp;
                      laba-rugi bisnis F&amp;B real-time.
                    </p>
                  </div>
                  <div className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-2xs">
                    <div className="text-xs font-bold text-sky-700">Proyeksi-ERP</div>
                    <div className="mt-1 text-sm font-bold text-slate-900">
                      Simple ERP Properti
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
                      RAB/RAP, pengadaan gudang, CRM unit, <em>job costing</em>, &amp;
                      proyeksi kas perusahaan properti.
                    </p>
                  </div>
                  <div className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-2xs">
                    <div className="text-xs font-bold text-amber-700">
                      Custom SIA &amp; BI
                    </div>
                    <div className="mt-1 text-sm font-bold text-slate-900">
                      Rekayasa &amp; Analitik
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
                      Pengembangan aplikasi SIA kustom, dashboard KPI eksekutif, &amp;
                      otomasi verifikasi AI.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 border-t border-slate-200/70 pt-5">
                <Link
                  href="/solusi/#systems"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#062820] transition-colors group-hover:text-emerald-700"
                >
                  <span>Lihat Arsitektur Produk AMDIYA Systems</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>

            {/* Pilar 2 — Span 5 */}
            <div className="group flex flex-col justify-between rounded-3xl border border-slate-200/90 bg-linear-to-b from-white to-sky-50/35 p-7 shadow-2xs transition-all hover:border-sky-700/30 hover:shadow-md sm:p-9 lg:col-span-5">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-100 px-3 py-1 text-xs font-bold text-sky-900">
                    <Scale className="h-3.5 w-3.5" />
                    Pilar 2 &bull; SIA Advisory
                  </span>
                  <span className="font-mono-code text-[11px] text-slate-400">
                    KBLI 70209
                  </span>
                </div>

                <h3 className="mt-5 text-2xl font-extrabold text-slate-950">
                  AMDIYA Standards &amp; Advisory
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
                  Pendampingan perancangan metode, prosedur operasional standar (SOP),
                  dan transformasi tata kelola keuangan syariah organisasi.
                </p>

                <ul className="mt-6 space-y-3 text-sm">
                  <li className="flex items-start gap-2.5 rounded-xl border border-slate-200/80 bg-white px-3.5 py-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-600" />
                    <span className="font-medium text-slate-800">
                      Desain Chart of Accounts (COA) sesuai Akad &amp; ISAK 335
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5 rounded-xl border border-slate-200/80 bg-white px-3.5 py-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-600" />
                    <span className="font-medium text-slate-800">
                      Diagnostik SIA Yayasan, Masjid, Pesantren, Koperasi &amp; UMKM
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5 rounded-xl border border-slate-200/80 bg-white px-3.5 py-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-600" />
                    <span className="font-medium text-slate-800">
                      Arsitektur HPP Usaha &amp; Pelaporan Business Intelligence
                    </span>
                  </li>
                </ul>
              </div>

              <div className="mt-8 border-t border-slate-200/70 pt-5">
                <Link
                  href="/solusi/#advisory"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-sky-900 transition-colors group-hover:text-sky-700"
                >
                  <span>Pelajari Metodologi Konsultasi SIA</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>

            {/* Pilar 3 — Span 12 Horizontal Featured Bento */}
            <div className="group rounded-3xl border border-slate-200/90 bg-linear-to-r from-white via-amber-50/25 to-emerald-50/30 p-7 shadow-2xs transition-all hover:border-amber-600/30 hover:shadow-md sm:p-9 lg:col-span-12">
              <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
                <div className="space-y-4 lg:col-span-7">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-950">
                      <GraduationCap className="h-3.5 w-3.5" />
                      Pilar 3 &bull; Produk Digital, E-Book &amp; Pelatihan AI
                    </span>
                    <span className="font-mono-code text-[11px] text-slate-400">
                      KBLI 58110 &bull; 63900
                    </span>
                  </div>

                  <h3 className="text-2xl font-extrabold text-slate-950">
                    AMDIYA Academy
                  </h3>
                  <p className="max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-[15px]">
                    Pengembangan <em>e-book</em> terapan, <em>starter kit</em> otomasi{" "}
                    <strong>Agen AI untuk Dosen &amp; Praktisi</strong>, pipeline
                    produksi video pembelajaran kuliah, serta toolkit modul praktikum
                    Sistem Informasi Akuntansi berbasis proyek yang menjaga keamanan
                    dan amanah data.
                  </p>

                  <div className="pt-2">
                    <Link
                      href="/publikasi/"
                      className="inline-flex items-center gap-2 text-sm font-bold text-[#062820] group-hover:text-emerald-700"
                    >
                      <span>Jelajahi E-Book, Starter Kit Agen AI &amp; Toolkit SIA</span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>

                {/* Stylized Digital Product Preview Cards */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-5">
                  <div className="relative overflow-hidden rounded-2xl border border-emerald-900/15 bg-[#062820] p-5 text-white shadow-sm">
                    <div className="text-[10.5px] font-bold tracking-wider text-amber-300 uppercase">
                      E-Book &amp; Starter Kit #1
                    </div>
                    <div className="mt-2 text-sm leading-snug font-bold">
                      Beres Tridharma &amp; BKD dengan Agen AI: Satu Bukti, Banyak
                      Laporan
                    </div>
                    <div className="mt-4 font-mono-code text-[11px] text-emerald-300/90">
                      AMDIYA Academy &bull; Amanah Data
                    </div>
                  </div>

                  <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs">
                    <div className="text-[10.5px] font-bold tracking-wider text-emerald-700 uppercase">
                      E-Book &amp; Pipeline #2
                    </div>
                    <div className="mt-2 text-sm leading-snug font-bold text-slate-900">
                      Otomasi Video Pembelajaran 16 Pertemuan &amp; Praktikum SIA
                    </div>
                    <div className="mt-4 font-mono-code text-[11px] text-slate-500">
                      Workflow LMS &amp; Studi Kasus Nyata
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. INTERACTIVE SOLUTION MATRIX BY INSTITUTION */}
      <section className="border-y border-slate-200/80 bg-slate-50/75 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-2xl space-y-3">
            <span className="text-xs font-bold tracking-widest text-emerald-700 uppercase">
              Solusi Tepat Sasaran
            </span>
            <h2 className="text-3xl leading-tight font-extrabold tracking-tight text-slate-950 sm:text-4xl">
              Dirancang Mengikuti Karakteristik{" "}
              <span className="font-editorial font-normal text-[#095c47] italic">
                Bisnis &amp; Institusi Anda.
              </span>
            </h2>
            <p className="text-[15.5px] text-slate-600">
              Pilih profil organisasi Anda untuk melihat kombinasi perangkat lunak,
              standar SOP, dan pendampingan yang kami sediakan.
            </p>
          </div>

          <SolutionMatrix />
        </div>
      </section>

      {/* 5. DARK EMERALD EDITORIAL SPOTLIGHT: QS. AL-KAHFI AYAT 60 */}
      <section className="relative overflow-hidden bg-[#041d17] py-20 text-white sm:py-28">
        {/* Subtle radial glow */}
        <div
          className="pointer-events-none absolute top-0 left-1/2 h-96 w-200 -translate-x-1/2 rounded-full bg-emerald-500/10 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-950/80 px-4 py-1.5 text-xs font-semibold text-emerald-300">
              <Compass className="h-3.5 w-3.5 text-amber-400" />
              <span>Ruh &amp; Filosofi Nama AMDIYA</span>
            </div>

            <p
              className="font-arabic mt-8 text-3xl leading-[1.95] text-emerald-50 sm:text-4xl"
              dir="rtl"
              lang="ar"
            >
              لَا أَبْرَحُ حَتَّىٰ أَبْلُغَ مَجْمَعَ الْبَحْرَيْنِ أَوْ أَمْضِيَ حُقُبًا
            </p>

            <p className="mt-5 text-sm leading-relaxed text-emerald-100/80 italic sm:text-base">
              &ldquo;Aku tidak akan berhenti berjalan sebelum sampai ke pertemuan dua
              lautan (majma&lsquo; al-baḥrain), atau aku akan terus melangkah menempuh
              perjalanan (<strong className="text-amber-300 not-italic">amḍiya</strong>)
              bertahun-tahun.&rdquo; &mdash;{" "}
              <strong className="font-semibold text-white not-italic">
                QS. Al-Kahfi: 60
              </strong>
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="rounded-3xl border border-white/10 bg-white/4 p-7 backdrop-blur-xs">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-300">
                <Scale className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-white">
                Lautan Pertama: Ilmu Akuntansi Syariah
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300/85">
                Ketepatan pencatatan (<em>ilmu hisab</em>), kemurnian akad muamalah,
                penjagaan amanah publik, serta pelaporan keuangan yang jujur dan dapat
                dipertanggungjawabkan.
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/4 p-7 backdrop-blur-xs">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-sky-500/15 text-sky-300">
                <Cpu className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-white">
                Lautan Kedua: Rekayasa Sistem &amp; AI
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300/85">
                Arsitektur sistem informasi akuntansi modern, otomasi pengendalian
                internal berbantuan Agen Kecerdasan Buatan, serta analitik data yang
                mengubah angka menjadi keputusan strategis.
              </p>
            </div>

            <div className="rounded-3xl border border-amber-400/20 bg-linear-to-b from-amber-500/10 to-white/3 p-7 backdrop-blur-xs">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-amber-400/15 text-amber-300">
                <Sparkles className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-white">
                Tekad Amḍiya (أَمْضِيَ)
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300/85">
                Ketekunan riset dan inovasi tanpa henti untuk memadukan kedua lautan
                ilmu tersebut ke dalam{" "}
                <strong className="text-amber-200">
                  Islamic Accounting Systems &amp; Applied AI
                </strong>{" "}
                yang amanah dan aplikatif.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. LATEST INSIGHTS / SEO BLOG PORTAL */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl space-y-2">
              <span className="text-xs font-bold tracking-widest text-emerald-700 uppercase">
                Wawasan &amp; Kajian Ilmiah-Terapan
              </span>
              <h2 className="text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
                Kajian Akuntansi Syariah, SIA &amp;{" "}
                <span className="font-editorial font-normal text-[#095c47] italic">
                  Otomasi AI
                </span>
              </h2>
            </div>
            <Link
              href="/wawasan/"
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 px-4.5 py-2 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50"
            >
              <span>Lihat Semua Artikel</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {ARTICLES.map((article) => (
              <Link
                key={article.slug}
                href={`/wawasan/${article.slug}/`}
                className="group flex flex-col justify-between rounded-3xl border border-slate-200/90 bg-white p-6 shadow-2xs transition-all hover:-translate-y-0.5 hover:border-emerald-700/30 hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="rounded-full bg-emerald-50 px-3 py-1 font-bold text-emerald-800">
                      {article.category}
                    </span>
                    <span className="text-slate-400">{article.readTime}</span>
                  </div>
                  <h3 className="mt-4 text-lg leading-snug font-bold text-slate-950 transition-colors group-hover:text-[#095c47]">
                    {article.title}
                  </h3>
                  <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-slate-600">
                    {article.excerpt}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 text-xs">
                  <span className="font-semibold text-slate-700">
                    {article.authorAcademic}
                    {article.authorCerts && (
                      <span className="ml-1 text-[10px] font-normal text-slate-400">
                        {article.authorCerts}
                      </span>
                    )}
                  </span>
                  <span className="inline-flex items-center gap-1 font-bold text-[#062820]">
                    Baca <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 7. LEADERSHIP, CORPORATE GOVERNANCE & CONVERSION CTA */}
      <section className="border-t border-slate-200/80 bg-slate-50/70 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Founder & Academic Leadership */}
            <div className="flex flex-col justify-between rounded-3xl border border-slate-200/90 bg-white p-7 shadow-2xs sm:p-9 lg:col-span-6">
              <div>
                <span className="text-xs font-bold tracking-widest text-emerald-700 uppercase">
                  Kepemimpinan Akademis &amp; Praktisi
                </span>
                <h3 className="mt-3 flex flex-wrap items-baseline gap-x-2 text-2xl font-extrabold text-slate-950">
                  <span>Dewi Febriani, S.E.I., M.Ak.</span>
                  <span className="text-xs font-medium tracking-wide text-slate-400">
                    SAS, CA
                  </span>
                </h3>
                <p className="mt-1 text-sm font-semibold text-slate-500">
                  Founder &amp; Direktur Utama PT Amdiya Digital Indonesia
                </p>
                <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
                  Akademisi, peneliti, dan konsultan di bidang{" "}
                  <strong className="text-slate-900">Akuntansi Syariah</strong>,{" "}
                  <strong className="text-slate-900">
                    Sistem Informasi Akuntansi (SIA)
                  </strong>
                  , serta{" "}
                  <strong className="text-slate-900">
                    Business Intelligence &amp; AI Terapan
                  </strong>
                  . Anggota aktif Ikatan Akuntan Indonesia (IAI) yang berdedikasi
                  menjembatani ketelitian standar akuntansi Islam dengan kemudahan
                  teknologi modern.
                </p>
              </div>

              <div className="mt-7 border-t border-slate-100 pt-5">
                <Link
                  href="/tentang/"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#062820] hover:text-emerald-700"
                >
                  <span>Lihat Profil Lengkap &amp; Tata Kelola Perusahaan</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Official Corporate Credentials */}
            <div className="rounded-3xl border border-slate-200/90 bg-white p-7 shadow-2xs sm:p-9 lg:col-span-6">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <span className="text-xs font-bold tracking-widest text-emerald-700 uppercase">
                    Kepatuhan &amp; Legalitas Korporat
                  </span>
                  <h3 className="mt-1 text-xl font-extrabold text-slate-950">
                    Identitas Resmi Badan Hukum
                  </h3>
                </div>
                <AmdiyaLogo variant="badge" showWordmark={false} size={42} />
              </div>

              <dl className="mt-6 divide-y divide-slate-100 text-sm">
                <div className="flex flex-wrap justify-between gap-2 py-2.5">
                  <dt className="flex items-center gap-2 text-slate-500">
                    <Building className="h-4 w-4 text-emerald-700" />
                    <span>Badan Hukum</span>
                  </dt>
                  <dd className="font-bold text-slate-900">
                    PT AMDIYA DIGITAL INDONESIA
                  </dd>
                </div>
                <div className="flex flex-wrap justify-between gap-2 py-2.5">
                  <dt className="flex items-center gap-2 text-slate-500">
                    <FileCheck2 className="h-4 w-4 text-emerald-700" />
                    <span>SK Menteri Hukum RI</span>
                  </dt>
                  <dd className="font-mono-code text-xs font-semibold text-slate-800">
                    AHU-A151678.AH.01.30.Tahun 2026
                  </dd>
                </div>
                <div className="flex flex-wrap justify-between gap-2 py-2.5">
                  <dt className="flex items-center gap-2 text-slate-500">
                    <ShieldCheck className="h-4 w-4 text-emerald-700" />
                    <span>Nomor Induk Berusaha (NIB)</span>
                  </dt>
                  <dd className="font-mono-code text-xs font-semibold text-slate-800">
                    2912260089617
                  </dd>
                </div>
                <div className="flex flex-wrap justify-between gap-2 py-2.5">
                  <dt className="text-slate-500">Klasifikasi KBLI 2025</dt>
                  <dd className="font-mono-code text-xs font-semibold text-slate-700">
                    58290 &bull; 62199 &bull; 70209 &bull; 58110 &bull; 63900
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          {/* Executive CTA Banner */}
          <div className="mt-12 overflow-hidden rounded-3xl bg-[#062820] px-6 py-10 text-white shadow-lg sm:px-12 sm:py-14">
            <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl space-y-2">
                <span className="text-xs font-bold tracking-widest text-emerald-300 uppercase">
                  Kemitraan, Konsultasi &amp; Implementasi
                </span>
                <h2 className="text-2xl font-extrabold sm:text-3xl">
                  Siap Menata Sistem Informasi Akuntansi atau Mengadopsi Otomasi AI yang
                  Amanah?
                </h2>
                <p className="text-sm leading-relaxed text-emerald-100/85 sm:text-base">
                  Hubungi tim PT Amdiya Digital Indonesia untuk demo BerkahFin F&amp;B
                  (kuliner) &amp; Proyeksi-ERP (Simple ERP properti), permintaan
                  proposal konsultasi SIA, maupun kerja sama workshop akademik.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href="https://wa.me/628567712914?text=Assalamu%27alaikum%20Ibu%20Dewi%20%26%20Tim%20AMDIYA%2C%20kami%20ingin%20menjadwalkan%20konsultasi."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-6 py-3.5 text-sm font-bold text-slate-950 shadow-sm transition-all hover:bg-amber-300"
                >
                  <span>Hubungi via WhatsApp</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href="mailto:info@amdiya.id?subject=Permohonan%20Informasi%20%2F%20Kerja%20Sama%20—%20AMDIYA"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white transition-all hover:bg-white/15"
                >
                  <span>info@amdiya.id</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
