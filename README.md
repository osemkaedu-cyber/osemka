# Ósemka – wdrożenie na Netlify z Supabase i Stripe

Na Netlify logowanie zgłaszało, że nie może połączyć się z bazą kont. Powód: poprzednia wersja korzystała z bazy, która działa tylko wewnątrz Claude. Ta wersja ma własny backend:

- **Supabase**: konta, logowanie, reset hasła, plany i postępy uczniów.
- **Stripe**: płatności kartą, BLIK-iem i Przelewy24, które automatycznie nadają plan.
- **Netlify Functions**: kod serwerowy, czyli płatność, webhook i wysyłka raportów.
- **Resend**: cotygodniowe e-maile z raportem dla rodzica (opcjonalnie).

## Struktura

```
public/                  ← strona (to publikuje Netlify)
  index.html             ← aplikacja: kurs, rejestracja, logowanie, panel, cennik
  bank.js                ← bank zadań i ciekawostek
  config.js              ← adres i publiczny klucz Supabase (UZUPEŁNIJ)
netlify/functions/
  create-checkout.mjs    ← tworzy płatność Stripe dla zalogowanego ucznia
  stripe-webhook.mjs     ← po opłaceniu nadaje plan (jedyne miejsce, które może zmienić plan)
  send-reports.mjs       ← codziennie wieczorem wysyła raporty (plan Pełny)
netlify/lib/shared.mjs   ← ceny, data ważności, wspólne funkcje
supabase/schema.sql      ← tabele, role i zabezpieczenia (RLS)
supabase/seed_pola.sql   ← konto Poli Guz z planem Pełny
scripts/create-pola.mjs  ← to samo przez API (alternatywa)
netlify.toml, package.json
```

## Plany i co otwierają

| Funkcja | Darmowy | Start | Pełny |
|---|---|---|---|
| Działy „Liczby i działania” i „Procenty” (lekcje, quizy, trening, podpowiedzi) | ✓ | ✓ | ✓ |
| Pozostałe 6 działów | – | ✓ | ✓ |
| Ciekawostka dnia, zapis postępów, panel ucznia | ✓ | ✓ | ✓ |
| Próbne egzaminy CKE (też tryb nauki) | – | – | ✓ |
| Korepetytor: zadania domowe, przypomnienia | – | – | ✓ |
| Raport e-mail dla rodzica | – | – | ✓ |

- **Rejestracja zawsze daje plan Darmowy.** Robi to trigger w bazie, a nie przeglądarka.
- Uczeń **nie może sam zmienić planu**. Kolumna `plan` jest zablokowana do zapisu z przeglądarki.
- Plan zmienia tylko webhook Stripe, i tylko w górę: Darmowy → Start → Pełny. Dzieje się to po potwierdzonej płatności pełnej kwoty planu (z planu Start za Pełny płaci się różnicę).
- Plany kupione online są ważne do `ACCESS_UNTIL` (domyślnie 2027-08-31). Po tej dacie konto wraca do planu Darmowego.

---

## Krok 1: Supabase (ok. 10 min)

1. Załóż projekt na https://supabase.com (region **Frankfurt**, czyli dane w UE).
2. **SQL Editor → New query**: wklej `supabase/schema.sql` i kliknij **Run**.
3. Nowe zapytanie: wklej `supabase/seed_pola.sql` i kliknij **Run**.
   - Na dole zobaczysz wiersz: `mmszydlowskii@gmail.com | Pola Guz | full`.
4. **Authentication → URL Configuration**:
   - Site URL: `https://TWOJA-STRONA.netlify.app`
   - Redirect URLs: `https://TWOJA-STRONA.netlify.app/**`
5. **Authentication → Sign In / Providers → Email**: zostaw włączone „Confirm email”.
   - Wbudowana poczta Supabase wysyła tylko kilka maili na godzinę.
   - Przed startem sprzedaży ustaw własny SMTP w **Authentication → Emails → SMTP Settings** (np. Resend).
6. **Project Settings → API**: skopiuj „Project URL” i klucz „anon public” do `public/config.js`.

## Krok 2: Stripe (ok. 15 min)

1. Konto na https://stripe.com.
2. **Settings → Payment methods**: włącz **Cards, BLIK, Przelewy24** (waluta PLN).
3. **Developers → API keys**: skopiuj **Secret key**. Do testów użyj klucza `sk_test_…`.
4. **Developers → Webhooks → Add endpoint**:
   - URL: `https://TWOJA-STRONA.netlify.app/.netlify/functions/stripe-webhook`
   - Zdarzenia: `checkout.session.completed`, `checkout.session.async_payment_succeeded`
   - Skopiuj **Signing secret** (`whsec_…`).

