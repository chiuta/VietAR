# VietAR — fauna dhe flora e Rumanisë

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · **Shqip** · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versioni:** 20.3.3 · **Përditësuar së fundi:** 22.11.2026

**Statusi:** eksperimental · **Jashtë linje:** i plotë vetëm pas përdorimit të parë: ka nevojë për internet një herë për modelet (huggingface.co) dhe ONNX Runtime (cdn.jsdelivr.net), pastaj funksionon nga memoria e fshehtë

Gjuhët e ndërfaqes: **rumanisht, anglisht, frëngjisht, italisht, spanjisht, portugalisht (PT), gjermanisht, hungarisht**

**Drejtpërdrejt / demo:** https://chiuta.github.io/VietAR/

![VietAR — pamje e ekranit](screenshot.en.png)

Një PWA në një `index.html` të vetëm (+ `vendor/`, `sw.js`, `manifest.webmanifest`): njeh kafshë dhe bimë nga një foto, nga kamera (mbivendosje "AR") ose nga tingulli, jep një kontroll orientues të sinjaleve të prejardhjes C2PA të imazheve dhe mban një ditar të brendshëm fushor (të filtrueshëm dhe të printueshëm). Motori lokal (CLIP, 519 takson rumunë) funksionon në shfletues; ofrohet edhe një mënyrë opsionale "AI në linjë".

**Paralajmërim: identifikimi automatik mund të jetë i gabuar. Mos hani bimë apo kërpudha mbi bazën e këtij aplikacioni; disa lloje janë helmuese ose vdekjeprurëse.** Rezultatet janë orientuese, jo përcaktime shkencore.

## Përdorimi
Hapni faqen e publikuar (GitHub Pages) ose shërbejeni dosjen me një server HTTP statik (për shembull `python3 -m http.server`). Nga `file://` shfletuesi bllokon modulet ES: ndërfaqja, ditari dhe eksporti mbeten të përdorshme, dhe aplikacioni shfaq një mesazh të qartë se identifikimi nuk mund të nisë (në vend të një gabimi në konsolë). Zgjidhni motorin (Local·RO, General, Online AI), pastaj: "Live AR" (kamera), "Image", "Sound" ose "Journal".

## Ditari i identifikimit (20.0.0)
Çdo vëzhgim i ruajtur tani mban **nivelin e besimit** të tij (përputhje e mirë / e mesme / e dobët; "orientuese" për kërpudhat, pa përqindje), **alternativat e afërta** nga i njëjti rezultat (deri në 3, me përqindje vetëm kur motori e jep) dhe **arsyet përse mund të ngatërrohen**: e njëjta gjini, e njëjta kategori, pikëzim i afërt, identifikuar vetëm në nivel grupi. Arsyet llogariten nga të dhënat e vetë aplikacionit (emri shkencor, kategoria, pikëzimi) dhe **nuk përshkruajnë tiparet e vërteta të llojit**. Mund të shtoni shënimin tuaj, të filtroni sipas nivelit dhe të eksportoni gjithçka në CSV/GeoJSON (kolonat e reja vijnë të fundit). Regjistrimet më të vjetra mbeten të vlefshme. Paralajmërimi mbetet: **mos hani dhe mos prekni asgjë mbi bazën e një identifikimi automatik; konfirmoni me një specialist.**

## Çfarë NUK është jashtë linje / cilat të dhëna largohen nga shfletuesi
Aplikacioni funksionon jashtë linje vetëm pasi modelet të jenë shkarkuar për herë të parë. Nuk është 100% lokal:
- **Modelet e identifikimit**: në përdorimin e parë shkarkohen nga `huggingface.co` (pesha prej dhjetëra deri në qindra MB; serveri sheh kërkesën, adresën IP dhe user agent-in, jo imazhet tuaja). Pastaj mbahen në memorien e fshehtë të shfletuesit.
- **ONNX Runtime (WASM)**: kërkohet nga `transformers.js` te `cdn.jsdelivr.net` (shih `VENDOR-README-VietAR.md`). Bibliotekat `transformers.js` dhe `c2pa` përfshihen lokalisht në `vendor/`.
- **C2PA**: vlerësimi i zinxhirit të certifikatave mund të kontaktojë `contentcredentials.org` (lejuar në CSP).
- **Mënyra "Online AI" (opsionale)**: nëse e zgjidhni dhe futni një çelës API, **imazhi i zgjedhur dërgohet** te `api.anthropic.com` ose `api.openai.com` (ose një pikë fundore e pajtueshme me OpenAI, sipas CSP-së), pas një konfirmimi të shprehur. Çelësi API ruhet në `localStorage` përveç nëse shënoni "vetëm për seancën"; përdorni vetëm çelësa me kufi shpenzimi.
- Ditari (vëzhgimet, miniaturat, vendndodhja GPS nëse e bashkëngjitni) mbetet vetëm në shfletues (`localStorage`/IndexedDB); mund të eksportohet si CSV/GeoJSON.
- Nuk ka analitikë apo telemetri në kod; e vetmja kërkesë drejt vetë faqes është `version.json` (anashkalohet në `file://`).

