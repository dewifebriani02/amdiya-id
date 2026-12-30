import React from "react";
import Link from "next/link";
import { Mail, Phone, MapPin, ShieldCheck, ArrowUpRight } from "lucide-react";
import { AmdiyaLogo } from "./AmdiyaLogo";

export function Footer() {
  return (
    <footer className="border-t border-slate-200/80 bg-[#041d17] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 pt-16 pb-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Brand & Legal Summary */}
          <div className="lg:col-span-5">
            <AmdiyaLogo
              variant="badge"
              darkText={false}
              size={44}
              subtitle="Islamic Accounting Systems & Applied AI"
            />
            <p className="mt-5 max-w-md text-sm leading-relaxed text-slate-300/85">
              Ekosistem rekayasa perangkat lunak keuangan, konsultasi Sistem
              Informasi Akuntansi (SIA) Syariah, serta produk edukasi digital &amp;
              pelatihan kecerdasan buatan terapan di bawah naungan resmi{" "}
              <strong className="font-semibold text-white">
                PT Amdiya Digital Indonesia
              </strong>
              .
            </p>

            {/* Official Registry Pill */}
            <div className="mt-6 inline-flex flex-col gap-1.5 rounded-2xl border border-emerald-500/20 bg-emerald-950/60 p-4 text-xs">
              <div className="flex items-center gap-2 font-semibold text-emerald-300">
                <ShieldCheck className="h-4 w-4 shrink-0" />
                <span>Registrasi Badan Hukum Republik Indonesia</span>
              </div>
              <div className="font-mono-code text-[11.5px] text-slate-300">
                SK Kemenkum: AHU-A151678.AH.01.30.Tahun 2026
              </div>
              <div className="font-mono-code text-[11.5px] text-slate-400">
                NIB: 2912260089617 &bull; NPWP: 1000000012556725
              </div>
            </div>
          </div>

          {/* 3 Pillars Links */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            <div>
              <h3 className="text-xs font-bold tracking-wider text-emerald-300/90 uppercase">
                Ekosistem Pilar
              </h3>
              <ul className="mt-4 space-y-3 text-sm">
                <li>
                  <a
                    href="https://lms.amdiya.id"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-amber-300 transition-colors hover:text-amber-200"
                  >
                    <span>LMS AMDIYA Academy</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </li>
                <li>
                  <Link
                    href="/solusi/#berkahfin"
                    className="transition-colors hover:text-white"
                  >
                    BerkahFin F&amp;B
                  </Link>
                </li>
                <li>
                  <Link
                    href="/solusi/#proyeksi-erp"
                    className="transition-colors hover:text-white"
                  >
                    Proyeksi-ERP
                  </Link>
                </li>
                <li>
                  <Link
                    href="/solusi/#advisory"
                    className="transition-colors hover:text-white"
                  >
                    AMDIYA Advisory
                  </Link>
                </li>
                <li>
                  <Link
                    href="/publikasi/"
                    className="transition-colors hover:text-white"
                  >
                    E-Book &amp; Starter Kit AI
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-bold tracking-wider text-emerald-300/90 uppercase">
                Portal &amp; Tata Kelola
              </h3>
              <ul className="mt-4 space-y-3 text-sm">
                <li>
                  <Link
                    href="/wawasan/"
                    className="transition-colors hover:text-white"
                  >
                    Wawasan &amp; Riset SIA
                  </Link>
                </li>
                <li>
                  <Link
                    href="/tentang/#filosofi"
                    className="transition-colors hover:text-white"
                  >
                    Filosofi QS. Al-Kahfi: 60
                  </Link>
                </li>
                <li>
                  <Link
                    href="/tentang/#kepemimpinan"
                    className="transition-colors hover:text-white"
                  >
                    Profil Kepemimpinan
                  </Link>
                </li>
                <li>
                  <Link
                    href="/tentang/#legalitas"
                    className="transition-colors hover:text-white"
                  >
                    Data Legalitas &amp; KBLI
                  </Link>
                </li>
                <li>
                  <Link
                    href="/tentang/#kontak"
                    className="transition-colors hover:text-white"
                  >
                    Permohonan Proposal
                  </Link>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="text-xs font-bold tracking-wider text-emerald-300/90 uppercase">
                Korespondensi Resmi
              </h3>
              <ul className="mt-4 space-y-3.5 text-sm">
                <li className="flex items-start gap-2.5">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  <a
                    href="mailto:info@amdiya.id"
                    className="font-medium text-white hover:text-emerald-300"
                  >
                    info@amdiya.id
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  <a
                    href="https://wa.me/628567712914"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-white"
                  >
                    <span>+62 856-7712-914</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-emerald-400" />
                  </a>
                </li>
                <li className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-400">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  <span>
                    Banana Residence Pisang Raja 4 No. 5, Sumur Batu, Babakan Madang,
                    Kab. Bogor, Jawa Barat 16810
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-400 sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} PT Amdiya Digital Indonesia. Seluruh hak
            cipta dilindungi undang-undang.
          </p>
          <p className="font-medium text-emerald-300/80">
            Majma&lsquo; al-Baḥrain (QS. Al-Kahfi: 60) &bull; Islamic Accounting
            Systems &amp; Applied AI
          </p>
        </div>
      </div>
    </footer>
  );
}
