'use strict';

/**
 * Konfigurasi terpusat landing page KilaPos.
 * Ubah nilai di bawah ini jika nomor WhatsApp, versi APK, atau ukuran file berubah.
 */
const SITE_CONFIG = {
  brandName: 'KilaPos',
  domain: 'https://www.kilapos.my.id/',
  whatsappNumber: '6289686419737',
  whatsappDisplay: '0896-8641-9737',
  phonePlain: '089686419737',
  emailSupport: 'kilapos2026@gmail.com',
  businessAddress:
    'Jl. Krisna, Cebongan Kidul, Tlogoadi, Kec. Mlati, Kabupaten Sleman, Daerah Istimewa Yogyakarta 55286',
  subscriptionPrice: 'Rp35.000/bulan',
  trialDays: '30 hari',
  gracePeriodDays: '7 hari',
  whatsappDefaultMessage:
    'Halo tim KilaPos, saya pemilik usaha cuci kendaraan dan tertarik mencoba gratis 30 hari aplikasi KilaPos.',
  whatsappSetupMessage:
    'Halo tim KilaPos, saya butuh bantuan setup aplikasi / printer Bluetooth untuk KilaPos.',
  apkUrl:
    'https://github.com/destimroom/lp_pos_carwash/releases/download/apk-terbaru/kilapos-release.apk',
  apkFilename: 'kilapos-release.apk',
  apkVersion: '', // Opsional: isi mis. "v1.0.0" jika nomor versi rilis ingin ditampilkan
  apkSize: '~70 MB',
  minAndroid: 'Android 8.0+',
  supportHours: 'Senin–Minggu, 09.00–21.00 WIB',
  copyrightYear: '2026',
};

const buildWaUrl = (message) =>
  'https://wa.me/' +
  SITE_CONFIG.whatsappNumber +
  '?text=' +
  encodeURIComponent(message);

