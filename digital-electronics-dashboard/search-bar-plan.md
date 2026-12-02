# Plan: Search Bar dalam Sidebar — Digital Electronics Dashboard

## Overview

Tambah **search bar** di bahagian atas sidebar kiri. Apabila pengguna menaip, ia menapis secara langsung (live filter) dua perkara serentak:
1. Senarai pautan navigasi topik dalam sidebar
2. Kad-kad topik dalam bahagian Topic Tracker di main

**Skop:**
- Input `<input type="search">` dirender dalam `renderSidebar()` di `app.js`
- Filter berlaku pada `input` event (setiap kali huruf berubah) — tanpa butang "Cari"
- Perbandingan tidak sensitif huruf besar/kecil
- Jika tiada topik sepadan, papar mesej "Tiada topik dijumpai"
- Tiada perubahan pada `index.html`

**Bukan skop:**
- Cari formula atau deadline
- Simpan kata carian ke `localStorage`

---

## Sub-Task 1: Tambah Search Bar ke `renderSidebar()` dalam `app.js`

**Status:** [x] done

**Intent:**
Render `<input type="search">` di bahagian atas sidebar, sebelum bahagian Navigasi. Pasang event listener `input` yang memanggil fungsi `filterTopics()`.

**Expected Outcomes:**
- Search bar muncul di paling atas sidebar setiap kali `renderSidebar()` dipanggil
- Menaip dalam search bar mencetuskan `filterTopics(val)`
- Nilai carian semasa disimpan dalam pembolehubah `searchQuery` supaya ia kekal apabila sidebar dirender semula

**Todo List:**
1. Tambah pembolehubah `var searchQuery = '';` berhampiran pembolehubah global lain dalam `app.js`
2. Dalam `renderSidebar()`, tambah blok HTML search bar di bahagian paling atas sidebar (sebelum bahagian Navigasi)
3. Selepas `sidebar.innerHTML = html`, pasang event listener pada `#sidebar-search` yang mengemaskini `searchQuery` dan memanggil `filterTopics()`
4. Pastikan nilai `<input>` dipulihkan kepada `searchQuery` semasa selepas render (supaya carian tidak hilang apabila sidebar dirender semula selepas tukar status topik)

**Relevant Context:**
- Fail: `app.js` — ubah suai fungsi `renderSidebar()` (baris 296–347)
- Corak event listener selepas `innerHTML`: sama seperti `section.querySelectorAll('.status-btn')` dalam `renderTopics()`
- `renderSidebar()` dipanggil semula setiap kali status topik bertukar — `searchQuery` mesti kekal

---

## Sub-Task 2: Tambah Fungsi `filterTopics()` dalam `app.js`

**Status:** [x] done

**Intent:**
Cipta fungsi `filterTopics()` yang menggunakan nilai `searchQuery` untuk:
1. Tapis item dalam senarai navigasi sidebar (sembunyikan `<li>` yang tidak sepadan)
2. Tapis kad topik di main (sembunyikan `.topic-card` yang tidak sepadan)
3. Papar mesej "Tiada topik dijumpai" jika semua tersembunyi

**Expected Outcomes:**
- Apabila `searchQuery` kosong, semua item navigasi dan semua kad kelihatan
- Apabila ada kata carian, hanya item/kad yang nama topiknya mengandungi kata carian (case-insensitive) yang kelihatan
- Mesej "Tiada topik dijumpai" muncul dalam sidebar nav DAN/ATAU dalam topic-grid jika tiada padanan

**Todo List:**
1. Tulis fungsi `filterTopics()` dalam `app.js` selepas `renderSidebar()`
2. Dalam fungsi, ambil semua `<li>` dalam `.sidebar-nav` dan sembunyikan/tunjukkan berdasarkan `searchQuery`
3. Ambil semua `.topic-card` dalam `#topic-tracker` dan sembunyikan/tunjukkan berdasarkan `searchQuery`
4. Jika tiada kad kelihatan, papar `<p id="no-results">` dalam `.topic-grid`; keluarkan apabila ada padanan

**Relevant Context:**
- Fail: `app.js` — tambah selepas `renderSidebar()`, sebelum blok `Init`
- Gunakan `element.style.display = 'none'` / `''` untuk sembunyikan/tunjukkan
- Nama topik dalam senarai navigasi sidebar diambil dari `topics` array, bukan dari DOM
- Nama topik pada kad boleh diambil dari atribut `data-id` → cari dalam array `topics`

---

## Sub-Task 3: Tambah Gaya CSS untuk Search Bar ke `style.css`

**Status:** [x] done

**Intent:**
Gaya input search bar supaya konsisten dengan tema sidebar yang gelap (latar ungu tua). Input perlu kelihatan bersih, mudah dibaca, dan responsif.

**Expected Outcomes:**
- Search bar kelihatan sebati dalam sidebar (latar gelap, teks cerah)
- Placeholder teks kelihatan dengan kontras yang cukup
- Focus state jelas (outline/border bertukar warna)
- Ikon carian (🔍) atau placeholder "🔍 Cari topik..." menjelaskan fungsinya

**Todo List:**
1. Tambah CSS untuk `.sidebar-search` (wrapper input)
2. Tambah CSS untuk `.sidebar-search input` (input field — latar semi-transparent, teks cerah, border-radius)
3. Tambah CSS untuk `.sidebar-search input:focus` (outline highlight warna indigo/ungu cerah)
4. Tambah CSS untuk `.sidebar-search input::placeholder` (warna placeholder lebih lembut)

**Relevant Context:**
- Fail: `style.css` — tambah selepas blok `#sidebar` (selepas baris 161)
- Warna tema sidebar: latar `#1e1b4b`–`#4c1d95`, teks `#e0e7ff`, aksen `#a5b4fc`
- Guna `background-color: rgba(255,255,255,0.1)` untuk input supaya nampak "frosted glass"

---

## Aliran Feature

Pengguna taip dalam search bar → `filterTopics()` dipanggil → Senarai nav sidebar + kad topik ditapis serentak → Kosongkan carian → Semua kembali kelihatan
