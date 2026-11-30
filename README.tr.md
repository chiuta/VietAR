# VietAR — Romanya'nın faunası ve florası

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · **Türkçe** · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Sürüm:** 20.3.3 · **Son güncelleme:** 22 Kasım 2026

**Durum:** deneysel · **Çevrimdışı:** yalnızca ilk kullanımdan sonra tamdır: modeller (huggingface.co) ve ONNX Runtime (cdn.jsdelivr.net) için bir kez internet gerekir, sonrasında önbellekten çalışır

Arayüz dilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

**Canlı / demo:** https://chiuta.github.io/VietAR/

![VietAR — ekran görüntüsü](screenshot.en.png)

Tek bir `index.html` dosyasından (+ `vendor/`, `sw.js`, `manifest.webmanifest`) oluşan bir PWA: hayvanları ve bitkileri fotoğraftan, kameradan ("AR" katmanı) veya sesten tanır, görüntülerin C2PA köken sinyalleri için gösterge niteliğinde bir kontrol yapar ve yerel bir saha günlüğü tutar (filtrelenebilir ve yazdırılabilir). Yerel motor (CLIP, 519 Romanya taksonu) tarayıcıda çalışır; isteğe bağlı bir "çevrimiçi yapay zekâ" kipi de mevcuttur.

**Uyarı: otomatik tanıma yanlış olabilir. Bu uygulamaya dayanarak bitki veya mantar yemeyin; bazı türler zehirli veya öldürücüdür.** Sonuçlar gösterge niteliğindedir, bilimsel tayin değildir.

## Kullanım
Yayımlanmış sayfayı (GitHub Pages) açın veya klasörü statik bir HTTP sunucusuyla sunun (örneğin `python3 -m http.server`). `file://` üzerinden tarayıcı ES modüllerini engeller: arayüz, günlük ve dışa aktarma kullanılabilir kalır, uygulama ise tanımanın başlatılamayacağını (konsol hatası yerine) açık bir iletiyle bildirir. Motoru seçin (Yerel · RO, Genel, Çevrimiçi YZ), ardından: "Canlı AR" (kamera), "Görüntü", "Ses" veya "Günlük".

## Tanıma günlüğü (20.0.0)
Kaydedilen her gözlem artık **güven düzeyini** (iyi / orta / zayıf eşleşme; mantarlar için "gösterge niteliğinde", yüzde olmadan), aynı sonuçtan gelen **yakın alternatifleri** (en fazla 3; yüzde yalnızca motor verdiğinde) ve **karıştırılma nedenlerini** saklar: aynı cins, aynı kategori, yakın puan, yalnızca grup düzeyinde tanımlanmış olma. Nedenler uygulamanın kendi verilerinden (bilimsel ad, kategori, puan) hesaplanır ve **türün gerçek özelliklerini tanımlamaz**. Kendi notunuzu ekleyebilir, düzeye göre filtreleyebilir ve her şeyi CSV/GeoJSON olarak dışa aktarabilirsiniz (yeni sütunlar en sonda yer alır). Eski kayıtlar geçerliliğini korur. Uyarı geçerlidir: **otomatik bir tanımaya dayanarak hiçbir şeyi yemeyin ve dokunmayın; bir uzmanla doğrulayın.**

