<div align="center">

<img src="https://i.postimg.cc/28bKx4xC/raia2.webp" alt="Raia AI logo" width="240" />

# RAIA: Reflecting Tomorrow

[![Architecture diagram of haiere/raia-ai](https://gitdiagram.com/haiere/raia-ai/diagram.png)](https://gitdiagram.com/haiere/raia-ai?utm_source=readme&utm_medium=picture)

<a href="https://hajir.is-a.dev/raia-ai/">
  <img src="https://readme-typing-svg.demolab.com?font=DM+Sans&weight=600&size=22&pause=1000&color=3B82F6&center=true&vCenter=true&width=600&lines=A+multi-provider+AI+chat+client;Bring+your+own+API+key;Running+entirely+in+your+browser;Built-in+Gemini,+no+tracking,+no+telemetry" alt="Typing SVG" />
</a>

<br />

<a href="https://hajir.is-a.dev/raia-ai/">
  <img src="https://img.shields.io/badge/Live_Demo-hajir.is--a.dev%2Fraia--ai-3B82F6?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Live Demo" />
</a>
<a href="https://buymeacoffee.com/hajirstudio">
  <img src="https://img.shields.io/badge/Support_the_Project-FFDD00?style=for-the-badge&logo=buymeacoffee&logoColor=black" alt="Buy Me a Coffee" />
</a>

<br />

<img src="https://img.shields.io/badge/Version-v1.2.8-3B82F6?style=flat-square" alt="Version v1.2.8" />
<img src="https://img.shields.io/badge/License-MIT-blue?style=flat-square" alt="MIT License" />
<img src="https://img.shields.io/badge/PRs-Welcome-brightgreen?style=flat-square" alt="PRs Welcome" />

<br />

<img src="https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white" alt="HTML5" />
<img src="https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white" alt="CSS3" />
<img src="https://img.shields.io/badge/JavaScript-Vanilla-F7DF1E?style=flat-square&logo=javascript&logoColor=black" alt="Vanilla JavaScript" />
<img src="https://img.shields.io/badge/GSAP-3.12.5-88CE02?style=flat-square&logo=greensock&logoColor=white" alt="GSAP 3.12.5" />
<img src="https://img.shields.io/badge/No_Build_Step-4B0082?style=flat-square" alt="No build step" />

<br />

<img src="https://img.shields.io/badge/Privacy-No_Tracking-success?style=flat-square" alt="No tracking" />
<img src="https://img.shields.io/badge/Storage-Local_Browser-7FD8CB?style=flat-square" alt="Local storage" />
<img src="https://img.shields.io/badge/i18n-ID_%26_EN-9B59B6?style=flat-square" alt="Bahasa Indonesia and English" />
<img src="https://img.shields.io/badge/Math-KaTeX-008080?style=flat-square" alt="KaTeX math rendering" />

</div>

---

## Table of Contents

- [Overview](#overview)
- [What's New in v1.2.8](#whats-new-in-v128)
- [What's New in v1.2.6](#whats-new-in-v126)
- [What's New in v1.2.4](#whats-new-in-v124)
- [What's New in v1.2.3](#whats-new-in-v123)
- [What's New in v1.2.2](#whats-new-in-v122)
- [Features](#features)
- [Requirements](#requirements)
- [Installation](#installation)
- [Usage](#usage)
- [Configuration](#configuration)
- [Keyboard Shortcuts](#keyboard-shortcuts)
- [Privacy and Security](#privacy-and-security)
- [Accessibility](#accessibility)
- [Troubleshooting](#troubleshooting)
- [Roadmap](#roadmap)
- [Contributing](#contributing)
- [Development Setup](#development-setup)
- [Tech Stack](#tech-stack)
- [Deployment](#deployment)
- [Changelog](#changelog)
- [License](#license)
- [Author and Support](#author-and-support)

---

## Overview

RAIA is a client-side AI chat interface that connects to several large language model providers from one place.

<table>
<tr>
<td width="50%" valign="top">

### Supported Providers

- OpenRouter
- OpenAI
- Perplexity
- Claude (Anthropic)
- Gemini (Google)
- Mistral

</td>
<td width="50%" valign="top">

### What It Gives You

- One chat experience for several providers
- Local chat history
- Model selection, or any custom model ID
- Adjustable temperature and answer length
- Markdown and LaTeX math rendering
- Interface in Bahasa Indonesia and English
- Dark and light themes
- Layout for phones and desktops

</td>
</tr>
</table>

> [!IMPORTANT]
> With your own API key, requests go **directly from your browser** to the provider. The optional built-in Gemini option sends its requests through a small proxy on Cloudflare Workers, which holds the API keys on the server. If the built-in Gemini quota or key fails, the proxy can send the same request to OpenRouter (see [Privacy and Security](#privacy-and-security)). The proxy does not store conversations. Your own API keys stay on your device.

---

## What's New in v1.2.8

Version 1.2.8 is a large update to the chat experience, settings, and internal structure. The version number is kept in one place, `js/version.js`.

| Area | Change |
|---|---|
| **Settings** | A **General** card holds language, animation, and quick replies. A **Developer mode** toggle sits under **Advanced**. An **About** section shows the version, build date, changelog, and a local update check. |
| **Per-chat memory** | Each chat can have its own notes (up to 2000 characters). Notes are sent as context with every message in that chat. They can be turned off, edited, or cleared. |
| **Editing** | Edit your own messages or an AI reply. Editing your message removes the replies after it and sends the message again. Edited messages are marked. |
| **Animation** | Choose Off, Per word, Per paragraph, Typing, Fade, or Slide. Off also turns off the JavaScript animations. Reduced motion in your system settings is always respected. |
| **Quick replies** | After each AI reply, seven suggestions appear: simpler, shorter, more detailed, more formal, more casual, translate, and continue. They fill the message box; they do not send by themselves. |
| **Fallback provider** | Pick one of your saved custom providers as a backup. If the main provider fails with a temporary error (timeout, rate limit, server error, or network error), the request is sent to the backup. |
| **Provider checks** | The app checks the model ID and the API key before sending. A clear message appears when something is missing. |
| **Scroll** | The view follows a reply gradually while it streams, and stops as soon as you scroll yourself. The position of each chat is remembered when you switch chats during the same session. |
| **Onboarding** | A three-step guide appears once for new users. |
| **Shortcuts** | `Ctrl+,` opens Settings, `Ctrl+Shift+T` switches the theme, and `Ctrl+/` lists all shortcuts. |
| **Errors** | Error messages no longer show raw server text. Developer mode shows the technical details with a copy button. Unexpected errors are logged and show one friendly notice. |
| **Language** | Interface text is translated in both Indonesian and English. Changelog entries are bilingual. |
| **Structure** | Memory and fallback rules live in `services/`. Provider metadata lives in `providers/registry.js`. See `docs/ARCHITECTURE.md`. |

### Known limitations in v1.2.8

- The fallback provider works only for requests with your own key. The built-in Gemini option already has its own backup on the server.
- Built-in providers share one API key, so they cannot be used as a fallback. Use a custom provider with its own key.
- Memory is not summarized automatically, and there is no memory indicator in the header yet.
- Quick replies are fixed. You cannot yet add, remove, or reorder them.
- Rich media (Mermaid diagrams, image preview), custom user name, and personas are not included yet.
- Settings is grouped only partly. The Chat, Memory, Privacy, and Data sections are not separate yet.
- The new interface features were checked with unit tests, not yet in a real browser on phones and desktops.

<details>
<summary><strong>Earlier updates (v1.2.2 to v1.2.6)</strong></summary>

## What's New in v1.2.6

| Area | Change |
|---|---|
| **Routing** | Clean URLs with the History API: `/chat` and `/setting`, instead of `#/chat` and `#/setting`. Old hash links are converted automatically. The settings panel has a **Back to Chat** button at the bottom. |
| **Streaming** | Replies from the built-in Gemini proxy appear token by token. The Worker streams Gemini and OpenRouter responses to the browser. A reply that stops midway keeps the text that has already arrived. |
| **Mobile** | When the keyboard is open, the model button is hidden and the character count is shown. On desktop both stay visible. |
| **Sliders** | Creativity and maximum answer length use drag-only sliders with a progress fill. A number field next to each slider accepts exact values. |
| **Security** | `ALLOWED_ORIGINS` moved to Worker configuration. The OpenRouter fallback can be turned off per request. Optional Cloudflare Turnstile check. |
| **Code** | `script.js` is split into ES modules under `js/`: `settings.js`, `provider.js`, `chat.js`, `ui.js`, and `router.js`. |
| **Tests** | Unit tests for the Worker and the client modules, plus integrity checks for element IDs and translation keys. Runs on every push through GitHub Actions. |
| **Accessibility** | Focus is trapped in the settings panel, the history drawer, and the model sheet. Replies are announced to screen readers when they finish. |

## What's New in v1.2.4

This release makes the provider layer more flexible, moves routes to real paths, and adds a fallback for the built-in Gemini option.

| Change | Details |
|---|---|
| **Provider adapters** | Each provider has its own request format, response parser, and model list. Models are never mixed between providers. **Muat model** (Load models) fetches the list from the provider's own API and shows only chat models. |
| **Custom API** | Add as many custom providers as you need. Each one has a name, an API type (OpenAI-compatible, Gemini-compatible, or Anthropic-compatible), an endpoint, a model ID, and an API key. The key is hidden after saving. Custom providers can be used, edited, and deleted. |
| **Model picker** | Models are chosen from a visible dropdown, not from the keyboard suggestions. The active provider and model are shown below the message field. |
| **Settings panel** | The settings button in the header opens a panel over the chat. Pressing it again closes the panel. The Chat button was removed from the header. |
| **One-tap navigation** | The Chat and Settings buttons open their page at once. The extra Chat button at the bottom of settings is removed. |
| **Sliders** | Creativity and maximum answer length are drag sliders, with min and max values shown and a larger touch area. |
| **Gemini fallback** | If the built-in Gemini request fails with a quota or authentication error, the proxy retries with OpenRouter using the same model where available. The reply shows which provider answered. |
| **Free quota note** | Under the message field: "N free messages left today", or "Today's free quota is used up". The note is hidden when the proxy does not send quota headers. |
| **Clear errors** | Quota errors show a **Use your own API key** button that opens settings. Rate-limit, authentication, model, network, and server errors each have their own message. |
| **Proxy rate limiting** | The Worker adds a Cloudflare Rate Limiting layer in front of the daily per-IP quota. |

> [!NOTE]
> Streaming responses are planned, not included in this release.

---

## What's New in v1.2.3

This release adds a built-in Gemini option, updates the logo, and tidies the mobile layout.

| Change | Details |
|---|---|
| **Built-in Gemini** | Gemini 2.5 Flash-Lite is the default provider. It works without your own key through a small proxy, with a free daily quota per IP address. |
| **Logo** | The header shows the RAIA wordmark. |
| **Mobile keyboard hint** | The "Enter to send, Shift+Enter for a new line" hint is hidden on phones. It still shows on desktop. |
| **Version display** | The version badge was removed from the header. |

---

## What's New in v1.2.2

This release fixes the header layout on phones, moves settings to its own page, and adds motion.

| Change | Details |
|---|---|
| **Send button** | The send button is a round button beside a pill-shaped message field. It never uses the native `disabled` attribute, so it always responds. An empty message shows a short notice. While a reply is loading, the same button stops the response. |
| **Settings page** | Settings moved from a collapsible panel to its own page, with separate cards for provider, API key, and generation parameters. |
| **Missing API key** | A friendly notice in the chat explains what to do and links to the settings page. The typed message is kept. |
| **Code and math** | Fenced code blocks show their language and a copy button. Inline and display math render with KaTeX, so formulas such as `$^{235}\text{U}$` no longer appear as raw text. |
| **Motion (GSAP)** | Entrance animations for the welcome screen, new messages, the settings page, the history list, and notices. Only `transform` and `opacity` are animated. Motion is skipped when reduced motion is requested. |
| **Mobile header** | On phones the brand shrinks to fit, and the header keeps 44 px touch targets. The Chat link is reached through the logo, and support moved to the settings page. |
| **Stop and retry** | A running reply can be stopped. Failed replies show a retry button. |
| **History** | Up to 30 chats are kept. Each chat can be opened or deleted, and all history can be cleared with confirmation. |

<details>
<summary><strong>Previous releases (v1.2.1, v1.2.0, v1.1.1)</strong></summary>

<br />

### v1.2.1

| Change | Details |
|---|---|
| **Send button fix** | The send button used a `data-disabled` attribute so it always received clicks. Empty input showed a friendly toast. |
| **Double-submit prevention** | A per-request ID and a loading flag stopped duplicate submissions. |
| **Full Markdown rendering** | Migrated to `marked.js` with GitHub-Flavored Markdown. |
| **LaTeX math via KaTeX** | Inline and block math rendering. |
| **XSS sanitization** | Assistant output is sanitized with DOMPurify. |
| **Code block copy buttons** | Every fenced code block gets a copy button. |
| **Retry button for errors** | Failed requests can be retried. |
| **Responsive layout** | Layout uses `100dvh` with internal scroll. |
| **Mobile keyboard fix** | `interactive-widget=resizes-content` keeps the input visible when the keyboard opens. |

### v1.2.0

- Bilingual interface (Bahasa Indonesia and English) through `i18n.js`.
- Built-in system prompt for the assistant.
- Two-minute request timeout.
- Online and offline status with localized notices.
- Confirmation before deleting a chat.

### v1.1.1

- Support link in the header.
- Open Graph, Twitter Card, and JSON-LD metadata.
- Version badge and feature pills.
- Accessibility labels and focus states.

</details>

</details>

---

## Features

<table>
<tr>
<td width="50%" valign="top">

### Providers and Models

- **Multi-provider support:** OpenRouter, OpenAI, Perplexity, Claude, Gemini, and Mistral.
- **Model selection:** provider-specific model lists, or a custom model ID.
- **Generation parameters:** temperature (0.0 to 2.0) and maximum answer length (256 to 8192 tokens).
- **Connection test:** checks the key and model with a short request.
- **Fallback provider:** a saved custom provider used automatically when the main one fails temporarily.

</td>
<td width="50%" valign="top">

### Chat Experience

- **Local chat history:** up to 30 saved chats in `localStorage`.
- **Markdown rendering:** headings, lists, tables, blockquotes, inline code, and code blocks with copy buttons.
- **LaTeX math rendering:** inline and display formulas via KaTeX.
- **Copy and retry:** each assistant reply can be copied. The last reply can be retried.
- **Stop generation:** a running reply can be stopped at any time.
- **Suggestion chips:** quick-start prompts for common tasks.
- **Quick replies:** simpler, shorter, more detailed, formal, casual, translate, and continue, after each reply.
- **Edit messages:** edit your message and resend it, or edit an AI reply in place.
- **Per-chat memory:** notes that travel with one chat only.
- **Animation modes:** Off, Per word, Per paragraph, Typing, Fade, or Slide.

</td>
</tr>
<tr>
<td colspan="2" valign="top">

### Interface and Privacy

- **Bilingual UI:** switch between Bahasa Indonesia and English. The choice is remembered.
- **Dark and light theme:** toggled from the header. Dark is the default.
- **Motion:** GSAP animations for key moments, disabled when reduced motion is requested.
- **Online and offline status:** notices reflect the browser's network state.
- **Keyboard shortcuts:** send, new line, focus, new chat, history, settings, theme, and a shortcut list.
- **Onboarding:** a three-step guide for new users, shown once.
- **Developer mode:** technical error details and a copy button, under Advanced.
- **No tracking, no telemetry:** the application does not collect usage data.
- **Optional support link:** a Buy Me a Coffee link in the header and on the settings page.

</td>
</tr>
</table>

---

## Requirements

| Requirement | Details |
|---|---|
| **Browser** | A modern browser with JavaScript enabled, such as Chrome, Firefox, Edge, or Safari. |
| **API key** | An API key for any supported provider. Gemini also works without one, within the free daily quota. |
| **Installation** | No installation. The app is a static site made of four files (`index.html`, `style.css`, `script.js`, `i18n.js`). The optional built-in Gemini option also needs the Worker in `worker.js`. |

---

## Installation

RAIA is a static web app with no build step.

### Use the hosted version

**[hajir.is-a.dev/raia-ai](https://hajir.is-a.dev/raia-ai/)**

### Run locally

Download the source files into one folder and serve it with any static server:

```bash
npx serve . -l 8080
```

An internet connection is needed for the vendor libraries (marked.js, DOMPurify, KaTeX, GSAP, and Google Fonts), which load from CDN. The built-in Gemini option only works from an origin listed in the Worker's `ALLOWED_ORIGINS`. For local tests, use your own key, or add `http://localhost:8080` to that list.

### Self-host

Place the files on any static web server. Styles, icons, and application logic are included in the project. The vendor libraries load from jsDelivr and Google Fonts.


---

## Usage

| Step | Action |
|:-:|---|
| 1 | **Open settings.** Select the **Pengaturan** (Settings) button with the gear icon in the header. The panel opens over the chat. |
| 2 | **Pick a language.** Bahasa Indonesia or English. The app detects the browser language on the first visit. |
| 3 | **Select a provider.** OpenRouter, OpenAI, Perplexity, Claude, Gemini, or Mistral. |
| 4 | **Enter your API key.** Paste it into the API key field. Choose whether to remember it in this browser. |
| 5 | **Select a model.** Choose from the list. Select **Muat model** to load the provider's full list, or type a custom model ID. |
| 6 | **Save and test.** Select **Simpan** (Save). The status shows **Terhubung** (Connected). Select **Tes koneksi** (Test connection) to check the setup. |
| 7 | **Start chatting.** Select the settings button again to return to the chat, type a message, and press `Enter`. |
| 8 | **Open history.** Select the history icon or press `Ctrl+H` to open, load, or delete a chat. |

If no API key is saved for a provider other than Gemini, the chat page shows a notice with a link to settings. The typed message stays in the box. With Gemini selected, you can chat without a key until the free daily quota runs out.

### Routes

| Path | Shows |
|---|---|
| `/chat` | The chat view. This is the default. |
| `/setting` | The settings panel, opened over the chat. Closing it returns to `/chat`. |

Older links with a hash (`#/chat`, `#/setting`) are converted to these paths automatically.

### Screens

| Screen | Opened by |
|---|---|
| Chat | The app opens here. Closes the settings panel. |
| Settings panel | The settings button in the header. Language, provider, model, custom APIs, API key, and generation settings. |

### Built-in Gemini (Free Quota)

Gemini (Google) is the default provider. It uses the app owner's API keys through the proxy, so you can try it without your own key. Each IP address gets 10 requests per day, and the message field shows how many are left. When the limit is reached, the chat shows a **Use your own API key** button that opens settings.

If the Gemini request fails because of its quota or key, the proxy can retry with OpenRouter using the same model where available. Each reply shows its provider, for example `Provider: Gemini`, or `Provider: OpenRouter — Backup` when the backup answered. The other providers always require your own key.

### Supported Providers and Example Models

| Provider | Models (examples) |
|---|---|
| OpenRouter | `anthropic/claude-sonnet-5`, `openai/gpt-5.6`, `google/gemini-3.5-flash`, `meta-llama/llama-4-maverick`, `mistralai/mistral-large-3`, `deepseek/deepseek-v4` |
| OpenAI | `gpt-5.6`, `gpt-5.6-terra`, `gpt-5.6-luna`, `gpt-4o`, `gpt-4o-mini` |
| Perplexity | `sonar`, `sonar-pro`, `sonar-reasoning-pro`, `sonar-deep-research` |
| Claude (Anthropic) | `claude-sonnet-5`, `claude-opus-4-8`, `claude-haiku-4-5-20251001`, `claude-fable-5` |
| Gemini (Google) | `gemini-2.5-flash-lite` (built-in default), `gemini-3.5-flash`, `gemini-3.1-pro-preview`, `gemini-3.1-flash-lite`, `gemini-2.5-flash` |
| Mistral | `mistral-large-latest`, `mistral-small-latest`, `magistral-medium-latest`, `codestral-latest` |

> [!TIP]
> Custom model IDs are supported. Type the ID into the model field.

### Custom APIs

Under **Custom API** in settings, add any provider that speaks one of these formats:

| API type | Format |
|---|---|
| OpenAI-compatible | `POST {endpoint}/chat/completions` |
| Gemini-compatible | `POST {endpoint}/models/{model}:generateContent` |
| Anthropic-compatible | `POST {endpoint}/messages` |

Each custom API needs a provider name, an endpoint (`https`, or `http` for `localhost` only), a model ID, and an API key. Custom APIs connect **directly from the browser**, so the endpoint must allow browser requests (CORS). They do not use the CORS proxy setting. After saving, a custom API appears in the provider list with the suffix `(Custom)`. Keys are not shown again after saving; leave the key field empty to keep the saved key when editing.

---

## Configuration

### Settings Panel

| Setting | Description |
|---|---|
| **Language** | Bahasa Indonesia or English. |
| **Provider** | The AI provider to use. |
| **Model** | A dropdown of the provider's models, with **Muat model** to load the full list from the provider. A field below takes a custom model ID. |
| **API key** | Password field with a show and hide toggle, and an option to remember the key. |
| **Custom base URL** | Overrides the default endpoint. Found under Advanced. |
| **CORS proxy URL** | Used for providers that block direct browser requests: OpenAI, Perplexity, and Mistral. Found under Advanced. |
| **Creativity (temperature)** | Drag slider from `0.0` to `2.0`, step `0.1`, with min and max shown. Default `0.7`. Claude accepts up to `1.0`, and Mistral up to `1.5`. |
| **Maximum answer length** | Drag slider from `256` to `8192`, step `128`, with min and max shown. Default `1024`. |
| **Custom API** | Add, edit, use, and delete custom providers. |
| **Reset all** | Restores the default settings and removes the saved API key. Custom APIs and chat history are kept. |

### Advanced Options

<table>
<tr>
<td width="50%" valign="top">

**Custom base URL**

Enter a custom endpoint for a gateway, a self-hosted model, or a local service.

</td>
<td width="50%" valign="top">

**CORS proxy URL**

Enter a proxy for providers that block direct browser calls. The proxy receives the request and the target address in the `X-Target-Url` header.

</td>
</tr>
</table>

> [!IMPORTANT]
> **Why a proxy?** Browsers enforce the same-origin policy through CORS. OpenRouter, Claude, and Gemini accept direct browser requests. OpenAI, Perplexity, and Mistral do not. A small proxy, such as a Cloudflare Worker, can relay those requests.

---

## Keyboard Shortcuts

| Shortcut | Action |
|---|---|
| `Enter` | Send the message |
| `Shift + Enter` | New line in the message |
| `Ctrl + K` | Focus the message field and open chat |
| `Ctrl + N` | Start a new chat |
| `Ctrl + H` | Open the history drawer |
| `Ctrl + ,` | Open settings |
| `Ctrl + Shift + T` | Switch between light and dark theme |
| `Ctrl + /` | Show the list of shortcuts |
| `Ctrl + Enter` | Save an edit (while editing a message) |
| `Escape` | Close the open panel (history, settings, model list), or cancel an edit |

On a Mac, use `Cmd` in place of `Ctrl`.

---

## Privacy and Security

RAIA keeps your data on your device, except for the built-in Gemini option described below.

- The API key is stored in `localStorage` when you choose to remember it. Otherwise it is kept in `sessionStorage` and cleared when the browser session ends.
- Chat history and per-chat memory are stored in `localStorage` and are never sent to a third party. Memory is sent only to the provider you are chatting with, as part of the request.
- No analytics, tracking, or telemetry is collected.
- The app uses no cookies and no external services besides the provider APIs, the optional proxy, and the vendor libraries from CDN.
- Requests go **directly from your browser** to the provider you select, when you use your own key.
- The built-in Gemini option sends requests through the proxy. The proxy checks each request, adds the API keys on the server, and forwards it. It stores only a daily request counter per IP address. It does not store chats.
- **Fallback to OpenRouter:** if the built-in Gemini request fails because of its quota or key, the same conversation is sent to OpenRouter using the app owner's OpenRouter key. The prompt is then handled by OpenRouter and the model it routes to. The reply shows `Provider: OpenRouter — Backup` so you know who answered.
- Custom APIs send requests directly from your browser to the endpoint you enter.
- **Fallback provider:** if you choose a custom provider as backup, a failed request is sent to that provider with its own key. Only temporary errors trigger it.
- Assistant output is sanitized with DOMPurify before it is added to the page. Links in replies open in a new tab with `noopener noreferrer`.

---

## Accessibility

| Area | Implementation |
|---|---|
| **Labels** | Interactive controls have descriptive labels, translated with the active language. |
| **Keyboard** | Focus outlines are visible on all controls. `Escape` closes the history drawer. |
| **Motion** | GSAP animations and CSS transitions are skipped when `prefers-reduced-motion` is set. |
| **Contrast** | Text and controls use the dark and light theme tokens. Higher contrast is applied when `prefers-contrast: more` is set. |
| **Live regions** | The message list uses `role="log"` and `aria-live="polite"`. Notices use `role="status"`. |
| **Screen readers** | The typing indicator includes a text label. Visually hidden labels are used where a visible label is not needed. |
| **Landmarks** | `header`, `main`, and `aside` elements, with a skip link to the content. |

---

## Troubleshooting

| Problem | Solution |
|---|---|
| **Send button looks dimmed** | The button is dimmed while the message field is empty. It still responds. Select it to see a notice. |
| **Notice says no API key** | Open settings, enter your key, and select **Simpan** (Save). |
| **Connection fails** | Check the API key and confirm the model is available for your account. |
| **CORS error (OpenAI, Perplexity, Mistral)** | Set a **CORS proxy URL** under Advanced settings, or use OpenRouter. |
| **Model not found** | Check the model ID spelling and that the provider supports it. |
| **Rate limit error (429)** | You have reached the provider's limit. Wait and try again. |
| **Invalid key (401 or 403)** | Check the key for extra spaces, and confirm it can access the selected model. |
| **Request takes too long** | Requests stop after two minutes. Check the connection or proxy, then try again. |
| **Math does not render** | Check that `cdn.jsdelivr.net` is reachable. If KaTeX cannot load, the formula appears as plain text. |
| **Animations are missing** | GSAP loads from jsDelivr. If it is blocked, the page still works without motion. |
| **History is not saved** | Check that the browser allows `localStorage`, and that you are not in private mode. |
| **Language resets** | Private mode can block `localStorage`. In normal mode, the language is remembered. |
| **Free quota note is missing** | The proxy is not deployed yet, or it does not send the `X-RateLimit-*` headers. Built-in Gemini sends these headers. |
| **Model list does not load** | The provider may not offer a list endpoint (Perplexity has none), the key may be invalid, or the provider blocks browser requests. Use a CORS proxy, or type the model ID. |
| **Custom API fails** | Check the endpoint, the API type, and the model ID. The endpoint must allow browser requests (CORS). |
| **Free Gemini quota reached** | The built-in daily limit is used up. Select **Use your own API key** in the chat, or try again tomorrow. |
| **CORS error with built-in Gemini** | The site's origin is missing from the proxy's `ALLOWED_ORIGINS`. Add it in `proxy/worker.js`, then deploy the Worker again. |

---

## Roadmap

Possible future improvements:

<table>
<tr>
<td width="50%" valign="top">

- Token streaming for providers that use your own key
- Automatic summary for long chats
- Export and import of chat history (JSON, Markdown)
- Syntax highlighting for code blocks
- Rich media: Mermaid diagrams and image preview

</td>
<td width="50%" valign="top">

- Customizable quick replies
- Chat personas and a personal name for greetings
- Settings split into Chat, Memory, Privacy, and Data sections
- Browser end-to-end tests for the main flows
- More provider integrations
- A virtualized message list for very long chats

</td>
</tr>
</table>

---

## Contributing

Contributions are welcome. Useful areas include:

- Support for more AI providers.
- Syntax highlighting in code blocks.
- New translations in `i18n.js`.
- Performance and accessibility improvements.
- Documentation.

Fork the repository and open a pull request with a clear description of the change.

---

## Development Setup

The application has five source files, plus an optional Worker.

```text
.
├── index.html   Markup, SVG icon sprite, routes, and vendor script tags
├── style.css    Design tokens, layout, themes, and responsive rules
├── i18n.js      Translations for Bahasa Indonesia (id) and English (en)
├── script.js    Routing, provider adapters, custom APIs, chat state, quota, and Markdown and KaTeX
├── worker.js    Optional Cloudflare Worker for built-in Gemini (deployed separately)
├── wrangler.jsonc  Wrangler configuration for the Worker
└── README.md
```

### Local development

1. Edit the files directly.
2. Serve the folder (see Local hosting), and test in a browser.
3. No build tools are needed.

> [!WARNING]
> **Load order matters.** `marked`, `DOMPurify`, and `katex` must load before `script.js`. `gsap` must also load before `script.js`. `i18n.js` must load before `script.js`. `index.html` already includes the scripts in this order.

### Local hosting

<table>
<tr>
<td width="50%" valign="top">

Python

```bash
python -m http.server 8080
```

</td>
<td width="50%" valign="top">

Node.js

```bash
npx serve
```

</td>
</tr>
</table>

Then open `http://localhost:8080` in your browser.

---

## Tests

The test suite uses Node's built-in test runner and needs no install step.

```bash
npm test
```

Run the tests after every change to `js/`, `providers/`, `services/`, or `raia-proxy/`.

| File | Covers |
|---|---|
| `tests/worker.test.mjs` | Request validation, body building, reply parsing, error classification, origin checks, quota, fallback, and Turnstile in `raia-proxy/worker.js`. |
| `tests/client.test.mjs` | Provider request shapes, the streaming client, settings persistence, slider helpers, and the token stream. |
| `tests/integrity.test.mjs` | Every element ID used in JavaScript exists in `index.html`. Every translation key used with `t()` or `data-i18n` exists in both Indonesian and English. |
| `tests/version.test.mjs` | The version in `js/version.js` matches `package.json`, the README badge, and the structured data. No version number is hardcoded in runtime code. |
| `tests/request.test.mjs` | Chat memory reaches every provider format. Config checks reject missing or invalid values. Every error carries a technical detail. |
| `tests/reveal.test.mjs` | Per-word, per-paragraph, and typing reveal modes never lose text, and unfinished paragraphs stay hidden. |
| `tests/services.test.mjs` | Memory normalization and prompt text, retryable error rules, and fallback provider selection. |

GitHub Actions runs `npm test` on every push and pull request (`.github/workflows/test.yml`).

## System Prompt Rules

The system prompt is sent with every request, so a change affects every answer. Treat it like code:

- Edit it in one place only: `SYSTEM_PROMPT` in `js/settings.js`.
- Change it in its own pull request, with a short note on why. Reviewers should check it against the tone rules in this section.
- Keep it in English, and keep the instruction to reply in the user's language.
- Keep it short. The built-in proxy cuts the system instruction at 4,000 characters, so a longer prompt loses its end without warning there. Other providers receive the full text.
- Do not put user data, keys, or dates in the prompt. It is shared by all users and by every provider.
- Test the change by hand with at least one Indonesian and one English question, and check the answer length for a short question.

## Tech Stack

| Layer | Used |
|---|---|
| Logic | Vanilla JavaScript, no framework |
| Navigation | The settings panel toggles over the chat. No router. |
| Styling | CSS custom properties with dark and light theme tokens |
| Icons | Inline SVG sprite with stroke icons |
| Motion | GSAP 3.12.5 from jsDelivr |
| Markdown | marked 12.0.0 from jsDelivr |
| Sanitization | DOMPurify 3.0.8 from jsDelivr |
| Math | KaTeX 0.16.9 from jsDelivr |
| i18n | `i18n.js`, with no dependencies (id and en) |
| Storage | `localStorage` for settings, language, theme, API key, and history. `sessionStorage` when the key is not remembered. |
| Backend (optional) | Cloudflare Worker with KV for the daily quota, and Cloudflare Rate Limiting. The Gemini and OpenRouter keys are stored as secrets. |
| Typography | Google Fonts: Syne (headings), DM Sans (body), JetBrains Mono (code) |

---

## Deployment

RAIA has two parts, and they are deployed to different places.

| Part | Files | Where |
|---|---|---|
| Frontend | `index.html`, `style.css`, `script.js`, `i18n.js`, `js/`, `404.html`, and this README | Any static host, such as GitHub Pages |
| Gemini proxy (optional) | `worker.js` and `wrangler.jsonc` | Cloudflare Workers, not GitHub Pages |

**1. Deploy the Worker**

```bash
npx wrangler secret put GEMINI_API_KEY
npx wrangler secret put OPENROUTER_API_KEY
npx wrangler deploy
```

The Worker needs:
- A KV namespace bound as `RAIA_QUOTA`.
- A Rate Limiting binding named `RATE_LIMITER`, declared in `wrangler.jsonc` under `ratelimits`.
- The site's origin in `ALLOWED_ORIGINS`, set under `vars` in `wrangler.jsonc`. For local development, put `ALLOWED_ORIGINS` (with your `localhost` origin) in `.dev.vars` instead.
- Optional: a Turnstile secret, `TURNSTILE_SECRET`. When it is set, every request must send a valid `X-Turnstile-Token` header.

The Worker's URL must match `BUILTIN_PROXY_URL` in `script.js`.

**2. Deploy the frontend**

Push `index.html`, `style.css`, `script.js`, `i18n.js`, the `js/` folder, and `404.html` to the published branch. Then check three things: the settings button opens `/setting`, **Back to Chat** returns to `/chat`, and opening `/setting` directly loads the settings panel.

`404.html` is needed on GitHub Pages. Without it, a direct visit to `/chat` or `/setting` shows a 404 page. Set `pathSegmentsToKeep` in that file to `1` for a project site (`/raia-ai/`) and to `0` for a site on the root domain. If you move to a host with a rewrite rule for single-page apps, you can remove the file.

GitHub Pages only serves static files, so it cannot run `worker.js` or keep an API key.

### Deployment Status

| Component | Version | Status | Notes |
|---|---|---|---|
| Frontend (`index.html`, `script.js`, `js/`, `providers/`, `services/`, `style.css`, `i18n.js`) | 1.2.8 | Ready | Needs `404.html` on GitHub Pages for `/chat` and `/setting`. |
| Gemini proxy (`raia-proxy/worker.js`) | 1.2.8 | Ready to deploy | Redeploy after changing `ALLOWED_ORIGINS` or secrets. |
| Built-in model | `gemini-2.5-flash-lite` | Active | Fallback to OpenRouter uses `google/gemini-2.5-flash-lite`. |
| Free quota | 10 requests per IP per day | Active | Burst limit: 10 requests per 60 seconds through Cloudflare Rate Limiting. |
| Gemini quota guard | Budget limit in Google Cloud Console | Manual | Set in the console. It is not part of the code. |
| Cloudflare Turnstile | Optional | Not enabled | Enable it by setting `TURNSTILE_SECRET` and sending the token from the frontend. |

---

## Changelog

### v1.2.8 (November 28, 2026)

- Central version and build in `js/version.js`. Version references in README, `package.json`, and `index.html` are synced.
- Settings: General card, Developer mode, About section with a local update check and changelog.
- Per-chat memory with on/off, edit, and clear.
- Message editing for user and AI messages, with an "edited" mark.
- Animation modes: Off, Per word, Per paragraph, Typing, Fade, and Slide.
- Quick replies after each AI reply.
- Fallback to a custom provider on temporary errors.
- Provider configuration checks before sending. `providers/registry.js` and `docs/PROVIDERS.md`.
- Error messages are translated and no longer show raw server text. Developer mode shows details.
- Global error handler with an in-memory log (`window.RAIA.log`).
- Auto scroll follows streaming replies gradually. Scroll position per chat is restored within a session.
- Onboarding for new users, extra shortcuts, and a tagline on the empty state.
- Interface and changelog text in Indonesian and English. Missing translation keys added.
- Memory and fallback rules moved to `services/`. Tests: 66 passing.

### v1.2.7 (November 25, 2026)

- One version source for the frontend and the Worker, with a test that guards it.

### v1.2.6 (November 20, 2026)

- Clean routes `/chat` and `/setting` with the History API. Added `404.html` as a fallback for GitHub Pages and a **Back to Chat** button in settings.
- Token streaming for the built-in Gemini proxy, with an idle timeout instead of a fixed total timeout.
- Drag-only sliders with progress fill and exact-value inputs.
- Hidden model button and visible character count while the mobile keyboard is open.
- Split `script.js` into `js/settings.js`, `js/provider.js`, `js/chat.js`, `js/ui.js`, and `js/router.js`.
- Worker: `ALLOWED_ORIGINS` moved to `wrangler.jsonc`, optional Turnstile, per-request fallback switch (`X-Raia-Fallback: off`), and streaming.
- Focus trap for settings, drawer, and model sheet.
- Removed the unused `.version-badge` styles.
- Added unit and integrity tests with GitHub Actions.

### v1.2.5 (November 17, 2026)

- Replaced the model dropdown in settings with a bottom sheet, opened from the model button next to the message field.
- Sliders change only while the thumb is dragged. A tap on the track is ignored.
- Replies fade in paragraph by paragraph. Auto-scroll runs only when the user is already at the bottom.
- The scroll button now says **Scroll Down**. A dot shows when new replies arrived while reading above.
- Tables in replies scroll sideways inside their own box, so cells stay readable.
- Rewrote the system prompt in a warmer, more natural style.

### v1.2.4 (November 15, 2026)

- Added per-provider adapters, with model lists loaded from each provider's API.
- Added custom APIs (OpenAI-, Gemini-, and Anthropic-compatible) with masked keys.
- Made the Chat and Settings buttons open their page in one tap, and removed the extra Chat button from settings.
- Changed the model picker to a visible dropdown, and added an active provider and model indicator.
- Changed Creativity and Max Answer Length to drag sliders with min and max values.
- Added a fallback from built-in Gemini to OpenRouter on quota or authentication errors, with a provider label on each reply.
- Added a free-quota note and a **Use your own API key** button for quota errors.
- Added Cloudflare Rate Limiting in front of the daily per-IP quota.
- Shows the header logo as the H mark with the RAIA name.

### v1.2.3 (November 14, 2026)

- Added built-in Gemini 2.5 Flash-Lite through a Cloudflare Worker proxy, with a free daily quota per IP address.
- Made Gemini the default provider.
- Replaced the header logo with the RAIA wordmark.
- Hid the keyboard hint on phones.
- Removed the version badge from the header.

### v1.2.2 (November 13, 2026)

- Fixed the mobile header, where the brand and navigation overlapped.
- Replaced the chat and settings pages with a settings panel that toggles over the chat.
- Moved settings to their own page.
- Redesigned the message field as a pill with a separate round send button.
- Fixed the send button so it always responds.
- Added a friendly notice with a link to settings when no API key is saved.
- Added KaTeX rendering for inline and display math, and copyable code blocks.
- Added GSAP animations, skipped when reduced motion is requested.
- Replaced the built-in system prompt with a neutral assistant prompt.
- Reduced history to 30 saved chats, with per-chat delete and a clear-all action.

### v1.2.1

- Fixed the send button interaction.
- Prevented double submission.
- Added full Markdown rendering through marked.js with GFM support.
- Added LaTeX math rendering through KaTeX.
- Added XSS sanitization through DOMPurify.
- Added copy buttons to code blocks.
- Added a retry button to error messages.
- Added a clear-chat action with confirmation.
- Redesigned the layout with `100dvh` and internal scrolling.
- Fixed the mobile keyboard overlay with `interactive-widget=resizes-content`.
- Improved accessibility with `role="log"` and localized labels.
- Moved the production domain to `hajir.is-a.dev/raia-ai`.

### v1.2.0

- Added internationalization (Bahasa Indonesia and English).
- Added a built-in system prompt.
- Added a two-minute request timeout.
- Added online and offline awareness.
- Added confirmation for destructive history actions.

### v1.1.1

- Added the support button in the header.
- Added Open Graph, Twitter Card, and JSON-LD metadata.
- Added the version badge.
- Added feature pills.
- Improved accessibility across interactive elements.
- Improved responsive breakpoints.

---

## License

RAIA is released under the MIT License. See the `LICENSE` file for details.

---

## Author and Support

<div align="center">

Developed and maintained by Haiere and HajirStudio.

<br />

| Channel | Purpose |
|---|---|
| Bug reports and feature requests | Use the project issue tracker |
| Questions | Contact through the repository |
| Support the project | Buy me a coffee |

<br />

<a href="https://buymeacoffee.com/hajirstudio">
  <img src="https://img.shields.io/badge/Buy_Me_a_Coffee-FFDD00?style=for-the-badge&logo=buymeacoffee&logoColor=black" alt="Buy Me a Coffee" />
</a>

<br />
<br />

<sub>Your support helps keep RAIA free, ad-free, and focused on privacy.</sub>

</div>

---

<div align="center">
<sub>
Last updated: November 28, 2026 · RAIA v1.2.8
</sub>
</div>
