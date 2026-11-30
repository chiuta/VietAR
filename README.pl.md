# VietAR — fauna i flora Rumunii

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · **Polski** · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Wersja:** 20.3.3 · **Ostatnia aktualizacja:** 22.11.2026

**Status:** eksperymentalny · **Offline:** w pełni dopiero po pierwszym użyciu: raz potrzebuje internetu dla modeli (huggingface.co) i ONNX Runtime (cdn.jsdelivr.net), a potem działa z pamięci podręcznej

Języki interfejsu: **rumuński, angielski, francuski, włoski, hiszpański, portugalski (PT), niemiecki, węgierski**

**Na żywo / demo:** https://chiuta.github.io/VietAR/

![VietAR — zrzut ekranu](screenshot.en.png)

PWA w jednym pliku `index.html` (+ `vendor/`, `sw.js`, `manifest.webmanifest`): rozpoznaje zwierzęta i rośliny na podstawie zdjęcia, kamery (nakładka „AR”) lub dźwięku, daje orientacyjną weryfikację sygnałów pochodzenia C2PA obrazów i prowadzi lokalny dziennik terenowy (z filtrowaniem i drukiem). Lokalny silnik (CLIP, 519 rumuńskich taksonów) działa w przeglądarce; dostępny jest także opcjonalny tryb „online AI”.

**Ostrzeżenie: automatyczna identyfikacja może być błędna. Nie jedz roślin ani grzybów na podstawie tej aplikacji; niektóre gatunki są trujące lub śmiertelne.** Wyniki mają charakter orientacyjny, a nie naukowych oznaczeń.

## Użycie
Otwórz opublikowaną stronę (GitHub Pages) lub udostępnij folder statycznym serwerem HTTP (na przykład `python3 -m http.server`). Z `file://` przeglądarka blokuje moduły ES: interfejs, dziennik i eksport pozostają użyteczne, a aplikacja wyświetla wyraźny komunikat, że identyfikacja nie może się uruchomić (zamiast błędu w konsoli). Wybierz silnik (Local·RO, General, Online AI), a następnie: „Live AR” (kamera), „Image”, „Sound” lub „Journal”.

## Dziennik identyfikacji (20.0.0)
Każda zapisana obserwacja zachowuje teraz swój **poziom pewności** (dobre / średnie / słabe dopasowanie; „orientacyjne” dla grzybów, bez wartości procentowej), **bliskie alternatywy** z tego samego wyniku (do 3, z wartością procentową tylko wtedy, gdy silnik ją podaje) oraz **powody, dla których mogą być mylone**: ten sam rodzaj, ta sama kategoria, zbliżony wynik, identyfikacja tylko na poziomie grupy. Powody są obliczane z własnych danych aplikacji (nazwa naukowa, kategoria, wynik) i **nie opisują rzeczywistych cech gatunku**. Możesz dodać własną notatkę, filtrować według poziomu i wyeksportować wszystko do CSV/GeoJSON (nowe kolumny są na końcu). Starsze wpisy pozostają ważne. Ostrzeżenie pozostaje: **nie jedz ani nie dotykaj niczego na podstawie automatycznej identyfikacji; potwierdź u specjalisty.**

## Co NIE działa offline / jakie dane opuszczają przeglądarkę
Aplikacja działa offline dopiero po pierwszym pobraniu modeli. Nie jest w 100% lokalna:
- **Modele identyfikacji**: przy pierwszym użyciu są pobierane z `huggingface.co` (wagi o rozmiarze od dziesiątek do setek MB; serwer widzi żądanie, adres IP i user agent, ale nie Twoje obrazy). Następnie są przechowywane w pamięci podręcznej przeglądarki.
- **ONNX Runtime (WASM)**: żądany przez `transformers.js` z `cdn.jsdelivr.net` (zob. `VENDOR-README-VietAR.md`). Biblioteki `transformers.js` i `c2pa` są dołączone lokalnie w `vendor/`.
- **C2PA**: walidacja łańcucha certyfikatów może łączyć się z `contentcredentials.org` (dozwolone w CSP).
- **Tryb „Online AI” (opcjonalny)**: jeśli go wybierzesz i podasz klucz API, **wybrany obraz jest wysyłany** do `api.anthropic.com` lub `api.openai.com` (albo do punktu końcowego zgodnego z OpenAI, z zastrzeżeniem CSP), po wyraźnym potwierdzeniu. Klucz API jest przechowywany w `localStorage`, chyba że zaznaczysz „tylko na czas sesji”; używaj wyłącznie kluczy z limitem wydatków.
- Dziennik (obserwacje, miniatury, lokalizacja GPS, jeśli ją dołączysz) pozostaje tylko w przeglądarce (`localStorage`/IndexedDB); można go wyeksportować jako CSV/GeoJSON.
- W kodzie nie ma analityki ani telemetrii; jedyne żądanie do samej witryny to `version.json` (pomijane na `file://`).

