# VietAR — fauna thaj flora e Rumunjako

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · **Romani čhib** · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versia:** 20.3.3 · **Palutni nevidarin:** 2026-11-22

**Statuso:** eksperimentalno · **Offline:** kompleto numa palo angluni gindisaripen: kamel internet jekhvar anda modelurya (huggingface.co) thaj ONNX Runtime (cdn.jsdelivr.net), pale kerel buti andar o cache

Čhiba e interfejsosqe: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

**Live / demo:** https://chiuta.github.io/VietAR/

![VietAR — screenshot](screenshot.en.png)

Jekh PWA ando jekh `index.html` (+ `vendor/`, `sw.js`, `manifest.webmanifest`): pelkinel o džuvlya thaj o rukha andar jekh fotografia, andar e kamera (overlay „AR“) vaj andar o glaso, del jekh sikavipen sar te dikhel o C2PA semnalurya e fotografiengo, thaj rakhel jekh lokalno jurnalo e themosqo (te filtrines thaj te printines les). O lokalno motoro (CLIP, 519 rumunjaka taxonurya) kerel buti ando browseri; ando than si vi jekh opcionalno „online AI“ režimo.

**Kerdipen: o automatikano pelkinipen šaj te si the xarno. Ma xa rukha vaj gubi pe bazo kadale aplikacijako; nesave speciji si otrovitorya vaj maribnaške.** O rezultatya si sikavipnaske, na sciencifikane arakhlipena.

## Xasnaripen
Putr e publikuime sa (GitHub Pages) vaj servir e fascikla jekhe statikane HTTP serveriha (sar pale `python3 -m http.server`). Andar `file://` o browseri phandel e ES modulurya: o interfejsos, o jurnalo thaj o eksporto ačhon xasnarde, thaj e aplikacija sikavel jekh sasti mesažo kaj o pelkinipen na šaj te iril (ando than kaj jekh greša ando konsola). Alos o motoro (Local·RO, General, Online AI), pale: „Live AR“ (kamera), „Fotografia“, „Glaso“ vaj „Jurnalo“.

## Jurnalo e pelkinipenqo (20.0.0)
Sa o rakhlo dikhipen akana rakhel peskro **nivelo e patjaipnaskoro** (lačho / maškarutno / slabo potrivipen; „sikavipnaske“ e gubengoske, bi procento), e **pašutne alternative** andar o ista rezultato (ji ko 3, procentosa numa kana del les o motoro) thaj e **sebepurya sosqe šaj te si ladžarde**: o isto genos, i ista kategoria, pašuno skoro, pelkino numa pe nivelo e grupako. E sebepurya si kalkulime andar e aplikacijake data (sciencifikano anav, kategoria, skoro) thaj **na čhinen e čačune simptomurya e specijako**. Šaj te thos peskri nota, te filtrines pe nivelo thaj te eksportines sa ando CSV/GeoJSON (e nevi koloni si ando agor). E phurane vpisurya ačhon valide. O kerdipen ačhel: **ma xa thaj ma čhu o vast ko ničhi pe bazo e automatikane pelkinipnaske; avrel e specialistoski.**

## So NA kerel buti offline / save data nikljon andar o browseri
E aplikacija kerel buti offline numa palo anglune džipe e modelurengo. Na si 100% lokalno:
- **Modelurya e pelkinipnaske**: ando anglo xasnaripen telečhuvel pes andar `huggingface.co` (ponderi vaš desete thaj šelorenge MB; o servero dikhel e kamipen, e IP adreso thaj e user agent, na e fotografie). Pale ačhon ando cache e browserosko.
- **ONNX Runtime (WASM)**: mangelo katar `transformers.js` andar `cdn.jsdelivr.net` (dikh `VENDOR-README-VietAR.md`). E bibliotekes `transformers.js` thaj `c2pa` si lokalno ando `vendor/`.
- **C2PA**: e validacija e certifikatenge phandlipnaskiri šaj te kontaktil `contentcredentials.org` (alavdo ando CSP).
- **Režimo „Online AI“ (opcionalno)**: te alosares les thaj thos jekh API ključo, **i alosardi fotografia bičhalel pes** ko `api.anthropic.com` vaj `api.openai.com` (vaj ko jekh OpenAI-kompatibilno endpoint, pale CSP), palo jekh eksplicito potvrdzipen. O API ključo ačhel ando `localStorage` te na thos „numa sesija“; xasnar numa ključurya jekhe limitosa vaš love.
- O jurnalo (dikhipena, miniaturi, GPS than te phandes les) ačhel numa ando browseri (`localStorage`/IndexedDB); šaj te eksportines les sar CSV/GeoJSON.
- Ando kodo nane analitika vaj telemetria; o jekhto kamipen ko sa korkoro si `version.json` (na kerel pes pe `file://`).

