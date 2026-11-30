# VietAR — faŭno kaj flaŭro de Rumanio

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · **Esperanto** · [Latina](README.la.md)

**Versio:** 20.3.3 · **Laste ĝisdatigita:** 2026-11-22

**Stato:** eksperimenta · **Senrete:** kompleta nur post la unua uzo: ĝi bezonas interreton unufoje por la modeloj (huggingface.co) kaj la ONNX Runtime (cdn.jsdelivr.net), poste funkcias el la kaŝmemoro

Lingvoj de la interfaco: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

**Rekte / demo:** https://chiuta.github.io/VietAR/

![VietAR — ekrankopio](screenshot.en.png)

PWA en unu sola `index.html` (+ `vendor/`, `sw.js`, `manifest.webmanifest`): ĝi rekonas bestojn kaj plantojn laŭ foto, la fotilo (supermetaĵo „AR“) aŭ sono, donas indikan kontrolon de la signaloj pri deveno C2PA de bildoj, kaj tenas lokan kampan taglibron (filtreblan kaj presteblan). La loka motoro (CLIP, 519 rumaniaj taksonoj) funkcias en la retumilo; disponeblas ankaŭ laŭvola reĝimo „reta artefarita inteligenteco“.

**Averto: aŭtomata identigo povas erari. Ne manĝu plantojn aŭ fungojn surbaze de ĉi tiu aplikaĵo; kelkaj specioj estas venenaj aŭ mortigaj.** La rezultoj estas indikaj, ne sciencaj determinoj.

## Uzo
Malfermu la publikigitan paĝon (GitHub Pages) aŭ servu la dosierujon per senmova HTTP-servilo (ekzemple `python3 -m http.server`). El `file://` la retumilo blokas la ES-modulojn: la interfaco, la taglibro kaj la eksporto restas uzeblaj, kaj la aplikaĵo montras klaran mesaĝon, ke la identigo ne povas komenciĝi (anstataŭ konzola eraro). Elektu la motoron (Loka·RO, Ĝenerala, Reta AI), poste: „Live AR“ (fotilo), „Bildo“, „Sono“ aŭ „Taglibro“.

## Identiga taglibro (20.0.0)
Ĉiu konservita observo nun tenas sian **nivelon de fido** (bona / mezbona / malforta kongruo; „indika“ por fungoj, sen procento), la **proksimajn alternativojn** el la sama rezulto (ĝis 3, kun procento nur kiam la motoro donas ĝin) kaj la **kaŭzojn, pro kiuj ili povas esti konfuzitaj**: sama genro, sama kategorio, proksima poentaro, identigita nur je grupa nivelo. La kaŭzoj estas kalkulitaj el la propraj datumoj de la aplikaĵo (scienca nomo, kategorio, poentaro) kaj **ne priskribas la realajn trajtojn de la specio**. Vi povas aldoni propran noton, filtri laŭ nivelo kaj eksporti ĉion al CSV/GeoJSON (la novaj kolumnoj venas laste). Pli malnovaj enskriboj restas validaj. La averto restas: **ne manĝu kaj ne tuŝu ion surbaze de aŭtomata identigo; konfirmu ĉe fakulo.**

## Kio NE estas senreta / kiuj datumoj forlasas la retumilon
La aplikaĵo funkcias senrete nur post kiam la modeloj estis elŝutitaj la unuan fojon. Ĝi ne estas 100% loka:
- **Identigaj modeloj**: ĉe la unua uzo ili estas elŝutataj el `huggingface.co` (pezoj de dekoj ĝis centoj da MB; la servilo vidas la peton, la IP-adreson kaj la uzantagenton, ne viajn bildojn). Poste ili restas en la kaŝmemoro de la retumilo.
- **ONNX Runtime (WASM)**: petata de `transformers.js` el `cdn.jsdelivr.net` (vidu `VENDOR-README-VietAR.md`). La bibliotekoj `transformers.js` kaj `c2pa` estas inkluzivitaj loke en `vendor/`.
- **C2PA**: la validigo de la ĉeno de atestiloj povas kontakti `contentcredentials.org` (permesite en la CSP).
- **Reĝimo „Reta AI“ (laŭvola)**: se vi elektas ĝin kaj enigas API-ŝlosilon, **la elektita bildo estas sendata** al `api.anthropic.com` aŭ `api.openai.com` (aŭ al OpenAI-kongrua finpunkto, laŭ la CSP), post eksplicita konfirmo. La API-ŝlosilo estas konservata en `localStorage`, krom se vi markas „nur sesio“; uzu nur ŝlosilojn kun elspezlimo.
- La taglibro (observoj, bildetoj, la GPS-loko se vi aldonas ĝin) restas nur en la retumilo (`localStorage`/IndexedDB); ĝi povas esti eksportita kiel CSV/GeoJSON.
- Ne ekzistas analizo aŭ telemetrio en la kodo; la sola peto al la retejo mem estas `version.json` (preterlasata ĉe `file://`).

