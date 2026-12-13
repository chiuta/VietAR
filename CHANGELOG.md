# CHANGELOG

Format: SemVer (MAJOR.MINOR.PATCH). Intrările mai vechi sunt copiate din README (secțiunea „History / Changelog”), neschimbate.

## Neversionat — 2026-12-13

- Jurnal: export GPX (waypointuri pentru observațiile cu locație validă, XML escapat), în 8 limbi
- Teste: tests/gpx.test.mjs

## 20.3.5 — 2026-12-13

- `version.json` rămăsese la 20.2.3, deși pagina era 20.3.4: la prima încărcare din fiecare sesiune, verificarea de versiune ștergea cache-ul aplicației și modelele descărcate, dezînregistra service worker-ul și reîncărca pagina, apoi afișa mereu „nepotrivire de versiune”. `version.json` este din nou egal cu versiunea paginii (audit 2026-12-13)

## 20.3.4 — 2026-11-30

fff-kit 1.8.2 + fff-texturi 1.2.0: bara de distribuire strânsă implicit pe orice ecran; «Buy Me a Coffee» apare după câteva minute de utilizare activă, fără să acopere alte elemente; contrast garantat (WCAG) pentru textul de pe texturile fractale.

## 20.3.3 — 2026-11-19

- `<meta charset>` este acum primul element din `<head>`, în primii 1024 de octeți, cum cere specificația HTML; înainte îl depărta un comentariu-banner de câțiva KB, deci declarația codificării era în afara ferestrei pe care browserele o citesc înainte de analiză (constatat de analiza statică din 19 noiembrie 2026; nu s-a observat o afișare greșită în Chrome)

## 20.3.2 — 2026-11-17

- Compatibilitate cu browsere mai vechi (Chrome/Edge 55+, Firefox 52+, Safari 10.1+/iOS 10.3+): kitul 1.8.0 aduce stratul de compatibilitate (rezerve pentru API-urile care lipsesc în motoarele vechi), iar sintaxa JavaScript mai nouă decât ES2017 a fost înlocuită cu forme echivalente acolo unde exista; expresiile regulate noi și `import()` trec prin rezerve. Fără modificări de funcționalitate intenționate. Verificat cu parser ES2017 și într-un motor vechi simulat, nu pe dispozitive reale.

## 20.3.1 — 2026-11-15

- New: social-sharing buttons (vertical, on the left edge; no external scripts, plain links opened only on click); the magnifier zoom and “fit screen” bar returns to the right edge, vertically centred; fixed overlapping layout at high zoom (panels sized in vh/vw no longer overflow the screen).

## 20.3.0 — 2026-11-15

- New: accessibility on every screen — the “Aa” button (text size, high contrast, no animations, readable text, underlined links, read aloud), a “Back to top” arrow and “Skip to content”; the window always fits the screen; the magnifier zoom and “fit screen” controls now sit on the left edge (fff-kit 1.6.0).

## 20.2.10 — 2026-11-15

- Nou: texturi fractale hiper-detaliate (fff-texturi 1.1.2) — fundalul și suprafețele mari (carduri, panouri, antete, butoane; filele și dialogurile ascunse la încărcare, când se deschid) primesc un material generat local (WebGL2, fără rețea și fără imagini), care se repetă fără cusătură; culorile aplicației rămân ale ei. Se oprește din dialogul „Transparență” sau cu `?notex=1`.

## 20.2.3 — 2026-11-03

Etapa 9: versiunea API Anthropic (anthropic-version 2026-10-21, verificată în documentația oficială la 2026-11-03) și modelele vin dintr-un singur loc, nucleul AI comun (FFF.ai); temperature/top_p/top_k nu se mai trimit niciodată (eliminate în 2026-10-21); modele retrase înlocuite.

## 20.2.2 — 2026-11-03

Etapa 7: constanta APP_VER (comparată cu version.json de pe server) rămăsese pe 19.2.7 și declanșa curățarea cache-ului la prima vizită din sesiune; acum urmează versiunea reală.

## 20.2.1 — 2026-11-02 (reîmprospătare kit)

- Nou (kit): **Sincronizare între dispozitive** (`FFF.sync`) — în dialogul «Transparență» (clic pe versiune → Copie de siguranță): conectezi două dispozitive direct (WebRTC, cod/QR, fără server și fără cont) și își schimbă datele aplicației; cea mai recentă valoare câștigă, secretele (chei API, parole) nu se trimit, ștergerile nu se propagă. Aplicarea trece prin importul kitului (confirmare, chei permise, rollback).
- Nou (kit): **Istoric local — «mașina timpului»** (`FFF.history`) — instantanee automate ale datelor (IndexedDB, fără secrete), diferență față de starea curentă și restaurare reversibilă; «Șterge datele aplicației» șterge și istoricul.
- Module adăugate: `qr`, `p2p`, `sync`, `history` (+~140 KB). Versiunea aplicației nu se schimbă.

## 20.2.1 — 2026-11-02

Actualizare a surselor la 2026-11-02 (modul „AI cu cheia ta”).
- Model implicit OpenAI-compatibil: `gpt-4o-mini` -> `gpt-6-luna` (OpenAI a anunțat închiderea `gpt-4o-mini-2024-07-18` la 14 ianuarie 2027, înlocuitor `gpt-6-luna`; developers.openai.com/api/docs/deprecations).
- Model implicit Anthropic: `claude-sonnet-4-6` -> `claude-sonnet-5-5` (cel mai nou Sonnet activ; `claude-sonnet-4-6` e încă activ, retragere cel mai devreme 17 februarie 2027; platform.claude.com/docs/en/about-claude/model-deprecations). Câmpul „Model” rămâne editabil.