## Ograniczenia
- Lokalny silnik porównuje wygląd z listą; nie zna rzadkich gatunków.
- Sprawdzenie autentyczności (C2PA/AI) jest sygnałem orientacyjnym; brak znaczników nie oznacza, że obraz jest autentyczny.
- CSP strony nie zezwala już na `'unsafe-inline'` dla skryptów (własny skrypt autora jest akceptowany na podstawie skrótu SHA-256); `connect-src` pozostaje celowo szerokie, zob. niżej.

## Modele, dokładność i pamięć podręczna offline (20.1.0)

- **Źródło modeli (odczytane z kodu).** Silnik „local” = CLIP zero-shot (`Xenova/clip-vit-base-patch16`); silnik „general” = `Xenova/vit-base-patch16-224`; dźwięk = `Xenova/ast-finetuned-audioset-10-10-0.4593`. Wszystkie są ładowane przez `transformers.js` 3.8.1 (dołączony w `vendor/`) z `huggingface.co` jako konwersje ONNX opublikowane na koncie `Xenova`; pierwotnych autorów i licencję każdego modelu należy potwierdzić na jego karcie modelu: **do weryfikacji**.
- **Dokładność: do weryfikacji.** W kodzie ani w tym repozytorium nie istnieje żadna zmierzona dokładność, ani dla poszczególnych gatunków, ani ogólna, i żadna nie jest tu deklarowana. Interfejs pokazuje wyłącznie jakościowy poziom pewności (dobre / średnie / słabe dopasowanie), a nie zwalidowany wskaźnik. Rzadkie gatunki nie są objęte (zob. Ograniczenia).
- **Pamięć podręczna offline.** `transformers.js` przechowuje pobrane modele w Cache API przeglądarki (`useBrowserCache`). Nowość w 20.1.0: po „Prepare offline” aplikacja prosi przeglądarkę o trwałe przechowywanie (`navigator.storage.persist()`), dzięki czemu pamięć podręczna jest rzadziej usuwana; przeglądarka może odmówić, a przycisk „clear caches” nadal usuwa wszystko. Nie dodano żadnej zależności; nic nie opuszcza przeglądarki.

## Licencja
Kod autora i jego własne teksty: TRADE-FREE + MIT (nagłówek `index.html`; zob. `LICENSE`). Biblioteki w `vendor/` (transformers.js, c2pa-web, c2pa), ONNX Runtime ładowany z jsDelivr, modele pobierane z huggingface.co i osadzone czcionki mają **własne licencje i nie są objęte CC0**; lista i warunki znajdują się w `NOTICE` (do ponownego potwierdzenia z oryginalnych pakietów przy każdej aktualizacji).

## Tryb „Online AI” (opt-in)
Obraz trafia do osób trzecich **tylko** wtedy, gdy: (1) wybierzesz silnik „Online AI”, (2) podasz własny klucz API i (3) potwierdzisz w oknie „Send to online AI”. Potwierdzenie jest zapamiętywane w tej przeglądarce, dopóki nie naciśniesz „Forget the key now” w ⚙. Silniki „Local · RO” i „General” nigdzie nie wysyłają obrazów. Podczas ładowania strony nie jest wykonywane żadne żądanie zewnętrzne (zweryfikowano). CSP pozostaje celowo szerokie w `connect-src` (huggingface.co, jsDelivr, Anthropic/OpenAI/OpenRouter, contentcredentials.org), ponieważ każdy host odpowiada opcjonalnej funkcji opisanej wyżej; `contentcredentials.org` nie jest wywoływane bezpośrednio przez kod strony, a jedynie ewentualnie przez bibliotekę C2PA, dlatego go nie usunąłem.

Audyt: 2026-10-10

## Pochodzenie i licencje modeli (20.2.0)

Udokumentowane w `NOTICE` i tutaj, tylko w zakresie, w jakim dało się to zweryfikować w sieci w dniu 27.10.2026:

- **CLIP** (silnik „local”): oryginalny model OpenAI, artykuł arXiv 2103.00020. Licencja wag: do weryfikacji.
- **ViT** (silnik „general”): oryginał `google/vit-base-patch16-224` (Google) ma na huggingface.co znacznik **apache-2.0** (zweryfikowano).
- **AST** (dźwięk): oryginał `MIT/ast-finetuned-audioset-10-10-0.4593`; BSD-3-Clause według strony osoby trzeciej, niepotwierdzone na oficjalnej karcie.
- Aplikacja ładuje **konwersje ONNX opublikowane na koncie `Xenova`**; licencja każdej konwersji **nie została zweryfikowana** (kart Xenova nie udało się otworzyć), dlatego pozostaje „do weryfikacji”.
- Dokładność dla poszczególnych gatunków: nadal niezmierzona, stąd niepodana.

## Historia / Dziennik zmian