## Limigoj
- La loka motoro komparas aspekton kun listo; ĝi ne konas maloftajn speciojn.
- La aŭtentikeca kontrolo (C2PA/AI) estas indika signalo; la foresto de markoj ne signifas, ke la bildo estas aŭtentika.
- La CSP sur la paĝo ne plu permesas `'unsafe-inline'` por skriptoj (la propra skripto de la aŭtoro estas akceptata per SHA-256-haŝo); `connect-src` restas intence larĝa, vidu sube.

## Modeloj, precizeco kaj senreta kaŝmemoro (20.1.0)

- **Fonto de la modeloj (legita el la kodo).** Motoro „local“ = CLIP zero-shot (`Xenova/clip-vit-base-patch16`); motoro „general“ = `Xenova/vit-base-patch16-224`; sono = `Xenova/ast-finetuned-audioset-10-10-0.4593`. Ĉiuj estas ŝargataj per `transformers.js` 3.8.1 (kunpakita en `vendor/`) el `huggingface.co` kiel ONNX-konvertoj publikigitaj sub la konto `Xenova`; la originalaj aŭtoroj kaj la permesilo de ĉiu modelo devas esti konfirmitaj en ĝia modelkarto: **kontrolenda**.
- **Precizeco: kontrolenda.** Neniu mezurita precizeco, nek laŭ specio nek entute, ekzistas en la kodo aŭ en ĉi tiu deponejo, kaj neniu estas aserta ĉi tie. La interfaco montras nur kvalitan nivelon de fido (bona / mezbona / malforta kongruo), ne validigitan indicon. Maloftaj specioj ne estas kovritaj (vidu Limigoj).
- **Senreta kaŝmemoro.** `transformers.js` tenas la elŝutitajn modelojn en la Cache API de la retumilo (`useBrowserCache`). Nova en 20.1.0: post „Prepari senrete“ la aplikaĵo petas al la retumilo daŭran stokadon (`navigator.storage.persist()`), tiel ke la kaŝmemoro malpli probable estos forigita; la retumilo povas rifuzi, kaj la butono „vakigi kaŝmemorojn“ ankoraŭ forigas ĉion. Neniu dependeco aldonita; nenio forlasas la retumilon.

## Permesilo
La kodo de la aŭtoro kaj propraj tekstoj: TRADE-FREE + MIT (la kapo de `index.html`; vidu `LICENSE`). La bibliotekoj en `vendor/` (transformers.js, c2pa-web, c2pa), la ONNX Runtime ŝargita el jsDelivr, la modeloj elŝutitaj el huggingface.co kaj la enigitaj tiparoj havas **proprajn permesilojn kaj ne estas kovritaj de CC0**; la listo kaj la kondiĉoj estas en `NOTICE` (rekonfirmenda el la originalaj pakaĵoj ĉe ĉiu ĝisdatigo).

## Reĝimo „Reta AI“ (laŭvola)
La bildo foriras al triaj **nur** se: (1) vi elektas la motoron „Reta AI“, (2) vi enigas vian propran API-ŝlosilon kaj (3) vi konfirmas en la dialogo „Sendi al reta AI“. La konfirmo estas memorata en ĉi tiu retumilo ĝis vi premas „Forgesi la ŝlosilon nun“ en ⚙. La motoroj „Loka · RO“ kaj „Ĝenerala“ sendas bildojn nenien. Kiam la paĝo ŝargiĝas, neniu ekstera peto estas farata (kontrolite). La CSP restas intence larĝa ĉe `connect-src` (huggingface.co, jsDelivr, Anthropic/OpenAI/OpenRouter, contentcredentials.org), ĉar ĉiu gastiganto respondas al laŭvola funkcio priskribita supre; `contentcredentials.org` ne estas kontaktata rekte de la kodo de la paĝo, nur eble de la biblioteko C2PA, pro kio mi ne forigis ĝin.

Revizio: 2026-10-10

## Deveno kaj permesiloj de la modeloj (20.2.0)

Dokumentita en `NOTICE` kaj ĉi tie, nur tiom kiom eblis kontroli en la reto la 27-an de oktobro 2026:

- **CLIP** (motoro „local“): originala modelo de OpenAI, artikolo arXiv 2103.00020. Permesilo de la pezoj: kontrolenda.
- **ViT** (motoro „general“): la originala `google/vit-base-patch16-224` (Google) portas la etikedon **apache-2.0** en huggingface.co (kontrolite).
- **AST** (sono): la originala `MIT/ast-finetuned-audioset-10-10-0.4593`; BSD-3-Clause laŭ triaparta paĝo, ne konfirmita en la oficiala karto.
- La aplikaĵo ŝargas la **ONNX-konvertojn publikigitajn sub la konto `Xenova`**; la permesilo de ĉiu konverto **ne estis kontrolita** (la kartoj de Xenova ne povis esti malfermitaj), do ĝi restas „kontrolenda“.
- Precizeco laŭ specio: ankoraŭ nemezurita, tial ne deklarita.

## Historio / Ŝanĝolisto

### 20.2.0 — 2026-10-27
- Deveno kaj permesiloj de la modeloj dokumentitaj tiom kiom kontrolite; la konvertoj de Xenova restas kontrolendaj.