## 20.2.0 — 2026-10-27 (anterior: 20.1.0)

Proveniența și licențele modelelor:
- `NOTICE` și README (8 limbi): CLIP (OpenAI, arXiv 2103.00020), ViT (google/vit-base-patch16-224, apache-2.0 verificat pe huggingface.co), AST (MIT/…; BSD-3-Clause după o pagină terțe, neconfirmat pe fișa oficială).
- Licența conversiilor ONNX ale contului Xenova NU a fost verificată (fișele nu au putut fi deschise): rămâne „de verificat". Acuratețea pe specii: tot nemăsurată, nespecificată.
- Nicio schimbare de cod în afara versiunii.

---

## 20.1.0 — 2026-10-27 (anterior: v20 = 20.0.0)

Stare: experimental
Offline: complet doar după prima utilizare; cere internet o dată pentru modele (huggingface.co) și ONNX Runtime (cdn.jsdelivr.net), apoi funcționează din cache

Recenzie:
- README (8 limbi): secțiune nouă „Modele, acuratețe și cache offline”. Sursa modelelor este citită din cod (`Xenova/clip-vit-base-patch16`, `Xenova/vit-base-patch16-224`, `Xenova/ast-finetuned-audioset-10-10-0.4593`, prin transformers.js 3.8.1); autorii originali și licențele rămân „de verificat” pe fișele modelelor.
- Acuratețea pe specii: nu există în cod nicio valoare măsurată, deci nu a fost inventată; marcată „de verificat”.
- Funcție nouă mică: după „Pregătește offline”, aplicația cere `navigator.storage.persist()` (cache-ul modelelor devine mai greu de șters automat; fără dependențe, în try/catch). Cache API era deja folosit de transformers.js (`useBrowserCache`).
- Versiune în `index.html`, `sw.js` (cache `vietar-v20.1.0`), `version.json`, `app.json`; CSP rehash.

---

## Istoric anterior (din README.md)

#### 20.0.0 — 2026-10-26
- Identification journal: confidence level, close alternatives, reasons for confusion (computed from data), own note, level filter, extended export.

#### 19.2.7 — 2026-10-23
- Online AI mode: the provenance (C2PA/metadata) line was never shown in the second “Authenticity” card (it read a field that does not exist); it is now. A `null` or non-object entry in the model's “alternatives” no longer throws away the whole result.
- Journal CSV: negative latitude/longitude are no longer turned into text by the formula-injection guard.

#### 19.2.6 — 2026-10-23
- fff-kit 1.2.0: the confirmation dialogs (clear journal, private AI endpoint, profile import, clear cache) now use the kit's shared accessible dialog (`FFF.dialog`) instead of an own copy with a native fallback; browser keys now carry the `vietar.` prefix (`iff_cfg`, `iff_consent`, `iff_loc`, `iff_seen`, `vietar_lang` → `vietar.cfg`, `.consent`, `.loc`, `.seen`, `.lang`) and the old ones are migrated automatically at start-up (also after importing an old .fff.json backup), so the saved AI settings, consent and language are kept. The `version.json` / in-page version check are aligned again.

#### 19.2.4 — 2026-10-22
- fff-kit 1.1.4: touch targets and minimum text size; touch targets/text fixed

#### 19.2.3 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600,000 iterations, anti-clickjacking protection.

#### 19.2.2 — 2026-10-22
- The three blocking browser confirmations (clear journal, pre-download models, clear cache) are replaced by translated modal dialogs (8 languages); the storage-blocked alert is now a toast.
- The custom AI endpoint is validated when saving: it must be a complete https:// address, and an address that is local, private or an IP literal asks for confirmation before images and the API key can be sent there.
- Mobile: text is at least 12 px and buttons and fields have larger touch targets on narrow screens.

#### 19.1.0 — 2026-10-14
- Backup and data labelling (fff-kit).

#### 19.0.1 — 2026-10-12
- The version and the last-updated date are shown in the application (footer); version 19.0.1 in index.html, sw.js and version.json (major numbering v19 kept).

#### v19 — 11 October 2026 (round 7)
- Fixed: the generic message "Analysis error." (when the model cannot be downloaded) is replaced by distinct explanations — running from `file://`, offline, or download/start-up failure — plus technical details and the "↻ Retry analysis" button (tested with the network blocked on a local server).
- Version v19 (index.html, sw.js, version.json); CSP: the script hash was recalculated; `connect-src` remains deliberately broad (models, ONNX Runtime, optional online AI).

#### v18 — 11 October 2026 (round 6)
- Added: a search filter in the Journal (species, category, date) and a "Print the journal" button with a print style that keeps only the observations.
- Security: CSP with `script-src` by hash instead of `'unsafe-inline'`; verified through a local HTTP server (the module and the interface start without CSP violations).
- Version v18 (index.html, sw.js, version.json).

#### v17 — 11 October 2026
- Fixed: on `file://` transformers.js is no longer imported statically (CORS error at start-up); it is loaded on demand, the interface stays functional and a visible warning appears with the steps for a local HTTP server.
- Fixed: structure with `<main>` and correct heading order (h2 in dialogs and cards); 0 axe-core violations at 1280 and 360 px.
- Updated: version v17 (index.html, sw.js, version.json), date 2026-10-11; verified that the module loads correctly through a local HTTP server.