## Limiturya
- O lokalno motoro paraleliziil e dikhipen jekha lista; na džanel e rare specije.
- O verifikipen e autentičnostiko (C2PA/AI) si jekh sikavipnasqo semnalo; o naj e markerengo na vakerel kaj i fotografia si čači.
- O CSP ki sa na alavdel buteder `'unsafe-inline'` vaš e skriptes (o skripto e autoroskoro lel pes pe hash SHA-256); `connect-src` ačhel sikaj baro, dikh tele.

## Modelurya, akuratnost thaj offline cache (20.1.0)

- **Izvoro e modelurengo (cetime andar o kodo).** Motoro „local“ = CLIP zero-shot (`Xenova/clip-vit-base-patch16`); motoro „general“ = `Xenova/vit-base-patch16-224`; glaso = `Xenova/ast-finetuned-audioset-10-10-0.4593`. Sa si lokime e `transformers.js` 3.8.1 (ando `vendor/`) andar `huggingface.co` sar ONNX konverzie publikuime tela o konto `Xenova`; e originale autorya thaj e licenca vaš sako model trubul te si potvrdime ko leskiri kartica: **te verifikines**.
- **Akuratnost: te verifikines.** Nane ando kodo vaj ando kado repozitorijo ni jekh mesurime akuratnost, ni pe specije, ni generalno, thaj na phenel pes kathe. O interfejsos sikavel numa jekh kvalitativno nivelo e patjaipnaskoro (lačho / maškarutno / slabo potrivipen), na jekh validime procento. E rare specije na si ande (dikh Limiturya).
- **Offline cache.** `transformers.js` rakhel e telečhuvde modelurya ando Cache API e browserosko (`useBrowserCache`). Neve ando 20.1.0: palo „Ladžar vaš offline“ i aplikacija mangel katar o browseri persistento than (`navigator.storage.persist()`), te na mukhel pes o cache te našavel pes; o browseri šaj te na del, thaj o buton „čhin e cache-urya“ sa tela čhinel. Naj dodino ni jekh dependencia; ničhi na nikljol andar o browseri.

## Licenca
O kodo e autoroskoro thaj e piri teksturya: TRADE-FREE + MIT (o header ko `index.html`; dikh `LICENSE`). E bibliotekes ando `vendor/` (transformers.js, c2pa-web, c2pa), o ONNX Runtime lokime andar jsDelivr, e modelurya telečhuvde andar huggingface.co thaj e fontes ande si **pire licence thaj na si ande ko CC0**; i lista thaj e kondicie si ando `NOTICE` (te potvrdines pale katar e originale paketurya sa sako nevidarin).

## Režimo „Online AI“ (opt-in)
I fotografia džal ko trito **numa** te: (1) alosares o motoro „Online AI“, (2) thos tiro korkoro API ključo thaj (3) potvrdines ando dialogo „Bičhal ko online AI“. O potvrdzipen ačhel dživdo ando kado browseri dži kaj mothos „Bistar o ključo akana“ ando ⚙. E motorya „Local · RO“ thaj „General“ ni kothe na bičhalen fotografie. Kana lokil pes i sa, na kerel pes ni jekh avrutni kamipen (verifikuime). O CSP ačhel sikaj baro ko `connect-src` (huggingface.co, jsDelivr, Anthropic/OpenAI/OpenRouter, contentcredentials.org) sar sako host si jekh opcionalno funkcia phendi opral; `contentcredentials.org` na kontaktil pes direkto katar o kodo e sako, numa šaj katar i biblioteka C2PA, vaš kodi na kidem les.

Audito: 2026-10-10

## Orgin e modelurengo thaj licence (20.2.0)

Dokumentime ando `NOTICE` thaj kathe, numa dži kaj šaj te verifikines ko web ko 27 oktombro 2026:

- **CLIP** (motoro „local“): o originalno model katar OpenAI, studia arXiv 2103.00020. Licenca e ponderongiri: te verifikines.
- **ViT** (motoro „general“): o originalno `google/vit-base-patch16-224` (Google) si ole tag **apache-2.0** ko huggingface.co (verifikuime).
- **AST** (glaso): o originalno `MIT/ast-finetuned-audioset-10-10-0.4593`; BSD-3-Clause pale jekh trito sa, na potvrdime ki oficialo kartica.
- I aplikacija lokil e **ONNX konverzie publikuime tela o konto `Xenova`**; i licenca sakone konverziako **na si verifikuime** (e kartice Xenova na šaj te putrnas), vaš kodi ačhel „te verifikines“.
- Akuratnost pe specije: ake na mesurime, vaš kodi na phenel pes.

## Istoria / Changelog

### 20.2.0 — 2026-10-27
- Orgin e modelurengo thaj licence dokumentime dži kaj verifikuime; e konverzie Xenova ačhon te verifikines.


