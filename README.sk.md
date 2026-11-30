# VietAR — fauna a flóra Rumunska

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · **Slovenčina** · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzia:** 20.3.3 · **Posledná aktualizácia:** 22. novembra 2026

**Stav:** experimentálny · **Offline:** úplne funguje až po prvom použití: raz potrebuje internet pre modely (huggingface.co) a ONNX Runtime (cdn.jsdelivr.net), potom funguje z vyrovnávacej pamäte

Jazyky rozhrania: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

**Živá verzia / demo:** https://chiuta.github.io/VietAR/

![VietAR — snímka obrazovky](screenshot.en.png)

PWA v jedinom súbore `index.html` (+ `vendor/`, `sw.js`, `manifest.webmanifest`): rozpoznáva zvieratá a rastliny z fotografie, z kamery (vrstva „AR“) alebo zo zvuku, orientačne kontroluje signály pôvodu obrázkov C2PA a vedie miestny terénny denník (s filtrovaním a tlačou). Lokálny engine (CLIP, 519 rumunských taxónov) beží v prehliadači; k dispozícii je aj voliteľný režim „online AI“.

**Upozornenie: automatická identifikácia môže byť chybná. Nejedzte rastliny ani huby na základe tejto aplikácie; niektoré druhy sú jedovaté alebo smrteľné.** Výsledky sú orientačné, nie vedecké určenie.

## Použitie
Otvorte zverejnenú stránku (GitHub Pages) alebo sprístupnite priečinok statickým HTTP serverom (napríklad `python3 -m http.server`). Z `file://` prehliadač blokuje moduly ES: rozhranie, denník a export zostávajú použiteľné a aplikácia zobrazí jasnú správu, že identifikáciu nemožno spustiť (namiesto chyby v konzole). Vyberte engine (Lokálny · RO, Všeobecný, Online AI), potom: „Live AR“ (kamera), „Obrázok“, „Zvuk“ alebo „Denník“.

## Denník identifikácií (20.0.0)
Každé uložené pozorovanie si teraz uchováva svoju **úroveň istoty** (dobrá / primeraná / slabá zhoda; „orientačne“ pre huby, bez percenta), **blízke alternatívy** z toho istého výsledku (až 3, s percentom iba vtedy, keď ho engine poskytne) a **dôvody možnej zámeny**: rovnaký rod, rovnaká kategória, blízke skóre, určené iba na úrovni skupiny. Dôvody sa vypočítavajú z vlastných údajov aplikácie (vedecký názov, kategória, skóre) a **nepopisujú skutočné znaky druhu**. Môžete pridať vlastnú poznámku, filtrovať podľa úrovne a exportovať všetko do CSV/GeoJSON (nové stĺpce idú na koniec). Staršie záznamy zostávajú platné. Upozornenie platí naďalej: **nejedzte ani sa nedotýkajte ničoho na základe automatickej identifikácie; potvrďte to u odborníka.**

## Čo NIE JE offline / aké údaje opúšťajú prehliadač
Aplikácia funguje offline až po prvom stiahnutí modelov. Nie je 100 % lokálna:
- **Identifikačné modely**: pri prvom použití sa sťahujú z `huggingface.co` (váhy od desiatok do stoviek MB; server vidí požiadavku, adresu IP a user agenta, nie vaše obrázky). Potom sa uchovávajú vo vyrovnávacej pamäti prehliadača.
- **ONNX Runtime (WASM)**: vyžiada si ho `transformers.js` z `cdn.jsdelivr.net` (pozri `VENDOR-README-VietAR.md`). Knižnice `transformers.js` a `c2pa` sú lokálne súčasťou `vendor/`.
- **C2PA**: overenie reťazca certifikátov môže kontaktovať `contentcredentials.org` (povolené v CSP).
- **Režim „Online AI“ (voliteľný)**: ak ho zvolíte a zadáte kľúč API, **vybraný obrázok sa odošle** na `api.anthropic.com` alebo `api.openai.com` (alebo na koncový bod kompatibilný s OpenAI, podľa CSP) po výslovnom potvrdení. Kľúč API sa uchováva v `localStorage`, pokiaľ nezaškrtnete „iba pre reláciu“; používajte len kľúče s limitom výdavkov.
- Denník (pozorovania, miniatúry, poloha GPS, ak ju pripojíte) zostáva iba v prehliadači (`localStorage`/IndexedDB); možno ho exportovať ako CSV/GeoJSON.
- V kóde nie je žiadna analytika ani telemetria; jediná požiadavka na samotný web je `version.json` (na `file://` sa preskakuje).

