# VietAR — fauna et flora Romaniae

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · **Latina**

**Versio:** 20.3.3 · **Ultima renovatio:** 2026-11-22

**Status:** experimentalis · **Sine nexu:** perfectus tantum post primum usum: interreti semel eget propter exempla (huggingface.co) et ONNX Runtime (cdn.jsdelivr.net), deinde ex cella memoriae operatur

Linguae interfaciei: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

**In vivo / demonstratio:** https://chiuta.github.io/VietAR/

![VietAR — imago tabulae](screenshot.en.png)

PWA in uno `index.html` (+ `vendor/`, `sw.js`, `manifest.webmanifest`): animalia et plantas agnoscit ex photographia, ex camera (superimpositio „AR“) vel ex sono, indicativam probationem signorum originis C2PA imaginum praebet, et diarium agri locale (quod colari et imprimi potest) servat. Machina localis (CLIP, 519 taxa Romaniae) in navigatro operatur; praesto est etiam modus optativus „intellegentia artificialis in rete“.

**Monitum: agnitio automatica errare potest. Noli plantas aut fungos edere ex hac applicatione; quaedam species venenatae aut letales sunt.** Eventus indicativi sunt, non determinationes scientificae.

## Usus
Aperi paginam publicatam (GitHub Pages) aut directorium per servitorem HTTP staticum praebe (exempli gratia `python3 -m http.server`). Ex `file://` navigatrum moduli ES impedit: interfacies, diarium et exportatio utilia manent, et applicatio nuntium clarum ostendit agnitionem incipere non posse (loco erroris in console). Machinam elige (Localis·RO, Generalis, IA in rete), deinde: „Live AR“ (camera), „Imago“, „Sonus“ aut „Diarium“.

## Diarium agnitionum (20.0.0)
Quaeque observatio servata nunc **gradum fiduciae** suum retinet (congruentia bona / mediocris / infirma; „indicativa“ pro fungis, sine centesima), **alternativas propinquas** ex eodem eventu (usque ad 3, cum centesima tantum cum machina eam praebet) et **causas cur confundi possint**: idem genus, eadem categoria, calculus propinquus, agnita tantum in gradu gregis. Causae ex propriis applicationis datis (nomen scientificum, categoria, calculus) computantur et **veras species notas non describunt**. Notam propriam addere, per gradum colare et omnia in CSV/GeoJSON exportare potes (columnae novae ultimae veniunt). Ingressus antiquiores valent. Monitum manet: **noli quicquam edere aut tangere ex agnitione automatica; apud peritum confirma.**

## Quae NON sunt sine nexu / quae data navigrum relinquunt
Applicatio sine nexu operatur tantum postquam exempla primum deposita sunt. Non est 100% localis:
- **Exempla agnitionis**: primo usu ex `huggingface.co` deponuntur (pondera decem ad centum MB; servitor petitionem, inscriptionem IP et agentem usoris videt, non imagines tuas). Deinde in cella memoriae navigri servantur.
- **ONNX Runtime (WASM)**: a `transformers.js` ex `cdn.jsdelivr.net` petitur (vide `VENDOR-README-VietAR.md`). Bibliothecae `transformers.js` et `c2pa` localiter in `vendor/` inclusae sunt.
- **C2PA**: validatio catenae testimoniorum `contentcredentials.org` contingere potest (in CSP permissum).
- **Modus „IA in rete“ (optativus)**: si eum eligis et clavem API inseris, **imago electa mittitur** ad `api.anthropic.com` aut `api.openai.com` (aut ad terminum OpenAI-compatibilem, secundum CSP), post confirmationem expressam. Clavis API in `localStorage` servatur nisi „tantum sessio“ signas; claves solas cum limite sumptuum adhibe.
- Diarium (observationes, miniaturae, locus GPS si adiungis) in navigatro tantum manet (`localStorage`/IndexedDB); in CSV/GeoJSON exportari potest.
- In codice nulla analytica neque telemetria est; sola petitio ad ipsum situm est `version.json` (in `file://` omittitur).

