# Sumbangin - Platform Donasi Web3 

![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Wagmi](https://img.shields.io/badge/Wagmi-1E1E1E?style=for-the-badge)
![GSAP](https://img.shields.io/badge/GSAP-88CE02?style=for-the-badge&logo=greensock&logoColor=white)
![React Three Fiber](https://img.shields.io/badge/React_Three_Fiber-000000?style=for-the-badge)

Sumbangin adalah sebuah *Decentralized Application* (dApp) frontend yang dibangun dengan Next.js sebagai antarmuka untuk platform donasi berbasis blockchain. Aplikasi ini memungkinkan siapa saja untuk membuat kampanye penggalangan dana dan berdonasi secara transparan dan aman di jaringan Avalanche.



##  Fitur Utama

* **Tampilan Modern**: UI/UX yang didesain dengan prinsip minimalis, dilengkapi *glassmorphism*, gradien animasi, dan tema *dark/light mode* yang estetik.
* **Animasi 3D Interaktif**: *Hero section* yang imersif dengan animasi 3D tata surya yang dibangun menggunakan React Three Fiber.
* **Koneksi Multi-Wallet**: Terintegrasi dengan RainbowKit dan Wagmi untuk mendukung berbagai macam wallet (MetaMask, Coinbase Wallet, WalletConnect, dll).
* **Animasi Halus**: Interaksi dan transisi yang *fluid* di seluruh aplikasi menggunakan GSAP dan Framer Motion.
* **Interaksi Blockchain**:
    * Membuat kampanye baru (transaksi *write*).
    * Menampilkan daftar semua kampanye yang ada (transaksi *read*).
    * Navigasi scroll yang cerdas dengan *progress indicator*.

---

## Tech Stack

* **Framework**: Next.js 14 (App Router)
* **Bahasa**: TypeScript
* **Styling**: Tailwind CSS + DaisyUI (dengan tema custom)
* **Koneksi Blockchain**: Wagmi & RainbowKit
* **Animasi**: Framer Motion & GSAP (GreenSock Animation Platform)
* **Grafik 3D**: React Three Fiber (R3F) & Drei

---

## Getting Started

Ikuti langkah-langkah ini untuk menjalankan proyek ini di lokalmu.

### Prasyarat

* Node.js (v18 atau lebih baru)
* `pnpm` (atau `npm`/`yarn`)
* Ekstensi wallet di browser (misalnya, MetaMask)

### Instalasi

1.  **Kloning repositori ini:**
    ```bash
    git clone [URL_REPOSITORI_ANDA]
    cd [NAMA_FOLDER_PROYEK]
    ```

2.  **Instal semua dependensi:**
    ```bash
    pnpm install
    ```

3.  **Setup Environment Variables:**
    * Buat salinan dari file `.env.example` dan ganti namanya menjadi `.env.local`.
        ```bash
        cp .env.example .env.local
        ```
    * Buka file `.env.local` dan isi nilainya. Kamu memerlukan **Project ID** dari WalletConnect.
        ```
        # Dapatkan Project ID dari [https://cloud.walletconnect.com/](https://cloud.walletconnect.com/)
        NEXT_PUBLIC_PROJECT_ID="YOUR_WALLETCONNECT_PROJECT_ID"
        ```

4.  **Jalankan Server Pengembangan:**
    ```bash
    pnpm run dev
    ```
    Buka [http://localhost:3000](http://localhost:3000) di browser-mu.

---

##  Smart Contract
Frontend ini adalah antarmuka untuk *smart contract* `CampaignFactory` yang di-*deploy* di jaringan **Avalanche Fuji Testnet**. Semua logika pembuatan dan pengambilan data kampanye terjadi on-chain.

* **Alamat Kontrak Factory**: `[ALAMAT_KONTRAK_FACTORY_ANDA_DI_FUJI]`
* **Explorer**: [Link Avascan ke kontrakmu]

---
##  Potensi Pengembangan

Proyek ini masih bisa dikembangkan lebih lanjut dengan fitur-fitur berikut:
* Halaman detail untuk setiap kampanye.
* Fungsionalitas donasi langsung dari kartu kampanye.
* Progress bar untuk menunjukkan dana terkumpul.
* Fitur pencarian dan filter kampanye.

---

##  Lisensi
Proyek ini dilisensikan di bawah Lisensi MIT.