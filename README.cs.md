# VietAR — fauna a flóra Rumunska

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · **Čeština** · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verze:** 20.3.3 · **Poslední aktualizace:** 22. 11. 2026

**Stav:** experimentální · **Offline:** plně až po prvním použití: jednou potřebuje internet pro modely (huggingface.co) a ONNX Runtime (cdn.jsdelivr.net), poté funguje z mezipaměti

Jazyky rozhraní: **rumunština, angličtina, francouzština, italština, španělština, portugalština (PT), němčina, maďarština**

**Živě / demo:** https://chiuta.github.io/VietAR/

![VietAR — snímek obrazovky](screenshot.en.png)

PWA v jediném souboru `index.html` (+ `vendor/`, `sw.js`, `manifest.webmanifest`): rozpoznává zvířata a rostliny z fotografie, z kamery (překryv „AR“) nebo ze zvuku, poskytuje orientační kontrolu signálů původu C2PA u obrázků a vede místní terénní deník (s filtrováním a tiskem). Místní engine (CLIP, 519 rumunských taxonů) běží v prohlížeči; k dispozici je také volitelný režim „online AI“.

**Upozornění: automatické určení může být chybné. Na základě této aplikace nejezte rostliny ani houby; některé druhy jsou jedovaté nebo smrtelné.** Výsledky jsou orientační, nikoli vědecká určení.

## Použití
Otevřete publikovanou stránku (GitHub Pages) nebo složku zpřístupněte statickým HTTP serverem (například `python3 -m http.server`). Z `file://` prohlížeč blokuje moduly ES: rozhraní, deník a export zůstávají použitelné a aplikace zobrazí jasnou zprávu, že určování nelze spustit (místo chyby v konzoli). Vyberte engine (Local·RO, General, Online AI) a poté: „Live AR“ (kamera), „Image“, „Sound“ nebo „Journal“.

## Deník určení (20.0.0)
Každé uložené pozorování nyní uchovává svou **úroveň jistoty** (dobrá / přiměřená / slabá shoda; „orientační“ u hub, bez procenta), **blízké alternativy** ze stejného výsledku (až 3, s procentem pouze tehdy, když ho engine poskytne) a **důvody, proč se mohou zaměnit**: stejný rod, stejná kategorie, blízké skóre, určeno pouze na úrovni skupiny. Důvody se počítají z vlastních dat aplikace (vědecký název, kategorie, skóre) a **nepopisují skutečné znaky druhu**. Můžete přidat vlastní poznámku, filtrovat podle úrovně a vše exportovat do CSV/GeoJSON (nové sloupce jsou na konci). Starší záznamy zůstávají platné. Upozornění platí: **nejezte ani se nedotýkejte ničeho na základě automatického určení; potvrďte u odborníka.**

## Co NENÍ offline / jaká data opouštějí prohlížeč
Aplikace funguje offline až poté, co byly modely poprvé staženy. Není 100% místní:
- **Modely pro určování**: při prvním použití se stahují z `huggingface.co` (váhy o velikosti desítek až stovek MB; server vidí požadavek, IP adresu a user agent, nikoli vaše obrázky). Poté se uchovávají v mezipaměti prohlížeče.
- **ONNX Runtime (WASM)**: vyžádá si ho `transformers.js` z `cdn.jsdelivr.net` (viz `VENDOR-README-VietAR.md`). Knihovny `transformers.js` a `c2pa` jsou zahrnuty lokálně ve `vendor/`.
- **C2PA**: ověření řetězce certifikátů může kontaktovat `contentcredentials.org` (povoleno v CSP).
- **Režim „Online AI“ (volitelný)**: pokud ho zvolíte a zadáte klíč API, **vybraný obrázek se odešle** na `api.anthropic.com` nebo `api.openai.com` (nebo na endpoint kompatibilní s OpenAI, v mezích CSP), po výslovném potvrzení. Klíč API se uchovává v `localStorage`, pokud nezaškrtnete „pouze pro relaci“; používejte jen klíče s limitem útraty.
- Deník (pozorování, miniatury, poloha GPS, pokud ji připojíte) zůstává pouze v prohlížeči (`localStorage`/IndexedDB); lze ho exportovat jako CSV/GeoJSON.
- V kódu není žádná analytika ani telemetrie; jediný požadavek na samotný web je `version.json` (na `file://` se přeskakuje).