### 20.0.0 — 2026-10-26
- Identiga taglibro: nivelo de fido, proksimaj alternativoj, kaŭzoj de konfuzo (kalkulitaj el datumoj), propra noto, nivela filtrilo, vastigita eksporto.

### 19.2.7 — 2026-10-23
- Reĝimo Reta AI: la linio pri deveno (C2PA/metadatumoj) neniam aperis en la dua karto „Aŭtentikeco“ (ĝi legis kampon, kiu ne ekzistas); nun ĝi aperas. Enskribo `null` aŭ ne-objekta en la „alternativoj“ de la modelo ne plu forĵetas la tutan rezulton.
- CSV de la taglibro: negativaj latitudoj/longitudoj ne plu estas ŝanĝataj en tekston de la gardilo kontraŭ enŝovo de formuloj.

### 19.2.6 — 2026-10-23
- fff-kit 1.2.0: la konfirmaj dialogoj (vakigo de la taglibro, privata AI-finpunkto, enporto de profilo, vakigo de la kaŝmemoro) nun uzas la komunan alireblan dialogon de la ilaro (`FFF.dialog`) anstataŭ propra kopio kun denaska rezerva solvo; la ŝlosiloj en la retumilo nun portas la prefikson `vietar.` (`iff_cfg`, `iff_consent`, `iff_loc`, `iff_seen`, `vietar_lang` → `vietar.cfg`, `.consent`, `.loc`, `.seen`, `.lang`) kaj la malnovaj estas aŭtomate migrataj ĉe starto (ankaŭ post enporto de malnova rezerva kopio .fff.json), tiel ke la konservitaj AI-agordoj, la konsento kaj la lingvo estas konservitaj. La kontrolo de `version.json` / de la versio en la paĝo estas denove akordigitaj.

### 19.2.4 — 2026-10-22
- fff-kit 1.1.4: tuŝceloj kaj minimuma teksta grandeco; tuŝceloj/teksto korektitaj

### 19.2.3 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 kun 600 000 iteracioj, protekto kontraŭ clickjacking.

### 19.2.2 — 2026-10-22
- La tri blokaj konfirmoj de la retumilo (vakigo de la taglibro, antaŭelŝuto de modeloj, vakigo de la kaŝmemoro) estas anstataŭitaj per tradukitaj modalaj dialogoj (8 lingvoj); la averto pri blokita stokado nun estas toast.
- La propra AI-finpunkto estas validigata dum konservado: ĝi devas esti kompleta adreso https://, kaj adreso loka, privata aŭ IP-literalo postulas konfirmon antaŭ ol bildoj kaj la API-ŝlosilo povas esti senditaj tien.
- Poŝtelefone: la teksto estas almenaŭ 12 px kaj butonoj kaj kampoj havas pli grandajn tuŝcelojn sur mallarĝaj ekranoj.

### 19.1.0 — 2026-10-14
- Rezerva kopio kaj etikedado de datumoj (fff-kit).

### 19.0.1 — 2026-10-12
- La versio kaj la dato de la lasta ĝisdatigo estas montrataj en la aplikaĵo (piedlinio); versio 19.0.1 en index.html, sw.js kaj version.json (ĉefa numerado v19 konservita).

### v19 — 11 oktobro 2026 (rondo 7)
- Korektita: la ĝenerala mesaĝo „Analiza eraro.“ (kiam la modelo ne povas esti elŝutita) estas anstataŭita per apartaj klarigoj — ruliĝo de `file://`, senrete, aŭ fiasko de elŝuto/starto — plus teknikaj detaloj kaj la butono „↻ Reprovi analizon“ (testite kun blokita reto sur loka servilo).
- Versio v19 (index.html, sw.js, version.json); CSP: la haŝo de la skripto estis rekalkulita; `connect-src` restas intence larĝa (modeloj, ONNX Runtime, laŭvola reta AI).

### v18 — 11 oktobro 2026 (rondo 6)
- Aldonita: serĉa filtrilo en la Taglibro (specio, kategorio, dato) kaj butono „Presi la taglibron“ kun presa stilo, kiu konservas nur la observojn.
- Sekureco: CSP kun `script-src` per haŝo anstataŭ `'unsafe-inline'`; kontrolite per loka HTTP-servilo (la modulo kaj la interfaco ekfunkcias sen malobservoj de CSP).
- Versio v18 (index.html, sw.js, version.json).

### v17 — 11 oktobro 2026
- Korektita: ĉe `file://` transformers.js ne plu estas statike importita (CORS-eraro ĉe starto); ĝi estas ŝargata laŭpete, la interfaco restas funkcia kaj videbla averto aperas kun la paŝoj por loka HTTP-servilo.
- Korektita: strukturo kun `<main>` kaj ĝusta ordo de titoloj (h2 en dialogoj kaj kartoj); 0 malobservoj de axe-core ĉe 1280 kaj 360 px.
- Ĝisdatigita: versio v17 (index.html, sw.js, version.json), dato 2026-10-11; kontrolite, ke la modulo ŝargiĝas ĝuste per loka HTTP-servilo.
