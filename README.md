# SCAS website

Statische website van SCAS GCV (www.scas.be). Geen build-stap nodig.

## Bestanden

- `index.html`: alle pagina's (home, diensten, audits, interim, EHS, informatieveiligheid, pensioenfondsen, risk & compliance, managementsystemen)
- `styles.css`: opmaak
- `app.js`: navigatie, zelfscan, regelgevingswijzer en risicomatrix
- `img/`: afbeeldingen
- `scas-logo.svg`, `scas-logo-donker.svg`: logo's
- `fonts/`: lokaal gehoste lettertypes met `fonts.css` en de licentie `OFL.txt` (zie Lettertypes)

## Lokaal bekijken

Open `index.html` in een browser, of start in de map van de repository een eenvoudige webserver (`python -m http.server 8000`) en open http://localhost:8000. Alle bestanden, ook de lettertypes, staan in de repository; er is geen internetverbinding nodig. Lokaal verstuurt het contactformulier nooit iets.

## Publiceren op GitHub Pages

1. Ga in de repository naar **Settings → Pages**.
2. Kies als bron **Deploy from a branch**, branch `main`, map `/ (root)`.
3. De site staat daarna op de Pages-URL van de repository.

GitHub Pages bouwt de site met de workflow "pages build and deployment", die acties van GitHub zelf gebruikt. In de organisatie SCAS-pro en in deze repository moet daarom "Allow actions created by GitHub" aan blijven staan (Settings → Actions → General). Na een merge in `main` controleren of die run groen is.

## Contactformulier (Form.taxi)

Het contactformulier verstuurt via het publieke Form.taxi-endpoint `https://form.taxi/s/w0he0fi0` (formulier "SCAS – Contact & Zelfscan"). Er is geen eigen backend, sleutel of token nodig; zet er ook nooit een in deze repository.

- Code: de contactsectie in `index.html`, het blok "contactformulier (Form.taxi)" in `app.js` en de vertalingen in `VERTALINGEN` (NL, EN, FR, DE, ES).
- Alleen op `scas.be` en `www.scas.be` wordt echt verzonden. Lokaal, op github.io en in de Claude-preview toont het formulier een simulatiemelding en verstuurt het niets.
- Zonder werkend JavaScript blijft de verzendknop uitgeschakeld en heeft het formulier geen `action`: er gaat dan niets weg.
- Velden: `name`, `organisation`, `email`, `phone`, `topic`, `message`, `privacy_read`, plus de functievelden `_lang`, `_replyto` en de honeypot `_gotcha` (moet overeenkomen met Form.taxi → Spam Shield).
- "Bespreek dit resultaat" (zelfscan) en "Bespreek uw kaders" (regelgevingswijzer) vullen alleen onderwerp en tekst in; verzenden gebeurt pas na een klik op "Verstuur uw vraag".
- Staat na een eerdere verzending nog het bedankpaneel, dan tonen die knoppen het formulier opnieuw met de overgenomen tekst (functie `toonFormulier` in `app.js`). Naam, e-mailadres en het vinkje vult de bezoeker opnieuw in; "Nieuw bericht" blijft het hele formulier leegmaken.
- Succes wordt alleen getoond bij HTTP 200 en `success: true` van Form.taxi. Bij een fout of time-out blijft de invoer staan en wordt niet automatisch opnieuw verzonden.

De GitHub-repository is de referentie voor de productieversie. Neem bij wijzigingen vanuit een Claude-artifact of prototype de contactsectie, het contactblok in `app.js` en de bijhorende vertalingen niet over zonder ze met deze versie te vergelijken.

## Lettertypes

De site gebruikt Fira Sans (400, 500, 600, 700 en 400 cursief), Fira Sans Condensed (400 tot 700) en Fira Mono (400 en 500). Ze staan in `fonts/` en worden geladen via `fonts/fonts.css`; er gaat geen verzoek meer naar Google.

- Formaat: WOFF2, subsets `latin` en `latin-ext`, met dezelfde `unicode-range` en `font-display: swap` als vroeger bij Google Fonts. De teksten van de site gebruiken alleen `latin`; `latin-ext` dekt namen met bijvoorbeeld ł, ő of č in het formulier.
- Bron: de npm-pakketten `@fontsource/fira-sans`, `@fontsource/fira-sans-condensed` en `@fontsource/fira-mono`, versie 5.3.1, ongewijzigd overgenomen.
- Licentie: SIL Open Font License 1.1, met de copyrightvermeldingen uit de lettertypebestanden, in `fonts/OFL.txt`. Die licentie moet bij de bestanden blijven.
- Een gewicht of stijl toevoegen: neem het bestand uit hetzelfde pakket over en voeg een `@font-face`-blok toe in `fonts/fonts.css`. Gebruik geen externe lettertypediensten; pas anders ook de privacyverklaring aan.
