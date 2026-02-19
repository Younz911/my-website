/* =====================================================
  script.js — Semua logika interaktif undangan pernikahan

  STRUKTUR FILE INI:
  1. Konfigurasi (ubah di sini sesuai kebutuhan)
  2. Countdown Timer
  3. Music Player
  4. Amplop Digital (Salin Nomor Rekening)
  5. Form Ucapan & RSVP
===================================================== */


/* =====================================================
  1. KONFIGURASI
  👉 Bagian ini yang paling sering kamu edit!
===================================================== */

const CONFIG = {
  // Tanggal pernikahan (Tahun, Bulan-1, Tanggal, Jam, Menit)
  // Bulan dimulai dari 0: Januari=0, Februari=1, ..., Juni=5, Desember=11
  tanggalNikah: new Date(2025, 5, 14, 8, 0, 0),
};


/* =====================================================
  2. COUNTDOWN TIMER
  Hitung mundur ke hari pernikahan, update tiap detik
===================================================== */

function updateCountdown() {
  const sekarang = new Date();
  const selisih  = CONFIG.tanggalNikah - sekarang; // dalam milidetik

  // Jika tanggal sudah lewat
  if (selisih <= 0) {
    document.querySelector('.countdown-grid').innerHTML =
      `<p style="
        color: #c9a96e;
        font-family: 'Cormorant Garamond', serif;
        font-size: 28px;
        font-style: italic;
      ">🎉 Alhamdulillah, Hari Bahagia Telah Tiba!</p>`;
    return; // hentikan fungsi
  }

  // Konversi milidetik ke satuan waktu
  const hari   = Math.floor(selisih / (1000 * 60 * 60 * 24));
  const jam    = Math.floor((selisih % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const menit  = Math.floor((selisih % (1000 * 60 * 60)) / (1000 * 60));
  const detik  = Math.floor((selisih % (1000 * 60)) / 1000);

  // Tampilkan ke HTML — padStart(2,'0') = format 2 digit (07, bukan 7)
  document.getElementById('cd-hari').textContent   = String(hari).padStart(2, '0');
  document.getElementById('cd-jam').textContent    = String(jam).padStart(2, '0');
  document.getElementById('cd-menit').textContent  = String(menit).padStart(2, '0');
  document.getElementById('cd-detik').textContent  = String(detik).padStart(2, '0');
}

// Jalankan pertama kali langsung, lalu ulangi tiap 1000ms (1 detik)
updateCountdown();
setInterval(updateCountdown, 1000);


/* =====================================================
  3. MUSIC PLAYER
  Tombol play/pause musik latar mengambang
===================================================== */

let musikBerjalan = false;
const audio      = document.getElementById('bg-music');
const musicBtn   = document.getElementById('music-btn');
const musicIcon  = document.getElementById('music-icon');
const musicLabel = document.getElementById('music-label');

function toggleMusic() {
  if (musikBerjalan) {
    // Jeda musik
    audio.pause();
    musikBerjalan = false;
    musicIcon.textContent  = '🎵';
    musicLabel.textContent = 'Putar Musik';
    musicBtn.classList.remove('playing');
  } else {
    // Putar musik
    audio.play();
    musikBerjalan = true;
    musicIcon.textContent  = '🎶';
    musicLabel.textContent = 'Jeda Musik';
    musicBtn.classList.add('playing');
  }
}

// Atur volume awal (0.0 - 1.0)
audio.volume = 0.5;


/* =====================================================
  4. AMPLOP DIGITAL — Salin Nomor Rekening
===================================================== */

function salinRek(idElemen, tombol) {
  // Ambil teks nomor rekening dari elemen HTML
  const nomor = document.getElementById(idElemen).textContent;

  // Salin ke clipboard menggunakan API modern
  navigator.clipboard.writeText(nomor)
    .then(() => {
      // Beri feedback visual ke pengguna
      const teksAsli     = tombol.textContent;
      tombol.textContent = '✅ Tersalin!';
      tombol.classList.add('copied');

      // Kembalikan ke teks semula setelah 2 detik
      setTimeout(() => {
        tombol.textContent = teksAsli;
        tombol.classList.remove('copied');
      }, 2000);
    })
    .catch(() => {
      // Fallback jika API clipboard tidak tersedia (browser lama)
      alert('Nomor rekening: ' + nomor);
    });
}


/* =====================================================
  5. FORM UCAPAN & RSVP
  Tampilkan ucapan yang dikirim tamu
===================================================== */

// Data ucapan awal (contoh)
const daftarUcapan = [
  {
    nama  : 'Keluarga Besar Ahmad',
    pesan : 'Semoga menjadi keluarga yang sakinah, mawaddah, wa rahmah. Aamiin 🤲',
    hadir : 'hadir',
  },
  {
    nama  : 'Teman-teman Kuliah',
    pesan : 'Selamat menempuh hidup baru! Bahagia selalu ya bestie 🎉',
    hadir : 'hadir',
  },
];

// Tabel label untuk nilai 'hadir'
const labelHadir = {
  hadir   : '✅ Hadir',
  tidak   : '❌ Tidak Hadir',
  mungkin : '🤔 Belum Pasti',
};

function tampilkanUcapan() {
  const list = document.getElementById('ucapan-list');
  list.innerHTML = ''; // Kosongkan dulu sebelum render ulang

  daftarUcapan.forEach(function(u) {
    // Buat string HTML untuk setiap ucapan
    const itemHTML = `
      <div class="ucapan-item">
        <div class="sender">${u.nama}</div>
        <div class="msg">${u.pesan || '—'}</div>
        ${u.hadir ? `<div class="hadir">${labelHadir[u.hadir] || ''}</div>` : ''}
      </div>
    `;
    list.innerHTML += itemHTML;
  });
}

function kirimUcapan(event) {
  // Cegah halaman refresh (perilaku default form HTML)
  event.preventDefault();

  // Ambil nilai dari input form
  const nama  = document.getElementById('inp-nama').value.trim();
  const pesan = document.getElementById('inp-pesan').value.trim();
  const hadir = document.getElementById('inp-hadir').value;

  // Validasi sederhana
  if (!nama) {
    alert('Nama tidak boleh kosong!');
    return;
  }

  // Tambahkan ucapan baru ke awal array (unshift = masukkan di posisi 0)
  daftarUcapan.unshift({ nama, pesan, hadir });

  // Render ulang seluruh daftar ucapan
  tampilkanUcapan();

  // Kosongkan form
  document.getElementById('inp-nama').value  = '';
  document.getElementById('inp-pesan').value = '';
  document.getElementById('inp-hadir').value = '';

  // Konfirmasi ke pengguna
  alert(`Jazakallah khairan, ${nama}! Ucapanmu telah terkirim 💌`);

  // Scroll halus ke daftar ucapan
  document.getElementById('ucapan-list').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// Tampilkan ucapan awal saat halaman pertama kali dibuka
tampilkanUcapan();