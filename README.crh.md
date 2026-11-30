# VietAR — Romaniya hayvanat ve nebatat dünyası

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · **Qırımtatarca** · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Sürüm:** 20.3.3 · **Soñki yañartuv:** 2026 senesi noyabrniñ 22-si

**Vaziyet:** tecribe · **Oflayn:** ilk qullanuvdan soñ tam çalışa: modeller (huggingface.co) ve ONNX Runtime (cdn.jsdelivr.net) içün bir kere internet kerek, soñra keşten çalışa

Yüzey tilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

**Canlı / demo:** https://chiuta.github.io/VietAR/

![VietAR — ekran körünişi](screenshot.en.png)

Bir `index.html` dosyasından (+ `vendor/`, `sw.js`, `manifest.webmanifest`) ibaret PWA: hayvanlarnı ve nebatlarnı fotoürnekten, kameradan ("AR" qatlamı) yaki sesten tanıy, resimlerniñ C2PA menşe işaretleri içün işaret mahiyetinde teşkerüv yapa ve yerli saha gündeligi tuta (süzülip ve basıp çıqarıla). Yerli motor (CLIP, Romaniyanıñ 519 taksonı) tarayıcıda çalışa; ihtiyariy "onlayn yapay zekâ" rejimi de bar.

**Tenbih: avtomatik tanuv yañlış ola bilir. Bu ilovağa dayanıp nebat yaki mantar yemeñiz; bazı türler zeherli yaki ölümli.** Netijeler işaret mahiyetindedir, ilmiy kesimlev degil.

## Qullanuv
Neşir etilgen saifeni (GitHub Pages) açıñız yaki klasörni statik HTTP serveri ile beriñiz (meselâ `python3 -m http.server`). `file://` üzerinden tarayıcı ES modullerini bloklay: yüzey, gündelik ve ihraç qullanışlı qala, ilova ise tanuvnıñ başlanamayacağını (konsol hatası yerine) añlaşıqlı bir haber ile bildire. Motornı saylañız (Yerli · RO, Umumiy, Onlayn YZ), soñra: "Canlı AR" (kamera), "Resim", "Ses" yaki "Gündelik".

## Tanuv gündeligi (20.0.0)
Saqlanğan er bir közetüv endi öz **ışanç derecesini** (yahşı / orta / zayıf muvafıqlıq; mantarlar içün "işaret mahiyetinde", yüzdesiz), şu netijeden **yaqın alternativlerni** (3-ke qadar; yüzde yalnız motor berse) ve **qarıştırılma sebeplerini** saqlay: aynı cins, aynı kategoriya, yaqın puan, yalnız topar seviyesinde tanılğan. Sebepler ilovanıñ öz malümatlarından (ilmiy ad, kategoriya, puan) esaplana ve **türniñ aqiqiy alametlerini tasvirlemey**. Öz notuñıznı ekley, derece boyunca süze ve er şeyni CSV/GeoJSON olaraq ihraç ete bilesiñiz (yañı sütunlar soñda). Eski yazılar yaramlı qala. Tenbih ayarlı qala: **avtomatik tanuvğa dayanıp ne yemeñiz ne de qol tiygizmeñiz; mutahassıs ile tasdiqlañız.**

