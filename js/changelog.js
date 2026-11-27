/* ═══════════════════════════════════════════════════════
   RAIA · js/changelog.js
   Changelog internal. Urutan: rilis terbaru di atas.
   Setiap rilis punya daftar perubahan per bahasa (id, en).
   Tanpa akses DOM agar aman dipakai Worker maupun frontend.
   ═══════════════════════════════════════════════════════ */

export const CHANGELOG = [
  {
    version: '1.2.8',
    date: '2026-11-28',
    changes: {
      id: [
        'Versi terpusat di js/version.js; hardcode versi di README, package.json, dan index.html disinkronkan.',
        'Bagian Tentang di Settings dengan cek pembaruan lokal dan changelog.',
        'Kunci i18n yang hilang untuk tombol tutup Settings sudah ditambahkan.',
        'Pesan error tidak lagi menampilkan teks mentah dari server atau jaringan.',
        'Auto scroll saat jawaban AI muncul mengikuti bagian bawah secara bertahap sampai selesai, selama pengguna berada di bawah. Gulir manual menghentikannya.',
        'Perbaikan tampilan: judul halaman awal kembali terlihat jelas, dan bagian Tentang sejajar dengan kartu lain.',
        'Refaktor: aturan memori dan penyedia cadangan dipindah ke services/ dan diuji langsung.',
        'Empty state: tagline di atas judul dan judul berwarna aksen.',
        'Onboarding tiga langkah untuk pengguna baru, sekali tampil, bisa ditutup atau langsung ke Pengaturan.',
        'Pintasan keyboard tambahan: Ctrl+, pengaturan, Ctrl+Shift+T ganti tema, Ctrl+/ daftar pintasan.',
        'Tes untuk request per provider (memori chat), validasi konfigurasi, dan detail error di semua jalur.',
        'Perbaikan: teks stream tidak lagi hilang pada mode animasi teks bertahap; tes mode reveal ditambahkan.',
        'Mode developer di Lanjutan: detail teknis error dan tombol salin. Error tak tertangani dicatat dan memunculkan pesan ramah.',
        'Settings: bahasa, animasi, dan saran balasan cepat dikelompokkan di kartu Umum.',
        'Saran balasan cepat setelah jawaban AI: mengisi kotak tulis, bisa dimatikan di Settings.',
        'Edit pesan: pesan pengguna dikirim ulang setelah diedit, balasan AI bisa diedit dan ditandai.',
        'Memori per chat: catatan yang dikirim sebagai konteks, bisa diaktifkan, diedit, dan dihapus di Settings.',
        'Penyedia cadangan (custom) di Settings: otomatis dipakai saat penyedia utama gagal sementara.',
        'Registry provider (providers/registry.js) dan validasi konfigurasi sebelum request dikirim.',
        'Mode animasi di Settings: Mati, Per kata, Per paragraf, Typing, Fade, atau Slide. Mati juga mematikan animasi JS.',
      ],
      en: [
        'Central version in js/version.js; hardcoded versions in README, package.json, and index.html are synced.',
        'About section in Settings with a local update check and changelog.',
        'Added the missing i18n key for the close-settings button.',
        'Error messages no longer show raw text from the server or network.',
        'Auto scroll while an AI reply streams now follows the bottom gradually until it finishes, as long as the user is at the bottom. Manual scrolling stops it.',
        'Visual fix: the empty-state title is clearly visible again, and the About section aligns with other cards.',
        'Refactor: memory and fallback rules moved to services/ and tested directly.',
        'Empty state: tagline above the title and an accent-colored title.',
        'First-run onboarding in three steps, shown once, can be dismissed or opened straight to Settings.',
        'Extra keyboard shortcuts: Ctrl+, settings, Ctrl+Shift+T toggle theme, Ctrl+/ shortcut list.',
        'Tests for per-provider requests (chat memory), config validation, and error details on every path.',
        'Fix: streamed text no longer disappears in the staged text-reveal modes; reveal mode tests added.',
        'Developer mode under Advanced: technical error details and a copy button. Unhandled errors are logged and show a friendly notice.',
        'Settings: language, animation, and quick replies grouped in a General card.',
        'Quick reply suggestions after AI answers: fill the composer, can be turned off in Settings.',
        'Message editing: edited user messages are resent, AI replies can be edited and are marked.',
        'Per-chat memory: notes sent as context, can be enabled, edited, and cleared in Settings.',
        'Fallback provider (custom) in Settings: used automatically when the main provider fails temporarily.',
        'Provider registry (providers/registry.js) and config validation before sending.',
        'Animation mode in Settings: Off, Per word, Per paragraph, Typing, Fade, or Slide. Off also disables JS animations.',
      ],
    },
  },
  {
    version: '1.2.7',
    date: '2026-11-25',
    changes: {
      id: [
        'Satu sumber versi untuk frontend dan Worker.',
        'Test konsistensi versi di tests/version.test.mjs.',
      ],
      en: [
        'One version source for frontend and Worker.',
        'Version consistency test in tests/version.test.mjs.',
      ],
    },
  },
];
