# Plan: Kartbasert planleggingsmodul for skiskyting

Status: **Utkast til godkjenning.** Ingenting bygges før planen er godkjent.

---

## 1. Mål

Et verktøy der arrangøren kan tegne opp et skiskytterstadion på et kart, og få en oversikt over alt utstyret som må på plass.

Planen skal kunne:
- vise stadion på et godt bakgrunnskart (topografisk kart og flyfoto)
- ta imot objekter som tegnes inn: gjerder, områder og punkter
- regne ut lengder, arealer og antall enheter, for eksempel antall gjerdeseksjoner
- lagres, åpnes igjen, eksporteres og deles

## 2. Objekttyper (første versjon)

| Objekt | Geometri | Egenskaper | Automatisk utregning |
|---|---|---|---|
| Franske gjerder (sperregjerder) | Linje | Seksjonslengde (standard 2,5 m), farge, notat | Lengde (m), antall seksjoner |
| Reklamegjerder | Linje | Seksjonslengde, sponsor/eier, høyde, notat | Lengde, antall seksjoner, fordeling per sponsor |
| Startområde | Område (polygon) | Navn, notat | Areal (m²) |
| Målområde | Område (polygon) | Navn, notat | Areal |
| Våpendepot | Punkt | Kapasitet (antall våpen), ansvarlig, notat | Antall |
| Mønepanner | Punkt | Antall, notat | Antall i alt |

Aktuelle objekter for versjon 2 (må bekreftes): standplass/skytebane med skiver, strafferunde, vekslingssone, smørebuer, publikumsområder, speaker/TV, løypetraseer med retning, strøm og nettverk.

Datamodellen bygges slik at det skal være lett å legge til en ny objekttype: hver type er en konfigurasjon med geometri, ikon/farge, egenskapsfelt og utregninger.

## 3. Designretning

### Om Mobbin
Jeg fikk ikke tilgang til Mobbin fra dette miljøet. Domenet er blokkert av nettverket, og Mobbin krever i tillegg innlogging. Mønstrene nedenfor er derfor hentet fra kjente kartredigeringsverktøy, ikke fra Mobbin. Den beste veien videre er at du lagrer 5–10 skjermbilder fra Mobbin i `docs/inspirasjon/`. Da kan jeg analysere dem og justere denne seksjonen.

Forslag til søk på Mobbin: *Map*, *Drawing tools*, *Layers panel*, *Inspector / Properties panel*, *Toolbar*. Relevante apper å se på: Felt, Mapbox Studio, Google My Maps, Strava (rutebygger), Komoot, Figma (verktøylinje og egenskapspanel), Miro.

### Foreslått layout (desktop først)

```
┌──────────────────────────────────────────────────────────────────┐
│ Toppfelt: Plannavn ▾ · Lagret ✓ · Angre/Gjør om · Eksporter · Del│
├────────────┬───────────────────────────────────────┬─────────────┤
│ LAG/OBJEKT │                                       │ EGENSKAPER  │
│ ▸ Gjerder  │              KART                     │ (valgt obj.)│
│   Fransk(4)│   ┌──┐ flytende verktøylinje          │ Type        │
│   Reklame  │   │↖ │ Velg                           │ Navn        │
│ ▸ Områder  │   │╱ │ Gjerde (linje)                 │ Lengde 42 m │
│ ▸ Punkter  │   │▭ │ Område                         │ = 17 seksj. │
│            │   │● │ Punkt                          │ Sponsor ▾   │
│ 👁 🔒 per lag│   │📏│ Mål avstand                    │ Notat       │
│            │   └──┘                                │             │
│            │              [Kart|Flyfoto]  [+/-]    │             │
├────────────┴───────────────────────────────────────┴─────────────┤
│ Bunnfelt: Utstyrsliste — 186 m fransk gjerde (75 stk) · 120 m … │
└──────────────────────────────────────────────────────────────────┘
```

Prinsipper:
- **Kartet er hovedsaken.** Sidepanelene kan felles inn, og kartet tar ca. 70 % av skjermen.
- **Verktøy velges ut fra objekttype, ikke geometri.** Brukeren velger «Reklamegjerde», ikke «linje». Da får objektet riktig stil og egenskaper med en gang.
- **Tydelig fargekode per type** med kontrastsikre farger, og ikoner på punkter. Fargelegende i lagpanelet.
- **Tall vises direkte i kartet.** Lengden står ved linjen mens du tegner (som i Strava og Komoot).
- **Utstyrslisten er alltid synlig.** Det er det arrangøren faktisk trenger, og den kan eksporteres.
- **Hurtigtaster:** V (velg), G (gjerde), A (område), P (punkt), Esc, Delete, Ctrl+Z.
- **Rolig og nøytral visuell stil:** lyse paneler, 8 px rutenett, én aksentfarge og systemfont eller Inter.
- **Nettbrett:** Verktøylinjen flyttes nederst, og panelene blir skuffer («bottom sheets»). Dette gjør vi i en senere fase.

