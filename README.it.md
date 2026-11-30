# VietAR — fauna e flora della Romania

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · **Italiano** · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versione:** 20.3.3 · **Ultimo aggiornamento:** 2026-11-22

**Stato:** sperimentale · **Offline:** completo solo dopo il primo utilizzo: serve internet una volta per i modelli (huggingface.co) e ONNX Runtime (cdn.jsdelivr.net), poi funziona dalla cache

Lingue dell'interfaccia: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

**Online / demo:** https://chiuta.github.io/VietAR/

![VietAR — schermata](screenshot.it.png)

PWA in un unico `index.html` (+ `vendor/`, `sw.js`, `manifest.webmanifest`): riconosce animali e piante da una fotografia, dalla fotocamera (sovrapposizione «AR») o dal suono, verifica in modo indicativo i segnali di provenienza C2PA delle immagini e tiene un diario di campo locale (filtrabile e stampabile). Il motore locale (CLIP, 519 taxa rumeni) funziona nel browser; è disponibile anche una modalità facoltativa «IA online».

**Attenzione: l'identificazione automatica può sbagliare. Non consumare piante o funghi sulla base di questa applicazione; alcune specie sono tossiche o mortali.** I risultati sono indicativi, non sono determinazioni scientifiche.

## Utilizzo
Apri la pagina pubblicata (GitHub Pages) oppure servi la cartella con un server HTTP statico (ad esempio `python3 -m http.server`). Da `file://` il browser blocca i moduli ES: l'interfaccia, il diario e l'esportazione restano utilizzabili, e l'applicazione mostra un messaggio chiaro che l'identificazione non può partire (invece di un errore nella console). Scegli il motore (Local·RO, Generale, IA online), poi: «AR dal vivo» (fotocamera), «Immagine», «Suono» o «Diario».

