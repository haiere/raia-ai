/* ═══════════════════════════════════════════════════════
   RAIA · services/chatService.js
   Aturan kirim pesan yang tidak butuh DOM: kapan error boleh
   dialihkan ke penyedia cadangan dan konfigurasi cadangan mana
   yang dipakai. Dipisah agar bisa diuji langsung.
   ═══════════════════════════════════════════════════════ */

import { ApiError } from '../js/provider.js';

/* Error sementara saja: timeout, rate limit, server, dan jaringan.
   Error kunci atau validasi tidak dialihkan diam-diam. */
export function isRetryable(err) {
    if (err instanceof TypeError) return true;
    return err instanceof ApiError && (err.status === 408 || err.status === 429 || err.status >= 500);
}

/* Mengembalikan konfigurasi cadangan, atau null bila tidak ada yang layak.
   findCustom: fungsi pencari penyedia kustom berdasarkan kunci. */
export function pickFallback(cfg, fallbackKey, findCustom) {
    if (!fallbackKey || fallbackKey === cfg.provider) return null;
    const c = findCustom(fallbackKey);
    if (!c || !c.apiKey || !c.model || !c.baseUrl) return null;
    return { ...cfg, provider: fallbackKey, model: c.model, apiKey: c.apiKey, baseUrl: c.baseUrl };
}
