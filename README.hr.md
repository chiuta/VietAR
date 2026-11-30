# VietAR — fauna i flora Rumunjske

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · **Hrvatski** · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzija:** 20.3.3 · **Posljednje ažuriranje:** 22. studenoga 2026.

**Status:** eksperimentalno · **Izvan mreže:** potpuno radi tek nakon prve uporabe: jednom treba internet za modele (huggingface.co) i ONNX Runtime (cdn.jsdelivr.net), zatim radi iz predmemorije

Jezici sučelja: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

**Uživo / demo:** https://chiuta.github.io/VietAR/

![VietAR — snimka zaslona](screenshot.en.png)

PWA u jednom `index.html` (+ `vendor/`, `sw.js`, `manifest.webmanifest`): prepoznaje životinje i biljke s fotografije, kamere (sloj „AR”) ili zvuka, orijentacijski provjerava C2PA signale podrijetla slika i vodi lokalni terenski dnevnik (može se filtrirati i ispisati). Lokalni mehanizam (CLIP, 519 rumunjskih svojti) radi u pregledniku; dostupan je i neobavezni način „online UI”.

**Upozorenje: automatska identifikacija može biti pogrešna. Ne jedite biljke ni gljive na temelju ove aplikacije; neke su vrste otrovne ili smrtonosne.** Rezultati su orijentacijski, a ne znanstveno određivanje.

## Uporaba
Otvorite objavljenu stranicu (GitHub Pages) ili poslužite mapu statičkim HTTP poslužiteljem (na primjer `python3 -m http.server`). S `file://` preglednik blokira ES module: sučelje, dnevnik i izvoz ostaju upotrebljivi, a aplikacija prikazuje jasnu poruku da se identifikacija ne može pokrenuti (umjesto pogreške u konzoli). Odaberite mehanizam (Lokalni · RO, Opći, Online UI), zatim: „Live AR” (kamera), „Slika”, „Zvuk” ili „Dnevnik”.

## Dnevnik identifikacija (20.0.0)
Svako spremljeno opažanje sada čuva svoju **razinu pouzdanosti** (dobro / umjereno / slabo podudaranje; „orijentacijski” za gljive, bez postotka), **bliske alternative** iz istog rezultata (do 3, s postotkom samo kada ga mehanizam daje) i **razloge zbog kojih se mogu pomiješati**: isti rod, ista kategorija, blizak rezultat, određeno samo na razini skupine. Razlozi se izračunavaju iz vlastitih podataka aplikacije (znanstveni naziv, kategorija, rezultat) i **ne opisuju stvarna obilježja vrste**. Možete dodati vlastitu bilješku, filtrirati po razini i izvesti sve u CSV/GeoJSON (novi stupci idu na kraj). Stariji unosi ostaju valjani. Upozorenje ostaje: **ne jedite i ne dirajte ništa na temelju automatske identifikacije; potvrdite kod stručnjaka.**

## Što NIJE izvan mreže / koji podaci napuštaju preglednik
Aplikacija radi izvan mreže tek nakon što se modeli prvi put preuzmu. Nije 100 % lokalna:
- **Modeli za identifikaciju**: pri prvoj uporabi preuzimaju se s `huggingface.co` (težine od deseci do stotina MB; poslužitelj vidi zahtjev, IP adresu i korisničkog agenta, ne vaše slike). Zatim se čuvaju u predmemoriji preglednika.
- **ONNX Runtime (WASM)**: traži ga `transformers.js` s `cdn.jsdelivr.net` (vidi `VENDOR-README-VietAR.md`). Knjižnice `transformers.js` i `c2pa` uključene su lokalno u `vendor/`.
- **C2PA**: provjera lanca certifikata može kontaktirati `contentcredentials.org` (dopušteno u CSP-u).
- **Način „online UI” (neobavezan)**: ako ga odaberete i unesete API ključ, **odabrana slika se šalje** na `api.anthropic.com` ili `api.openai.com` (ili na krajnju točku kompatibilnu s OpenAI-jem, podložno CSP-u), nakon izričite potvrde. API ključ čuva se u `localStorage`, osim ako označite „samo za sesiju”; koristite samo ključeve s ograničenjem potrošnje.
- Dnevnik (opažanja, sličice, GPS lokacija ako je priložite) ostaje samo u pregledniku (`localStorage`/IndexedDB); može se izvesti kao CSV/GeoJSON.
- U kodu nema analitike ni telemetrije; jedini zahtjev prema samom web-mjestu je `version.json` (preskače se na `file://`).