## Kufizime
- Motori lokal krahason pamjen me një listë; nuk njeh lloje të rralla.
- Kontrolli i autenticitetit (C2PA/AI) është një sinjal orientues; mungesa e shenjave nuk do të thotë se imazhi është autentik.
- CSP-ja në faqe nuk lejon më `'unsafe-inline'` për skriptet (skripti i vetë autorit pranohet me hash SHA-256); `connect-src` mbetet qëllimisht i gjerë, shih më poshtë.

## Modelet, saktësia dhe memoria e fshehtë jashtë linje (20.1.0)

- **Burimi i modeleve (lexuar nga kodi).** Motori "local" = CLIP zero-shot (`Xenova/clip-vit-base-patch16`); motori "general" = `Xenova/vit-base-patch16-224`; tingulli = `Xenova/ast-finetuned-audioset-10-10-0.4593`. Të gjitha ngarkohen me `transformers.js` 3.8.1 (i përfshirë në `vendor/`) nga `huggingface.co` si konvertime ONNX të publikuara nën llogarinë `Xenova`; autorët origjinalë dhe licenca e çdo modeli duhen konfirmuar në kartën e modelit: **për t'u verifikuar**.
- **Saktësia: për t'u verifikuar.** Asnjë saktësi e matur, për lloj apo në tërësi, nuk ekziston në kod ose në këtë depo, dhe asnjë nuk pretendohet këtu. Ndërfaqja shfaq vetëm një nivel cilësor besimi (përputhje e mirë / e mesme / e dobët), jo një normë të validuar. Llojet e rralla nuk mbulohen (shih Kufizimet).
- **Memoria e fshehtë jashtë linje.** `transformers.js` i mban modelet e shkarkuara në Cache API të shfletuesit (`useBrowserCache`). E re në 20.1.0: pas "Prepare offline" aplikacioni i kërkon shfletuesit ruajtje të përhershme (`navigator.storage.persist()`), kështu që memoria e fshehtë ka më pak gjasa të shpërndahet; shfletuesi mund të refuzojë, dhe butoni "clear caches" prapë heq gjithçka. Nuk u shtua asnjë varësi; asgjë nuk largohet nga shfletuesi.

## Licenca
Kodi i autorit dhe tekstet e tij: TRADE-FREE + MIT (koka e `index.html`; shih `LICENSE`). Bibliotekat në `vendor/` (transformers.js, c2pa-web, c2pa), ONNX Runtime i ngarkuar nga jsDelivr, modelet e shkarkuara nga huggingface.co dhe shkronjat e ngulitura kanë **licencat e tyre dhe nuk mbulohen nga CC0**; lista dhe kushtet janë te `NOTICE` (të rikonfirmohen nga paketat origjinale në çdo përditësim).

## Mënyra "Online AI" (opt-in)
Imazhi largohet drejt palëve të treta **vetëm** nëse: (1) zgjidhni motorin "Online AI", (2) futni çelësin tuaj API dhe (3) konfirmoni në dritaren "Send to online AI". Konfirmimi mbahet mend në këtë shfletues derisa të shtypni "Forget the key now" në ⚙. Motorët "Local · RO" dhe "General" nuk dërgojnë imazhe askund. Kur ngarkohet faqja, nuk bëhet asnjë kërkesë e jashtme (e verifikuar). CSP-ja mbetet qëllimisht e gjerë te `connect-src` (huggingface.co, jsDelivr, Anthropic/OpenAI/OpenRouter, contentcredentials.org) sepse çdo host i përgjigjet një funksioni opsional të përshkruar më sipër; `contentcredentials.org` nuk kontaktohet drejtpërdrejt nga kodi i faqes, vetëm ndoshta nga biblioteka C2PA, prandaj nuk e hoqa.

Auditimi: 2026-10-10

## Origjina dhe licencat e modeleve (20.2.0)

Dokumentuar te `NOTICE` dhe këtu, vetëm në masën që mund të verifikohej në internet më 27 tetor 2026:

- **CLIP** (motori "local"): modeli origjinal nga OpenAI, artikulli arXiv 2103.00020. Licenca e peshave: për t'u verifikuar.
- **ViT** (motori "general"): `google/vit-base-patch16-224` origjinal (Google) mban etiketën **apache-2.0** në huggingface.co (verifikuar).
- **AST** (tingulli): `MIT/ast-finetuned-audioset-10-10-0.4593` origjinal; BSD-3-Clause sipas një faqeje të palës së tretë, e pakonfirmuar në kartën zyrtare.
- Aplikacioni ngarkon **konvertimet ONNX të publikuara nën llogarinë `Xenova`**; licenca e çdo konvertimi **nuk u verifikua** (kartat e Xenova nuk mund të hapeshin), prandaj mbetet "për t'u verifikuar".
- Saktësia për lloj: ende e pamatur, prandaj e pashprehur.

## Historiku / Regjistri i ndryshimeve

### 20.2.0 — 2026-10-27
- Origjina dhe licencat e modeleve dokumentuar sa u verifikuan; konvertimet Xenova mbeten për t'u verifikuar.