## Cosa NON è offline / quali dati lasciano il browser
L'applicazione funziona offline solo dopo il primo scaricamento dei modelli. Non è locale al 100%:
- **Modelli di identificazione**: al primo utilizzo vengono scaricati da `huggingface.co` (pesi da decine a centinaia di MB; il server vede la richiesta, l'indirizzo IP e lo user-agent, non le tue immagini). Poi vengono conservati nella cache del browser.
- **ONNX Runtime (WASM)**: richiesto da `transformers.js` a `cdn.jsdelivr.net` (vedi `VENDOR-README-VietAR.md`). Le librerie `transformers.js` e `c2pa` sono incluse localmente in `vendor/`.
- **C2PA**: la convalida della catena di certificati può contattare `contentcredentials.org` (consentito nella CSP).
- **Modalità «IA online» (facoltativa)**: se la scegli e inserisci una chiave API, **l'immagine selezionata viene inviata** a `api.anthropic.com` o `api.openai.com` (o a un endpoint compatibile con OpenAI, soggetto alla CSP), dopo una conferma esplicita. La chiave API è conservata in `localStorage` se non spunti «solo sessione»; usa solo chiavi con un limite di spesa.
- Il diario (osservazioni, miniature, la posizione GPS se la alleghi) rimane solo nel browser (`localStorage`/IndexedDB); può essere esportato in CSV/GeoJSON.
- Nel codice non ci sono analytics né telemetria; l'unica richiesta verso il sito stesso è `version.json` (omessa su `file://`).

## Limitazioni
- Il motore locale confronta l'aspetto con un elenco; non conosce le specie rare.
- La verifica di autenticità (C2PA/IA) è un segnale indicativo; l'assenza di marcature non significa che l'immagine sia autentica.
- La CSP della pagina non consente più `'unsafe-inline'` per gli script (lo script proprio è accettato tramite hash SHA-256); `connect-src` resta volutamente ampio, vedi più sotto.

## Modelli, accuratezza e cache offline (20.1.0)

- **Fonte dei modelli (letta dal codice).** Motore «local» = CLIP zero-shot (`Xenova/clip-vit-base-patch16`); motore «general» = `Xenova/vit-base-patch16-224`; suono = `Xenova/ast-finetuned-audioset-10-10-0.4593`. Tutti sono caricati con `transformers.js` 3.8.1 (incluso in `vendor/`) da `huggingface.co`, come conversioni ONNX pubblicate con l'account `Xenova`; gli autori originali e la licenza di ogni modello vanno confermati sulla sua scheda: **da verificare**.
- **Accuratezza: da verificare.** Nel codice e in questo repository non esiste alcuna accuratezza misurata, né per specie né complessiva, e qui non se ne dichiara nessuna. L'interfaccia mostra solo un livello qualitativo di fiducia (corrispondenza buona / media / debole), non un tasso validato. Le specie rare non sono coperte (vedi Limiti).
- **Cache offline.** `transformers.js` conserva i modelli scaricati nella Cache API del browser (`useBrowserCache`). Novità della 20.1.0: dopo «Prepara offline» l'app chiede al browser l'archiviazione persistente (`navigator.storage.persist()`), così la cache viene eliminata meno facilmente; il browser può rifiutare e il pulsante di svuotamento delle cache cancella comunque tutto. Nessuna dipendenza aggiunta; nulla esce dal browser.

## Licenza
Codice e testi propri dell'autore: TRADE-FREE + MIT (intestazione di `index.html`; vedi `LICENSE`). Le librerie in `vendor/` (transformers.js, c2pa-web, c2pa), l'ONNX Runtime caricato da jsDelivr, i modelli scaricati da huggingface.co e i font incorporati hanno **licenze proprie e non sono coperti da CC0**; l'elenco e le condizioni sono in `NOTICE` (da riconfermare dai pacchetti originali a ogni aggiornamento).

## Modalità «IA online» (opt-in)
L'immagine parte verso terzi **solo** se: (1) scegli il motore «IA online», (2) inserisci una tua chiave API e (3) confermi nella finestra «Invio all'IA online». La conferma viene ricordata in questo browser finché non premi «Dimentica la chiave adesso» in ⚙. I motori «Local · RO» e «Generale» non inviano immagini da nessuna parte. Al caricamento della pagina non viene effettuata alcuna richiesta esterna (verificato). La CSP rimane volutamente ampia su `connect-src` (huggingface.co, jsDelivr, Anthropic/OpenAI/OpenRouter, contentcredentials.org) poiché ogni host corrisponde a una funzione facoltativa descritta sopra; `contentcredentials.org` non è contattato direttamente dal codice della pagina, ma eventualmente dalla libreria C2PA, motivo per cui non l'ho rimosso.

Audit: 2026-10-10

## Model origin and licences (20.2.0)

_(English only; not yet translated into this language. Machine translation intentionally not added to avoid errors in technical statements.)_

Documented in `NOTICE` and here, only as far as it could be verified on the web on 27 Oct 2026:

- **CLIP** ("local" engine): original model by OpenAI, paper arXiv 2103.00020. Licence of the weights: to be verified.
- **ViT** ("general" engine): the original `google/vit-base-patch16-224` (Google) carries the **apache-2.0** tag on huggingface.co (verified).
- **AST** (sound): the original `MIT/ast-finetuned-audioset-10-10-0.4593`; BSD-3-Clause according to a third-party page, not confirmed on the official card.
- The app loads the **ONNX conversions published under the `Xenova` account**; the licence of each conversion was **not verified** (the Xenova cards could not be opened), so it stays "to be verified".
- Per-species accuracy: still unmeasured, hence not stated.

## Cronologia / Changelog

### 20.2.0 — 2026-10-27
- Model origin and licences documented as far as verified; Xenova conversions remain to be verified.


### 19.2.7 — 2026-10-23
- Modalità IA online: la riga di provenienza (C2PA/metadati) non compariva mai nella seconda scheda «Autenticità» (leggeva un campo inesistente); ora compare. Una voce `null` o non-oggetto nelle «alternative» del modello non scarta più l'intero risultato.
- CSV del diario: latitudine/longitudine negative non vengono più trasformate in testo dalla protezione anti-formule.

### 19.2.6 — 2026-10-23
- fff-kit 1.2.0: i dialoghi di conferma (cancellazione del diario, endpoint IA privato, importazione del profilo, svuotamento della cache) usano ora il dialogo accessibile comune del kit (`FFF.dialog`) invece di una copia propria con alternativa nativa; le chiavi del browser portano il prefisso `vietar.` (`iff_cfg`, `iff_consent`, `iff_loc`, `iff_seen`, `vietar_lang` → `vietar.cfg`, `.consent`, `.loc`, `.seen`, `.lang`) e quelle vecchie vengono migrate automaticamente all'avvio (anche dopo l'importazione di una vecchia copia .fff.json): impostazioni IA, consenso e lingua restano. `version.json` e il controllo della versione nella pagina sono di nuovo allineati.

