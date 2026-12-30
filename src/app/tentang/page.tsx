"use client";

import React, { useState } from "react";
import {
  ShieldCheck,
  Mail,
  Phone,
  MapPin,
  Send,
  Award,
  Compass,
} from "lucide-react";
import { AmdiyaLogo } from "@/components/AmdiyaLogo";

const KBLI_LIST = [
  {
    code: "58290",
    title: "Penerbitan Perangkat Lunak Lainnya (BerkahFin F&B & Proyeksi-ERP)",
    pillar: "AMDIYA Systems",
  },
  {
    code: "62199",
    title: "Aktivitas Pemrograman Komputer Lainnya (Custom SIA & BI)",
    pillar: "AMDIYA Systems",
  },
  {
    code: "70209",
    title: "Aktivitas Konsultasi Manajemen Lainnya (SIA & Tata Kelola)",
    pillar: "AMDIYA Advisory",
  },
  {
    code: "58110",
    title: "Penerbitan E-Book, Modul Digital & Materi Edukasi Terapan",
    pillar: "AMDIYA Academy",
  },
  {
    code: "63900",
    title: "Aktivitas Portal Web dan/atau Platform Digital",
    pillar: "AMDIYA Portal",
  },
];

export default function TentangPage() {
  const [nama, setNama] = useState("");
  const [instansi, setInstansi] = useState("");
  const [topik, setTopik] = useState(
    "Demo BerkahFin F&B (Kuliner) / Proyeksi-ERP (Properti)"
  );
  const [pesan, setPesan] = useState("");

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Assalamu'alaikum Ibu Dewi & Tim AMDIYA,\n\nNama: ${
      nama || "-"
    }\nInstansi / Usaha: ${instansi || "-"}\nKebutuhan: ${topik}\nPesan: ${
      pesan || "-"
    }`;
    window.open(
      `https://wa.me/628567712914?text=${encodeURIComponent(text)}`,
      "_blank"
    );
  };

  return (
    <div className="bg-white">
      {/* Header */}
      <section className="border-b border-slate-200/80 bg-exec-grid py-16 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <span className="inline-block rounded-full bg-emerald-50 px-3.5 py-1 text-xs font-bold tracking-wider text-emerald-800 uppercase">
              Profil Korporat &amp; Tata Kelola
            </span>
            <h1 className="text-3xl leading-tight font-extrabold tracking-tight text-slate-950 sm:text-5xl">
              Institusi Teknologi &amp; Advisory yang Berakar pada{" "}
              <span className="font-editorial font-normal text-[#095c47] italic">
                Amanah Ilmiah.
              </span>
            </h1>
            <p className="text-base leading-relaxed text-slate-600 sm:text-lg">
              <strong className="text-slate-900">AMDIYA</strong> beroperasi di bawah
              badan hukum resmi{" "}
              <strong className="text-slate-900">PT Amdiya Digital Indonesia</strong>,
              mengintegrasikan riset akuntansi syariah, rekayasa perangkat lunak, dan
              edukasi kecerdasan buatan terapan.
            </p>
          </div>
        </div>
      </section>

      {/* Filosofi & Kepemimpinan */}
      <section id="kepemimpinan" className="py-18 sm:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div id="filosofi" className="space-y-5 lg:col-span-6">
            <div className="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-emerald-700 uppercase">
              <Compass className="h-4 w-4" />
              <span>Makna &amp; Arsitektur Brand AMDIYA</span>
            </div>
            <h2 className="text-2xl font-extrabold text-slate-950 sm:text-3xl">
              Terinspirasi dari Tekad Perjalanan Ilmu dalam QS. Al-Kahfi Ayat 60
            </h2>
            <p className="text-[15px] leading-relaxed text-slate-600">
              Kata <strong>Amḍiya (أَمْضِيَ)</strong> dalam Surah Al-Kahfi ayat 60
              menggambarkan tekad Nabi Musa &lsquo;alaihissalam untuk terus melangkah
              menuju <em>majma&lsquo; al-baḥrain</em> (pertemuan dua lautan ilmu). Bagi
              kami, dua lautan tersebut adalah{" "}
              <strong>kedalaman Ilmu Akuntansi Syariah</strong> dan{" "}
              <strong>ketajaman Rekayasa Sistem &amp; Kecerdasan Buatan</strong>.
            </p>
            <p className="text-[15px] leading-relaxed text-slate-600">
              Semangat tersebut diwujudkan dalam fokus keilmuan dan rekayasa{" "}
              <strong>AMDIYA</strong> pada{" "}
              <em>Islamic Accounting Systems &amp; Applied AI</em> — komitmen bahwa
              setiap baris kode perangkat lunak, arsitektur bagan akun, serta karya
              edukasi yang kami kembangkan senantiasa menjaga ketelitian ilmiah dan
              amanah pengguna.
            </p>
          </div>

          <div className="rounded-3xl border border-slate-200/90 bg-[#041d17] p-8 text-white lg:col-span-6">
            <div className="inline-flex items-center gap-2 text-xs font-bold tracking-wider text-amber-300 uppercase">
              <Award className="h-4 w-4" />
              <span>Founder &amp; Direktur Utama</span>
            </div>
            <h3 className="mt-3 flex flex-wrap items-baseline gap-x-2 text-2xl font-extrabold text-white">
              <span>Dewi Febriani, S.E.I., M.Ak.</span>
              <span className="text-xs font-medium tracking-wide text-emerald-200/60">
                SAS, CA
              </span>
            </h3>
            <p className="mt-1 text-xs font-medium text-emerald-300">
              Akademisi Akuntansi Syariah &bull; Konsultan SIA &bull; Anggota Aktif IAI
            </p>
            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              Berlatar belakang akademik Ekonomi Islam (S.E.I.) dan Magister Akuntansi
              (M.Ak.), beliau aktif mengajar, meneliti, serta merancang arsitektur
              Sistem Informasi Akuntansi (SIA) pada berbagai sektor—mulai dari usaha
              kuliner (F&amp;B), perusahaan properti, UMKM, koperasi syariah, yayasan
              pendidikan, hingga masjid (ISAK 335)—sekaligus merintis otomasi Agen AI
              terapan bagi produktivitas Tridharma dosen.
            </p>
          </div>
        </div>
      </section>

      {/* Data Legalitas Lengkap */}
      <section
        id="legalitas"
        className="border-y border-slate-200/80 bg-slate-50/80 py-18 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="text-xs font-bold tracking-widest text-emerald-700 uppercase">
                Verifikasi Kepatuhan Hukum
              </span>
              <h2 className="mt-1 text-2xl font-extrabold text-slate-950 sm:text-3xl">
                Registrasi Resmi Badan Hukum &amp; Klasifikasi KBLI
              </h2>
            </div>
            <AmdiyaLogo variant="badge" size={44} />
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="rounded-3xl border border-slate-200 bg-white p-7 lg:col-span-6">
              <div className="flex items-center gap-2 text-sm font-bold text-[#062820]">
                <ShieldCheck className="h-4.5 w-4.5 text-emerald-600" />
                <span>Data Pengesahan Perseroan</span>
              </div>
              <dl className="mt-5 divide-y divide-slate-100 text-sm">
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-slate-500">Nama Perseroan</dt>
                  <dd className="text-right font-bold text-slate-900">
                    PT AMDIYA DIGITAL INDONESIA
                  </dd>
                </div>
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-slate-500">Status Badan Hukum</dt>
                  <dd className="text-right font-semibold text-slate-800">
                    Perseroan Perorangan
                  </dd>
                </div>
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-slate-500">SK Menteri Hukum RI</dt>
                  <dd className="text-right font-mono-code text-xs font-semibold text-slate-900">
                    AHU-A151678.AH.01.30.Tahun 2026
                  </dd>
                </div>
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-slate-500">Nomor Induk Berusaha (NIB)</dt>
                  <dd className="text-right font-mono-code text-xs font-semibold text-slate-900">
                    2912260089617
                  </dd>
                </div>
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-slate-500">NPWP Badan (16 Digit)</dt>
                  <dd className="text-right font-mono-code text-xs font-semibold text-slate-900">
                    1000000012556725
                  </dd>
                </div>
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-slate-500">Kedudukan Hukum</dt>
                  <dd className="text-right font-medium text-slate-800">
                    Kabupaten Bogor, Jawa Barat
                  </dd>
                </div>
              </dl>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-7 lg:col-span-6">
              <div className="text-sm font-bold text-[#062820]">
                Cakupan 5 KBLI Resmi Terdaftar
              </div>
              <div className="mt-5 space-y-3">
                {KBLI_LIST.map((item) => (
                  <div
                    key={item.code}
                    className="flex items-start justify-between gap-4 rounded-2xl border border-slate-100 bg-slate-50/70 p-3.5 text-sm"
                  >
                    <div>
                      <span className="font-mono-code text-xs font-bold text-emerald-800">
                        KBLI {item.code}
                      </span>
                      <div className="mt-0.5 font-semibold text-slate-900">
                        {item.title}
                      </div>
                    </div>
                    <span className="shrink-0 rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-600 ring-1 ring-slate-200">
                      {item.pillar}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Consultation Form */}
      <section id="kontak" className="py-18 sm:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-5 lg:col-span-5">
            <span className="text-xs font-bold tracking-widest text-emerald-700 uppercase">
              Hubungi Kami
            </span>
            <h2 className="text-3xl font-extrabold text-slate-950">
              Korespondensi &amp; Penjadwalan Konsultasi
            </h2>
            <p className="text-sm leading-relaxed text-slate-600">
              Gunakan formulir di samping untuk mengirim ringkasan kebutuhan bisnis atau
              institusi Anda, atau hubungi saluran resmi korespondensi PT Amdiya
              Digital Indonesia di bawah ini.
            </p>

            <div className="space-y-4 pt-2 text-sm">
              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4.5 w-4.5 text-emerald-700" />
                <div>
                  <div className="font-bold text-slate-900">Pos-el Korporat</div>
                  <a
                    href="mailto:info@amdiya.id"
                    className="text-emerald-800 hover:underline"
                  >
                    info@amdiya.id
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4.5 w-4.5 text-emerald-700" />
                <div>
                  <div className="font-bold text-slate-900">Telepon / WhatsApp</div>
                  <a
                    href="https://wa.me/628567712914"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-emerald-800 hover:underline"
                  >
                    +62 856-7712-914
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4.5 w-4.5 shrink-0 text-emerald-700" />
                <div>
                  <div className="font-bold text-slate-900">Alamat Kantor</div>
                  <p className="text-slate-600">
                    Banana Residence Pisang Raja 4 No. 5, RT 002/RW 008, Kel. Sumur
                    Batu, Kec. Babakan Madang, Kabupaten Bogor, Jawa Barat 16810
                  </p>
                </div>
              </div>
            </div>
          </div>

          <form
            onSubmit={handleWhatsAppSubmit}
            className="space-y-4 rounded-3xl border border-slate-200/90 bg-slate-50/60 p-7 sm:p-9 lg:col-span-7"
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-bold text-slate-700">
                  Nama Lengkap
                </label>
                <input
                  type="text"
                  required
                  value={nama}
                  onChange={(e) => setNama(e.target.value)}
                  placeholder="Nama Anda"
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-emerald-700 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700">
                  Nama Bisnis F&amp;B / Perusahaan Properti / Institusi
                </label>
                <input
                  type="text"
                  value={instansi}
                  onChange={(e) => setInstansi(e.target.value)}
                  placeholder="Nama Brand Kuliner / Properti / Koperasi / Yayasan / Kampus"
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-emerald-700 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700">
                Layanan yang Dibutuhkan
              </label>
              <select
                value={topik}
                onChange={(e) => setTopik(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-emerald-700 focus:outline-none"
              >
                <option>Demo BerkahFin F&amp;B (Kuliner) / Proyeksi-ERP (Properti)</option>
                <option>Demo BerkahFin F&amp;B — POS &amp; Keuangan Bisnis Kuliner</option>
                <option>Demo Proyeksi-ERP — Simple ERP Perusahaan Properti</option>
                <option>Pengembangan Custom SIA &amp; Konsultasi COA (ISAK 335 / PSAK)</option>
                <option>Akses E-Book &amp; Starter Kit Agen AI Dosen/Praktisi</option>
                <option>Undangan Workshop / Kerja Sama Akademik</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700">
                Ringkasan Kebutuhan
              </label>
              <textarea
                rows={4}
                value={pesan}
                onChange={(e) => setPesan(e.target.value)}
                placeholder="Ceritakan secara singkat kebutuhan sistem atau pendampingan di tempat Anda..."
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-emerald-700 focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-full bg-[#062820] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#0a3a2e]"
              >
                <Send className="h-4 w-4 text-emerald-300" />
                <span>Kirim Konsultasi via WhatsApp</span>
              </button>
              <a
                href={`mailto:info@amdiya.id?subject=${encodeURIComponent(
                  `${topik} — ${instansi || nama || "Calon Mitra"}`
                )}&body=${encodeURIComponent(pesan)}`}
                className="rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-100"
              >
                Atau Kirim via Email Resmi
              </a>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
}