## Obmedzenia
- Lokálny engine porovnáva vzhľad so zoznamom; nepozná vzácne druhy.
- Kontrola autenticity (C2PA/AI) je orientačný signál; neprítomnosť značiek neznamená, že je obrázok autentický.
- CSP na stránke už nepovoľuje `'unsafe-inline'` pre skripty (autorov vlastný skript sa akceptuje podľa hashu SHA-256); `connect-src` zostáva zámerne široký, pozri nižšie.

## Modely, presnosť a offline vyrovnávacia pamäť (20.1.0)

- **Zdroj modelov (prečítané z kódu).** Engine „local“ = CLIP zero-shot (`Xenova/clip-vit-base-patch16`); engine „general“ = `Xenova/vit-base-patch16-224`; zvuk = `Xenova/ast-finetuned-audioset-10-10-0.4593`. Všetky sa načítavajú pomocou `transformers.js` 3.8.1 (súčasť `vendor/`) z `huggingface.co` ako konverzie ONNX zverejnené pod účtom `Xenova`; pôvodných autorov a licenciu každého modelu treba potvrdiť na karte modelu: **na overenie**.
- **Presnosť: na overenie.** V kóde ani v tomto repozitári neexistuje nameraná presnosť, ani podľa druhu, ani celková, a tu sa netvrdí. Rozhranie zobrazuje iba kvalitatívnu úroveň istoty (dobrá / primeraná / slabá zhoda), nie overenú mieru. Vzácne druhy nie sú pokryté (pozri Obmedzenia).
- **Offline vyrovnávacia pamäť.** `transformers.js` uchováva stiahnuté modely v rozhraní Cache API prehliadača (`useBrowserCache`). Novinka v 20.1.0: po „Pripraviť offline“ aplikácia požiada prehliadač o trvalé úložisko (`navigator.storage.persist()`), takže je menej pravdepodobné, že sa vyrovnávacia pamäť odstráni; prehliadač môže odmietnuť a tlačidlo „vymazať vyrovnávacie pamäte“ stále odstráni všetko. Nepridala sa žiadna závislosť; nič neopúšťa prehliadač.

## Licencia
Autorov kód a vlastné texty: TRADE-FREE + MIT (hlavička `index.html`; pozri `LICENSE`). Knižnice vo `vendor/` (transformers.js, c2pa-web, c2pa), ONNX Runtime načítaný z jsDelivr, modely stiahnuté z huggingface.co a vložené písma majú **vlastné licencie a nevzťahuje sa na ne CC0**; zoznam a podmienky sú v `NOTICE` (pri každej aktualizácii sa majú znovu potvrdiť z pôvodných balíkov).

## Režim „Online AI“ (voliteľný)
Obrázok odíde tretím stranám **iba** ak: (1) zvolíte engine „Online AI“, (2) zadáte vlastný kľúč API a (3) potvrdíte v dialógu „Odoslať online AI“. Potvrdenie sa v tomto prehliadači pamätá, kým nestlačíte „Zabudnúť kľúč teraz“ v ⚙. Enginy „Lokálny · RO“ a „Všeobecný“ neposielajú obrázky nikam. Pri načítaní stránky sa nevykoná žiadna externá požiadavka (overené). CSP zostáva pri `connect-src` zámerne široká (huggingface.co, jsDelivr, Anthropic/OpenAI/OpenRouter, contentcredentials.org), pretože každý hostiteľ zodpovedá voliteľnej funkcii opísanej vyššie; `contentcredentials.org` kód stránky priamo nekontaktuje, iba prípadne knižnica C2PA, preto som ho neodstránil.

Audit: 2026-10-10

## Pôvod modelov a licencie (20.2.0)

Zdokumentované v `NOTICE` a tu, iba v rozsahu, v akom sa dalo overiť na webe 27. okt. 2026:

- **CLIP** (engine „local“): pôvodný model od OpenAI, štúdia arXiv 2103.00020. Licencia váh: na overenie.
- **ViT** (engine „general“): pôvodný `google/vit-base-patch16-224` (Google) má na huggingface.co značku **apache-2.0** (overené).
- **AST** (zvuk): pôvodný `MIT/ast-finetuned-audioset-10-10-0.4593`; BSD-3-Clause podľa stránky tretej strany, na oficiálnej karte nepotvrdené.
- Aplikácia načítava **konverzie ONNX zverejnené pod účtom `Xenova`**; licencia každej konverzie **nebola overená** (karty Xenova sa nepodarilo otvoriť), preto zostáva „na overenie“.
- Presnosť podľa druhu: stále nameraná nie je, preto sa neuvádza.

## História / Zoznam zmien

### 20.2.0 — 2026-10-27
- Pôvod modelov a licencie zdokumentované v rozsahu, v akom sa dali overiť; konverzie Xenova zostávajú na overenie.