## 4. Teknisk forslag

| Del | Valg | Hvorfor |
|---|---|---|
| Rammeverk | React + TypeScript + Vite | Utbredt, raskt å utvikle i, god typesikkerhet |
| Kartmotor | MapLibre GL JS | Åpen kildekode, ingen lisenskostnad, rask vektorrendering |
| Tegning/redigering | Terra Draw | Moderne, støtter MapLibre, redigering av punkter, linjer og polygoner |
| Bakgrunnskart | Kartverket topografisk kart (WMTS, gratis), flyfoto fra Norge i bilder | Best kvalitet for norske stadioner. Vilkårene for flyfoto må sjekkes. |
| Geoberegninger | Turf.js | Lengde, areal og oppdeling av linjer |
| Datamodell | GeoJSON FeatureCollection + plan-metadata | Standardformat, lett å eksportere og importere |
| Lagring, fase 1 | Nettleseren (IndexedDB) + eksport/import av fil | Ingen server trengs for å komme i gang |
| Lagring, fase 2 | Backend (f.eks. Supabase/PostGIS) | Deling, flere brukere, flere planer |
| UI-komponenter | Radix UI / shadcn + Tailwind | Tilgjengelig og ryddig, passer stilen over |
| Test | Vitest (logikk) + Playwright (ende-til-ende) | |

## 5. Gjennomføring i faser

Hver fase avsluttes med en demo og godkjenning før neste starter.

**Fase 0 – Avklaring og design (nå)**
- Svare på de åpne spørsmålene (seksjon 6)
- Samle inspirasjon fra Mobbin og legge den i `docs/inspirasjon/`
- Lage en klikkbar skisse av layouten (statisk HTML) for tilbakemelding
- *Ferdig når:* planen og skissen er godkjent

**Fase 1 – Kartgrunnlag**
- Prosjektoppsett (Vite, TS, lint, test, CI)
- Kart med Kartverket topo og flyfoto, bytte mellom dem, søk eller hopp til stadion
- Skall for layouten (toppfelt, sidepaneler, bunnfelt)
- *Ferdig når:* du kan åpne appen og navigere til et stadion

**Fase 2 – Tegning av objekter**
- Objekttypekonfigurasjon for de seks typene i seksjon 2
- Verktøylinje, tegne/flytte/redigere/slette, angre/gjør om
- Stil per type, og mål vist mens du tegner
- *Ferdig når:* alle seks typene kan tegnes og redigeres

**Fase 3 – Egenskaper og utstyrsliste**
- Egenskapspanel per type
- Lag- og objektliste (vis/skjul, lås, velg fra listen)
- Utstyrsliste med summer (meter, seksjoner, antall)
- *Ferdig når:* utstyrslisten stemmer med det som er tegnet (testet)

**Fase 4 – Lagring og eksport**
- Autolagring lokalt, flere planer, dupliser plan
- Eksport og import av GeoJSON, utstyrsliste som CSV, kartbilde/PDF for utskrift
- *Ferdig når:* en plan overlever omstart og kan deles som fil

**Fase 5 – Videre (etter behov)**
- Flere objekttyper, deling og samarbeid via backend, nettbrett/mobil, maler per stadion

## 6. Åpne spørsmål (må besvares før Fase 1)

1. **«Mønepanner»** – hva menes her? (Bålpanner til publikum? Noe annet?) Skal de være punkter med antall?
2. **Franske gjerder / reklamegjerder** – hvilke seksjonslengder bruker dere? Trenger dere å skille mellom ulike gjerdetyper eller sponsorer?
3. **Brukere** – er dette for én arrangør, eller skal flere klubber eller personer dele og redigere samme plan?
4. **Enhet** – brukes verktøyet mest på PC før arrangementet, eller også på nettbrett eller mobil ute på stadion?
5. **Kart** – holder Kartverket topo og flyfoto, eller trenger dere egne stadionkart eller tegninger som overlegg?
6. **Utskrift** – trengs det en utskrivbar plan (A3/PDF) med tegnforklaring?
7. **Språk** – bare norsk, eller også engelsk (internasjonale renn)?
8. **Hosting** – har dere et ønske om hvor appen skal kjøres (f.eks. GitHub Pages, Vercel)?