## Ograničenja
- Lokalni mehanizam uspoređuje izgled s popisom; ne poznaje rijetke vrste.
- Provjera autentičnosti (C2PA/UI) orijentacijski je signal; izostanak oznaka ne znači da je slika autentična.
- CSP na stranici više ne dopušta `'unsafe-inline'` za skripte (autorova vlastita skripta prihvaća se prema SHA-256 sažetku); `connect-src` namjerno ostaje širok, vidi dolje.

## Modeli, točnost i predmemorija izvan mreže (20.1.0)

- **Izvor modela (pročitano iz koda).** Mehanizam „local” = CLIP zero-shot (`Xenova/clip-vit-base-patch16`); mehanizam „general” = `Xenova/vit-base-patch16-224`; zvuk = `Xenova/ast-finetuned-audioset-10-10-0.4593`. Svi se učitavaju pomoću `transformers.js` 3.8.1 (uključen u `vendor/`) s `huggingface.co` kao ONNX konverzije objavljene pod računom `Xenova`; izvorne autore i licenciju svakog modela treba potvrditi na kartici modela: **za provjeru**.
- **Točnost: za provjeru.** U kodu ni u ovom repozitoriju ne postoji izmjerena točnost, ni po vrsti ni ukupna, i ovdje se ne tvrdi. Sučelje prikazuje samo kvalitativnu razinu pouzdanosti (dobro / umjereno / slabo podudaranje), a ne provjerenu stopu. Rijetke vrste nisu obuhvaćene (vidi Ograničenja).
- **Predmemorija izvan mreže.** `transformers.js` čuva preuzete modele u Cache API-ju preglednika (`useBrowserCache`). Novo u 20.1.0: nakon „Pripremi za rad izvan mreže” aplikacija od preglednika traži trajnu pohranu (`navigator.storage.persist()`), pa je manja vjerojatnost da će predmemorija biti uklonjena; preglednik može odbiti, a gumb „očisti predmemorije” i dalje uklanja sve. Nije dodana nijedna ovisnost; ništa ne napušta preglednik.

## Licencija
Autorov kod i vlastiti tekstovi: TRADE-FREE + MIT (zaglavlje `index.html`; vidi `LICENSE`). Knjižnice u `vendor/` (transformers.js, c2pa-web, c2pa), ONNX Runtime učitan s jsDelivr-a, modeli preuzeti s huggingface.co i ugrađeni fontovi imaju **vlastite licencije i nisu obuhvaćeni CC0-om**; popis i uvjeti nalaze se u `NOTICE` (treba ih ponovno potvrditi iz izvornih paketa pri svakom ažuriranju).

## Način „online UI” (po izboru)
Slika odlazi trećim stranama **samo** ako: (1) odaberete mehanizam „Online UI”, (2) unesete vlastiti API ključ i (3) potvrdite u dijalogu „Pošalji online UI-ju”. Potvrda se pamti u ovom pregledniku dok ne pritisnete „Zaboravi ključ sada” u ⚙. Mehanizmi „Lokalni · RO” i „Opći” ne šalju slike nikamo. Kada se stranica učita, ne šalje se nijedan vanjski zahtjev (provjereno). CSP namjerno ostaje širok kod `connect-src` (huggingface.co, jsDelivr, Anthropic/OpenAI/OpenRouter, contentcredentials.org) jer svaki host odgovara neobaveznoj značajci opisanoj gore; `contentcredentials.org` kod stranice ne poziva izravno, nego ga eventualno poziva samo knjižnica C2PA, zato ga nisam uklonio.

Revizija: 2026-10-10

## Podrijetlo modela i licencije (20.2.0)

Dokumentirano u `NOTICE` i ovdje, samo koliko se moglo provjeriti na webu 27. lis. 2026.:

- **CLIP** (mehanizam „local”): izvorni model tvrtke OpenAI, rad arXiv 2103.00020. Licencija težina: za provjeru.
- **ViT** (mehanizam „general”): izvorni `google/vit-base-patch16-224` (Google) nosi oznaku **apache-2.0** na huggingface.co (provjereno).
- **AST** (zvuk): izvorni `MIT/ast-finetuned-audioset-10-10-0.4593`; BSD-3-Clause prema stranici treće strane, nije potvrđeno na službenoj kartici.
- Aplikacija učitava **ONNX konverzije objavljene pod računom `Xenova`**; licencija svake konverzije **nije provjerena** (Xenova kartice nije bilo moguće otvoriti), pa ostaje „za provjeru”.
- Točnost po vrsti: i dalje neizmjerena, stoga se ne navodi.

## Povijest / Dnevnik promjena

### 20.2.0 — 2026-10-27
- Podrijetlo modela i licencije dokumentirani koliko je provjereno; Xenova konverzije ostaju za provjeru.


