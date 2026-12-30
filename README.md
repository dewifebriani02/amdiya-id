# AMDIYA — PT Amdiya Digital Indonesia (`amdiya.id`)

Portal web resmi **AMDIYA** (`https://amdiya.id`) di bawah badan hukum **PT Amdiya Digital Indonesia**.

## Tiga Pilar Ekosistem
- **AMDIYA Systems:** **BerkahFin F&B** (POS, HPP resep & keuangan bisnis kuliner), **Proyeksi-ERP** (*Simple ERP* untuk perusahaan properti, developer & konstruksi), serta pengembangan *Custom Sistem Informasi Akuntansi (SIA) & Dashboard Business Intelligence*.
- **AMDIYA Standards & Advisory:** Konsultasi arsitektur *Chart of Accounts (COA)* berbasis akad syariah, **ISAK 335**, **PSAK Syariah**, dan SOP pengendalian internal siap audit.
- **AMDIYA Academy & E-Book:** Publikasi E-Book terapan, *Starter Kit* Agen AI untuk produktivitas Tridharma & BKD Dosen, *Toolkit* Praktikum SIA digital, dan *Workshop*.

## Stack Teknologi & Deployment
- **Next.js 15** (App Router, Static Export `output: "export"`)
- **React 19** + **TypeScript** + **Tailwind CSS v4**
- **Arsitektur Branch `github.com/dewifebriani02/amdiya-id`:**
  - `nextjs-source`: Kode sumber lengkap Next.js 15 (`src/`, `public/`, konfigurasi build).
  - `main`: Hasil kompilasi statis (`./out` termasuk `.nojekyll` & `CNAME`) yang disajikan langsung oleh GitHub Pages ke `https://amdiya.id`.

## Pengembangan Lokal & Build Produksi
```bash
npm install
npm run dev
npm run build
```
