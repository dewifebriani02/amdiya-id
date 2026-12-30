"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ARTICLES } from "@/data/articles";

const CATEGORIES = ["Semua", "Akuntansi Syariah", "Arsitektur SIA", "AI Terapan"] as const;

export default function WawasanPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("Semua");

  const filtered =
    selectedCategory === "Semua"
      ? ARTICLES
      : ARTICLES.filter((a) => a.category === selectedCategory);

  return (
    <div className="bg-white">
      <section className="border-b border-slate-200/80 bg-exec-grid py-16 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <span className="inline-block rounded-full bg-emerald-50 px-3.5 py-1 text-xs font-bold tracking-wider text-emerald-800 uppercase">
              Portal Pengetahuan &bull; Wawasan AMDIYA
            </span>
            <h1 className="text-3xl leading-tight font-extrabold tracking-tight text-slate-950 sm:text-5xl">
              Artikel, Kajian Standar Akuntansi Syariah, &amp;{" "}
              <span className="font-editorial font-normal text-[#095c47] italic">
                Catatan Rekayasa AI.
              </span>
            </h1>
            <p className="text-base leading-relaxed text-slate-600 sm:text-lg">
              Referensi terapan mengenai pengendalian HPP F&amp;B, penyusunan COA akad
              syariah, pelaporan ISAK 335, dan pemanfaatan agen AI secara bertanggung
              jawab.
            </p>
          </div>

          {/* Category Filter */}
          <div className="mt-8 flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                  selectedCategory === cat
                    ? "bg-[#062820] text-white"
                    : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((article) => (
              <Link
                key={article.slug}
                href={`/wawasan/${article.slug}/`}
                className="group flex flex-col justify-between rounded-3xl border border-slate-200/90 bg-white p-7 shadow-2xs transition-all hover:-translate-y-0.5 hover:border-emerald-700/30 hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="rounded-full bg-emerald-50 px-3 py-1 font-bold text-emerald-800">
                      {article.category}
                    </span>
                    <span className="text-slate-400">{article.readTime}</span>
                  </div>

                  <h2 className="mt-4 text-xl leading-snug font-bold text-slate-950 group-hover:text-[#095c47]">
                    {article.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {article.excerpt}
                  </p>
                </div>

                <div className="mt-7 flex items-center justify-between border-t border-slate-100 pt-4 text-xs">
                  <div>
                    <div className="flex flex-wrap items-baseline gap-x-1 font-bold text-slate-800">
                      <span>{article.authorAcademic}</span>
                      {article.authorCerts && (
                        <span className="text-[10px] font-normal text-slate-400">
                          {article.authorCerts}
                        </span>
                      )}
                    </div>
                    <div className="text-slate-400">{article.publishedAt}</div>
                  </div>
                  <span className="inline-flex items-center gap-1 font-bold text-[#062820]">
                    Baca Artikel <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
