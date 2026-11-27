/* ═══════════════════════════════════════════════════════
   RAIA · providers/registry.js
   Satu tempat untuk metadata provider dan validasi konfigurasi
   sebelum request dikirim. UI hanya memanggil fungsi di sini,
   tidak membaca PROVIDERS secara langsung.
   Cara menambah provider: lihat docs/PROVIDERS.md.
   ═══════════════════════════════════════════════════════ */

import { PROVIDERS, CORS_BLOCKED, usesFreeProxy } from '../js/settings.js';

const MODEL_ID = /^\S{1,120}$/;

/* Kode masalah → kunci pesan i18n yang sudah ada atau baru */
const PROBLEM_KEYS = {
    provider: 'errProviderUnknown',
    model: 'customErrModel',
    key: 'toastNoKey'
};

export function describeProvider(id) {
    const p = PROVIDERS[id];
    if (!p) return null;
    return {
        id,
        label: p.label,
        compat: p.compat,
        baseUrl: p.baseUrl,
        keyUrl: p.keyUrl,
        models: p.models.slice(),
        listable: !p.noList,
        corsBlocked: CORS_BLOCKED.includes(id)
    };
}

export function listProviders() {
    return Object.keys(PROVIDERS).map(describeProvider);
}

/* Mengembalikan null bila konfigurasi siap dikirim, atau { code } berisi masalah pertama. */
export function validateConfig(cfg) {
    if (!cfg || !PROVIDERS[cfg.provider]) return { code: 'provider' };
    if (!cfg.model || !MODEL_ID.test(cfg.model)) return { code: 'model' };
    const needsKey = !usesFreeProxy(cfg.provider, cfg.apiKey);
    if (needsKey && !cfg.apiKey) return { code: 'key' };
    return null;
}

/* Kunci i18n untuk masalah konfigurasi. t = fungsi terjemahan dari UI. */
export function problemMessage(problem, t) {
    return t(PROBLEM_KEYS[problem.code] || 'errGenericBody');
}
