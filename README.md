# AMDIYA — PT Amdiya Digital Indonesia (`amdiya.id`)

Portal web resmi **AMDIYA** (`https://amdiya.id`) di bawah badan hukum **PT Amdiya Digital Indonesia**.

## Tiga Pilar Ekosistem
- **AMDIYA Systems:** **BerkahFin F&B**, **Proyeksi-ERP**, serta pengembangan *Custom Sistem Informasi Akuntansi (SIA) & Dashboard Business Intelligence*.
- **AMDIYA Standards & Advisory:** Konsultasi arsitektur *Chart of Accounts (COA)* berbasis akad syariah, **ISAK 335**, **PSAK Syariah**, dan SOP pengendalian internal siap audit.
- **AMDIYA Academy & E-Book:** Publikasi E-Book terapan, *Starter Kit* Agen AI untuk produktivitas Tridharma & BKD Dosen, *Toolkit* Praktikum SIA digital, dan *Workshop*.

## Stack Teknologi
- **Next.js 15** (App Router, Static Export `output: "export"`)
- **React 19** + **TypeScript**
- **Tailwind CSS v4**
- **GitHub Actions** → **GitHub Pages** (`amdiya.id` via Cloudflare)

## Pengembangan Lokal
```bash
npm install
npm run dev
```

## Build Produksi Statis
```bash
npm run build
# Hasil static export tersedia di direktori ./out
```
