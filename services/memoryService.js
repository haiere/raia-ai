/* ═══════════════════════════════════════════════════════
   RAIA · services/memoryService.js
   Memori per chat: normalisasi data dan teks konteks yang dikirim
   ke model. Tanpa akses DOM.
   ═══════════════════════════════════════════════════════ */

import { MEMORY_LIMIT } from '../js/settings.js';

/* Data memori dari storage atau state → bentuk yang aman dipakai */
export function normalizeMemory(raw) {
    if (!raw || typeof raw !== 'object') return { enabled: true, text: '' };
    return {
        enabled: raw.enabled !== false,
        text: String(raw.text || '').slice(0, MEMORY_LIMIT)
    };
}

/* Teks yang ditambahkan ke system prompt. Kosong bila memori mati atau tidak ada isi. */
export function memoryPromptText(memory) {
    const m = normalizeMemory(memory);
    return m.enabled ? m.text.trim() : '';
}
