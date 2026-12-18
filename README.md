# SCAS website

Statische website van SCAS GCV (www.scas.be). Geen build-stap nodig.

## Bestanden

- `index.html`: alle pagina's (home, diensten, audits, interim, EHS, informatieveiligheid, pensioenfondsen, risk & compliance, managementsystemen)
- `styles.css`: opmaak
- `app.js`: navigatie, zelfscan, regelgevingswijzer en risicomatrix
- `img/`: afbeeldingen
- `scas-logo.svg`, `scas-logo-donker.svg`: logo's

## Lokaal bekijken

Open `index.html` in een browser. Google Fonts wordt online geladen, dus een internetverbinding is nodig voor de lettertypes.

## Publiceren op GitHub Pages

1. Ga in de repository naar **Settings → Pages**.
2. Kies als bron **Deploy from a branch**, branch `main`, map `/ (root)`.
3. De site staat daarna op de Pages-URL van de repository.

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

## Nog te doen

- Google Fonts laadt de lettertypes bij Google. Overwegen om ze lokaal te hosten, zoals het ontwerpvoorstel voorstelde, en de privacyverklaring daarop aan te passen.

GitHub Pages-publicatie: herbouw na activering van GitHub Actions op 18/12/2026.