## Limitationes
- Machina localis speciem cum indice comparat; species raras non novit.
- Probatio authenticitatis (C2PA/IA) signum indicativum est; absentia notarum non significat imaginem authenticam esse.
- CSP in pagina iam non permittit `'unsafe-inline'` pro scriptis (scriptum proprium auctoris per haesum SHA-256 accipitur); `connect-src` consulto latum manet, vide infra.

## Exempla, accuratio et cella memoriae sine nexu (20.1.0)

- **Fons exemplorum (ex codice lectus).** Machina „local“ = CLIP zero-shot (`Xenova/clip-vit-base-patch16`); machina „general“ = `Xenova/vit-base-patch16-224`; sonus = `Xenova/ast-finetuned-audioset-10-10-0.4593`. Omnia cum `transformers.js` 3.8.1 (in `vendor/` inclusa) ex `huggingface.co` onerantur ut conversiones ONNX sub ratione `Xenova` publicatae; auctores originales et licentia cuiusque exempli in tabella exempli confirmandi sunt: **verificandum**.
- **Accuratio: verificanda.** Nulla accuratio mensurata, neque per speciem neque in universum, in codice aut in hoc deposito exstat, et nulla hic asseritur. Interfacies tantum gradum fiduciae qualitativum ostendit (congruentia bona / mediocris / infirma), non ratem comprobatam. Species rarae non comprehenduntur (vide Limitationes).
- **Cella memoriae sine nexu.** `transformers.js` exempla deposita in Cache API navigri servat (`useBrowserCache`). Novum in 20.1.0: post „Para sine nexu“ applicatio a navigatro repositionem perennem petit (`navigator.storage.persist()`), ut cella minus probabiliter eiciatur; navigatrum recusare potest, et bulla „cellas purga“ adhuc omnia removet. Nulla dependentia addita; nihil navigatrum relinquit.

## Licentia
Codex auctoris et textus proprii: TRADE-FREE + MIT (caput `index.html`; vide `LICENSE`). Bibliothecae in `vendor/` (transformers.js, c2pa-web, c2pa), ONNX Runtime ex jsDelivr onustum, exempla ex huggingface.co deposita et litterae inclusae **licentias proprias habent neque CC0 comprehenduntur**; index et condiciones in `NOTICE` sunt (in omni renovatione ex fasciculis originalibus iterum confirmandae).

## Modus „IA in rete“ (optativus)
Imago ad tertios abit **tantum** si: (1) machinam „IA in rete“ eligis, (2) clavem API propriam inseris et (3) in dialogo „Mitte ad IA in rete“ confirmas. Confirmatio in hoc navigatro memoratur donec „Clavem nunc obliviscere“ in ⚙ premis. Machinae „Localis · RO“ et „Generalis“ imagines nusquam mittunt. Cum pagina oneratur, nulla petitio externa fit (verificatum). CSP consulto lata manet in `connect-src` (huggingface.co, jsDelivr, Anthropic/OpenAI/OpenRouter, contentcredentials.org) quia quisque hospes functioni optativae supra descriptae respondet; `contentcredentials.org` a codice paginae directe non contingitur, tantum fortasse a bibliotheca C2PA, quare eum non removi.

Recognitio: 2026-10-10

## Origo et licentiae exemplorum (20.2.0)

In `NOTICE` et hic documentata, tantum quantum in rete die 27 Octobris 2026 verificari potuit:

- **CLIP** (machina „local“): exemplum originale ab OpenAI, scriptum arXiv 2103.00020. Licentia ponderum: verificanda.
- **ViT** (machina „general“): originale `google/vit-base-patch16-224` (Google) notam **apache-2.0** in huggingface.co fert (verificatum).
- **AST** (sonus): originale `MIT/ast-finetuned-audioset-10-10-0.4593`; BSD-3-Clause secundum paginam tertiae partis, in tabella officiali non confirmatum.
- Applicatio **conversiones ONNX sub ratione `Xenova` publicatas** onerat; licentia cuiusque conversionis **non est verificata** (tabellae Xenova aperiri non potuerunt), itaque „verificanda“ manet.
- Accuratio per speciem: nondum mensurata, ideo non declarata.

## Historia / Index mutationum

### 20.2.0 — 2026-10-27
- Origo et licentiae exemplorum quantum verificatum est documentatae; conversiones Xenova verificandae manent.