## Çevrimdışı OLMAYANLAR / hangi veriler tarayıcıdan çıkar
Uygulama yalnızca modeller ilk kez indirildikten sonra çevrimdışı çalışır. %100 yerel değildir:
- **Tanıma modelleri**: ilk kullanımda `huggingface.co` adresinden indirilir (onlarca ila yüzlerce MB'lık ağırlıklar; sunucu isteği, IP adresini ve kullanıcı aracısını görür, görüntülerinizi görmez). Ardından tarayıcı önbelleğinde tutulurlar.
- **ONNX Runtime (WASM)**: `transformers.js` tarafından `cdn.jsdelivr.net` adresinden istenir (bkz. `VENDOR-README-VietAR.md`). `transformers.js` ve `c2pa` kütüphaneleri `vendor/` içinde yerel olarak bulunur.
- **C2PA**: sertifika zincirinin doğrulanması `contentcredentials.org` ile iletişime geçebilir (CSP'de izin verilmiştir).
- **"Çevrimiçi YZ" kipi (isteğe bağlı)**: bunu seçip bir API anahtarı girerseniz, açık bir onaydan sonra **seçilen görüntü** `api.anthropic.com` veya `api.openai.com` adresine (ya da CSP'ye tabi, OpenAI uyumlu bir uç noktaya) gönderilir. API anahtarı, "yalnızca oturum" kutusunu işaretlemediğiniz sürece `localStorage` içinde tutulur; yalnızca harcama sınırı olan anahtarlar kullanın.
- Günlük (gözlemler, küçük resimler, eklerseniz GPS konumu) yalnızca tarayıcıda (`localStorage`/IndexedDB) kalır; CSV/GeoJSON olarak dışa aktarılabilir.
- Kodda analitik veya telemetri yoktur; sitenin kendisine yapılan tek istek `version.json` dosyasıdır (`file://` üzerinde atlanır).

## Sınırlamalar
- Yerel motor görünümü bir listeyle karşılaştırır; nadir türleri tanımaz.
- Özgünlük denetimi (C2PA/YZ) gösterge niteliğinde bir sinyaldir; işaretlerin bulunmaması görüntünün özgün olduğu anlamına gelmez.
- Sayfadaki CSP artık betikler için `'unsafe-inline'` değerine izin vermez (yazarın kendi betiği SHA-256 özetiyle kabul edilir); `connect-src` kasıtlı olarak geniş kalır, aşağıya bakın.

## Modeller, doğruluk ve çevrimdışı önbellek (20.1.0)

- **Model kaynağı (koddan okunmuştur).** "Yerel" motor = CLIP zero-shot (`Xenova/clip-vit-base-patch16`); "genel" motor = `Xenova/vit-base-patch16-224`; ses = `Xenova/ast-finetuned-audioset-10-10-0.4593`. Hepsi, `Xenova` hesabı altında yayımlanan ONNX dönüşümleri olarak `huggingface.co` adresinden `transformers.js` 3.8.1 ile (`vendor/` içinde paketlenmiş) yüklenir; her modelin özgün yazarları ve lisansı model kartında doğrulanmalıdır: **doğrulanacak**.
- **Doğruluk: doğrulanacak.** Kodda veya bu depoda türe göre ya da genel olarak ölçülmüş bir doğruluk yoktur ve burada da öne sürülmemektedir. Arayüz yalnızca niteliksel bir güven düzeyi (iyi / orta / zayıf eşleşme) gösterir, doğrulanmış bir oran göstermez. Nadir türler kapsanmaz (bkz. Sınırlamalar).
- **Çevrimdışı önbellek.** `transformers.js`, indirilen modelleri tarayıcının Cache API'sinde tutar (`useBrowserCache`). 20.1.0'da yeni: "Çevrimdışı hazırla" işleminden sonra uygulama tarayıcıdan kalıcı depolama ister (`navigator.storage.persist()`), böylece önbelleğin silinme olasılığı azalır; tarayıcı reddedebilir ve "önbellekleri temizle" düğmesi yine de her şeyi kaldırır. Hiçbir bağımlılık eklenmedi; hiçbir şey tarayıcıdan çıkmaz.

## Lisans
Yazarın kodu ve kendi metinleri: TRADE-FREE + MIT (`index.html` başlığı; bkz. `LICENSE`). `vendor/` içindeki kütüphaneler (transformers.js, c2pa-web, c2pa), jsDelivr'den yüklenen ONNX Runtime, huggingface.co'dan indirilen modeller ve gömülü yazı tipleri **kendi lisanslarına sahiptir ve CC0 kapsamında değildir**; liste ve koşullar `NOTICE` dosyasındadır (her güncellemede özgün paketlerden yeniden doğrulanacaktır).

## "Çevrimiçi YZ" kipi (isteğe bağlı)
Görüntü üçüncü taraflara **yalnızca** şu durumlarda gönderilir: (1) "Çevrimiçi YZ" motorunu seçerseniz, (2) kendi API anahtarınızı girerseniz ve (3) "Çevrimiçi YZ'ye gönder" iletişim kutusunda onaylarsanız. Onay, ⚙ içindeki "Anahtarı şimdi unut" düğmesine basana kadar bu tarayıcıda hatırlanır. "Yerel · RO" ve "Genel" motorlar görüntüleri hiçbir yere göndermez. Sayfa yüklenirken hiçbir dış istek yapılmaz (doğrulandı). CSP, `connect-src` bakımından kasıtlı olarak geniş kalır (huggingface.co, jsDelivr, Anthropic/OpenAI/OpenRouter, contentcredentials.org), çünkü her ana makine yukarıda açıklanan isteğe bağlı bir özelliğe karşılık gelir; `contentcredentials.org` sayfanın koduyla doğrudan çağrılmaz, yalnızca C2PA kütüphanesi tarafından olasılıkla çağrılır, bu nedenle kaldırmadım.

Denetim: 2026-10-10

## Model kökeni ve lisanslar (20.2.0)

`NOTICE` dosyasında ve burada belgelenmiştir; yalnızca 27 Ekim 2026'da web üzerinde doğrulanabildiği ölçüde:

- **CLIP** ("yerel" motor): özgün model OpenAI'a aittir, makale arXiv 2103.00020. Ağırlıkların lisansı: doğrulanacak.
- **ViT** ("genel" motor): özgün `google/vit-base-patch16-224` (Google), huggingface.co üzerinde **apache-2.0** etiketini taşır (doğrulandı).
- **AST** (ses): özgün `MIT/ast-finetuned-audioset-10-10-0.4593`; üçüncü taraf bir sayfaya göre BSD-3-Clause, resmî kartta doğrulanmadı.
- Uygulama, **`Xenova` hesabı altında yayımlanan ONNX dönüşümlerini** yükler; her dönüşümün lisansı **doğrulanmadı** (Xenova kartları açılamadı), bu nedenle "doğrulanacak" olarak kalır.
- Türe göre doğruluk: hâlâ ölçülmedi, dolayısıyla belirtilmedi.

## Geçmiş / Değişiklik günlüğü

### 20.2.0 — 2026-10-27
- Model kökeni ve lisanslar doğrulanabildiği ölçüde belgelendi; Xenova dönüşümleri hâlâ doğrulanacak.


### 20.0.0 — 2026-10-26
- Tanıma günlüğü: güven düzeyi, yakın alternatifler, karıştırılma nedenleri (verilerden hesaplanır), kendi not, düzey filtresi, genişletilmiş dışa aktarma.

### 19.2.7 — 2026-10-23
- Çevrimiçi YZ kipi: köken (C2PA/üst veri) satırı ikinci "Özgünlük" kartında hiç gösterilmiyordu (var olmayan bir alanı okuyordu); artık gösteriliyor. Modelin "alternatifler" listesindeki `null` veya nesne olmayan bir girdi artık tüm sonucu atmıyor.
- Günlük CSV: negatif enlem/boylam artık formül enjeksiyonu korumasıyla metne dönüştürülmüyor.

### 19.2.6 — 2026-10-23
- fff-kit 1.2.0: onay iletişim kutuları (günlüğü temizle, özel YZ uç noktası, profil içe aktarma, önbelleği temizle) artık yerel bir yedek içeren kendi kopyası yerine kitin ortak erişilebilir iletişim kutusunu (`FFF.dialog`) kullanıyor; tarayıcı anahtarları artık `vietar.` önekini taşıyor (`iff_cfg`, `iff_consent`, `iff_loc`, `iff_seen`, `vietar_lang` → `vietar.cfg`, `.consent`, `.loc`, `.seen`, `.lang`) ve eskileri başlangıçta (eski bir .fff.json yedeği içe aktarıldıktan sonra da) otomatik olarak taşınıyor; böylece kayıtlı YZ ayarları, onay ve dil korunuyor. `version.json` / sayfa içi sürüm denetimi yeniden hizalandı.

### 19.2.4 — 2026-10-22
- fff-kit 1.1.4: dokunma hedefleri ve en küçük metin boyutu; dokunma hedefleri/metin düzeltildi

### 19.2.3 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600.000 yineleme, tıklama hırsızlığına (clickjacking) karşı koruma.

### 19.2.2 — 2026-10-22
- Engelleyici üç tarayıcı onayı (günlüğü temizle, modelleri önceden indir, önbelleği temizle) çevrilmiş kipli iletişim kutularıyla değiştirildi (8 dil); depolama engeli uyarısı artık bir toast.
- Özel YZ uç noktası kaydedilirken doğrulanıyor: eksiksiz bir https:// adresi olmalı; yerel, özel veya IP sabiti olan bir adres, görüntüler ve API anahtarı oraya gönderilmeden önce onay ister.
- Mobil: metin en az 12 px ve düğmeler ile alanlar dar ekranlarda daha büyük dokunma hedeflerine sahip.

### 19.1.0 — 2026-10-14
- Yedekleme ve veri etiketleme (fff-kit).

### 19.0.1 — 2026-10-12
- Sürüm ve son güncelleme tarihi uygulamada gösteriliyor (alt bilgi); sürüm 19.0.1 index.html, sw.js ve version.json içinde (v19 ana numaralandırması korundu).

### v19 — 11 Ekim 2026 (7. tur)
- Düzeltildi: genel "Analiz hatası." iletisi (model indirilemediğinde), `file://` üzerinden çalıştırma, çevrimdışı olma veya indirme/başlatma hatası gibi ayrı açıklamalarla, ayrıca teknik ayrıntılar ve "↻ Analizi yeniden dene" düğmesiyle değiştirildi (ağ engellenmiş yerel bir sunucuda denendi).
- Sürüm v19 (index.html, sw.js, version.json); CSP: betik özeti yeniden hesaplandı; `connect-src` kasıtlı olarak geniş kalıyor (modeller, ONNX Runtime, isteğe bağlı çevrimiçi YZ).

### v18 — 11 Ekim 2026 (6. tur)
- Eklendi: Günlükte arama filtresi (tür, kategori, tarih) ve yalnızca gözlemleri tutan bir yazdırma stiline sahip "Günlüğü yazdır" düğmesi.
- Güvenlik: `'unsafe-inline'` yerine özetle `script-src` içeren CSP; yerel bir HTTP sunucusu üzerinden doğrulandı (modül ve arayüz CSP ihlali olmadan başlıyor).
- Sürüm v18 (index.html, sw.js, version.json).

### v17 — 11 Ekim 2026
- Düzeltildi: `file://` üzerinde transformers.js artık statik olarak içe aktarılmıyor (başlangıçta CORS hatası); isteğe bağlı yükleniyor, arayüz işlevsel kalıyor ve yerel bir HTTP sunucusu için adımları içeren görünür bir uyarı beliriyor.
- Düzeltildi: `<main>` ile yapı ve doğru başlık sırası (iletişim kutularında ve kartlarda h2); 1280 ve 360 px'te 0 axe-core ihlali.
- Güncellendi: sürüm v17 (index.html, sw.js, version.json), tarih 2026-10-11; modülün yerel bir HTTP sunucusu üzerinden doğru yüklendiği doğrulandı.
