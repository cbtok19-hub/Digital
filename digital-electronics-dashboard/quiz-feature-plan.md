# Plan: Feature Quiz Modal — Digital Electronics Dashboard

## Overview

Tambah feature **Quiz / Latihan Soalan** berbentuk modal popup ke dalam dashboard. Pengguna boleh klik butang "Mula Quiz" pada mana-mana kad topik, kemudian menjawab soalan pelbagai pilihan satu persatu, dan melihat skor akhir apabila selesai.

**Skop:**
- Data soalan disimpan terus dalam `app.js` (tiada backend/API)
- Modal dirender secara dinamik oleh JavaScript
- Gaya visual (CSS) mengikut reka bentuk sedia ada dalam `style.css`
- Tiada perubahan pada struktur HTML sedia ada dalam `index.html` selain menambah satu `<div>` untuk modal

**Bukan skop:**
- Simpan skor quiz ke `localStorage`
- Susun semula / shuffle soalan secara rawak (boleh ditambah kemudian)
- Quiz merangkumi lebih dari satu topik sekaligus

---

## Sub-Task 1: Tambah Data Soalan Quiz ke `app.js`

**Status:** [ ] pending

**Intent:**
Cipta objek data soalan untuk setiap topik. Setiap topik mempunyai 3–5 soalan pelbagai pilihan dengan 4 pilihan jawapan dan satu jawapan yang betul.

**Expected Outcomes:**
- `QUIZ_DATA` wujud dalam `app.js` sebagai objek yang memetakan `topic.id` kepada array soalan
- Setiap soalan mempunyai medan: `q` (soalan), `options` (array 4 string), `answer` (index jawapan betul, 0-based)

**Todo List:**
1. Tambah pemalar `QUIZ_DATA` selepas blok `FORMULAS` dalam `app.js`
2. Isi soalan untuk 6 topik: Number Systems, Logic Gates, Boolean Algebra, Combinational Circuits, Sequential Circuits, Flip-Flops & Registers — minimum 3 soalan setiap topik

**Relevant Context:**
- Fail: `app.js` — tambah selepas baris `var FORMULAS = [...]`
- Topik ID 1–6 ditakrifkan dalam `DEFAULT_TOPICS`

---

## Sub-Task 2: Tambah Modal HTML ke `index.html`

**Status:** [ ] pending

**Intent:**
Tambah satu `<div id="quiz-modal">` sebagai bekas modal popup dalam `index.html`. Modal ini akan diisi dan dikontrol sepenuhnya oleh JavaScript.

**Expected Outcomes:**
- `index.html` mempunyai `<div id="quiz-modal" class="quiz-modal-overlay" hidden>` sebelum tag `<script>`
- Struktur dalaman modal dirender oleh `app.js` (bukan hardcoded dalam HTML)

**Todo List:**
1. Tambah `<div id="quiz-modal" class="quiz-modal-overlay" hidden></div>` dalam `index.html` sebelum tag `<script src="app.js">`

**Relevant Context:**
- Fail: `index.html` — tambah sebelum baris `<script src="app.js">`
- `id="toast"` sudah wujud sebagai contoh elemen global yang serupa

---

## Sub-Task 3: Tambah Logik Quiz ke `app.js`

**Status:** [ ] pending

**Intent:**
Cipta fungsi-fungsi JavaScript yang mengurus keseluruhan kitaran quiz: buka modal, papar soalan, semak jawapan, pindah ke soalan seterusnya, papar skor akhir, dan tutup modal.

**Expected Outcomes:**
- Fungsi `openQuiz(topicId)` — buka modal dan mulakan quiz untuk topik yang dipilih
- Fungsi `renderQuizQuestion()` — render soalan semasa dalam modal
- Fungsi `closeQuiz()` — tutup dan reset modal
- Klik latar modal (overlay) menutup modal
- Butang "Mula Quiz" pada setiap kad topik memanggil `openQuiz(id)`

**Todo List:**
1. Tambah pembolehubah state quiz: `quizState` (topicId, soalan semasa, skor, sudah jawab)
2. Tulis fungsi `openQuiz(topicId)`
3. Tulis fungsi `renderQuizQuestion()`
4. Tulis fungsi `closeQuiz()`
5. Dalam `renderTopics()`, tambah butang "🎯 Mula Quiz" pada setiap kad topik — hanya papar jika topik mempunyai data soalan dalam `QUIZ_DATA`
6. Tambah event listener pada butang quiz dalam `renderTopics()`

**Relevant Context:**
- Fail: `app.js` — tambah selepas `renderSidebar()`, sebelum blok `Init`
- Corak event listener sedia ada: lihat `section.querySelectorAll('.status-btn')` dalam `renderTopics()`
- `showToast()` sudah wujud — boleh guna untuk feedback ringkas

---

## Sub-Task 4: Tambah Gaya CSS untuk Modal ke `style.css`

**Status:** [ ] pending

**Intent:**
Tambah gaya CSS untuk modal overlay, kotak dialog, soalan, pilihan jawapan, dan skrin skor akhir. Gaya mesti konsisten dengan tema warna sedia ada dalam `style.css`.

**Expected Outcomes:**
- Modal overlay gelap menutupi halaman apabila quiz aktif
- Kotak dialog quiz kelihatan bersih dan boleh dibaca pada desktop dan mudah alih
- Pilihan jawapan bertukar warna hijau/merah apabila dipilih (betul/salah)
- Responsif pada skrin kecil (max-width: 700px)

**Todo List:**
1. Tambah CSS untuk `.quiz-modal-overlay` (overlay gelap, flex center)
2. Tambah CSS untuk `.quiz-modal-box` (kotak dialog putih, border-radius, padding)
3. Tambah CSS untuk `.quiz-question` (teks soalan)
4. Tambah CSS untuk `.quiz-options` dan `.quiz-option` (butang pilihan jawapan)
5. Tambah CSS state `.quiz-option.correct` dan `.quiz-option.wrong` (warna hijau/merah)
6. Tambah CSS untuk `.quiz-score-screen` (skrin skor akhir)
7. Tambah media query responsif

**Relevant Context:**
- Fail: `style.css` — tambah di hujung fail
- Warna tema sedia ada: ungu `#5c6bc0`, hijau `#43a047`, merah `#c62828`, latar `#eef1f8`
- Gaya butang sedia ada: `.status-btn` dan `.reset-btn` sebagai rujukan

---

## Aliran Feature

Modal dibuka → Soalan 1 dipapar → Pengguna klik pilihan → Jawapan disahkan (hijau/merah) → Butang "Seterusnya" muncul → Ulang sehingga soalan habis → Skrin Skor Akhir dipapar → Pengguna tutup modal
