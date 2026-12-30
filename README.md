# Landing page KilaPos

Halaman promosi aplikasi kasir KilaPos (Android). Situs statis tanpa build step.

## Struktur file

- `index.html` — markup halaman dan CSS inline (font dari Google Fonts), termasuk modal Kebijakan Privasi & Syarat & Ketentuan.
- `app.js` — konfigurasi terpusat (`SITE_CONFIG`), pengisian link unduh & WhatsApp (`data-apk-link`, `data-wa`, `data-config`), render tabel tarif layanan & grid fitur tambahan, serta kontrol modal legal.
- `_headers` — konfigurasi header keamanan (CSP, HSTS, dll.) untuk hosting statis yang mendukung file `_headers`.
- `img/` — screenshot aplikasi, ilustrasi kendaraan/kota (WebP), logo (`kilapos-logo.svg`), dan gambar Open Graph (`og-kilapos.png`).

## Menjalankan secara lokal

Buka `index.html` langsung di browser, atau sajikan folder ini dengan hosting statis apa pun (Cloudflare Pages, GitHub Pages, Netlify, Vercel).

## Unduh APK

Seluruh tombol **Unduh APK** (`data-apk-link`) saat ini mengarah ke **GitHub Releases**:

`https://github.com/destimroom/lp_pos_carwash/releases/download/apk-terbaru/kilapos-release.apk`

## Konfigurasi penting di `app.js`

Seluruh nilai yang sering berubah terpusat di objek `SITE_CONFIG` di bagian paling atas `app.js`:

| Properti | Fungsi | Nilai saat ini |
| --- | --- | --- |
| `brandName` | Nama brand | `'KilaPos'` |
| `whatsappNumber` | Nomor WA format internasional untuk URL `wa.me` | `'6289686419737'` |
| `whatsappDisplay` | Nomor WA untuk teks tampilan (`data-config="whatsappDisplay"`) | `'0896-8641-9737'` |
| `whatsappDefaultMessage` | Pesan WA default (`data-wa="default"`) | Pesan minat coba gratis 30 hari |
| `whatsappSetupMessage` | Pesan WA bantuan setup (`data-wa="setup"`) | Pesan bantuan setup / printer Bluetooth |
| `apkUrl` | URL unduh APK / tujuan tombol `data-apk-link` | Link GitHub Releases (`apk-terbaru`) |
| `apkFilename` | Nilai atribut `download` (kosongkan jika bukan file APK langsung, mis. Play Store) | `'kilapos-release.apk'` |
| `apkVersion` | Opsional: versi rilis jika ingin ditampilkan | `''` |
| `apkSize` | Label ukuran file APK (`data-config="apkSize"`) | `'~70 MB'` |
| `minAndroid` | Syarat versi Android (`data-config="minAndroid"`) | `'Android 8.0+'` |
| `supportHours` | Jam layanan dukungan (`data-config="supportHours"`) | `'Senin–Minggu, 09.00–21.00 WIB'` |
| `copyrightYear` | Tahun hak cipta di footer (`data-config="copyrightYear"`) | `'2026'` |

### Saat rilis di Google Play Store

1. Ganti `apkUrl` di `SITE_CONFIG` dengan URL halaman aplikasi di Google Play Store.
2. Kosongkan `apkFilename` (`''`) agar atribut `download` tidak ditambahkan ke tautan Play Store.
3. Perbarui fallback `href` pada elemen `data-apk-link` di `index.html` dan teks terkait (mis. label tombol / bagian cara pasang APK) jika diperlukan.
