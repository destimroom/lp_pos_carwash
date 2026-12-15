'use strict';

(() => {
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
})();
