export interface Article {
  slug: string;
  title: string;
  excerpt: string;
  category: "Akuntansi Syariah" | "Arsitektur SIA" | "AI Terapan";
  readTime: string;
  publishedAt: string;
  authorAcademic: string;
  authorCerts?: string;
  authorRole: string;
  highlights: string[];
  sections: {
    heading: string;
    paragraphs: string[];
    codeSnippet?: {
      label: string;
      lines: string[];
    };
  }[];
}

export const ARTICLES: Article[] = [
  {
    slug: "pengendalian-hpp-dan-keuangan-bisnis-fnb-berkahfin",
    title:
      "Mengendalikan Food Cost (HPP Resep), Kasir Outlet, dan Laba Bersih Bisnis Kuliner dengan BerkahFin F&B",
    excerpt:
      "Mengapa banyak bisnis kuliner ramai pembeli namun tipis kas? Pelajari arsitektur pencatatan HPP resep, kontrol bahan baku, dan laporan laba-rugi outlet real-time di BerkahFin F&B.",
    category: "Arsitektur SIA",
    readTime: "6 menit baca",
    publishedAt: "29 Desember 2026",
    authorAcademic: "Dewi Febriani, S.E.I., M.Ak.",
    authorCerts: "SAS, CA",
    authorRole: "Founder & Direktur Utama AMDIYA • Anggota Aktif IAI",
    highlights: [
      "Perhitungan HPP per porsi otomatis berbasis takaran resep (Bill of Materials dapur)",
      "Rekonsiliasi penjualan kasir tunai, QRIS, dan platform pesan-antar tanpa selisih",
      "Laporan Laba-Rugi per outlet yang bersih, transparan, dan bebas pencampuran kas pribadi",
    ],
    sections: [
      {
        heading: "Titik Rawan Bisnis F&B: Omzet Tinggi Tanpa Kendali HPP Resep",
        paragraphs: [
          "Di sektor Food & Beverage (F&B), kebocoran margin paling sering terjadi bukan karena kurangnya penjualan, melainkan karena ketiadaan takaran biaya bahan baku standar (standard recipe costing), potongan komisi kanal pengiriman yang tidak tercatat terpisah, serta bercampurnya uang belanja dapur dengan kas pemilik.",
          "BerkahFin F&B dikembangkan oleh AMDIYA Systems khusus untuk menjawab kebutuhan operasional dan akuntansi bisnis kuliner modern—mulai dari kedai kopi, restoran, katering, hingga jaringan outlet F&B multi-cabang.",
        ],
      },
      {
        heading: "Integrasi Langsung dari Transaksi Dapur & Kasir ke Laporan Keuangan",
        paragraphs: [
          "Setiap menu yang terjual di BerkahFin F&B otomatis memotong stok bahan baku sesuai resep dan menjurnal Harga Pokok Penjualan (HPP) secara real-time. Pemilik usaha dapat langsung memantau rasio Food Cost harian dan margin kontribusi tiap menu dari satu layar eksekutif.",
        ],
        codeSnippet: {
          label: "Struktur Otomasi Jurnal Penjualan & HPP Outlet di BerkahFin F&B",
          lines: [
            "1101.02  Kas Penjualan QRIS & Settlement Merchant      [Debit]",
            "4101.01    Pendapatan Penjualan F&B — Dine-In & Takeaway [Kredit]",
            "5101.01  Beban Pokok Bahan Baku (HPP Resep Otomatis)   [Debit]",
            "1301.01    Persediaan Bahan Baku Dapur & Kemasan         [Kredit]",
          ],
        },
      },
      {
        heading: "Tata Kelola Keuangan Kuliner yang Tertib & Siap Ekspansi",
        paragraphs: [
          "Dengan pembukuan F&B yang rapi dan tertib akad, pelaku usaha kuliner memiliki dasar angka yang akurat saat hendak membuka cabang baru, membagikan bagi hasil kemitraan (Mudharabah/Musyarakah) outlet, maupun menunaikan zakat perniagaan usaha.",
        ],
      },
    ],
  },
  {
    slug: "desain-coa-akad-syariah-dan-isak-335",
    title:
      "Arsitektur Chart of Accounts (COA) Berbasis Akad Syariah & ISAK 335 untuk Lembaga Modern",
    excerpt:
      "Panduan sistematis merancang struktur bagan akun yang memisahkan dana amanah terikat, tidak terikat, serta margin akad Murabahah dan Mudharabah secara siap audit.",
    category: "Akuntansi Syariah",
    readTime: "7 menit baca",
    publishedAt: "28 Desember 2026",
    authorAcademic: "Dewi Febriani, S.E.I., M.Ak.",
    authorCerts: "SAS, CA",
    authorRole: "Founder & Direktur Utama AMDIYA • Anggota Aktif IAI",
    highlights: [
      "Pemisahan tegas antara Aset Neto Tanpa Pembatasan dan Dengan Pembatasan sesuai ISAK 335",
      "Penomoran akun 4–6 digit yang kompatibel dengan otomasi Proyeksi-ERP dan Business Intelligence",
      "Jejak audit (audit trail) per akad untuk mencegah percampuran dana amanah dan operasional",
    ],
    sections: [
      {
        heading: "Mengapa COA Konvensional Sering Gagal di Entitas Syariah & Nonlaba?",
        paragraphs: [
          "Banyak koperasi syariah, yayasan pendidikan, masjid, hingga unit bisnis pesantren mengadopsi templat Chart of Accounts (COA) dagang konvensional tanpa modifikasi struktur dana. Akibatnya, dana titipan amanah (seperti infak terikat program atau dana syirkah temporer) bercampur dengan ekuitas murni lembaga.",
          "Dalam kerangka PSAK Syariah dan ISAK 335 (Penyajian Laporan Keuangan Entitas Berorientasi Nonlaba), struktur akun bukan sekadar label pembukuan, melainkan instrumen penjaga amanah akad dan kepatuhan syariah.",
        ],
      },
      {
        heading: "Prinsip Kodefikasi Multi-Dimensi pada Proyeksi-ERP & AMDIYA Advisory",
        paragraphs: [
          "Pendekatan arsitektur SIA di Proyeksi-ERP dan AMDIYA Advisory memisahkan dimensi Akun Utama (Natural Account) dari dimensi Dana/Akad (Fund & Contract Tagging). Dengan struktur ini, staf keuangan tetap mudah menginput transaksi harian, namun laporan posisi keuangan otomatis terpilah sesuai standar audit.",
        ],
        codeSnippet: {
          label: "Contoh Struktur Kode Akun Standar AMDIYA (6-Digit)",
          lines: [
            "1101.01  Kas Operasional Lembaga (Tanpa Pembatasan)",
            "1102.04  Kas Dana Amanah Wakaf & Infak Terikat (Restricted)",
            "1203.01  Piutang Murabahah — Harga Pokok & Margin Ditangguhkan",
            "2201.00  Dana Syirkah Temporer — Mudharabah Muthlaqah",
            "3101.00  Aset Neto Tanpa Pembatasan dari Pemberi Sumber Daya",
            "3102.00  Aset Neto Dengan Pembatasan (ISAK 335 Compliant)",
          ],
        },
      },
      {
        heading: "Integrasi Langsung ke Dashboard Pengambilan Keputusan",
        paragraphs: [
          "Ketika COA dirancang bersih sejak hari pertama, pimpinan yayasan, pengurus koperasi, maupun direksi unit usaha dapat memantau rasio likuiditas dana amanah, realisasi penyaluran program, serta proyeksi arus kas operasional secara real-time tanpa rekonsiliasi manual di akhir tahun.",
        ],
      },
    ],
  },
  {
    slug: "transformasi-sia-dan-tridharma-dengan-agen-ai",
    title:
      "Mengintegrasikan Agen AI Terapan ke dalam Sistem Informasi Akuntansi & Produktivitas Akademik",
    excerpt:
      "Bagaimana arsitektur agen kecerdasan buatan membantu dosen, peneliti, dan praktisi keuangan mengotomasi verifikasi dokumen, klasifikasi bukti BKD, dan pelaporan terstruktur.",
    category: "AI Terapan",
    readTime: "6 menit baca",
    publishedAt: "27 Desember 2026",
    authorAcademic: "Dewi Febriani, S.E.I., M.Ak.",
    authorCerts: "SAS, CA",
    authorRole: "Founder & Direktur Utama AMDIYA",
    highlights: [
      "Prinsip Human-in-the-Loop untuk menjaga akurasi angka keuangan dan integritas akademik",
      "Otomasi ekstraksi bukti transaksi dan pengarsipan portofolio BKD/Tridharma dosen",
      "Tata kelola keamanan data dan privasi dokumen institusi saat memakai LLM",
    ],
    sections: [
      {
        heading: "Dari Chat AI Biasa Menuju Agen Kerja Terstruktur",
        paragraphs: [
          "Sebagian besar profesional baru memanfaatkan AI sebatas tanya-jawab teks lepas. Padahal, nilai tertinggi kecerdasan buatan di bidang akuntansi dan pendidikan tinggi terletak pada workflow agenik: membaca dokumen sumber, memvalidasi kelengkapan bukti terhadap SOP, lalu menyusun draf rekapitulasi yang siap diverifikasi manusia.",
          "Melalui riset terapan serta E-Book & Starter Kit Agen AI Dosen/Praktisi di AMDIYA Academy, kami merumuskan kerangka kerja aman yang menjaga kerahasiaan data sekaligus memangkas waktu administrasi berulang secara signifikan.",
        ],
      },
      {
        heading: "Tiga Lapisan Pengendalian Internal Berbantuan AI",
        paragraphs: [
          "Dalam implementasi Sistem Informasi Akuntansi (SIA) modern, agen AI tidak pernah diberi wewenang memposting jurnal final secara sepihak. Agen bertugas pada lapisan pra-verifikasi: mencocokkan nominal faktur dengan bukti transfer, mendeteksi anomali kode akun, dan menyajikan ringkasan eksekutif bagi pengambil keputusan.",
        ],
      },
    ],
  },
];