## Omezení
- Místní engine porovnává vzhled se seznamem; nezná vzácné druhy.
- Kontrola autenticity (C2PA/AI) je orientační signál; nepřítomnost značek neznamená, že je obrázek autentický.
- CSP stránky již nepovoluje `'unsafe-inline'` pro skripty (vlastní skript autora se přijímá podle hashe SHA-256); `connect-src` zůstává záměrně široké, viz níže.

## Modely, přesnost a offline mezipaměť (20.1.0)

- **Zdroj modelů (zjištěno z kódu).** Engine „local“ = CLIP zero-shot (`Xenova/clip-vit-base-patch16`); engine „general“ = `Xenova/vit-base-patch16-224`; zvuk = `Xenova/ast-finetuned-audioset-10-10-0.4593`. Všechny se načítají pomocí `transformers.js` 3.8.1 (součást `vendor/`) z `huggingface.co` jako konverze ONNX zveřejněné pod účtem `Xenova`; původní autory a licenci každého modelu je třeba potvrdit na jeho kartě modelu: **k ověření**.
- **Přesnost: k ověření.** V kódu ani v tomto repozitáři neexistuje žádná změřená přesnost, ať už pro jednotlivé druhy, nebo celková, a žádná se zde netvrdí. Rozhraní zobrazuje pouze kvalitativní úroveň jistoty (dobrá / přiměřená / slabá shoda), nikoli ověřenou míru. Vzácné druhy nejsou pokryty (viz Omezení).
- **Offline mezipaměť.** `transformers.js` uchovává stažené modely v Cache API prohlížeče (`useBrowserCache`). Novinka ve verzi 20.1.0: po „Prepare offline“ aplikace požádá prohlížeč o trvalé úložiště (`navigator.storage.persist()`), takže je menší pravděpodobnost, že mezipaměť bude vymazána; prohlížeč může odmítnout a tlačítko „clear caches“ stále odstraní vše. Nebyla přidána žádná závislost; nic neopouští prohlížeč.

## Licence
Autorův kód a vlastní texty: TRADE-FREE + MIT (hlavička `index.html`; viz `LICENSE`). Knihovny ve `vendor/` (transformers.js, c2pa-web, c2pa), ONNX Runtime načítaný z jsDelivr, modely stahované z huggingface.co a vložená písma mají **vlastní licence a nevztahuje se na ně CC0**; seznam a podmínky jsou v `NOTICE` (při každé aktualizaci znovu potvrdit z původních balíčků).

## Režim „Online AI“ (opt-in)
Obrázek opustí zařízení směrem ke třetím stranám **pouze** tehdy, když: (1) zvolíte engine „Online AI“, (2) zadáte vlastní klíč API a (3) potvrdíte v dialogu „Send to online AI“. Potvrzení se v tomto prohlížeči pamatuje, dokud v ⚙ nestisknete „Forget the key now“. Enginy „Local · RO“ a „General“ nikam neodesílají obrázky. Při načtení stránky se neprovádí žádný externí požadavek (ověřeno). CSP zůstává u `connect-src` záměrně široké (huggingface.co, jsDelivr, Anthropic/OpenAI/OpenRouter, contentcredentials.org), protože každý hostitel odpovídá volitelné funkci popsané výše; na `contentcredentials.org` se kód stránky přímo nedotazuje, případně jen knihovna C2PA, proto jsem ho neodstranil.

Audit: 2026-10-10

## Původ a licence modelů (20.2.0)

Zdokumentováno v `NOTICE` a zde, pouze v rozsahu, v jakém to bylo možné ověřit na webu dne 27. 10. 2026:

- **CLIP** (engine „local“): původní model od OpenAI, článek arXiv 2103.00020. Licence vah: k ověření.
- **ViT** (engine „general“): původní `google/vit-base-patch16-224` (Google) má na huggingface.co štítek **apache-2.0** (ověřeno).
- **AST** (zvuk): původní `MIT/ast-finetuned-audioset-10-10-0.4593`; BSD-3-Clause podle stránky třetí strany, na oficiální kartě nepotvrzeno.
- Aplikace načítá **konverze ONNX zveřejněné pod účtem `Xenova`**; licence jednotlivých konverzí **nebyla ověřena** (karty Xenova se nepodařilo otevřít), proto zůstává „k ověření“.
- Přesnost podle druhů: stále neměřena, proto neuvedena.

## Historie / Seznam změn