## Krok 3: Resend – raporty dla rodziców (opcjonalnie, ok. 10 min)

1. Konto na https://resend.com. Dodaj i zweryfikuj swoją domenę.
2. Utwórz klucz API.
3. Adres nadawcy wpisz jako `REPORT_FROM`, np. `Ósemka <raporty@twojadomena.pl>`.

Bez tego kroku strona działa normalnie, tylko raporty nie wychodzą.

## Krok 4: Netlify

> **Ważne:** przeciągnięcie folderu na Netlify Drop opublikuje stronę, ale **nie uruchomi funkcji** (płatności, raporty). Wdróż przez GitHub albo przez Netlify CLI.

**Przez GitHub (zalecane):** wrzuć cały folder do repozytorium, potem na Netlify wybierz **Add new site → Import from Git**. Ustawienia wczyta `netlify.toml`.

**Przez CLI:**

```
npm install
npx netlify-cli deploy --prod
```

**Site configuration → Environment variables**: dodaj zmienne.

| Zmienna | Wartość |
|---|---|
| `SUPABASE_URL` | Project URL z Supabase |
| `SUPABASE_SERVICE_ROLE_KEY` | klucz **service_role** (Project Settings → API). Tajny, nigdy nie do config.js |
| `STRIPE_SECRET_KEY` | `sk_live_…` lub `sk_test_…` |
| `STRIPE_WEBHOOK_SECRET` | `whsec_…` |
| `PRICE_START` | `4900` (grosze, czyli 49 zł – plan Start jednego przedmiotu) |
| `PRICE_FULL` | `9900` (99 zł – plan Pełny jednego przedmiotu) |
| `PRICE_BUNDLE` | `22900` (229 zł – Komplet: Pełny z 3 przedmiotów) |
| `ACCESS_UNTIL` | `2027-08-31` |
| `RESEND_API_KEY` | klucz Resend (opcjonalnie) |
| `REPORT_FROM` | `Ósemka <raporty@twojadomena.pl>` (opcjonalnie) |

Jeśli zmienisz ceny, popraw też teksty w `public/config.js` (`prices`).

## Krok 5: Sprawdzenie

1. Zaloguj się jako `mmszydlowskii@gmail.com`. W panelu powinien być **Plan Pełny**.
   - **Od razu zmień hasło** w panelu („Zmień hasło”), bo obecne jest zapisane w `seed_pola.sql`.
2. W oknie prywatnym załóż konto testowe. Zobaczysz **Plan Darmowy** i kłódki na pozostałych działach.
3. Kliknij **Kup Start** i zapłać testową kartą `4242 4242 4242 4242` (dowolna przyszła data, dowolny CVC). Po powrocie panel pokaże **Plan Start**.
4. Kup **Pełny**. Stripe poprosi tylko o dopłatę różnicy.

## Zadania administratora (SQL Editor)

```sql
-- nadanie planu ręcznie (np. przelew tradycyjny)
update public.profiles set plan = 'full', plan_until = '2027-08-31' where email = 'uczen@example.com';
-- zmiana adresu rodzica do raportów
update public.profiles set report_to = 'rodzic@example.com' where email = 'uczen@example.com';
-- lista uczniów i planów
select email, full_name, plan, plan_until, created_at from public.profiles order by created_at desc;
```

## Bezpieczeństwo – co warto wiedzieć

- **Bezpieczne:**
  - hasła trzyma i sprawdza Supabase,
  - plan nadaje tylko serwer,
  - każdy uczeń widzi wyłącznie swoje dane (RLS),
  - klucze tajne są tylko w Netlify.
- **Do zrobienia przed dużą sprzedażą:** treści kursu (`bank.js`, lekcje) są plikami statycznymi. Kłódki blokują je w aplikacji, ale ktoś obeznany z programowaniem może odczytać plik bezpośrednio. Pełna ochrona wymaga przeniesienia treści do tabel Supabase z regułami zależnymi od planu.
- **Wymagane przed startem:**
  - regulamin i polityka prywatności (rejestracja ma checkbox z odwołaniem do nich),
  - dla uczniów poniżej 16 lat zgoda rodzica (RODO).


## Przedmioty i oferty

- Kurs ma trzy przedmioty: matematyka (`bank.js`), język polski (`bank_pl.js`), język angielski (`bank_en.js`).
- Dostęp jest osobny dla każdego przedmiotu: tabela `access` (user_id, subject, plan, until). Nadaje go tylko webhook Stripe.
- Ceny na stronie są w `public/config.js` (`prices`). Muszą zgadzać się ze zmiennymi `PRICE_*` w Netlify.
- Nagrania do zadań z angielskiego czyta lektor przeglądarki (en-GB), więc nie trzeba plików audio.