### 20.0.0 — 2026-10-26
- Ditari i identifikimit: niveli i besimit, alternativat e afërta, arsyet e ngatërrimit (llogaritur nga të dhënat), shënim vetjak, filtër niveli, eksport i zgjeruar.

### 19.2.7 — 2026-10-23
- Mënyra Online AI: rreshti i prejardhjes (C2PA/metadata) nuk shfaqej kurrë në kartën e dytë "Autenticiteti" (lexonte një fushë që nuk ekziston); tani shfaqet. Një regjistrim `null` ose jo-objekt te "alternativat" e modelit nuk e hedh më tej gjithë rezultatin.
- CSV i ditarit: gjerësia/gjatësia gjeografike negative nuk shndërrohen më në tekst nga mbrojtja kundër injektimit të formulave.

### 19.2.6 — 2026-10-23
- fff-kit 1.2.0: dritaret e konfirmimit (pastrimi i ditarit, pika fundore private e AI, importi i profilit, pastrimi i memories së fshehtë) tani përdorin dialogun e përbashkët të aksesueshëm të kit-it (`FFF.dialog`) në vend të një kopjeje të vetë me rezervë vendase; çelësat e shfletuesit tani mbajnë parashtesën `vietar.` (`iff_cfg`, `iff_consent`, `iff_loc`, `iff_seen`, `vietar_lang` → `vietar.cfg`, `.consent`, `.loc`, `.seen`, `.lang`) dhe të vjetrit migrohen automatikisht në nisje (edhe pas importit të një kopjeje rezervë të vjetër .fff.json), kështu që cilësimet e ruajtura të AI, pëlqimi dhe gjuha ruhen. Kontrolli `version.json` / i versionit në faqe janë përsëri të përafruara.

### 19.2.4 — 2026-10-22
- fff-kit 1.1.4: objektivat e prekjes dhe madhësia minimale e tekstit; objektivat e prekjes/teksti u rregulluan

### 19.2.3 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 me 600 000 përsëritje, mbrojtje kundër clickjacking.

### 19.2.2 — 2026-10-22
- Tri konfirmimet bllokuese të shfletuesit (pastrimi i ditarit, paraskarkimi i modeleve, pastrimi i memories së fshehtë) zëvendësohen me dialogë modalë të përkthyer (8 gjuhë); sinjalizimi i ruajtjes së bllokuar tani është toast.
- Pika fundore e personalizuar e AI vlerësohet gjatë ruajtjes: duhet të jetë një adresë e plotë https://, dhe një adresë lokale, private ose literal IP kërkon konfirmim para se imazhet dhe çelësi API të mund të dërgohen atje.
- Celular: teksti është të paktën 12 px dhe butonat e fushat kanë objektiva prekjeje më të mëdhenj në ekrane të ngushta.

### 19.1.0 — 2026-10-14
- Kopja rezervë dhe etiketimi i të dhënave (fff-kit).

### 19.0.1 — 2026-10-12
- Versioni dhe data e përditësimit të fundit shfaqen në aplikacion (fundfaqja); versioni 19.0.1 te index.html, sw.js dhe version.json (numërtimi kryesor v19 u ruajt).

### v19 — 11 tetor 2026 (raundi 7)
- Rregulluar: mesazhi i përgjithshëm "Analysis error." (kur modeli nuk mund të shkarkohet) zëvendësohet me shpjegime të veçanta — ekzekutim nga `file://`, jashtë linje, ose dështim shkarkimi/nisjeje — plus detaje teknike dhe butoni "↻ Retry analysis" (testuar me rrjetin e bllokuar në një server lokal).
- Versioni v19 (index.html, sw.js, version.json); CSP: hash-i i skriptit u rillogarit; `connect-src` mbetet qëllimisht i gjerë (modele, ONNX Runtime, AI në linjë opsionale).

### v18 — 11 tetor 2026 (raundi 6)
- Shtuar: filtër kërkimi në Ditar (lloji, kategoria, data) dhe butoni "Printo ditarin" me stil printimi që ruan vetëm vëzhgimet.
- Siguria: CSP me `script-src` me hash në vend të `'unsafe-inline'`; verifikuar përmes një serveri HTTP lokal (moduli dhe ndërfaqja nisen pa shkelje të CSP).
- Versioni v18 (index.html, sw.js, version.json).

### v17 — 11 tetor 2026
- Rregulluar: në `file://` transformers.js nuk importohet më statikisht (gabim CORS në nisje); ngarkohet sipas kërkesës, ndërfaqja mbetet funksionale dhe shfaqet një paralajmërim i dukshëm me hapat për një server HTTP lokal.
- Rregulluar: struktura me `<main>` dhe renditja e saktë e titujve (h2 në dialogë dhe karta); 0 shkelje axe-core në 1280 dhe 360 px.
- Përditësuar: versioni v17 (index.html, sw.js, version.json), data 2026-10-11; verifikuar që moduli ngarkohet saktë përmes një serveri HTTP lokal.
