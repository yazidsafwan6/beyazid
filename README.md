# JastipGO

JastipGO adalah aplikasi web demo untuk platform jasa titip internasional. Aplikasi ini membantu pelanggan melihat katalog barang dari berbagai negara, menghitung harga asli dan fee jastip secara transparan, menyimpan wishlist, melakukan checkout, serta memantau status pesanan.

Proyek ini juga menyediakan dashboard operator untuk mengelola produk, stok, pesanan, nomor resi, catatan admin, dan timeline tracking pelanggan.

## Fitur Utama

- Katalog produk jastip dengan pencarian, filter kategori, dan sorting harga.
- Detail produk dengan pilihan warna, ukuran, status stok, rating, dan estimasi biaya.
- Wishlist yang tersimpan di browser melalui `localStorage`.
- Perbandingan hingga 3 produk untuk melihat harga asli, fee jastip, dan total nett.
- Keranjang belanja, kode promo, checkout, dan unggah URL bukti pembayaran.
- Tracking pesanan berdasarkan ID order dengan riwayat status.
- Notifikasi pelanggan untuk perubahan status dan restock produk favorit.
- Dashboard admin/operator untuk update status order, resi, kurir, catatan, log timeline, tambah produk, hapus produk, dan restock.
- Data awal produk, order, dan kapasitas hub regional sudah tersedia sebagai mock data.

## Tech Stack

- React 19
- TypeScript
- Vite
- Tailwind CSS
- Lucide React
- Motion
- LocalStorage untuk persistensi data demo di browser

## Prasyarat

Pastikan sudah terpasang:

- Node.js
- npm

## Instalasi

Clone repository:

```bash
git clone https://github.com/yazidsafwan6/beyazid.git
cd beyazid
```

Install dependency:

```bash
npm install
```

Salin file environment jika diperlukan:

```bash
cp .env.example .env.local
```

> Catatan: saat ini aplikasi berjalan sebagai demo frontend dan tidak memakai API key secara langsung di source code. File `.env.example` masih disediakan untuk kebutuhan integrasi/deploy lanjutan.

Jalankan development server:

```bash
npm run dev
```

Buka aplikasi di browser:

```text
http://localhost:3000
```

## Script NPM

```bash
npm run dev
```

Menjalankan aplikasi dalam mode development di port `3000`.

```bash
npm run build
```

Membuat build production ke folder `dist`.

```bash
npm run preview
```

Menjalankan preview dari build production.

```bash
npm run lint
```

Menjalankan pengecekan TypeScript dengan `tsc --noEmit`.

## Struktur Folder

```text
.
|-- src
|   |-- components
|   |   |-- AdminView.tsx
|   |   |-- CartView.tsx
|   |   |-- CheckoutView.tsx
|   |   |-- CompareModal.tsx
|   |   |-- DetailProductView.tsx
|   |   `-- TrackingView.tsx
|   |-- App.tsx
|   |-- data.ts
|   |-- index.css
|   |-- main.tsx
|   `-- types.ts
|-- index.html
|-- metadata.json
|-- package.json
|-- tsconfig.json
`-- vite.config.ts
```

## Data Demo

Data produk, order awal, dan kapasitas hub berada di:

```text
src/data.ts
```

Perubahan yang dilakukan pengguna saat aplikasi berjalan disimpan di `localStorage` browser dengan key seperti:

- `jastipgo_products`
- `jastipgo_orders`
- `jastipgo_cart`
- `jastipgo_wishlist`
- `jastipgo_notifications`

Untuk mengembalikan data ke kondisi awal, hapus data site/localStorage dari browser.

## Build Production

```bash
npm run build
```

Output production akan dibuat di folder:

```text
dist
```

## Lisensi

Belum ada lisensi yang ditentukan.