(() => {
  // 1. Terapkan nilai teks dari SITE_CONFIG
  document.querySelectorAll('[data-config]').forEach((el) => {
    const key = el.getAttribute('data-config');
    if (key && key in SITE_CONFIG) {
      el.textContent = SITE_CONFIG[key];
    }
  });

  // 2. Terapkan URL download APK ke seluruh tombol unduh
  document.querySelectorAll('[data-apk-link]').forEach((link) => {
    link.setAttribute('href', SITE_CONFIG.apkUrl);
    if (SITE_CONFIG.apkFilename) {
      link.setAttribute('download', SITE_CONFIG.apkFilename);
    } else {
      link.removeAttribute('download');
    }
    link.setAttribute('rel', 'noopener noreferrer');
  });

  // 3. Terapkan URL WhatsApp sesuai konteks pesan
  document.querySelectorAll('[data-wa]').forEach((link) => {
    const kind = link.getAttribute('data-wa');
    const msg =
      kind === 'setup'
        ? SITE_CONFIG.whatsappSetupMessage
        : SITE_CONFIG.whatsappDefaultMessage;
    link.setAttribute('href', buildWaUrl(msg));
    link.setAttribute('target', '_blank');
    link.setAttribute('rel', 'noopener noreferrer');
  });

  // 4. Render tabel tarif layanan bawaan
  const rp = (n) => (n == null ? '&ndash;' : 'Rp' + n.toLocaleString('id-ID'));
  const main = [
    ['Cuci Reguler', 15000, 35000, 45000],
    ['Cuci + Vakum', null, 50000, 65000],
    ['Snow Wash', 20000, 45000, 55000],
  ];
  const add = [
    ['Wax / Pengkilap', 15000, 30000, 40000],
    ['Semir Ban', 5000, 10000, 15000],
    ['Cuci Mesin', null, 35000, 45000],
  ];
  const row = (r) =>
    '<tr><td>' +
    r[0] +
    '</td>' +
    r
      .slice(1)
      .map((v) => '<td class="' + (v == null ? 'na' : '') + '">' + rp(v) + '</td>')
      .join('') +
    '</tr>';

  const rowsEl = document.getElementById('rows');
  if (rowsEl) {
    rowsEl.innerHTML =
      '<tr class="sub"><td colspan="4">Layanan utama</td></tr>' +
      main.map(row).join('') +
      '<tr class="sub"><td colspan="4">Layanan tambahan</td></tr>' +
      add.map(row).join('');
  }

  // 5. Render grid fitur tambahan
  const ic = (d) =>
    '<svg viewBox="0 0 40 40" aria-hidden="true"><rect x=".75" y=".75" width="38.5" height="38.5" rx="12" fill="none" stroke="currentColor" stroke-opacity=".2" stroke-width="1.5"/><g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' +
    d +
    '</g></svg>';

  const more = [
    [
      'Produk dan stok',
      'Jual parfum gantung, lap microfiber, atau air mineral di transaksi yang sama. Stok berkurang otomatis dan ada peringatan saat menipis.',
      '<path d="M12 16l8-4 8 4v9l-8 4-8-4z"/><path d="M12 16l8 4 8-4M20 20v9"/>',
    ],
    [
      'Pelanggan berdasarkan plat',
      'Cari lewat plat, nama, atau no. WA. Lihat berapa kali datang, kapan terakhir, dan riwayat transaksinya.',
      '<rect x="10" y="15" width="20" height="10" rx="2"/><path d="M14 20h12"/>',
    ],
    [
      'Cadangan data',
      'Ekspor database ke penyimpanan HP atau bagikan lewat menu share, dan nyalakan backup otomatis. Impor kembali kapan saja kalau HP ganti.',
      '<path d="M20 11v12m-5-5 5 5 5-5"/><path d="M12 25v3h16v-3"/>',
    ],
    [
      'Owner dan kasir per shift',
      'Setiap kasir punya profil dengan PIN 6 digit sendiri. Owner mengatur siapa yang boleh memberi diskon manual, membatalkan transaksi, atau mengirim promo WA.',
      '<circle cx="17" cy="16" r="3.5"/><path d="M11 27c0-3.5 2.7-6 6-6s6 2.5 6 6"/><circle cx="25.5" cy="17.5" r="2.5"/><path d="M25 21.5c2.6 0 4.5 2 4.5 4.5"/>',
    ],
    [
      'Nomor transaksi rapi',
      'Format CW + tanggal + urutan, misalnya CW261211-007, jadi mudah dicari saat pelanggan komplain.',
      '<path d="M13 11h14v18l-3-2-2 2-2-2-2 2-2-2-3 2z"/><path d="M16 16h8M16 20h6"/>',
    ],
    [
      'Mode gelap',
      'Satu ketukan untuk tampilan gelap, lebih nyaman untuk outlet yang buka sampai malam.',
      '<path d="M25 23.5A7.5 7.5 0 0 1 16.5 15a7.5 7.5 0 1 0 8.5 8.5z"/>',
    ],
  ];

  const moreEl = document.getElementById('more');
  if (moreEl) {
    moreEl.innerHTML = more
      .map((m) => '<div class="item">' + ic(m[2]) + '<h3>' + m[0] + '</h3><p>' + m[1] + '</p></div>')
      .join('');
  }

  // 6. Kontrol modal Kebijakan Privasi & Syarat & Ketentuan
  document.querySelectorAll('[data-modal-open]').forEach((trigger) => {
    trigger.addEventListener('click', (e) => {
      const id = trigger.getAttribute('data-modal-open');
      const dialog = id ? document.getElementById(id) : null;
      if (dialog && typeof dialog.showModal === 'function') {
        e.preventDefault();
        dialog.showModal();
      }
    });
  });

  document.querySelectorAll('dialog.legal-modal').forEach((dialog) => {
    dialog.querySelectorAll('[data-modal-close]').forEach((btn) => {
      btn.addEventListener('click', () => dialog.close());
    });
    // Tutup saat klik area backdrop di luar isi dialog
    dialog.addEventListener('click', (e) => {
      if (e.target === dialog) {
        dialog.close();
      }
    });
  });
})();
