# Standplasslogg

En enkel app for å logge skyting på trening og renn i skiskyting, med et skiskytterkort og en renndagbok for hver utøver. Den er laget for intern bruk i klubben og trenger verken lisens eller innlogging.

## Hva appen kan

- **Standplass:** treffpunkt i blinken (trykk eller dra) eller rask treff/bom, liggende og stående, innskyting, trening og konkurranse. I tillegg tid på matta, vind, bukk per serie og siktejustering i knepp.
- **Hurtigstart og maler:** velg antall utøvere (oftest to) og plukk dem fra en nedtrekksliste, eller legg til en ny. Skyteretning og bukk følger utøveren. En fast mal fyller ut skjemaet av seg selv.
- **Skiskytterkort per utøver:** innstillinger, samlet skytestatistikk (trening, siste 5 renn, sesong eller alle sesonger) og renndagbok.
  - Renn-økter fra standplass kommer inn i dagboka av seg selv.
  - Andre renn, også fra tidligere sesonger, føres raskt for hånd med plassering, tid og bom per skyting.
- **Resultater og live-visning** for økta.
- **Virker uten nett:** når appen er åpnet én gang med dekning, kan den brukes på standplass uten dekning.

## Kommende renn

Legg inn et renn før det går, fra «+ Nytt renn» på skiskytterkortet: dato, starttid, sted, distanse og, for langrenn, skøyting eller klassisk. Rennet ligger øverst på startsiden og under Utøvere med nedtelling til start. Når starten har gått, står det «Legg inn resultat» i en uke, eller til resultatet er lagt inn.

## Skitest

Fanen «Skitest» har en skipark per utøver (navn, merke, slip, hva paret er best på) og tester:

- **Runde for runde:** velg to par som glir side om side, skriv hvor mange cm vinneren var foran, og trykk på vinneren. Appen rangerer etter snitt cm per runde.
- **Kvart-, semi- og finale:** parene settes opp i utslag (1 mot sist osv.). Trykk på paret som gikk videre. Par uten motstander går rett videre.
- Forhold (luft, snø, fukt, snøtype, vær, spor), smøring per par og, for klassisk, karakter 1–5 for feste og glid.
- Skiparene kan velges under «Skipar» i renndagboka, og testene følger med i sikkerhetskopi og «Slå sammen med fil».

## Slik åpner du den på telefonen

Appen er én HTML-fil og trenger bare en vanlig nettside for å kjøre. Med GitHub Pages:

1. Gå til repoet på GitHub og velg **Settings → Pages**.
2. Under **Build and deployment**: velg **Deploy from a branch**, velg branchen som skal brukes og mappen **/ (root)**, og trykk **Save**.
3. Etter et par minutter ligger appen på
   `https://egl002.github.io/Skiskyting/standplasslogg/`
4. Åpne adressen på telefonen og legg den på hjemskjermen:
   - **iPhone (Safari):** Del-knappen → **Legg til på Hjem-skjerm**.
   - **Android (Chrome):** menyen ⋮ → **Installer app** eller **Legg til på startskjermen**.

Den åpnes da som en egen app i fullskjerm, med eget ikon.

## Hvor dataene ligger

- Alt lagres **bare på telefonen**, i nettleserens lagring for denne nettsiden. Ingenting sendes til GitHub eller andre steder.
- Hver telefon har sine egne data. To trenere ser ikke hverandres serier.
- **Ta sikkerhetskopi jevnlig:** Utøvere → Lagring → **Lagre sikkerhetskopi**. Fila kan gjenopprettes på samme eller en ny telefon med **Gjenopprett fra fil**.
- Tømmer du nettleserdata for siden, eller avinstallerer appen, forsvinner dataene som ikke er sikkerhetskopiert.
- Repoet er offentlig, men det inneholder bare koden. Utøvernavn og resultater du legger inn, ligger ikke i repoet.

## Dele med en annen telefon

Appen har ingen server, så deling skjer med en fil:

1. **Første gang:** den ene lagrer en sikkerhetskopi og sender den til den andre, som trykker **Gjenopprett fra fil**. Da har dere de samme utøverne og malene.
2. **Etter et renn eller en trening:** den som har ført, trykker **Lagre sikkerhetskopi** og sender fila. Den andre trykker **Slå sammen med fil** under Utøvere → Lagring.
3. Appen viser hva som er nytt før noe endres:
   - Nye økter, serier og renn i dagboka legges til.
   - Rettede serier og notater oppdateres til den nyeste utgaven.
   - Det som er slettet på den andre telefonen, slettes også her.
   - Alt annet beholdes, også innstillingene.
4. Utøvere og økter kjennes igjen på navn (og dato for økter), selv om de er laget hver for seg. Slår du sammen samme fil to ganger, skjer ingenting.

Er dere begge med på samme renn, kan dere føre hver deres utøver og slå sammen etterpå.

## Hente tidligere resultater med KI

På skiskytterkortet til hver utøver ligger **Hente tidligere resultater med KI**:

1. Ta skjermbilder av resultatlistene og gjerne resultatsidene.
2. Trykk **Kopier prompt**. Navnet og klassen til utøveren er fylt inn.
3. Lim prompten inn i en KI-app sammen med bildene.
4. Lim svaret inn i feltet og trykk **Legg inn i renndagboka**. Du ser hva som legges til før noe lagres.

Hvert renn får en fast nøkkel ut fra dato og navn, så det blir ikke dobbelt opp om du importerer samme renn igjen. Prompten ligger også i `KI-PROMPT.txt`, der `{NAVN}` og `{KLASSE}` byttes ut med utøverens navn og klasse. Sjekk tallene etterpå, siden en KI kan lese feil.

## Oppdatere appen

- Endringer gjøres i `index.html`.
- Øk versjonen i `sw.js` (`standplasslogg-1` → `standplasslogg-2`), så telefonene henter den nye utgaven.
- Appen henter alltid nyeste utgave når det er dekning, og bruker lagret kopi ellers.

## Filer

| Fil | Hva |
|---|---|
| `index.html` | Hele appen |
| `manifest.webmanifest` | Navn, ikon og farger når appen legges på hjemskjermen |
| `sw.js` | Offline-støtte |
| `icon.svg`, `icon-192.png`, `icon-512.png` | Ikon |

Skissen som appen er laget fra, ligger i `prototype/standplass/`.
