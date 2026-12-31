# Landing page KilaPos

Halaman promosi dan halaman kebijakan publik aplikasi kasir KilaPos (Android). Situs statis tanpa build step.

## Struktur file & halaman

- `index.html` — halaman utama (landing page 1-page) dengan tautan footer ke seluruh halaman publik.
- `styles.css` — stylesheet bersama untuk halaman utama dan seluruh subhalaman.
- `app.js` — konfigurasi terpusat (`SITE_CONFIG`), pengisian link unduh & WhatsApp (`data-apk-link`, `data-wa`, `data-config`), render tabel tarif layanan & grid fitur tambahan, serta kontrol modal legal.
- `faq/index.html` (`/faq`) — pertanyaan umum (pendaftaran, free trial 30 hari, harga KilaPos Pro Rp35.000/bulan, metode pembayaran iPaymu, aktivasi, backup data, kontak support).
- `refund/index.html` (`/refund`) — kebijakan pengembalian dana (free trial 30 hari, non-refundable periode berjalan, pengecualian transaksi ganda/kegagalan aktivasi, tata cara & estimasi refund).
- `syarat-ketentuan/index.html` (`/syarat-ketentuan`) — syarat & ketentuan penggunaan layanan KilaPos.
- `kontak/index.html` (`/kontak`) — informasi kontak resmi, alamat usaha, telepon/WhatsApp `089686419737`, email support, dan jam operasional.
- `_headers` — konfigurasi header keamanan (CSP, HSTS, dll.) untuk hosting statis yang mendukung file `_headers`.
- `img/` — screenshot aplikasi, ilustrasi kendaraan/kota (WebP), logo (`kilapos-logo.svg`), dan gambar Open Graph (`og-kilapos.png`).

## Menjalankan secara lokal

Sajikan folder ini dengan hosting statis lokal (mis. Live Server / `npx serve .`) agar clean URL (`/faq`, `/refund`, `/syarat-ketentuan`, `/kontak`) dan path relatif `../` bekerja sebagaimana di hosting produksi (Cloudflare Pages, GitHub Pages, Netlify, Vercel).

## Unduh APK

Seluruh tombol **Unduh APK** (`data-apk-link`) saat ini mengarah ke **GitHub Releases**:

`https://github.com/destimroom/kilapos-releases/releases/download/v1.0.0/kilapos-v1.0.0-b1.apk`

## Konfigurasi penting di `app.js`

Seluruh nilai yang sering berubah terpusat di objek `SITE_CONFIG` di bagian paling atas `app.js`:

| Properti | Fungsi | Nilai saat ini |
| --- | --- | --- |
| `brandName` | Nama brand | `'KilaPos'` |
| `domain` | Domain resmi situs | `'https://www.kilapos.my.id/'` |
| `whatsappNumber` | Nomor WA format internasional untuk URL `wa.me` | `'6289686419737'` |
| `whatsappDisplay` | Nomor WA format berstrip (`data-config="whatsappDisplay"`) | `'0896-8641-9737'` |
| `phonePlain` | Nomor telepon/WA tanpa tanda baca (`data-config="phonePlain"`) | `'089686419737'` |
| `emailSupport` | Email dukungan resmi | `'kilapos2026@gmail.com'` |
| `businessAddress` | Alamat usaha sesuai pendaftaran iPaymu | `'Jl. Krisna, Cebongan Kidul, Tlogoadi, Kec. Mlati, Kabupaten Sleman, Daerah Istimewa Yogyakarta 55286'` |
| `subscriptionPrice` | Harga langganan KilaPos Pro | `'Rp35.000/bulan'` |
| `trialDays` | Durasi uji coba gratis | `'30 hari'` |
| `gracePeriodDays` | Masa tenggang setelah trial/langganan | `'7 hari'` |
| `whatsappDefaultMessage` | Pesan WA default (`data-wa="default"`) | Pesan minat coba gratis 30 hari |
| `whatsappSetupMessage` | Pesan WA bantuan setup (`data-wa="setup"`) | Pesan bantuan setup / printer Bluetooth |
| `apkUrl` | URL unduh APK / tujuan tombol `data-apk-link` | Link GitHub Releases (`kilapos-releases`, tag `v1.0.0`) |
| `apkFilename` | Nilai atribut `download` (kosongkan jika bukan file APK langsung, mis. Play Store) | `'kilapos-v1.0.0-b1.apk'` |
| `apkVersion` | Opsional: versi rilis jika ingin ditampilkan | `''` |
| `apkSize` | Label ukuran file APK (`data-config="apkSize"`) | `'~70 MB'` |
| `minAndroid` | Syarat versi Android (`data-config="minAndroid"`) | `'Android 8.0+'` |
| `supportHours` | Jam layanan dukungan (`data-config="supportHours"`) | `'Senin–Minggu, 09.00–21.00 WIB'` |
| `copyrightYear` | Tahun hak cipta di footer (`data-config="copyrightYear"`) | `'2026'` |

### Saat rilis di Google Play Store

1. Ganti `apkUrl` di `SITE_CONFIG` dengan URL halaman aplikasi di Google Play Store.
2. Kosongkan `apkFilename` (`''`) agar atribut `download` tidak ditambahkan ke tautan Play Store.
3. Perbarui fallback `href` pada elemen `data-apk-link` di `index.html` dan subhalaman jika diperlukan.