## Oflayn OLMAĞANLAR / tarayıcıdan çıqqan malümat
İlova yalnız modeller ilk kere yüklengennen soñ oflayn çalışa. Bu %100 yerli degil:
- **Tanuv modelleri**: ilk qullanuvda `huggingface.co` adresinden yüklene (on-yüzlerce MB ağırlıqlar; server talapnı, IP adresini ve qullanıcı agentini köre, resimleriñizni degil). Soñra tarayıcı keşinde saqlana.
- **ONNX Runtime (WASM)**: `transformers.js` tarafından `cdn.jsdelivr.net` adresinden talap etile (qarañız `VENDOR-README-VietAR.md`). `transformers.js` ve `c2pa` kitaphaneleri `vendor/` içinde yerli olaraq bar.
- **C2PA**: şahadetname zincirini tasdiqlev `contentcredentials.org` ile bağlana bile (CSP'de izin berilgen).
- **"Onlayn YZ" rejimi (ihtiyariy)**: onı saylasañız ve API açar kirsetseñiz, añlaşıqlı tasdiqlevden soñ **saylanğan resim** `api.anthropic.com` yaki `api.openai.com` adresine (yaki CSP'ge tâbi OpenAI ile uyumlı bir soñ noqtağa) yiberile. API açarı, "yalnız seans" qutusını işaretlemegen sürece `localStorage` içinde saqlana; yalnız harcama kemiyeti sıñırlı açarlarnı qullanıñız.
- Gündelik (közetüvler, kiçik resimler, ekleseñiz GPS yeri) yalnız tarayıcıda (`localStorage`/IndexedDB) qala; CSV/GeoJSON olaraq ihraç etile bilir.
- Kodda analitika yaki telemetriya yoq; saytnıñ ozüne yalnız `version.json` talabı yapıla (`file://` üzerinde atlana).

## Sıñırlamalar
- Yerli motor körünişni bir tizim ile tenkeştire; nadir türlerni bilmey.
- Aslilik teşkerüvi (C2PA/YZ) işaret mahiyetinde bir sinyaldir; işaretlerniñ yoqluğı resimniñ asıl olğanını añlatmay.
- Saifedeki CSP endi skriptler içün `'unsafe-inline'` degerine izin bermey (müellifniñ öz skripti SHA-256 heşi ile qabul etile); `connect-src` bilerek keniş qala, aşağıya qarañız.

## Modeller, doğrulıq ve oflayn keş (20.1.0)

- **Model menbası (koddan oqulğan).** "Yerli" motor = CLIP zero-shot (`Xenova/clip-vit-base-patch16`); "umumiy" motor = `Xenova/vit-base-patch16-224`; ses = `Xenova/ast-finetuned-audioset-10-10-0.4593`. Episi `Xenova` hesabı altında neşir etilgen ONNX tebdilleri olaraq `huggingface.co` adresinden `transformers.js` 3.8.1 ile (`vendor/` içinde paketlengen) yüklene; er modelniñ asıl müellifleri ve lisenziyası model kartında tasdiqlanmalı: **tasdiqlanacaq**.
- **Doğrulıq: tasdiqlanacaq.** Kodda yaki bu depoda türge köre yaki umumiy olçülgen doğrulıq yoq ve bu yerde de iddia etilmey. Yüzey yalnız sıfat mahiyetinde ışanç derecesini (yahşı / orta / zayıf muvafıqlıq) köstere, tasdiqlanğan oran degil. Nadir türler qapsamağa kirmey (qarañız Sıñırlamalar).
- **Oflayn keş.** `transformers.js` yüklengen modellerni tarayıcınıñ Cache API'sinde saqlay (`useBrowserCache`). 20.1.0'da yañı: "Oflayn azırla" soñra ilova tarayıcıdan daimiy saqlav soray (`navigator.storage.persist()`), şuña köre keşniñ silinüv ihtimalı azala; tarayıcı ret ete bilir ve "keşlerni temizle" düymesi yine er şeyni çıqara. Hiç bir bağlılıq qoşulmadı; tarayıcıdan hiç bir şey çıqmay.

## Lisenziya
Müellifniñ kodı ve öz metinleri: TRADE-FREE + MIT (`index.html` başlığı; qarañız `LICENSE`). `vendor/` içindeki kitaphaneler (transformers.js, c2pa-web, c2pa), jsDelivr'den yüklengen ONNX Runtime, huggingface.co'dan indirilgen modeller ve içine yerleştirilgen şriftler **öz lisenziyalarına saip ve CC0 qapsamında degil**; tizim ve şartlar `NOTICE` dosyasında (er yañartuvda asıl paketlerden qaytadan tasdiqlanacaq).

## "Onlayn YZ" rejimi (ihtiyariy)
Resim üçünci taraflarğa **yalnız** şu alda yiberile: (1) "Onlayn YZ" motorını saylasañız, (2) öz API açarıñıznı kirsetseñiz ve (3) "Onlayn YZ'ge yiber" diyalogında tasdiqlasañız. Tasdiqlav, ⚙ içindeki "Açarnı şimdi unut" düymesine basqanğa qadar bu tarayıcıda este tutula. "Yerli · RO" ve "Umumiy" motorlar resimlerni hiç bir yerge yibermey. Saife yüklengende hiç bir tış talap yapılmay (tasdiqlandı). CSP `connect-src` boyunca bilerek keniş qala (huggingface.co, jsDelivr, Anthropic/OpenAI/OpenRouter, contentcredentials.org), çünki er server yuqarıda tasvirlengen ihtiyariy bir imkânğa tuğra kele; `contentcredentials.org` saifeniñ kodı tarafından doğrudan çağırılmay, yalnız C2PA kitaphanesi tarafından belki çağırıla, onıñ içün onı çıqarmadım.

Teşkerüv: 2026-10-10

## Modelniñ menşei ve lisenziyalar (20.2.0)

`NOTICE` dosyasında ve bu yerde belgilengen, yalnız 2026 senesi oktâbrniñ 27-sinde webde tasdiqlana bilgen qadar:

- **CLIP** ("yerli" motor): asıl model OpenAI'ğa ait, makale arXiv 2103.00020. Ağırlıqlarnıñ lisenziyası: tasdiqlanacaq.
- **ViT** ("umumiy" motor): asıl `google/vit-base-patch16-224` (Google) huggingface.co'da **apache-2.0** etiketini taşıy (tasdiqlandı).
- **AST** (ses): asıl `MIT/ast-finetuned-audioset-10-10-0.4593`; üçünci taraf saifesine köre BSD-3-Clause, resmiy kartta tasdiqlanmadı.
- İlova **`Xenova` hesabı altında neşir etilgen ONNX tebdillerini** yükley; er tebdilniñ lisenziyası **tasdiqlanmadı** (Xenova kartları açılamadı), onıñ içün "tasdiqlanacaq" olaraq qala.
- Türge köre doğrulıq: aynı zamanda olçülmedi, onıñ içün köstermeyiz.

## Tarih / Deñişiklikler jurnalı

### 20.2.0 — 2026-10-27
- Modelniñ menşei ve lisenziyalar tasdiqlana bilgen qadar belgilendi; Xenova tebdilleri hâlâ tasdiqlanacaq.


### 20.0.0 — 2026-10-26
- Tanuv gündeligi: ışanç derecesi, yaqın alternativler, qarıştırılma sebepleri (malümattan esaplana), öz not, derece süzgisi, kenişletilgen ihraç.

### 19.2.7 — 2026-10-23
- Onlayn YZ rejimi: menşe (C2PA/meta malümat) satırı ekinci "Aslilik" kartında asla köstermilgen (yoq bir saanı oquğan); endi köstere. Modelniñ "alternativler" tizimindeki `null` yaki obyekt olmağan bir yazı endi bütün netijeni taşlamay.
- Gündelik CSV: menfiy enlik/boylıq endi formula enjeksiyonından qorçalav tarafından metinge çevirilmey.

### 19.2.6 — 2026-10-23
- fff-kit 1.2.0: tasdiqlav diyalogları (gündelikni temizle, hususiy YZ soñ noqtası, profil ithal, keşni temizle) endi yerli yedekli öz nusha yerine kitniñ umumiy qullanışlı diyalogını (`FFF.dialog`) qullana; tarayıcı açarları endi `vietar.` öneki taşıy (`iff_cfg`, `iff_consent`, `iff_loc`, `iff_seen`, `vietar_lang` → `vietar.cfg`, `.consent`, `.loc`, `.seen`, `.lang`) ve eskileri başlanğıçta (eski .fff.json yedegi ithal etilgennen soñ da) avtomatik köçürile; şuña köre saqlanğan YZ ayarları, tasdiqlav ve til saqlana. `version.json` / saife içi sürüm teşkerüvi qaytadan tenkleştirildi.

### 19.2.4 — 2026-10-22
- fff-kit 1.1.4: tiyüv ğayeleri ve eñ kiçik metin ölçüsi; tiyüv ğayeleri/metin tüzetildi

### 19.2.3 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600 000 tekrarlav, clickjacking'ge qarşı qorçalav.

### 19.2.2 — 2026-10-22
- Üç bloklayıcı tarayıcı tasdiqlavı (gündelikni temizle, modellerni evelden yükle, keşni temizle) tercime etilgen modal diyaloglarnen deñiştirildi (8 til); saqlav bloklanğanı aqqında tenbih endi toast.
- Hususiy YZ soñ noqtası saqlanğanda tasdiqlana: tam https:// adresi olmalı; yerli, hususiy yaki IP-sabit olğan adres resimler ve API açarı oña yiberilmezden evel tasdiqlav soray.
- Mobil: metin eñ az 12 px ve düymeler ile saalar dar ekranlarda büyük tiyüv ğayelerine saip.

### 19.1.0 — 2026-10-14
- Yedek ve malümat işaretlev (fff-kit).

### 19.0.1 — 2026-10-12
- Sürüm ve soñki yañartuv tarihi ilovada kösterile (altlıq); 19.0.1 sürümi index.html, sw.js ve version.json içinde (v19 esas nomeralavı saqlandı).

### v19 — 2026 senesi oktâbrniñ 11-i (7-nci tur)
- Tüzetildi: umumiy "Tahlil hatası." haberi (model yüklenmegende) ayrı añlatmalarnen — `file://` üzerinden çalıştırmaq, oflayn olmaq yaki yükleme/başlatma hatası — ve teknik tafsilâtlar ile "↻ Tahlilni qaytadan sına" düymesi ile deñiştirildi (ağ bloklanğan yerli serverde sınaldı).
- Sürüm v19 (index.html, sw.js, version.json); CSP: skript heşi qaytadan esaplandı; `connect-src` bilerek keniş qala (modeller, ONNX Runtime, ihtiyariy onlayn YZ).

### v18 — 2026 senesi oktâbrniñ 11-i (6-ncı tur)
- Ilâve etildi: Gündelikte qıdırıv süzgisi (tür, kategoriya, tarih) ve yalnız közetüvlerni qaldıra basıp çıqaruv üslübi ile "Gündelikni bastır" düymesi.
- Emniyet: `'unsafe-inline'` yerine heş ile `script-src` olğan CSP; yerli HTTP serveri vastasınen tasdiqlandı (modul ve yüzey CSP bozuvları olmadan başlana).
- Sürüm v18 (index.html, sw.js, version.json).

### v17 — 2026 senesi oktâbrniñ 11-i
- Tüzetildi: `file://` üzerinde transformers.js endi statik olaraq ithal etilmey (başta CORS hatası); talap boyunca yüklene, yüzey çalışqan qala ve yerli HTTP serveri içün adımlar ile körünüvli tenbih peyda ola.
- Tüzetildi: `<main>` ile yapı ve doğru başlıq tertibi (diyaloglarda ve kartlarda h2); 1280 ve 360 px'te 0 axe-core bozuvı.
- Yañartıldı: sürüm v17 (index.html, sw.js, version.json), tarih 2026-10-11; modulniñ yerli HTTP serveri vastasınen doğru yüklengeni tasdiqlandı.
