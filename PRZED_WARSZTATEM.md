# Przygotowanie przed warsztatem (około 15 min)

Zrób to **przed zajęciami**, żeby na warsztacie od razu przejść do ćwiczeń.

## 1. Narzędzia

| Narzędzie | Wersja | Sprawdzenie |
|---|---|---|
| Konto na [github.com](https://github.com) | – | zalogowanie w przeglądarce |
| Git | dowolna aktualna | `git --version` |
| Node.js | **24 lub nowszy** | `node -v` |
| Python | **3.10 lub nowszy** | `python --version` (Windows: `py --version`) |

## 2. Własne repozytorium z szablonu

1. Wejdź na <https://github.com/Juhasen/ci-workshop-starter>.
2. Kliknij **Use this template → Create a new repository**.
3. Wybierz swoje konto, nazwę zostaw `ci-workshop-starter` i ustaw **Public**.

   > Repozytorium musi być publiczne. Na darmowym koncie reguły chroniące gałąź
   > (rulesety) nie działają w repozytoriach prywatnych.

4. Kliknij **Create repository**.

## 3. Klon i zależności

```bash
git clone https://github.com/<twoj-login>/ci-workshop-starter.git
cd ci-workshop-starter
```

**Backend** (wirtualne środowisko Pythona):

```bash
cd backend
python -m venv .venv
# Windows (PowerShell):  .venv\Scripts\Activate.ps1
# Windows (cmd):         .venv\Scripts\activate.bat
# macOS / Linux:         source .venv/bin/activate
pip install -r requirements.txt
pytest
```

Oczekiwany wynik: `7 passed`.

**Frontend:**

```bash
cd ../frontend
npm ci
npm test
```

Oczekiwany wynik: `Tests  3 passed (3)`.

## Coś nie działa?

- `python` nie jest rozpoznawany (Windows): użyj `py -m venv .venv`.
- PowerShell blokuje `Activate.ps1`: uruchom `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`.
- `npm ci` zgłasza złą wersję Node: zainstaluj Node 24 LTS z <https://nodejs.org>.

Wszystko zielone? Gotowe, do zobaczenia na warsztacie.