### 20.0.0 — 2026-10-26
- Denník identifikácií: úroveň istoty, blízke alternatívy, dôvody zámeny (vypočítané z údajov), vlastná poznámka, filter podľa úrovne, rozšírený export.

### 19.2.7 — 2026-10-23
- Režim Online AI: riadok o pôvode (C2PA/metadáta) sa v druhej karte „Autenticita“ nikdy nezobrazil (čítal neexistujúce pole); teraz sa zobrazuje. Záznam `null` alebo iný než objekt v „alternatívach“ modelu už nezahodí celý výsledok.
- CSV denníka: záporná zemepisná šírka/dĺžka sa už ochranou proti vloženiu vzorcov nemení na text.

### 19.2.6 — 2026-10-23
- fff-kit 1.2.0: potvrdzovacie dialógy (vymazanie denníka, súkromný koncový bod AI, import profilu, vymazanie vyrovnávacej pamäte) teraz používajú spoločný prístupný dialóg súpravy (`FFF.dialog`) namiesto vlastnej kópie s natívnou záložnou možnosťou; kľúče prehliadača teraz nesú predponu `vietar.` (`iff_cfg`, `iff_consent`, `iff_loc`, `iff_seen`, `vietar_lang` → `vietar.cfg`, `.consent`, `.loc`, `.seen`, `.lang`) a staré sa pri štarte automaticky migrujú (aj po importe starej zálohy .fff.json), takže uložené nastavenia AI, súhlas a jazyk sa zachovajú. Kontrola verzie `version.json` / na stránke je opäť zosúladená.

### 19.2.4 — 2026-10-22
- fff-kit 1.1.4: dotykové plochy a minimálna veľkosť textu; dotykové plochy/text opravené

### 19.2.3 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600 000 iterácií, ochrana proti clickjackingu.

### 19.2.2 — 2026-10-22
- Tri blokujúce potvrdenia prehliadača (vymazanie denníka, vopred stiahnutie modelov, vymazanie vyrovnávacej pamäte) sú nahradené preloženými modálnymi dialógmi (8 jazykov); upozornenie na zablokované úložisko je teraz toast.
- Vlastný koncový bod AI sa pri ukladaní overuje: musí to byť úplná adresa https://, a adresa, ktorá je lokálna, súkromná alebo IP literál, si vyžiada potvrdenie, kým sa na ňu môžu odoslať obrázky a kľúč API.
- Mobil: text má najmenej 12 px a tlačidlá a polia majú na úzkych obrazovkách väčšie dotykové plochy.

### 19.1.0 — 2026-10-14
- Záloha a označovanie údajov (fff-kit).

### 19.0.1 — 2026-10-12
- Verzia a dátum poslednej aktualizácie sa zobrazujú v aplikácii (päta); verzia 19.0.1 v index.html, sw.js a version.json (hlavné číslovanie v19 zachované).

### v19 — 11. októbra 2026 (7. kolo)
- Opravené: všeobecná správa „Chyba analýzy.“ (keď sa model nedá stiahnuť) je nahradená samostatnými vysvetleniami — spustenie z `file://`, offline alebo zlyhanie sťahovania/spustenia — plus technickými podrobnosťami a tlačidlom „↻ Zopakovať analýzu“ (otestované s blokovanou sieťou na lokálnom serveri).
- Verzia v19 (index.html, sw.js, version.json); CSP: hash skriptu prepočítaný; `connect-src` zostáva zámerne široký (modely, ONNX Runtime, voliteľné online AI).

### v18 — 11. októbra 2026 (6. kolo)
- Pridané: vyhľadávací filter v Denníku (druh, kategória, dátum) a tlačidlo „Vytlačiť denník“ s tlačovým štýlom, ktorý ponecháva iba pozorovania.
- Bezpečnosť: CSP so `script-src` podľa hashu namiesto `'unsafe-inline'`; overené cez lokálny HTTP server (modul a rozhranie sa spúšťajú bez porušení CSP).
- Verzia v18 (index.html, sw.js, version.json).

### v17 — 11. októbra 2026
- Opravené: na `file://` sa transformers.js už neimportuje staticky (chyba CORS pri štarte); načíta sa na požiadanie, rozhranie zostáva funkčné a zobrazí sa viditeľné upozornenie s krokmi pre lokálny HTTP server.
- Opravené: štruktúra s `<main>` a správne poradie nadpisov (h2 v dialógoch a kartách); 0 porušení axe-core pri 1280 a 360 px.
- Aktualizované: verzia v17 (index.html, sw.js, version.json), dátum 2026-10-11; overené, že sa modul správne načíta cez lokálny HTTP server.
