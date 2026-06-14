# KriptoKu - Crypto Pulse Dashboard

**KriptoKu** adalah aplikasi dashboard cryptocurrency modern yang dirancang dengan estetika *Cyber-Luxe*. Aplikasi ini menyajikan data real-time dari pasar kripto global, memungkinkan pengguna untuk memantau harga, menganalisis tren, dan mengelola portofolio pribadi dalam satu antarmuka yang elegan dan responsif.

> **Catatan Proyek:**
> 
> Aplikasi ini disusun untuk memenuhi **Tugas 3** pada Mata Kuliah **Pemrograman Berbasis Perangkat Bergerak**.

---

## 🚀 Teknologi yang Digunakan

Aplikasi ini dibangun menggunakan *modern web stack* untuk perangkat bergerak:

- **Framework Utama:** [Ionic Framework](https://ionicframework.com/) (Cross-platform UI Toolkit)
- **Library Javascript:** [Vue.js 3](https://vuejs.org/) (Composition API)
- **Bahasa Pemrograman:** [TypeScript](https://www.typescript.org/) (Type-safe development)
- **Build Tool:** [Vite](https://vitejs.dev/)
- **Data Source:** [CoinLore API](https://www.coinlore.net/cryptocurrency-data-api) (Real-time Crypto Data)
- **State & Storage:** Vue Composition API & LocalStorage untuk persistensi data.

---

## ✨ Highlight Fitur

Aplikasi ini dilengkapi dengan fitur finansial yang komprehensif:

1.  **Dashboard Markets (Real-time):** Menampilkan daftar 100+ koin teratas dengan fitur *Infinite Scroll* untuk eksplorasi tanpa batas.
2.  **Advanced Sorting & Filtering:** Urutkan koin berdasarkan Peringkat (*Rank*), *Top Gainers*, atau *Top Losers* secara instan.
3.  **Multi-Timeframe Analysis:** Pantau perubahan harga dalam rentang waktu **1 Jam**, **24 Jam**, dan **7 Hari**.
4.  **Global Market Stats:** Informasi *live* mengenai Total Market Cap dunia, Volume 24 jam, dan Bitcoin Dominance.
5.  **Persistent Watchlist:** Simpan koin favorit Anda ke daftar pantauan yang tersimpan secara permanen di perangkat.
6.  **Portfolio Simulator:** Masukkan jumlah kepemilikan koin Anda dan pantau total nilai aset Anda secara *real-time*.
7.  **Cyber-Luxe UI/UX:** Antarmuka bertema gelap premium dengan efek *Glassmorphism*, aksen neon, dan mikro-interaksi yang halus.
8.  **Pulse Auto-Refresh:** Sistem pembaruan data otomatis setiap 30 detik untuk memastikan informasi selalu mutakhir.
9.  **Customizable Settings:** Atur mata uang (USD, IDR, EUR), mode tampilan (Compact Mode), dan preferensi refresh rate.

---

## 📂 Struktur Aplikasi

Proyek ini mengikuti pola arsitektur yang bersih dan modular:

```text
src/
├── components/          # Komponen UI Reusable (CoinCard, CoinDetail, StatsBanner)
├── composables/         # Logika Bisnis & Data Fetching (useCoin, useSettings)
├── router/              # Konfigurasi Navigasi (Vue Router)
├── theme/               # Sentralisasi Styling & Variabel CSS
├── types/               # Definisi TypeScript Interface untuk API
└── views/               # Halaman Utama Aplikasi (Tabs, Markets, Watchlist, Settings)
```

---

## 🛠️ Cara Menjalankan Proyek

1. **Clone Repository:**
   ```bash
   git clone https://github.com/mrakahaikal/kripto-ku.git
   cd kripto-ku
   ```

2. **Instalasi Dependensi:**
   ```bash
   npm install
   ```

3. **Menjalankan Server Pengembangan:**
   ```bash
   ionic serve
   ```

---

**Nama:** Muhammad Raka Haikal  
**NIM:** 048836743  
**Mata Kuliah:** Pemrograman Berbasis Perangkat Bergerak (STSI4303.98)