export const DIGITAL_PRODUCTS = [
  {
    id: "starter-kit-agen-ai-dosen",
    badge: "E-Book & Starter Kit Terapan",
    title:
      "Beres Tridharma & BKD dengan Agen AI: Satu Bank Bukti untuk Banyak Laporan Akademik",
    authorAcademic: "Dewi Febriani, S.E.I., M.Ak.",
    authorCerts: "SAS, CA",
    format: "E-Book Digital Interaktif • Repositori Prompt & Skrip Otomasi",
    summary:
      "Panduan praktis langkah demi langkah membangun asisten AI pribadi di laptop sendiri untuk merapikan bank bukti pengajaran, riset, pengabdian, korespondensi surat otomatis, hingga evaluasi proyek mahasiswa dengan protokol keamanan data.",
    modules: [
      "Pemetaan Alat Agen AI & Protokol Keamanan Data Pribadi/Institusi",
      "Arsitektur Bank Bukti Tridharma & Otomasi Pemetaan Rubrik SISTER/BKD",
      "Otomasi Pembuatan Dokumen, Surat Resmi, & Rekapitulasi Bukti",
      "Starter Kit Siap Pakai: Template Folder, Prompt Teruji, & Panduan Setup",
    ],
  },
  {
    id: "ebook-produksi-video-pembelajaran-ai",
    badge: "E-Book & Pipeline Multimedia AI",
    title:
      "Otomasi Produksi Materi & Video Pembelajaran Kuliah 16 Pertemuan Berbantuan AI",
    authorAcademic: "Dewi Febriani, S.E.I., M.Ak.",
    authorCerts: "SAS, CA",
    format: "E-Book Panduan Teknis • Template Slide, Naskah & Workflow Video",
    summary:
      "Metode terstruktur mengubah RPS mata kuliah menjadi naskah ajar, visualisasi materi yang jernih, hingga video pembelajaran siap tayang untuk LMS kampus dan kanal edukasi digital tanpa proses pengeditan manual yang menyita waktu.",
    modules: [
      "Transformasi RPS menjadi Kerangka Modul & Naskah Ajar 16 Pertemuan",
      "Workflow Pembuatan Visual Penjelasan Konsep Akuntansi & Sistem",
      "Standar Kualitas Audio-Visual & Distribusi ke LMS Perguruan Tinggi",
    ],
  },
  {
    id: "toolkit-praktikum-dan-diagnostik-sia",
    badge: "Modul Praktikum & Toolkit SIA",
    title:
      "Toolkit Desain COA Syariah, SOP Pengendalian Kas, & Modul Praktikum SIA Berbasis Proyek",
    authorAcademic: "AMDIYA Standards & Academy",
    format: "Bundel Template Kerja Digital • Instrumen Evaluasi Prototipe SIA",
    summary:
      "Kumpulan instrumen kerja digital bagi praktisi keuangan lembaga, pengurus yayasan/masjid, pelaku usaha, serta pengampu mata kuliah Sistem Informasi Akuntansi berbasis studi kasus nyata.",
    modules: [
      "Master Chart of Accounts (COA) ISAK 335, Koperasi Syariah, & Usaha F&B",
      "Matriks Otorisasi Pengajuan Dana, Verifikasi Bukti, & LPJ Kegiatan",
      "Rubrik Evaluasi Akuntansi & Pengendalian Internal pada Prototipe Aplikasi SIA",
    ],
  },
];