### 20.0.0 — 2026-10-26
- Diarium agnitionum: gradus fiduciae, alternativae propinquae, causae confusionis (ex datis computatae), nota propria, filtrum per gradum, exportatio amplificata.

### 19.2.7 — 2026-10-23
- Modus IA in rete: linea originis (C2PA/metadata) numquam in secunda tabella „Authenticitas“ ostendebatur (campum non exstantem legebat); nunc ostenditur. Ingressus `null` aut non-obiectum in „alternativis“ exempli iam totum eventum non abicit.
- CSV diarii: latitudines/longitudines negativae a custodia contra iniectionem formularum iam in textum non convertuntur.

### 19.2.6 — 2026-10-23
- fff-kit 1.2.0: dialogi confirmationis (diarii purgatio, terminus IA privatus, importatio profili, cellae purgatio) nunc dialogo communi accessibili instrumenti (`FFF.dialog`) utuntur loco exemplaris proprii cum subsidio nativo; claves in navigatro nunc praefixum `vietar.` ferunt (`iff_cfg`, `iff_consent`, `iff_loc`, `iff_seen`, `vietar_lang` → `vietar.cfg`, `.consent`, `.loc`, `.seen`, `.lang`) et veteres in initio automatice migrantur (etiam post importationem veteris exemplaris tuti .fff.json), itaque ordinationes IA servatae, consensus et lingua retinentur. `version.json` / probatio versionis in pagina iterum concordant.

### 19.2.4 — 2026-10-22
- fff-kit 1.1.4: areae tactus et magnitudo textus minima; areae tactus/textus correcti

### 19.2.3 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 cum 600.000 iterationibus, tutela contra clickjacking.

### 19.2.2 — 2026-10-22
- Tres confirmationes navigri impedientes (diarii purgatio, praedepositio exemplorum, cellae purgatio) dialogis modalibus translatis (8 linguae) substitutae sunt; monitum de repositione impedita nunc toast est.
- Terminus IA proprius in servando validatur: plena inscriptio https:// esse debet, et inscriptio localis, privata aut IP litteralis confirmationem petit antequam imagines et clavis API illuc mitti possint.
- Mobile: textus saltem 12 px est et bottones et campi areas tactus maiores in tabulis angustis habent.

### 19.1.0 — 2026-10-14
- Exemplar tutum et notatio datorum (fff-kit).

### 19.0.1 — 2026-10-12
- Versio et dies ultimae renovationis in applicatione ostenduntur (pes paginae); versio 19.0.1 in index.html, sw.js et version.json (numeratio principalis v19 servata).

### v19 — 11 Octobris 2026 (circuitus 7)
- Correctum: nuntius generalis „Error analyseos.“ (cum exemplum deponi non potest) explicationibus distinctis substitutus est — cursus ex `file://`, sine nexu, aut defectus depositionis/initii — cum singularibus technicis et bulla „↻ Analysim itera“ (probatum cum rete impedito in servitore locali).
- Versio v19 (index.html, sw.js, version.json); CSP: haesum scripti iterum computatum est; `connect-src` consulto latum manet (exempla, ONNX Runtime, IA in rete optativa).

### v18 — 11 Octobris 2026 (circuitus 6)
- Additum: filtrum quaerendi in Diario (species, categoria, dies) et bulla „Diarium imprime“ cum stilo impressionis qui observationes tantum servat.
- Securitas: CSP cum `script-src` per haesum loco `'unsafe-inline'`; per servitorem HTTP localem verificatum (modulus et interfacies sine violationibus CSP incipiunt).
- Versio v18 (index.html, sw.js, version.json).

### v17 — 11 Octobris 2026
- Correctum: in `file://` transformers.js iam non statice importatur (error CORS in initio); ad petitionem oneratur, interfacies functionalis manet et monitum visibile cum gradibus pro servitore HTTP locali apparet.
- Correctum: structura cum `<main>` et ordo titulorum rectus (h2 in dialogis et tabellis); 0 violationes axe-core in 1280 et 360 px.
- Renovatum: versio v17 (index.html, sw.js, version.json), dies 2026-10-11; verificatum modulum recte per servitorem HTTP localem onerari.