### 20.0.0 — 2026-10-26
- Jurnalo e pelkinipenqo: nivelo e patjaipnaskoro, pašutne alternative, sebepurya e ladžaripnaske (kalkulime andar data), piri nota, filtro pe nivelo, baro eksporto.

### 19.2.7 — 2026-10-23
- Režimo Online AI: i rig e orgin (C2PA/metadata) khanikana na sikadilas ki disi karta „Autentičnost“ (cetilas jekh polje save na ikhljola); akana sikavel pes. Jekh vpiso `null` vaj na-objekto ando „alternatives“ e modelosko na čhivel buteder avri sa o rezultato.
- Jurnalo CSV: e negative latitudo/longitudo na kerdon buteder teksto katar i mur e formula-injekciaki.

### 19.2.6 — 2026-10-23
- fff-kit 1.2.0: e dialogurya e potvrdzipnaske (čhin e jurnalo, privatno AI endpoint, importo e profilosko, čhin e cache) akana xasnaren o ekzakto dialogo e kitosko (`FFF.dialog`) ando than jekh piri kopija e nativone fallback-osa; e ključurya e browserosko akana si le prefikso `vietar.` (`iff_cfg`, `iff_consent`, `iff_loc`, `iff_seen`, `vietar_lang` → `vietar.cfg`, `.consent`, `.loc`, `.seen`, `.lang`) thaj e phurane migrin pes automatikano ko start (vi palo importo jekha phurane backup-esko .fff.json), vaš kodi ačhon e rakhle AI setingurya, o potvrdzipen thaj i čhib. O `version.json` / o verifikipen e versiako ki sa si pale jekhutne.

### 19.2.4 — 2026-10-22
- fff-kit 1.1.4: ciljurya e atingeripnaske thaj minimalno baripen e tekstosko; ciljurya/teksto thode ko than

### 19.2.3 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600.000 iteracie, mur katar clickjacking.

### 19.2.2 — 2026-10-22
- E trin phandle potvrdzipena e browserosko (čhin e jurnalo, anglo-telečhuvipen e modelurengo, čhin e cache) si ande thode e modalne dialogurenge antalde (8 čhiba); o alert phandlo e rakhipnaskoro si akana jekh toast.
- O piro AI endpoint si verifikuime kana rakhel pes: trubul te si jekh kompleto adresa https://, thaj jekh adresa lokalno, privatno vaj IP-literalo mangel potvrdzipen angla te bičhalen pes ande e fotografie thaj o API ključo.
- Mobilno: o teksto si sa minimum 12 px thaj e butonurya thaj e polje si le bare ciljurya e atingeripnaske ko tikne ekranurya.

### 19.1.0 — 2026-10-14
- Backup thaj markiripen e datengo (fff-kit).

### 19.0.1 — 2026-10-12
- I versia thaj i data e palutne nevidaripnaskiri sikavel pes ki aplikacija (footer); versia 19.0.1 ando index.html, sw.js thaj version.json (i numeracia v19 ačhili).

### v19 — 11 oktombro 2026 (runda 7)
- Thodo ko than: o generalno mesažo „Greša ando analiza.“ (kana o model na šaj te telečhuvel pes) si ande lo than e alaveske sikavipnasa — ladžaripen andar `file://`, offline, vaj greša ko telečhuvipen/start — thaj technikane detalje thaj o buton „↻ Pale analiza“ (testime e rejaha phandli ko lokalno servero).
- Versia v19 (index.html, sw.js, version.json); CSP: o hash e skriptosko pale kalkulime; `connect-src` ačhel sikaj baro (modelurya, ONNX Runtime, opcionalno online AI).

### v18 — 11 oktombro 2026 (runda 6)
- Thodo: jekh filtro vaš rodipen ando Jurnalo (specija, kategoria, data) thaj jekh buton „Printin o jurnalo“ jekha stilosa vaš print save rakhel numa e dikhipena.
- Sigurancia: CSP `script-src` pe hash ando than `'unsafe-inline'`; verifikuime anda jekh lokalno HTTP servero (o modulo thaj o interfejsos starten bi CSP violacie).
- Versia v18 (index.html, sw.js, version.json).

### v17 — 11 oktombro 2026
- Thodo ko than: pe `file://` transformers.js na importin pes buteder statikano (greša CORS ko start); lokil pes pe mangipen, o interfejsos ačhel funkcionalno thaj nikljol jekh dikhimaske kerdipen e pašalumnenca vaš jekh lokalno HTTP servero.
- Thodo ko than: struktura `<main>`-osa thaj sasto rendo e headerengo (h2 ando dialogurya thaj kartice); 0 violacie axe-core ko 1280 thaj 360 px.
- Nevidime: versia v17 (index.html, sw.js, version.json), data 2026-10-11; verifikuime kaj o modulo lokil pes sasto anda jekh lokalno HTTP servero.
