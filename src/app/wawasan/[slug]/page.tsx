import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, CheckCircle2, Calendar, Clock } from "lucide-react";
import { ARTICLES } from "@/data/articles";

export function generateStaticParams() {
  return ARTICLES.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = ARTICLES.find((a) => a.slug === slug);
  if (!article) return { title: "Artikel Tidak Ditemukan" };
  return {
    title: article.title,
    description: article.excerpt,
  };
}

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = ARTICLES.find((a) => a.slug === slug);

  if (!article) {
    notFound();
  }

  return (
    <article className="bg-white pb-24">
      {/* Header */}
      <header className="border-b border-slate-200/80 bg-exec-grid py-14 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <Link
            href="/wawasan/"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-800 hover:text-emerald-600"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Kembali ke Portal Wawasan</span>
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-3 text-xs">
            <span className="rounded-full bg-emerald-100 px-3 py-1 font-bold text-emerald-900">
              {article.category}
            </span>
            <span className="inline-flex items-center gap-1 text-slate-500">
              <Calendar className="h-3.5 w-3.5" /> {article.publishedAt}
            </span>
            <span className="inline-flex items-center gap-1 text-slate-500">
              <Clock className="h-3.5 w-3.5" /> {article.readTime}
            </span>
          </div>

          <h1 className="mt-4 text-3xl leading-tight font-extrabold tracking-tight text-slate-950 sm:text-4xl">
            {article.title}
          </h1>

          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            {article.excerpt}
          </p>

          <div className="mt-6 border-t border-slate-200/80 pt-4 text-sm">
            <div className="flex flex-wrap items-baseline gap-x-1.5 font-bold text-slate-900">
              <span>{article.authorAcademic}</span>
              {article.authorCerts && (
                <span className="text-[11px] font-normal text-slate-400">
                  {article.authorCerts}
                </span>
              )}
            </div>
            <div className="text-xs text-slate-500">{article.authorRole}</div>
          </div>
        </div>
      </header>

      {/* Body */}
      <div className="mx-auto mt-12 max-w-3xl space-y-10 px-4 sm:px-6">
        {/* Executive Summary Box */}
        <div className="rounded-2xl border border-emerald-200/80 bg-emerald-50/50 p-6">
          <div className="text-xs font-bold tracking-wider text-emerald-900 uppercase">
            Intisari Eksekutif
          </div>
          <ul className="mt-3 space-y-2.5">
            {article.highlights.map((hl) => (
              <li
                key={hl}
                className="flex items-start gap-2.5 text-sm font-medium text-slate-800"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                <span>{hl}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Sections */}
        {article.sections.map((sec) => (
          <section key={sec.heading} className="space-y-4">
            <h2 className="text-2xl font-extrabold text-slate-950">{sec.heading}</h2>
            {sec.paragraphs.map((p, idx) => (
              <p
                key={idx}
                className="text-[16px] leading-[1.8] text-slate-700"
              >
                {p}
              </p>
            ))}

            {sec.codeSnippet && (
              <div className="mt-4 overflow-hidden rounded-2xl border border-slate-800 bg-[#041d17] text-emerald-50">
                <div className="border-b border-white/10 px-4 py-2.5 text-xs font-semibold text-emerald-300">
                  {sec.codeSnippet.label}
                </div>
                <pre className="overflow-x-auto p-4 font-mono-code text-xs leading-relaxed">
                  {sec.codeSnippet.lines.join("\n")}
                </pre>
              </div>
            )}
          </section>
        ))}

        {/* Bottom Consultation Box */}
        <div className="mt-14 rounded-3xl border border-slate-200 bg-slate-50 p-7">
          <h3 className="text-lg font-bold text-slate-950">
            Ingin Menerapkan Kerangka Ini di Bisnis atau Institusi Anda?
          </h3>
          <p className="mt-1.5 text-sm text-slate-600">
            Tim AMDIYA siap mendampingi implementasi BerkahFin F&amp;B, pengembangan
            Custom SIA, penyusunan COA &amp; SOP, maupun pelatihan Agen AI.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <a
              href="https://wa.me/628567712914"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-[#062820] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#0a3a2e]"
            >
              Diskusi via WhatsApp
            </a>
            <a
              href="mailto:info@amdiya.id"
              className="rounded-full border border-slate-300 bg-white px-5 py-2.5 text-xs font-bold text-slate-800 hover:bg-slate-100"
            >
              Email info@amdiya.id
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
