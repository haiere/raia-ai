/* ═══════════════════════════════════════════════════════
   RAIA · Reflecting Tomorrow
   js/chat.js: render Markdown dan LaTeX, serta penulisan
   token stream ke bubble jawaban. Tanpa state global.
   ═══════════════════════════════════════════════════════ */

'use strict';

import { t } from './settings.js';

export function escapeHtml(value) {
    return String(value).replace(/[&<>\"']/g, (c) => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
}

export function codeBlockHtml(lang, code) {
    const safeLang = (lang || '').replace(/[^\w+#.-]/g, '').slice(0, 24);
    return (
        '<div class="code-block">' +
        '<div class="code-head">' +
        `<span>${escapeHtml(safeLang || 'text')}</span>` +
        `<button class="code-copy" type="button" data-copy-code>${escapeHtml(t('copyCode'))}</button>` +
        '</div>' +
        `<pre><code class="language-${escapeHtml(safeLang)}">${escapeHtml(code)}</code></pre>` +
        '</div>'
    );
}

export function katexHtml(tex, display) {
    const source = tex.trim();
    if (window.katex && typeof window.katex.renderToString === 'function') {
        try {
            return window.katex.renderToString(source, {
                displayMode: display,
                throwOnError: false,
                strict: 'ignore'
            });
        } catch (_) { /* fall back to raw text below */ }
    }
    return display
        ? `<pre class="math-raw">${escapeHtml(source)}</pre>`
        : `<code>${escapeHtml(source)}</code>`;
}

export function renderMarkdown(source) {
    const raw = String(source).replace(/\r\n?/g, '\n');
    const stash = [];
    const hold = (html) => {
        stash.push(html);
        return `RAIAHOLD${stash.length - 1}END`;
    };

    let text = raw;

    /* 1. Protect code first so its contents are never treated as math or Markdown */
    text = text.replace(/```([^\n`]*)\n([\s\S]*?)\n?```/g, (_, lang, code) => hold(codeBlockHtml(lang.trim(), code)));
    text = text.replace(/`([^`\n]+)`/g, (_, code) => hold(`<code>${escapeHtml(code)}</code>`));

    /* 2. Protect math: display first, then inline */
    text = text.replace(/\$\$([\s\S]+?)\$\$/g, (_, tex) => hold(katexHtml(tex, true)));
    text = text.replace(/\\\[([\s\S]+?)\\\]/g, (_, tex) => hold(katexHtml(tex, true)));
    text = text.replace(/\\\(([\s\S]+?)\\\)/g, (_, tex) => hold(katexHtml(tex, false)));
    text = text.replace(/(^|[^\\\w$])\$(?=\S)([^$\n]*?\S)\$(?![\w$])/g, (_, pre, tex) => pre + hold(katexHtml(tex, false)));

    /* 3. Markdown */
    let html;
    if (window.marked && typeof window.marked.parse === 'function') {
        html = window.marked.parse(text, { gfm: true, breaks: true });
    } else {
        html = `<p>${escapeHtml(text).replace(/\n/g, '<br>')}</p>`;
    }

    /* 4. Restore protected blocks */
    html = html.replace(/<p>\s*RAIAHOLD(\d+)END\s*<\/p>/g, (_, i) => stash[Number(i)]);
    html = html.replace(/RAIAHOLD(\d+)END/g, (_, i) => stash[Number(i)]);

    /* Tables scroll sideways inside their own box, so cells keep their width */
    html = html.replace(/<table>/g, '<div class="table-wrap"><table>').replace(/<\/table>/g, '</table></div>');

    /* 5. Sanitize everything that reaches the DOM */
    if (window.DOMPurify && typeof window.DOMPurify.sanitize === 'function') {
        return window.DOMPurify.sanitize(html);
    }
    return `<p>${escapeHtml(raw).replace(/\n/g, '<br>')}</p>`;
}


/* ═══════════════════════════════════════
   TOKEN STREAM
   Teks dari stream ditambahkan ke message.content, lalu dirender ulang
   paling banyak sekali per frame. Render tidak dibatasi per paragraf.
   ═══════════════════════════════════════ */
/* Mode tampilan teks bertahap. "off" menampilkan langsung seluruh teks. */
export const REVEAL_MODES = ['word', 'paragraph', 'typing'];

/* Batas teks yang boleh tampil berikutnya. Kecepatan naik kalau tertinggal jauh dari stream. */
function nextReveal(text, shown, mode) {
    const backlog = text.length - shown;
    if (mode === 'typing') {
        return Math.min(text.length, shown + 1 + Math.floor(backlog / 50));
    }
    if (mode === 'word') {
        let budget = 1 + Math.floor(backlog / 120);
        let i = shown;
        while (budget > 0 && i < text.length) {
            while (i < text.length && /\s/.test(text[i])) i += 1;
            while (i < text.length && !/\s/.test(text[i])) i += 1;
            budget -= 1;
        }
        return i;
    }
    /* paragraph: tampilkan hanya paragraf yang sudah selesai (berakhir dengan baris kosong) */
    const end = text.indexOf('\n\n', shown);
    return end === -1 ? shown : end + 2;
}

export function createTokenStream(message, { getBody, onBeforeFrame, onFrame, mode = 'off' } = {}) {
    let frame = 0;
    let shown = 0;
    let done = false;
    const reveal = REVEAL_MODES.includes(mode) ? mode : 'off';

    let painted = false;

    const paint = () => {
        frame = 0;
        const body = getBody ? getBody() : null;
        if (!body) return;
        const text = message.content;
        const prev = shown;
        if (reveal === 'off' || done) {
            shown = text.length;
        } else {
            shown = Math.max(shown, nextReveal(text, shown, reveal));
        }
        /* Tidak ada yang baru untuk ditampilkan (mis. menunggu akhir paragraf): jangan render ulang */
        if (painted && shown === prev && !done) return;
        /* Dicatat sebelum DOM berubah, supaya keputusan ikut bawah tidak terpengaruh tinggi konten baru */
        if (onBeforeFrame) onBeforeFrame(body);
        body.innerHTML = renderMarkdown(text.slice(0, shown));
        painted = true;
        if (onFrame) onFrame(body);
        if (shown < text.length && shown !== prev) frame = requestAnimationFrame(paint);
    };

    return {
        push(text) {
            if (text) message.content += text;
            if (!frame) frame = requestAnimationFrame(paint);
        },
        flush() {
            if (frame) cancelAnimationFrame(frame);
            frame = 0;
            done = true;
            paint();
        },
        cancel() {
            if (frame) cancelAnimationFrame(frame);
            frame = 0;
        }
    };
}