### 20.2.0 — 2026-10-27
- Původ a licence modelů zdokumentovány v rozsahu ověření; konverze Xenova zůstávají k ověření.


### 20.0.0 — 2026-10-26
- Deník určení: úroveň jistoty, blízké alternativy, důvody záměny (počítané z dat), vlastní poznámka, filtr úrovně, rozšířený export.

### 19.2.7 — 2026-10-23
- Režim Online AI: řádek původu (C2PA/metadata) se nikdy nezobrazoval ve druhé kartě „Autenticita“ (četl pole, které neexistuje); nyní se zobrazuje. Položka `null` nebo jiná než objekt v „alternativách“ modelu již nezahodí celý výsledek.
- CSV deníku: záporná zeměpisná šířka/délka se již ochranou proti injekci vzorců nepřevádí na text.

### 19.2.6 — 2026-10-23
- fff-kit 1.2.0: potvrzovací dialogy (vymazání deníku, soukromý endpoint AI, import profilu, vymazání mezipaměti) nyní používají sdílený přístupný dialog kitu (`FFF.dialog`) místo vlastní kopie s nativní záložní variantou; klíče prohlížeče nyní nesou předponu `vietar.` (`iff_cfg`, `iff_consent`, `iff_loc`, `iff_seen`, `vietar_lang` → `vietar.cfg`, `.consent`, `.loc`, `.seen`, `.lang`) a ty staré se při spuštění automaticky migrují (i po importu staré zálohy .fff.json), takže uložená nastavení AI, souhlas a jazyk zůstanou zachovány. `version.json` / kontrola verze na stránce jsou opět sladěny.

### 19.2.4 — 2026-10-22
- fff-kit 1.1.4: dotykové cíle a minimální velikost textu; opraveny dotykové cíle/text

### 19.2.3 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600 000 iterací, ochrana proti clickjackingu.

### 19.2.2 — 2026-10-22
- Tři blokující potvrzení prohlížeče (vymazání deníku, předběžné stažení modelů, vymazání mezipaměti) jsou nahrazena přeloženými modálními dialogy (8 jazyků); upozornění na zablokované úložiště je nyní toast.
- Vlastní endpoint AI se při ukládání ověřuje: musí to být úplná adresa https:// a adresa, která je místní, soukromá nebo literál IP, vyžaduje potvrzení, než se tam smí odeslat obrázky a klíč API.
- Mobil: text má alespoň 12 px a tlačítka a pole mají na úzkých obrazovkách větší dotykové cíle.

### 19.1.0 — 2026-10-14
- Záloha a označování dat (fff-kit).

### 19.0.1 — 2026-10-12
- Verze a datum poslední aktualizace se zobrazují v aplikaci (patička); verze 19.0.1 v index.html, sw.js a version.json (zachováno hlavní číslování v19).

### v19 — 11. října 2026 (kolo 7)
- Opraveno: obecná zpráva „Analysis error.“ (když nelze stáhnout model) je nahrazena samostatnými vysvětleními — spuštění z `file://`, offline nebo selhání stažení/spuštění — plus technické podrobnosti a tlačítko „↻ Retry analysis“ (testováno s blokovanou sítí na místním serveru).
- Verze v19 (index.html, sw.js, version.json); CSP: hash skriptu byl přepočítán; `connect-src` zůstává záměrně široké (modely, ONNX Runtime, volitelná online AI).

### v18 — 11. října 2026 (kolo 6)
- Přidáno: vyhledávací filtr v Deníku (druh, kategorie, datum) a tlačítko „Vytisknout deník“ s tiskovým stylem, který ponechá pouze pozorování.
- Bezpečnost: CSP se `script-src` podle hashe místo `'unsafe-inline'`; ověřeno přes místní HTTP server (modul a rozhraní se spouštějí bez porušení CSP).
- Verze v18 (index.html, sw.js, version.json).

### v17 — 11. října 2026
- Opraveno: na `file://` se transformers.js již neimportuje staticky (chyba CORS při spuštění); načítá se na vyžádání, rozhraní zůstává funkční a zobrazí se viditelné upozornění s kroky pro místní HTTP server.
- Opraveno: struktura s `<main>` a správné pořadí nadpisů (h2 v dialozích a kartách); 0 porušení axe-core při 1280 a 360 px.
- Aktualizováno: verze v17 (index.html, sw.js, version.json), datum 2026-10-11; ověřeno, že se modul správně načítá přes místní HTTP server.