### 20.0.0 — 2026-10-26
- Dnevnik identifikacija: razina pouzdanosti, bliske alternative, razlozi za miješanje (izračunati iz podataka), vlastita bilješka, filtar po razini, prošireni izvoz.

### 19.2.7 — 2026-10-23
- Način online UI: redak podrijetla (C2PA/metapodaci) nikada se nije prikazivao u drugoj kartici „Autentičnost” (čitao je polje koje ne postoji); sada se prikazuje. Unos `null` ili koji nije objekt u „alternativama” modela više ne odbacuje cijeli rezultat.
- CSV dnevnika: negativna zemljopisna širina/dužina više se ne pretvaraju u tekst zaštitom od ubacivanja formula.

### 19.2.6 — 2026-10-23
- fff-kit 1.2.0: dijalozi potvrde (brisanje dnevnika, privatna krajnja točka UI-ja, uvoz profila, brisanje predmemorije) sada koriste zajednički pristupačan dijalog kompleta (`FFF.dialog`) umjesto vlastite kopije s izvornom rezervnom varijantom; ključevi preglednika sada nose prefiks `vietar.` (`iff_cfg`, `iff_consent`, `iff_loc`, `iff_seen`, `vietar_lang` → `vietar.cfg`, `.consent`, `.loc`, `.seen`, `.lang`), a stari se automatski migriraju pri pokretanju (i nakon uvoza stare .fff.json sigurnosne kopije), tako da spremljene postavke UI-ja, privola i jezik ostaju sačuvani. Provjera verzije `version.json` / na stranici ponovno je usklađena.

### 19.2.4 — 2026-10-22
- fff-kit 1.1.4: ciljevi dodira i najmanja veličina teksta; ciljevi dodira/tekst ispravljeni

### 19.2.3 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600.000 iteracija, zaštita od clickjackinga.

### 19.2.2 — 2026-10-22
- Tri blokirajuće potvrde preglednika (brisanje dnevnika, prethodno preuzimanje modela, brisanje predmemorije) zamijenjene su prevedenim modalnim dijalozima (8 jezika); upozorenje o blokiranoj pohrani sada je toast.
- Prilagođena krajnja točka UI-ja provjerava se pri spremanju: mora biti potpuna adresa https://, a adresa koja je lokalna, privatna ili IP literal traži potvrdu prije nego što joj se mogu poslati slike i API ključ.
- Mobilno: tekst je najmanje 12 px, a gumbi i polja imaju veće ciljeve dodira na uskim zaslonima.

### 19.1.0 — 2026-10-14
- Sigurnosna kopija i označavanje podataka (fff-kit).

### 19.0.1 — 2026-10-12
- Verzija i datum posljednjeg ažuriranja prikazuju se u aplikaciji (podnožje); verzija 19.0.1 u index.html, sw.js i version.json (glavna numeracija v19 zadržana).

### v19 — 11. listopada 2026. (7. krug)
- Ispravljeno: opća poruka „Pogreška analize.” (kada se model ne može preuzeti) zamijenjena je zasebnim objašnjenjima — pokretanje s `file://`, izvan mreže ili neuspjeh preuzimanja/pokretanja — uz tehničke pojedinosti i gumb „↻ Ponovi analizu” (testirano s blokiranom mrežom na lokalnom poslužitelju).
- Verzija v19 (index.html, sw.js, version.json); CSP: sažetak skripte ponovno izračunat; `connect-src` namjerno ostaje širok (modeli, ONNX Runtime, neobavezni online UI).

### v18 — 11. listopada 2026. (6. krug)
- Dodano: filtar pretraživanja u Dnevniku (vrsta, kategorija, datum) i gumb „Ispiši dnevnik” sa stilom ispisa koji zadržava samo opažanja.
- Sigurnost: CSP sa `script-src` prema sažetku umjesto `'unsafe-inline'`; provjereno preko lokalnog HTTP poslužitelja (modul i sučelje pokreću se bez kršenja CSP-a).
- Verzija v18 (index.html, sw.js, version.json).

### v17 — 11. listopada 2026.
- Ispravljeno: na `file://` transformers.js se više ne uvozi statički (CORS pogreška pri pokretanju); učitava se na zahtjev, sučelje ostaje funkcionalno i pojavljuje se vidljivo upozorenje s koracima za lokalni HTTP poslužitelj.
- Ispravljeno: struktura s `<main>` i ispravan redoslijed naslova (h2 u dijalozima i karticama); 0 prekršaja axe-core pri 1280 i 360 px.
- Ažurirano: verzija v17 (index.html, sw.js, version.json), datum 2026-10-11; provjereno da se modul ispravno učitava preko lokalnog HTTP poslužitelja.
