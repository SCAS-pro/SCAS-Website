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

## Nog te doen vóór livegang

- De tekst "Prototype: dit formulier verstuurt nog niets" in het contactformulier aanpassen of verwijderen.
- Google Fonts laadt de lettertypes bij Google. Overwegen om ze lokaal te hosten, zoals het ontwerpvoorstel voorstelde, en de privacyverklaring daarop aan te passen.