### 19.2.4 — 2026-10-22
- fff-kit 1.1.4: bersagli touch e testo minimo; bersagli touch/testo corretti

### 19.2.3 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 a 600.000 iterazioni, protezione anti-clickjacking.

### 19.2.2 — 2026-10-22
- Le tre conferme bloccanti del browser (cancellare il diario, pre-scaricare i modelli, svuotare la cache) sono sostituite da finestre modali tradotte (8 lingue); l'avviso di archiviazione bloccata diventa una notifica.
- L'endpoint IA personalizzato viene convalidato al salvataggio: deve essere un indirizzo https:// completo e un indirizzo locale, privato o un IP richiede conferma prima che immagini e chiave API possano essere inviate lì.
- Mobile: il testo è di almeno 12 px e pulsanti e campi hanno aree tattili più grandi sugli schermi stretti.

### 19.1.0 — 2026-10-14
- Backup ed etichettatura dei dati (fff-kit).

### 19.0.1 — 2026-10-12
- La versione e la data dell'ultimo aggiornamento sono mostrate nell'applicazione (piè di pagina); versione 19.0.1 in index.html, sw.js e version.json (numerazione maggiore v19 mantenuta).

### v19 — 11 ottobre 2026 (giro 7)
- Corretto: il messaggio generico «Errore durante l'analisi.» (quando il modello non può essere scaricato) è sostituito da spiegazioni distinte — esecuzione da `file://`, offline, oppure errore di scaricamento/avvio — più dettagli tecnici e il pulsante «↻ Riprova l'analisi» (testato con la rete bloccata su un server locale).
- Versione v19 (index.html, sw.js, version.json); CSP: l'hash dello script è stato ricalcolato; `connect-src` resta volutamente ampio (modelli, ONNX Runtime, IA online facoltativa).

### v18 — 11 ottobre 2026 (giro 6)
- Aggiunto: un filtro di ricerca nel Diario (specie, categoria, data) e un pulsante «Stampa il diario» con uno stile di stampa che mantiene solo le osservazioni.
- Sicurezza: CSP con `script-src` tramite hash al posto di `'unsafe-inline'`; verificato tramite un server HTTP locale (il modulo e l'interfaccia si avviano senza violazioni della CSP).
- Versione v18 (index.html, sw.js, version.json).

### v17 — 11 ottobre 2026
- Corretto: su `file://` transformers.js non viene più importato staticamente (errore CORS all'avvio); viene caricato su richiesta, l'interfaccia resta funzionante e compare un avviso visibile con i passaggi per un server HTTP locale.
- Corretto: struttura con `<main>` e ordine corretto dei titoli (h2 nelle finestre e nelle schede); 0 violazioni axe-core a 1280 e 360 px.
- Aggiornato: versione v17 (index.html, sw.js, version.json), data 2026-10-11; verificato il corretto caricamento del modulo tramite un server HTTP locale.
