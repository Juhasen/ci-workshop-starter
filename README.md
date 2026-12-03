# Warsztat: Ciągła Integracja (CI) z GitHub Actions

Repozytorium startowe warsztatu. Aplikacja to mały **kalkulator średniej ważonej ocen**:

- `backend/` – FastAPI + pytest. Endpoint `POST /api/average` liczy średnią ważoną punktami ECTS.
- `frontend/` – React + Vite + TypeScript + Vitest. Formularz do wpisywania ocen.
- `.github/workflows/ci.yml` – potok CI. Job `backend` jest gotowy, job `frontend` dopisujesz Ty.

Przygotowanie przed zajęciami: [PRZED_WARSZTATEM.md](PRZED_WARSZTATEM.md).

## Cel ćwiczenia

Na końcu masz **workflow, który blokuje regresję na gałęzi `main`**:
pull request z błędem dostaje czerwony status i nie da się go scalić, dopóki testy nie przejdą.

**Wynik do pokazania prowadzącemu:** link do scalonego pull requesta, w którym widać
najpierw czerwony, a potem zielony status CI.

## Reguły domeny

| Element | Reguła |
|---|---|
| Skala ocen | 2, 3, 3.5, 4, 4.5, 5 |
| ECTS | liczba całkowita większa od 0 |
| Średnia | Σ(ocena × ECTS) / ΣECTS, zaokrąglona do 2 miejsc |
| Złe dane lub pusta lista | HTTP 422 |

Przykład: ocena 5 za 6 ECTS i ocena 3 za 2 ECTS daje (30 + 6) / 8 = **4.5**.

---

## Zadanie 1 (min. 0–12): dopisz job `frontend`

1. Otwórz `.github/workflows/ci.yml` w swoim repozytorium (lokalnie albo przyciskiem ✏️ na GitHubie).
2. Pod komentarzem `ZADANIE 1` dopisz job `frontend`, wzorując się na jobie `backend`. Job ma:
   - działać na `ubuntu-latest`, z katalogiem roboczym `frontend`,
   - pobrać kod: `actions/checkout@v7`,
   - zainstalować Node 24: `actions/setup-node@v7` z parametrem `node-version: 24`,
   - uruchomić kolejno: `npm ci`, `npm run typecheck`, `npm test`.
3. Zatwierdź zmianę bezpośrednio na `main` i wypchnij (`git push`).
4. Wejdź w zakładkę **Actions**. Poczekaj, aż oba joby, `backend` i `frontend`, będą zielone ✅.

> Czerwony krzyżyk albo błąd „Invalid workflow file”? Najczęściej to wcięcia w YAML.
> Używaj spacji, a `frontend:` ma mieć to samo wcięcie co `backend:`.

## Zadanie 2 (min. 12–17): bramka jakości na `main`

Teraz sprawisz, że kodu bez zielonego CI nie da się scalić do `main`.

1. **Settings → Rules → Rulesets → New ruleset → New branch ruleset**.
2. Ustaw:
   - **Ruleset name:** `main-ci`
   - **Enforcement status:** `Active`
   - **Target branches → Add target → Include default branch**
3. Zaznacz reguły:
   - ☑ **Require a pull request before merging**. Liczbę wymaganych akceptacji zostaw na 0.
   - ☑ **Require status checks to pass**, potem **Add checks**. Wpisz i dodaj `backend` i `frontend`.
4. Kliknij **Create**.

> Checki `backend` i `frontend` pojawiają się na liście dopiero wtedy, gdy wykonały się choć raz.
> Dlatego najpierw robimy Zadanie 1.

## Zadanie 3 (min. 17–30): celowy błąd, czerwony PR i naprawa

Wcielasz się w kolegę z zespołu, który „upraszcza” kod i przy okazji wprowadza regresję.

1. Na GitHubie otwórz `backend/app/average.py` i kliknij ✏️.
2. Zamień dwie ostatnie linie funkcji:
   ```python
       total_ects = sum(ects for _, ects in courses)
       return round(total_points / total_ects, 2)
   ```
   na jedną:
   ```python
       return round(total_points / len(courses), 2)
   ```
3. Kliknij **Commit changes…**. Wybierz **Create a new branch for this commit and start a pull request**,
   nazwij gałąź `bug/average`, kliknij **Propose changes**, a potem **Create pull request**.
4. Obserwuj PR:
   - job `backend` kończy się na czerwono ❌,
   - przycisk **Merge** jest zablokowany przez ruleset.
5. Kliknij **Details** przy czerwonym checku. W logu kroku `Run tests` znajdź, który test padł
   i jaką wartość dostał zamiast oczekiwanej.
6. Napraw błąd **na tej samej gałęzi** `bug/average`. Uproszczenie zostaje, ale z poprawnym mianownikiem:
   ```python
       return round(total_points / sum(ects for _, ects in courses), 2)
   ```
7. Poczekaj na zielone ✅ i kliknij **Merge pull request**.
8. Skopiuj link do PR i pokaż go prowadzącemu.

Lokalnie testy uruchomisz tak samo jak CI:

```bash
cd backend && pytest          # przy aktywnym .venv
cd frontend && npm test
```

## Zadania dodatkowe (min. 30–38)

1. **Błąd na froncie.** Na nowej gałęzi `bug/format` dopisz `6` do `ALLOWED_GRADES` w
   `frontend/src/validation.ts` i otwórz PR. Który job jest czerwony i dlaczego? Zamknij PR bez scalania.
2. **Cache zależności.** Do kroku `actions/setup-node@v7` dodaj `cache: npm` i
   `cache-dependency-path: frontend/package-lock.json`. Porównaj czas kroku `npm ci` w dwóch kolejnych uruchomieniach.
3. **Macierz wersji.** Uruchom job `backend` na Pythonie 3.10, 3.12 i 3.13 (`strategy.matrix`).
   Uwaga: zmienią się nazwy checków, np. `backend (3.12)`. Co trzeba wtedy poprawić w rulesecie?
4. **Badge.** Dodaj na górze tego README odznakę statusu workflow
   (zakładka Actions → workflow `CI` → `…` → **Create status badge**).

## Uruchomienie aplikacji (opcjonalnie)

```bash
# terminal 1
cd backend
uvicorn app.main:app --reload     # http://localhost:8000/docs

# terminal 2
cd frontend
npm run dev                        # http://localhost:5173
```