### 20.2.0 — 2026-10-27
- Pochodzenie i licencje modeli udokumentowane w zakresie, w jakim je zweryfikowano; konwersje Xenova pozostają do weryfikacji.


### 20.0.0 — 2026-10-26
- Dziennik identyfikacji: poziom pewności, bliskie alternatywy, powody pomyłek (obliczane z danych), własna notatka, filtr poziomu, rozszerzony eksport.

### 19.2.7 — 2026-10-23
- Tryb Online AI: wiersz pochodzenia (C2PA/metadane) nigdy nie był wyświetlany w drugiej karcie „Autentyczność” (odczytywał pole, które nie istnieje); teraz jest. Wpis `null` lub niebędący obiektem w „alternatywach” modelu nie odrzuca już całego wyniku.
- CSV dziennika: ujemna szerokość/długość geograficzna nie jest już zamieniana na tekst przez zabezpieczenie przed wstrzykiwaniem formuł.

### 19.2.6 — 2026-10-23
- fff-kit 1.2.0: okna potwierdzeń (wyczyszczenie dziennika, prywatny punkt końcowy AI, import profilu, wyczyszczenie pamięci podręcznej) używają teraz wspólnego dostępnego okna dialogowego kitu (`FFF.dialog`) zamiast własnej kopii z natywnym rozwiązaniem zapasowym; klucze przeglądarki mają teraz prefiks `vietar.` (`iff_cfg`, `iff_consent`, `iff_loc`, `iff_seen`, `vietar_lang` → `vietar.cfg`, `.consent`, `.loc`, `.seen`, `.lang`), a stare są automatycznie migrowane przy uruchomieniu (także po imporcie starej kopii .fff.json), więc zapisane ustawienia AI, zgoda i język zostają zachowane. `version.json` / sprawdzanie wersji na stronie są ponownie zgodne.

### 19.2.4 — 2026-10-22
- fff-kit 1.1.4: cele dotykowe i minimalny rozmiar tekstu; poprawiono cele dotykowe/tekst

### 19.2.3 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600 000 iteracji, ochrona przed clickjackingiem.

### 19.2.2 — 2026-10-22
- Trzy blokujące potwierdzenia przeglądarki (wyczyszczenie dziennika, wstępne pobranie modeli, wyczyszczenie pamięci podręcznej) zastąpiono przetłumaczonymi oknami modalnymi (8 języków); alert o zablokowanej pamięci to teraz toast.
- Własny punkt końcowy AI jest walidowany przy zapisie: musi to być pełny adres https://, a adres lokalny, prywatny lub będący literałem IP wymaga potwierdzenia, zanim będzie można tam wysyłać obrazy i klucz API.
- Mobilnie: tekst ma co najmniej 12 px, a przyciski i pola mają większe cele dotykowe na wąskich ekranach.

### 19.1.0 — 2026-10-14
- Kopia zapasowa i etykietowanie danych (fff-kit).

### 19.0.1 — 2026-10-12
- Wersja i data ostatniej aktualizacji są wyświetlane w aplikacji (stopka); wersja 19.0.1 w index.html, sw.js i version.json (zachowano główną numerację v19).

### v19 — 11 października 2026 (runda 7)
- Naprawiono: ogólny komunikat „Analysis error.” (gdy nie można pobrać modelu) zastąpiono odrębnymi wyjaśnieniami — uruchomienie z `file://`, tryb offline lub błąd pobierania/uruchomienia — oraz szczegółami technicznymi i przyciskiem „↻ Retry analysis” (przetestowano z zablokowaną siecią na lokalnym serwerze).
- Wersja v19 (index.html, sw.js, version.json); CSP: przeliczono skrót skryptu; `connect-src` pozostaje celowo szerokie (modele, ONNX Runtime, opcjonalna online AI).

### v18 — 11 października 2026 (runda 6)
- Dodano: filtr wyszukiwania w Dzienniku (gatunek, kategoria, data) oraz przycisk „Drukuj dziennik” ze stylem wydruku zachowującym tylko obserwacje.
- Bezpieczeństwo: CSP z `script-src` opartym na skrócie zamiast `'unsafe-inline'`; zweryfikowano przez lokalny serwer HTTP (moduł i interfejs uruchamiają się bez naruszeń CSP).
- Wersja v18 (index.html, sw.js, version.json).

### v17 — 11 października 2026
- Naprawiono: na `file://` transformers.js nie jest już importowany statycznie (błąd CORS przy uruchomieniu); jest ładowany na żądanie, interfejs pozostaje funkcjonalny i pojawia się widoczne ostrzeżenie z krokami dla lokalnego serwera HTTP.
- Naprawiono: struktura z `<main>` i poprawna kolejność nagłówków (h2 w oknach dialogowych i kartach); 0 naruszeń axe-core przy 1280 i 360 px.
- Zaktualizowano: wersja v17 (index.html, sw.js, version.json), data 2026-10-11; zweryfikowano, że moduł ładuje się poprawnie przez lokalny serwer HTTP.
