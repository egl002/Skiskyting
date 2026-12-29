# Plan: Kartbasert planleggingsmodul for skiskyting

Status: **Utkast 4, alle spørsmål avklart. Klar til godkjenning.** Ingenting bygges før planen er godkjent.
Grunnlag: arrangørens svar (14.12, to runder) og arrangørhåndboken (se [KRAV-ARRANGORHANDBOK.md](KRAV-ARRANGORHANDBOK.md)).

---

## 1. Mål

Arrangøren skal kunne tegne opp hele skiskytterstadion på flyfoto, i riktig målestokk etter NSSF-kravene. Ut av planen skal det komme:

1. **Uttrekk:** hvor mye utstyr som trengs, hvor det står og hvilken sponsor som henger hvor.
2. **Plan for utsetting på stedet:** mobil eller nettbrett med GPS som viser hvor hvert objekt skal stå.
3. **En felles plan** som flere kan se og redigere samtidig.

## 2. Brukere og bruksmåter

| Situasjon | Enhet | Hva brukeren gjør |
|---|---|---|
| Planlegging | PC | Tegner, bruker maler, kobler reklame til sponsorer, tar ut lister |
| Utførelse (rigg) | Mobil/nettbrett | Ser egen GPS-posisjon på planen, finner punkter, krysser av for «satt ut» |
| Deling | Alle | Flere redigerer samme plan, og andre kan få lese-tilgang |

## 3. Objekttyper

Objektene er delt i fire grupper. Hver type er en konfigurasjon med geometri, utseende, egenskaper og utregninger. Nye typer legges til uten ny kode i kartmotoren.

### A. Gjerder og reklame (linjer delt i elementer eller ruller)
Gjerder i elementer deles i faste lengder. Hvert element vises som et eget segment med små skillemerker, slik at du ser hvor elementene møtes. Gjerder på rull regnes om til antall ruller.

| Type | Enhet | Utseende (forslag) | Uttrekk |
|---|---|---|---|
| Franske gjerder | Element **2,30 m** | Grå heltrukket linje med skillemerker | Meter, antall elementer |
| Plastgjerder | Rull **50 m** | Oransje stiplet linje | Meter, antall ruller (og rest på siste rull) |
| Tøygjerder | Rull, standard **25 m** (kan endres per gjerde) | Bred linje i farge etter innhold | Meter, antall ruller, per sponsor/budskap |
| Reklameplakater | Egen ramme, standard **4 m** × 1 m (lengden kan endres per plakat) | Tykk linje i sponsorens farge, med navn eller logo-etikett | Antall per sponsor, per område |

- **Franske gjerder brukes også til å gjerde inn områder,** for eksempel våpendepot. Alle områder kan derfor merkes «inngjerdet med franskgjerde».
  - Omkretsen deles da automatisk i elementer på 2,30 m.
  - Du kan legge inn én eller flere åpninger, for eksempel inngang med vakt.
- **Reklameplakatene står på egne rammer** og tegnes som en rekke med rammer. Uttrekket viser antall rammer.
- **Tøygjerder** kan også ha et budskap eller en sponsor, for eksempel reklame for Skarverennet.

- **Hvilken type gjerde det er, skal synes i kartet:** egen farge og strek per type, forklaring i lagpanelet og etikett ved valg.
- **Reklame:** hver plakat kobles til en sponsor fra et sponsorregister (navn, farge, logo).
  - Du kan fylle en hel gjerderekke med et mønster, f.eks. «3× ASKO, 3× BAMA, gjenta».
  - Regelsjekk etter håndboken: varsel hvis det henger færre enn 3 like plakater ved siden av hverandre.

### B. Mønepanner (v-boards)
- **Tegnes som linje eller kurve.** Hver mønepanne vises som en kort **blå strek** på riktig plass langs linjen.
- **Mønepanne:** 100 cm lang, 25 cm bred og 13 cm høy, og veier 1 kg. Vekten gir totalvekt i uttrekket, nyttig for transport.
- **Avstand:** du velger *inntil hverandre*, *én mellom* eller *to mellom*.
  - Vi antar at «én mellom» betyr et tomrom på lengden til én mønepanne (1 m), og «to mellom» et tomrom på 2 m.
  - Da blir det 1 mønepanne per meter, per 2 m og per 3 m. Tomrommet kan også stilles fritt.
- **Ring- og oval-verktøy:**
  - Lag en sirkel, oval eller stadionform. Viser omkrets i meter og antall mønepanner.
  - Formen kan tilpasses med håndtak: dra i et punkt for å «strekke litt her og der». Kurven forblir myk, og omkretsen oppdateres mens du drar.
  - En lukket ring kan få en åpning, f.eks. inngang og utgang til strafferunden.
- **Korridor:** tegn en midtlinje som kan svinges som en vanlig mønepannelinje. Det legges en rekke mønepanner på hver side, med en bredde du velger selv (standard 6 m). Bredden kan også endres jevnt fra start til slutt, f.eks. fra 6 m til 9 m. Det gjelder også løyper. Knappen «Bytt start og slutt» snur retningen. Korridoren kan ha én eller flere åpninger på venstre eller høyre side, f.eks. der en løype kommer inn fra siden. Du velger bredde og plassering for hver åpning og kan dra dem i kartet. Antallet telles for begge sider, uten åpningene.
- **Ulik avstand i ulike deler:** én linje eller ring kan deles i soner med hver sin avstand. Det dekker «tett i innersving, glissent i yttersving».
- **Uttrekk:** antall mønepanner og meter per objekt, per område og totalt.

### C. Maler (låste standardområder)
Malene legges ut i riktig størrelse etter skissene i håndboken, og står **låst** som standard. Du flytter og roterer hele malen.

Den kan **utvides** ved behov, f.eks. lengre korridor eller flere rader. Den kan ikke krympes under minstemålene uten at du får varsel.

| Mal | Parametre | Viktigste mål |
|---|---|---|
| Målområde | Lengde inn/ut, bredde, byggemateriale per side og del | 9 m bredt, 3 × 3 m korridorer, 50 m før mål, 30 m til TV/foto. Bare selve målområdet. Hver side (innkomst og etter mål) bygges av franskgjerde, reklamerammer (med sponsorrekkefølge), plastgjerde, tøygjerde eller ingenting |
| Startfelt | Helgens konkurranser, ekstra lengde/bredde, byggemateriale per side | Ett inngjerdet felt fram til startlinjen, dimensjonert for den største startformen i helgen. Løypa etter start er ikke med |
| Strafferunde | NSSF-mal 1–5/Para eller egen | Innerside 150 ± 5 m (100 m ≤16 år), 6 m bred, inn/ut 15 m, maks. 60 m fra skytebane. Mønepanner legges ut automatisk: indre ring tett i tett, ytre ring med én mellom (begge kan endres). Åpning på 15 m (inngang/utgang) i ytre ring uten mønepanner; bredden kan justeres og åpningen dras rundt ringen |
| Skytebane | Antall skiver (standard 30) | 50 m ± 1 m, baner 2,75–3,0 m, 12 m til lagleder, publikum min. 3 m bak |

**Regelsett kan velges per plan:** *Klubbrenn* (bare grunnkrav), *ASKO Cup* og *NM* er med fra start.
- Regelsettet styrer minstemål og varsler.
- For ASKO Cup kommer sponsorkravene med som sjekkliste: ASKO 20 stk (75 % av målgården), BAMA 20 stk (25 %) og Meny 10 stk fritt på stadion.
- For NM gjelder eksklusivitet i målgården.
- Nye regelsett kan legges til som konfigurasjon.

En mal er en **gruppe vanlige objekter** (gjerder, mønepanner, områder og punkter). Det den inneholder, kommer derfor automatisk med i uttrekket. Strafferunden gir for eksempel mønepanner i innersvingen.

### D. Punkter og områder

| Objekt | Geometri | Merknad |
|---|---|---|
| Våpendepot | Område, inngjerdet med franskgjerder | Innrammet, med vakt. Nær start og mål. Kapasitet (antall våpen) |
| Visitasjon | Område | Ved utgangen av standplass |
| Smørevogner/-boder | Punkt/område | Navn og lag, strøm, parkering |
| Portaler (start/mål/mellomtid) | Punkt | |
| Øvrige (fase 2+) | | Speaker, TV, tastebuer, publikum, oppvarming, løyper med 6 m bredde |

## 4. GPS og bruk ute på stadion

- Alle objekter lagres med **ekte koordinater** (WGS84). Gjerder og mønepanner har koordinater for start, slutt og knekkpunkter.
- **Feltmodus på mobil og nettbrett:**
  - Kartet følger din GPS-posisjon.
  - Trykk på et objekt for å se avstand og retning dit.
  - Liste over hva som skal settes ut, med avkrysning for «satt ut».
- **Eksport av punkter:** GPX/KML til GPS-enheter og CSV med koordinater (lat/lon og UTM 32/33).
- **Nøyaktighet:** til daglig brukes mobil-GPS (ca. 3–5 m). Det er godt nok til å finne plassen, og målebånd brukes ut fra faste punkter.
  - Arrangøren har også presist GPS-utstyr. CSV-eksporten i UTM gjør at punktene kan tas med dit når det trengs.
- **Nett:** det er god dekning på stadion, så appen krever nett. Offline-støtte er utsatt (se fase 7).

## 5. Kart

- **Bakgrunn:** flyfoto fra Kartverket (Norge i bilder). Topografisk kart kan velges i tillegg. Tilgang og vilkår for flyfoto verifiseres i Fase 1.
- **Eget kart eller flyfoto:**
  - Last opp et bilde (f.eks. dronefoto eller stadiontegning) og plasser det med fire hjørner på kartet, med justerbar gjennomsiktighet.
  - Georefererte filer (GeoTIFF) støttes senere.

## 6. Design

### Grunnlag
Vi bruker ikke Mobbin. Designet bygger på kjente mønstre fra kartredigeringsverktøy som Felt, Mapbox Studio, Google My Maps, Strava og Komoot.

Designet utvikles gjennom den klikkbare skissen i Fase 0. Du tester den og gir tilbakemelding før noe bygges på ordentlig.

### Layout på PC

```
┌──────────────────────────────────────────────────────────────────────┐
│ Plan: NC Lygna 2027 ▾ · Lagret ✓ · 3 redigerer nå · Angre · Del · Ut │
├────────────┬───────────────────────────────────────────┬─────────────┤
│ LAG        │                                           │ EGENSKAPER  │
│ ▾ Maler    │   ┌───┐                                   │ Reklame     │
│   Mål 🔒   │   │ ↖ │ Velg                              │ Sponsor ASKO│
│   Strafferu│   │ ▭ │ Maler ▸                           │ Lengde 4 m  │
│ ▾ Gjerder  │   │ ┃ │ Gjerde ▸ (fransk/plast/reklame)   │ ─────────── │
│   Fransk   │   │ ┅ │ Mønepanner ▸ (linje/ring/oval)    │ Rekke: 12 m │
│   Reklame  │   │ ● │ Punkt/område ▸                    │ 3 plakater  │
│ ▾ Mønepann.│   │ 📏│ Mål avstand                       │             │
│ ▾ Punkter  │   └───┘                                   │             │
│ 👁 🔒 per lag│                [Flyfoto|Kart|Eget]  [⌖ GPS]│             │
├────────────┴───────────────────────────────────────────┴─────────────┤
│ Uttrekk: 186 m fransk (81 stk) · 412 mønepanner · ASKO 20 · BAMA 20 ▸│
└──────────────────────────────────────────────────────────────────────┘
```

### Layout på mobil (feltmodus)
Fullskjermkart med GPS-knapp og en skuff nederst som viser «Neste å sette ut» og avstanden dit. Redigeringen er forenklet: flytte, krysse av og legge til notat.

### Prinsipper
- **Kartet er hovedsaken.** Panelene kan felles inn.
- **Du velger hva du tegner** («Franskgjerde»), ikke hvilken form det har («linje»).
- **Mål vises direkte i kartet:** meter og antall står ved objektet mens du tegner og drar.
- **Tydelig visuelt språk:** én farge og strek per gjerdetype, blå streker for mønepanner, sponsorfarge på reklame. Forklaringen ligger alltid i lagpanelet.
- **Låste maler** har et hengelåsikon og en egen «Utvid»-modus med håndtak bare der utvidelse er lov.
- **Regelsjekk vises stille,** som et gult varsel ved objektet og en liste i bunnfeltet. Den hindrer deg aldri i å tegne.
- **Hurtigtaster på PC.** Store trykkflater på mobil.

## 7. Teknisk forslag

| Del | Valg | Hvorfor |
|---|---|---|
| Frontend | React + TypeScript + Vite, PWA | Én kodebase for PC, nettbrett og mobil. PWA gir «legg til på hjemskjerm» |
| Kart | MapLibre GL JS | Åpen kildekode, rask, støtter bildeoverlegg og egne lag |
| Tegning | Terra Draw + egne verktøy | Standard tegning. Gjerdeelementer, mønepanne-ringer og maler lages som egne verktøy |
| Geometri | Turf.js + egen modul | Lengder, oppdeling i elementer, glatte kurver (spline), mal-generering i meter |
| Backend | Supabase (Postgres + PostGIS, innlogging, sanntid) – **godkjent** | Deling og samtidig redigering uten egen server å drifte |
| Samtidig redigering | Endringer per objekt via Supabase Realtime | Enkelt og robust. Konflikter løses per objekt (siste endring vinner) |
| Tilgang | Kode for redigering, åpen visningslenke. Ingen personlige kontoer (se under) | Enkelt for arrangørene |
| Hosting | Vercel eller GitHub Pages (gratis) | |
| Eksport | CSV, GPX/KML, GeoJSON, senere PDF | |
| Test | Vitest (beregninger) + Playwright (brukerflyt) | Beregningene er kritiske og testes grundig |

**Tilgang (avklart): ingen personlig innlogging**
- Hver plan har to lenker:
  - **Visningslenke:** alle med lenken kan se planen. Ingen kode.
  - **Redigering:** krever en **admin-kode** for planen. Koden deles med dem som skal redigere.
- Når du oppretter en plan, velger du admin-koden. Den kan byttes senere.
- Første gang du redigerer, skriver du inn navnet ditt. Navnet lagres på enheten, og endringer merkes med det («endret av Kari, 12:03»). Det er ikke innlogging, bare merking.
- **Sikkerhet:**
  - Visningslenken er lang og tilfeldig, så den kan ikke gjettes.
  - Koden lagres kryptert (hash), og alle endringer sjekkes på serveren.
  - Avgrensning: alle med koden har lik tilgang, og navnemerkingen kan ikke verifiseres. Det er godt nok for en arrangørstab.

**Viktig arkitekturvalg:** Alle beregninger skjer i én egen, testet modul: elementlengder, antall mønepanner, omkrets og maldimensjoner. Kart, uttrekk og feltmodus bruker alle den samme modulen. Da stemmer tallene overalt.

## 8. Gjennomføring i faser

Hver fase avsluttes med en demo og din godkjenning.

| Fase | Innhold | Ferdig når |
|---|---|---|
| **0 Klikkbar skisse** | Klikkbar skisse for PC og mobil med eksempeldata på **Geilo** | Planen og skissen er godkjent |
| **1 Fundament** | Prosjektoppsett, CI, flyfoto fra Kartverket, layout, datamodell, beregningsmodul med tester | Du kan åpne appen, finne stadion og se tom plan |
| **2 Gjerder og mønepanner** | Franske gjerder, plastgjerder, reklame (uten sponsor), mønepanner med avstandsvalg og soner, ring/oval med håndtak, uttrekk i bunnfeltet | Alle typer kan tegnes, og tallene stemmer med testede regnestykker |
| **3 Maler** | Mål, start (sprint, jakt, felles), strafferunde (NSSF-maler), skytebane. Låsing, utvidelse og regelsjekk | Malene legges ut i riktig målestokk og kontrolleres mot skissene |
| **4 Sponsorer, uttrekk og arenakart** | Sponsorregister, kobling av plakater, mønsterfyll, 3-på-rad-sjekk, uttrekk som CSV per type, sponsor og område. **Arenaoversikt som A3/PDF** med gjerder, mønepanner, reklame og utstyr, tegnforklaring og antall | Et komplett uttrekk og et utskrevet arenakart kan brukes i riggplanen |
| **5 Deling og samarbeid** | Planer i skyen, visningslenke, admin-kode, navnemerking av endringer, sanntidsoppdatering | To personer redigerer samme plan samtidig, og en tredje ser på via visningslenke |
| **6 Feltmodus** | Mobil-layout, GPS-posisjon, «naviger til», avkrysning (satt ut / ikke satt ut), **avvik med bilde og kommentar**, GPX/KML/CSV med koordinater | Testet ute: finne og krysse av objekter på et ekte stadion |
| **7 Egne kart m.m.** | Flere utskriftsvarianter (per lag, per område), opplasting av eget bilde eller kart. Ved behov: offline | Eget flyfoto fungerer |
| **8 Akkreditering** | Soner med farge og kode, adgangsmatrise (hvem kommer inn hvor), kontrollpunkter, eget kartlag og utskrift av sonekart | Et sonekart kan skrives ut og brukes av vakter og akkrediteringen |
| **9 Mannskapsplan** | Poster i kartet (personell), dager og puljer, mannskapsregister, fordeling av personer på poster, varsler om tomme poster og dobbeltbooking, import fra Excel, utskrift og vaktkort med kart. Mannskapet kan åpne sin egen post på mobil (bygger på fase 6) | Funksjonærlista for et helt renn kan lages i verktøyet i stedet for i Excel |
| **10 Standplasslogg** | Egen modul for trenere: logg av skudd på trening og renn (treffpunkt eller rask treff/bom), innskyting og konkurranse, mattetid, vind, siktejustering, økter med skiver og startnummer, treffprosent. Fungerer uten nett og synkroniserer mellom telefoner (bygger på fase 1 og 5) | Trenerne kan føre en hel treningsøkt og et renn på standplass uten papir |

Rekkefølgen gir tidlig nytte: etter fase 2 kan verktøyet allerede brukes til mengdeberegning.

Datamodellen lages med deling og koordinater for øye allerede i Fase 1. Da slipper vi å bygge om når fase 5 og 6 kommer.

## 9. Avklart

| Spørsmål | Svar |
|---|---|
| Mønepanne | 100 × 25 × 13 cm, 1 kg |
| Plastgjerder | Rull på 50 m. Tøygjerder (bl.a. reklame for Skarverennet) på ca. 25 m |
| Reklameplakater | På egne rammer. Franske gjerder brukes til å gjerde inn områder (f.eks. våpendepot) |
| Regelsett | Kan velges. ASKO Cup og NM må være med |
| GPS | Mobil-GPS i det daglige. Presist utstyr finnes |
| Nett | God dekning, så offline er ikke nødvendig nå |
| Backend | Supabase er greit |
| Mobbin | Brukes ikke. Designet utvikles via skissen i Fase 0 |

## 10. Avklart i runde 3

| Spørsmål | Svar |
|---|---|
| «Én mellom» / «to mellom» | Tomrom på 1 m og 2 m. Bekreftet |
| Innlogging | Ingen personlig innlogging. Admin-kode for redigering, åpen visningslenke |
| Teststadion | Geilo |

## 11. Teststadion: Geilo

- **Posisjon:** UTM 33 (EUREF89) Ø 128 756,90 / N 6 730 236,59. Det tilsvarer ca. **60,5359° N, 8,2264° Ø**. Kartet åpner her.
- **Oppsett (fra arrangørens skisse på Norgeskart):**
  - **Skytebanen** går i retning nordøst–sørvest, og det skytes mot sørøst.
  - **Mål** og **start** ligger ved siden av hverandre nordvest for standplass og går parallelt med den. Start ligger nærmest den nordøstre enden.
  - **Strafferunden** ligger sørvest for skytebanen, ved løypa inn mot stadion.
  - **Løperne** går ut fra start mot vest og kommer inn til mål fra øst (avklart 15.12).
- Eksempelplanen i skissen er arrangørens egen Geilo-plan, tegnet i skissen 15.12.

## 12. Startfelt og konkurranser (avklart 15.12)

- **Konkurranser per plan:** en plan dekker en helg med flere konkurranser, f.eks. «Lørdag – sprint» og «Søndag – jaktstart». Hver konkurranse har en startform:
  - sprint/normal
  - jaktstart
  - fellesstart/stafett
- **Startfeltet er ett inngjerdet område** som bygges én gang og ser likt ut hele helgen. Størrelsen følger den største startformen helgen trenger:
  - Sprint/normal: 5–8 m × min. 1,5 m, med plass til kontroll og våpensjekk bak.
  - Jaktstart: min. 4 baner + reserve à 1,5–2,0 m, min. 18 m lang, oppstilling 5 m.
  - Fellesstart: 9 m bredt, 3 m per rad (antall løpere / 3). Med 30 løpere blir feltet 32 m.
- Startfeltet går bare fram til startlinjen. Løypa etter start tegnes eventuelt som vanlige gjerder.
- Sidene og baksiden av startfeltet bygges av valgfritt materiale, akkurat som målområdet.
- Feltet kan utvides med ekstra lengde og bredde. Kravene for alle startformene i helgen sjekkes.
- **Innredning er valgfri:** baner med mønepanner og startplasser kan vises for valgt konkurranse. Er den slått på, regnes utstyret som flyttes mellom konkurransene med i uttrekket, ut fra den største konkurransen.

## 13. Planer: starte fra bunnen og lagre (avklart 15.12)

- **Ny plan:** man kan starte en **tom plan** fra bunnen, eller ta utgangspunkt i et eksempel eller en eksisterende plan (dupliser).
- **Lagring:** planer lagres automatisk og kan åpnes igjen senere. Det finnes en planliste med navn, sist endret og antall objekter, og planer kan gis nytt navn, dupliseres og slettes.
- **Sikkerhetskopi:** planen kan eksporteres og importeres som fil (i skissen: kopier og lim inn som tekst).
- **I skissen** lagres planene bare i nettleseren. I appen lagres de i Supabase (fase 4–5), slik at de kan åpnes fra flere enheter og deles.
- **I appen** velges stedet for en ny plan med søk eller koordinater på kartet. Skissen har bare Geilo som bakgrunn.

## 14. Bygge med valgfritt materiale (avklart 15.12)

- Målområdet og startfeltet gir riktig størrelse og form. Arrangøren velger selv hva hver side bygges av: franskgjerde, reklamerammer, plastgjerde, tøygjerde eller ingenting.
- Velger man reklamerammer, deles siden i rammer på 4 m med sponsorrekkefølge, og 3-på-rad- og NM-sjekkene gjelder.
- Egne gjerder som er tegnet fritt, kan bytte type når som helst, f.eks. fra franskgjerde til reklamerammer.

## 15. Løype, publikumsflyt og akkreditering (avklart 15.12)

**Løypefarge**
- Strafferunden og mønepanne-korridorer fylles med blått for å vise hvor løypa går.
- Fargen kan slås av og på for hvert objekt i panelet. Den kan også slås av og på for hele kartet med «Løypefarge» øverst i lagpanelet.

**Løype**
- Eget verktøy (tast L): tegn midtlinjen med myke svinger og velg bredden (standard 6 m). Løypa fylles med blått og tas ikke med i materialuttrekket. Lengde og flate vises.
- Det kommer et varsel hvis løypa er smalere enn 6 m.
- Med én avkrysning kan en løype bli en korridor med mønepanner på begge sider, og tilbake igjen.

**Utstyr (punkter)**
- Eget verktøy (tast E): klikk der utstyret skal stå og velg type. Typene er tidtakingsloop, kamera, skilt, container, smørebod, smøretrailer, våpenbukk (2 m), telt, toalett, strømpunkt og annet.
- Containere, boder, trailere, telt og toaletter tegnes i riktig størrelse (kan endres) og kan roteres. En tidtakingsloop er en strek på tvers av løypa. Et kamera viser hvilken vei det peker. Et skilt får egen tekst.
- Alt utstyr får en merknad (f.eks. strøm, nummer, ansvarlig) og telles per type i uttrekket.

**Personell (eget kartlag)**
- Eget verktøy (tast B): klikk der folk skal stå, og velg rolle og antall. Standardrollene er løypevakt, vakt ved kryssing/knutepunkt, taster, skytebanefunksjonær, strafferundeteller, starter, målfunksjonær, tidtaker, våpendepot, vakt/adgangskontroll, parkeringsvakt, sanitet, speaker, rigg/mannskap og annet (med eget navn).
- Hvert punkt kan ha navn på personene (ett per linje) og en merknad, f.eks. tidsrom eller radiokanal.
- Uttrekket viser antall personer per rolle og totalt. Kontrollpunkter merket med vakt vises for seg.
- **Fast oppsett på standplass:** skytebanemalen har en liste over personell, hentet fra standplasslista for ASKO/Buskerud 2026. Den inneholder ansvarlig skytebane, assisterende standplassleder, skytebanekontroll (Kurvinen), avtrekkskontroll, visitasjon innskyting og mål, innmelding til Kurvinen (headset), forvarsel, kostere, tastere, ekstrakontroll og våpenutlegging. Hver rolle kan krysses inn og ut. Faste roller har antall som kan endres.
- Tastere og ekstrakontroll beregnes som én per tre skiver, og våpenutlegging som én per fire skiver. Tastere og ekstrakontroll tegnes bak hver gruppe på tre skiver, og våpenutlegging bak hver gruppe på fire. Antallet gjelder per pulje. Hver person kan dras til riktig sted, også når skytebanen er låst, og kan settes tilbake på standardplass.
- Åpent: rollelisten og hvor mange som kreves per konkurransetype skal avklares med arrangøren. Den kan senere brukes til varsler, som med regelsettene.

**Publikumsflyt**
- Egen linjetype i lilla med piler som viser retning. Den kan være en myk kurve, kan gå begge veier og kan snus.
- Ligger i et eget lag («Publikum») som kan skjules. Den tas ikke med i materialuttrekket.

**Akkreditering (prøves i skissen nå, bygges ferdig i fase 8)**
- Sonene følger modellen fra akkrediteringskortet i IBU-verdenscupen, og dette er standardmalen:
  - 1 Smøre- og lagområde, 2 Løype.
  - 3A Skytebane rampe/strafferunde, 3B trenerområde, 3C VIP-sone.
  - 4A Oppvarming ved start, 4B Utgang fra mål, 5 Start- og målområde.
  - 6 Konkurransekontor, 7 Tekniske områder (tidtaking/skiver), 8 Dopingkontroll.
  - 9A–9F Medieområder: mediesenter, mixed zone, skytebane, foto, TV/kommentatorplasser og mediehospitality.
  - Z/ZR OC VIP, Y Biathlon Family Club, X OC-områder.
- Det finnes også en enkel mal for klubbrenn og cup (A, B, T, F, V, P). Arrangøren kan endre koder, navn og farger og legge til soner.
- **Adgangssone:** et område i kartet knyttet til én sone. Det vises med sonefarge, skravur og kodemerke.
- **Kontrollpunkt:** et punkt som kontrollerer inngangen til en sone. Det kan merkes som bemannet med vakt.
- **Adgangstabell:** viser hvilke akkrediteringer (utøver, lagleder, smører, TD/jury, funksjonær, presse, foto, TV, VIP, Biathlon Family …) som gir adgang til hvilke soner. Tabellen lagres per plan.
- **Kategorier:** hver kategori (utøver, lagleder, smører, TD/jury, funksjonær, presse, fotograf, TV, VIP, Biathlon Family …) har *faste* soner som alle i kategorien får, og *valgfrie* soner som kan trykkes inn for enkeltpersoner.
- **Personer:** hver person (eller rolle, f.eks. «Skiveansvarlig») får en kategori. Deretter trykker man inn de valgfrie sonene personen skal ha i tillegg.
- **Stenge av soner:** en adgangssone kan gjerdes inn med franskgjerder eller plastgjerde. Kontrollpunkter som står på gjerdet, blir åpninger (standard 3 m). Gjerdene tas med i materialuttrekket. Et vanlig område, f.eks. et våpendepot, kan også knyttes til en sone.
- **Veisjekk:** verktøyet går fra fritt område gjennom kontrollpunkter og åpne soner. Det viser om en kategori eller person må gjennom en sone de ikke har adgang til for å komme til sitt sted, f.eks. «Smører må gjennom 2 for å nå 1». Det varsler også om inngjerdede soner uten kontrollpunkt og om åpninger uten kontroll. Problemer for kategorier vises som varsler i bunnfeltet.
- **Fase 8 (senere):** utskrift av sonekart med tegnforklaring og adgangstabell, liste over kontrollpunkter og vaktbehov, og ulike oppsett per konkurranse.

**Kartlag**
- Menyen «Kartlag» oppe til venstre i kartet slår av og på: maler, gjerder, reklame, mønepanner, løypefarge, områder, publikum, akkreditering og tekst/etiketter.
- Valget lagres per plan, slik at et «publikumskart» eller et «akkrediteringskart» kan vises med få klikk.

## 16. Avklart med arrangøren etter testing av skissen (15.12)

| Tema | Avklaring | Betyr for løsningen |
|---|---|---|
| Plan og regelsett | Én plan per arrangement. Regelsettet velges per plan, fordi rennene har ulike krav (f.eks. ASKO Cup og Bruse) | Regelsett lagres som data (sponsorkrav, eksklusivitet), så nye kan legges til uten ny kode. Ny plan kan starte som kopi av en tidligere plan |
| Variasjon gjennom helgen | Gjerder, reklame, soner og utstyr står likt hele helgen | Bare innredningen av startfeltet varierer per konkurranse, som i dag |
| Gjerdelengder | Elementlengdene kan variere, men totallengden er det viktigste | Elementlengde per gjerdetype kan settes per plan. Totalt antall meter vises alltid |
| Reklame | Dere har egne rammer, så antallet rammer er det som trengs | Uttrekket viser rammer per sponsor og totalt, som i dag |
| Sponsorer | Det som finnes i skissen, holder | Ingen sponsoravtaler eller kontrakter i systemet |
| Akkreditering per dag | Folk får tilgang på ulike dager, men det styres når akkrediteringen lages | Planen beskriver soner og adgang. Dager håndteres i akkrediteringsprosessen, ikke i kartet |
| Tilgang | Én admin-kode per plan holder | Ingen roller eller delvis redigering |
| Viktigste utdata | En oversikt over hele arenaen med gjerder, mønepanner, reklame osv. tegnet inn | Arenakart som A3/PDF flyttes fram til fase 4 |
| Status i felt | «Satt ut / ikke satt ut» holder, men det er nyttig å kunne ta bilde av avvik | Feltmodus får avvik med bilde og kommentar (fase 6). Bildene lagres i Supabase Storage |

**Åpent:** hvilke krav Bruse-rennene har (sponsorer, antall rammer, eksklusivitet), så det kan legges inn som eget regelsett.

## 17. Mannskapsplan (neste store del, forslag 15.12)

Mål: planlegge mannskapet som trengs for å gjennomføre rennet, og knytte hver oppgave til et sted i kartet. Utgangspunktet er funksjonærlista fra standplass (ASKO/Buskerud 2026).

**Begreper**
- **Post:** et sted i kartet med én rolle og et antall personer, f.eks. «Taster skive 1–3» eller «Avtrekkskontroll». Postene finnes allerede i skissen som personell (egne punkter og det faste oppsettet i skytebanemalen).
- **Økt:** dag og pulje med tidsrom, f.eks. «Lørdag pulje 1, 08:40–11:45». Økter defineres per plan. Konkurransene i planen kan brukes som utgangspunkt.
- **Behov:** hvor mange personer en post trenger i hver økt. Standard er antallet på posten. Det kan slås av for enkelte økter, f.eks. våpenutlegging bare i pulje 2.
- **Mannskap:** register over personer med navn, telefon, e-post, klubb og merknad.
- **Tildeling:** en person på en post i en økt, med oppmøtetid og oppmøtested.

**Funksjoner**
- Tabellvisning som ligner dagens Excel-ark: poster nedover, økter bortover og navn i cellene. Tomme plasser markeres.
- Kartet viser postene med fargekode: full, delvis bemannet eller tom.
- Varsler om tomme poster, og om en person står på to poster i økter som overlapper.
- Én oppgave kan dekke en gruppe, f.eks. «Taster 1–3», og dette følger antall skiver i skytebanemalen.
- Import fra Excel/CSV med kolonnene tidspunkt, oppmøtested, oppgave, navn og kommentar, og eksport tilbake.
- Utskrift: liste per økt og per post, og vaktkort per person med kartutsnitt, oppmøte og kontaktperson.
- På mobil (fase 6): hver person kan åpne sin post med en lenke og bli vist veien dit med GPS.

**Personvern**
- Navn, telefon og e-post er personopplysninger. De lagres bare i den lukkede delen som krever admin-kode, og aldri i visningslenken eller i en offentlig skisse.
- Kontaktinfo kan slettes etter rennet. Vi legger opp til at planen kan kopieres til neste år uten personopplysninger.

**Prøves i skissen nå (15.12)**
- Øverst er det tre hovedvalg: **Kart**, **Mannskap** og **Soner og akkreditering**. Mannskap har fanene Fordeling, Mannskap, Økter, Last opp liste og Kopier liste.
- **Økter:** hver økt har dag (mandag–søndag), type (renn, offisiell trening eller annet), tidsrom og hvilke områder som trengs. Offisiell trening bruker som standard ledelse, standplass, løype og sanitet. Øktene sorteres etter dag og tid, så renn og trening fra torsdag til søndag kan legges inn. Eksempelet har offisiell trening fredag i tillegg til to puljer lørdag og søndag.
- **Last opp liste:** en CSV-fil eller innlimte celler fra Excel med kolonnene Oppgave og Navn (valgfritt Økt, Telefon, E-post og Klubb). Navnene plasseres på poster med samme navn eller rolle. «pulje 1 lørdag» i teksten styrer økta. Oppgaver uten post kan bli nye poster. Importen kan angres. I den ferdige løsningen kan .xlsx leses direkte.
- **Poster:** alt personell i kartet (egne punkter og skytebanemalen) blir poster automatisk. Poster uten plass i kartet, f.eks. sekretariat, ledelse og kiosk, legges til i fordelingen.
- **Fordeling:** én rad per post, gruppert per område, og én kolonne per økt. Navn velges fra en nedtrekksliste. Ledige personer vises først, og de som står på noe i samme tidsrom merkes «opptatt». «Trengs ikke» tar en post ut av en økt.
- **Mannskap:** personer med navn, telefon, e-post og klubb, legges inn én og én eller limes inn fra Excel. «Tidligere» viser hvor personen har stått i andre planer.
- **Kartet:** hver post får en ring som viser status for valgt økt: grønn er fylt, gul delvis, rød tom og grå trengs ikke. Når du holder musepekeren over en person, vises rolle og navn. Trykker du på en person, vises rollen som etikett.
- **Kopier liste:** tabell med økt, tid, område, post, navn, telefon og e-post, filtrert på økt og område, som kan limes rett inn i Excel.
- Eksempelplanen har 84 oppdiktede personer, 12 poster rundt arenaen, 5 poster uten kartplassering og én dobbeltbooking som viser varselet.

**Avklart med arrangøren (15.12)**

| Spørsmål | Svar | Betyr for løsningen |
|---|---|---|
| Mannskapsregister | Personlista lages på nytt hver gang, men det er fint å se hvem som har vært hvor før | Mannskapet hører til planen. Ved ny plan kan tidligere planer vises som historikk per navn («Taster 1–3 i 2026»), uten at lista kopieres |
| Påmelding | Arrangøren fordeler selv | Ingen påmeldingsskjema. Fordeling skjer i tabellen eller ved å dra navn til poster |
| Utsending | En liste som kan kopieres holder | Kopier-knapp for navn, telefon og e-post per økt, post eller rolle. Ingen SMS- eller e-posttjeneste |
| Omfang | Hele arrangementet: sekretariat, løype, start/mål, parkering, sanitet og alt annet | Poster kan også ligge utenfor kartet (f.eks. sekretariat inne), gruppert per funksjonsområde |

## 18. Standplasslogg (egen modul, skisse 29.12)

Et rent standplassverktøy for å logge skyting på trening og renn. Det er en egen modul ved siden av stadionplanen, og deler bare utøverliste og økter. Skissen ligger i `prototype/standplass/index.html`.

**Prøves i skissen nå**

- **Ny økt i dag (hurtigstart):** velg trening eller renn og hvor mange utøvere du skal følge (oftest 2, antallet huskes). Navn kan stå tomt eller hentes fra tidligere. Appen åpner her når det ikke finnes noen økt i dag.
- **Maler:** lagre et oppsett (trening/renn, antall, navn og skyteretning per utøver) som mal. Retningen settes på utøverne når økta startes fra malen. Den første blir den **faste malen** og fyller ut skjemaet av seg selv når appen åpnes uten en økt for i dag. Hver mal har en Start-knapp, og en annen mal kan gjøres fast.
- **Enkel standplass:** med 1–4 utøvere vises de som store faner øverst. Mattetid er én knapp, og vind og kommentar ligger sammenfoldet.
- **Standplass:** velg utøver med piler eller startnummer/skive-knapper. Velg innskyting eller konkurranse (renn), innskyting eller trening (trening), og liggende/stående. Begge starter på innskyting.
- **Treffpunkt:** trykk på blinken der skuddet traff. Treff regnes ut fra treffområdet: Ø45 mm liggende og Ø115 mm stående. Et skudd kan dras på plass før du slipper. Forrige serie vises blått.
- **Forstørr:** viser serien som pågår, eller den siste lagrede, i fullskjerm. Bildet er zoomet inn på skuddene, med treff og bom, antall treff og siktejustering. Praktisk når utøveren skal se treffbildet.
- **Skill på form** (på som standard, kan slås av under Utøvere → Visning): treff vises som sirkel og bom som firkant, i blinken, skuddrekka og forstørret visning, fordi sollys vasker ut farger.
- **Flere serier i blinken:** i innskyting og trening vises alle tidligere serier i samme stilling (inntil 6), hver med egen farge og egen form (▲ ◆ ⬢ ▼). Serien som pågår er rød. Bom vises hult når «skill på form» er på. Forklaring med treff per serie under blinken. Under Utøvere → Visning velger du om seriene skilles på farge og form, bare farge eller bare form. Eldre serier blir gradvis mer gjennomsiktige (0,9 → 0,3). Valget «Tidligere: Ingen / Forrige / Alle»; konkurranse viser bare forrige som standard.
- **Trykk eller Dra** (valg per fase, huskes): *Trykk* plasserer skuddet der du trykker. *Dra* er standard på innskyting: blinken zoomes litt inn og får hjelperinger, og skuddet du drar ligger litt over fingeren så fingeren ikke dekker treffpunktet. Ringen blir grønn når skuddet er innenfor treffområdet. Slipp for å legge det inn. Et rent trykk uten å dra plasserer skuddet der du trykket.
- **Bukk per serie:** liten bryter ved Liggende/Stående. Huskes per utøver og gjelder neste serie; en lagret serie endres med «Rett». Seriene merkes «Bukk» i lister, resultater og live-visning, og CSV har en egen kolonne. Bukk som standard kan settes per utøver (Utøvere-lista), i hurtigstarten og i malen. Tidligere serier i blinken viser som standard bare serier med samme valg (bukk eller uten), men hver serie i forklaringen kan trykkes inn og ut for å sammenligne (B = bukk).
- **Rask treff/bom:** to store knapper når det ikke er tid til treffpunkt.
- **Ikke avfyrt:** høyst to per serie. Telles som bom.
- Serien lagres av seg selv ved femte skudd. «Angre skudd» åpner den igjen. «Rett» på en lagret serie lar deg flytte skudd i ettertid.
- **Flytte og slette:** trykk på nummeret til et skudd. Da er det valgt, og et trykk eller drag i blinken flytter det (også i en serie som nettopp er lagret). «Slett skudd» sletter det. Etter en full serie starter et trykk i blinken alltid neste serie. Er serien lagret, åpnes den igjen til et nytt skudd er lagt inn. Hele serier slettes med søppelkassen i lista eller med «Slett hele serien» når du retter.
- **Mattetid:** knappen ligger rett over blinken. «Inn på matta» starter klokka. Tiden til siste skudd lagres med serien, og «Ut av matta» lagrer hele tiden.
- **Vind:** retning (8 piler) og styrke, valgfri vindhastighet i m/s (komma eller punktum), og en kommentar per serie. Vinden blir stående til neste serie.
- **Siktejustering:** forslag ut fra midtpunktet i serien, med mm per knepp per utøver (standard 2,5 mm, oppgitt av arrangøren: 2–3 mm på 50 m).
- **Økter:** trening eller renn, dato, antall skiver, deltakere, automatisk skivefordeling. For renn kan en startliste limes inn («101 Navn»).
- **Utøvere:** liste, innliming fra Excel med gruppe, høyre-/venstreskytter.
- **Skyteretning per utøver:** venstre mot høyre eller høyre mot venstre. Velges med én knapp på standplass eller under Utøvere, og huskes for utøveren. Skuddrekka (1–5) vises i samme rekkefølge som blinkene skytes, også i lista, resultatene og live-visningen.
- **Resultater:** treffprosent liggende/stående/totalt og snitt mattetid per utøver. Filter på konkurranse/innskyting. Sesongoversikt per utøver der bare konkurranseskyting fra renn teller. Kopier som tekst og CSV-uttrekk.
- **Påbegynte serier** tas vare på per utøver, så du kan bytte fram og tilbake midt i en serie.
- **Del skytingen live** (av som standard, slås på per økt): følgerne ser konkurranseseriene i renn (ikke innskyting), med treff/bom og tid. Treffpunkt, kommentarer og siktejustering deles ikke. Skissen viser hvordan det ser ut for følgerne.
- **Skiskytterkortet per utøver:** trykk på en utøver under Utøvere, eller på «Skiskytterkort» under Resultater. Kortet og resten av appen bruker de samme dataene:
  - «Om utøveren» er de samme innstillingene som brukes på standplass (navn, klasse, skyter, skyteretning, bukk, mm per knepp), pluss neste start og lenke til resultater.
  - Renndagboka viser av seg selv alle renn-økter utøveren er med på under Økter. Skytingen hentes alltid fra standplassloggen, og en serie som rettes der, endres også i kortet. Kortet legger bare til notater: øvelse, mål, forhold og ski, utøverens ord, skytetid og skru per skyting, og trener/foresatt.
  - Renn som ikke er ført på standplass, føres raskt for hånd: velg skiskyting eller langrenn/løp, fyll ut plassering, tid og etter vinner, og trykk antall bom per skyting (L/S og 0–5, vist som «0+1+2»). Detaljer per skyting (bukk, hvilke blinker, første/siste skudd, tider, skru, vind) er valgfrie under «Flere detaljer». Langrenn teller ikke i skytestatistikken.
  - Tidligere sesonger: velg datoen, så havner rennet i riktig sesong (juli–juni). Datoen huskes fra forrige renn, så det går raskt å føre mange gamle renn. Dagboka er delt per sesong, og statistikken har sesongvalg pluss «Alle sesonger».
  - Alle renn kan få plassering, tid, etter vinner og klasse, også de som kommer fra standplass.
  - Import fra resultatlister (EQ Timing) er ikke valgt nå: det krever mye trykking for å finne skytingen. Å føre selv er raskest, særlig for nye renn.
  - Statistikken er én tabell: trening (uten innskyting), siste 5 renn og renn i sesongen, delt på liggende med/uten bukk og stående, med snitt mattetid, snitt skytetid, bom per blink og bom på første og siste skudd.
- **Egen app (29.12):** Standplassloggen ligger som egen app i `standplasslogg/`. Den kan installeres på hjemskjermen (manifest og ikon), virker uten nett (service worker), starter tom uten eksempeldata, og har sikkerhetskopi til fil og gjenoppretting. Data lagres bare på telefonen. Den åpnes via GitHub Pages, se `standplasslogg/README.md`. Deling mellom to telefoner uten server: «Slå sammen med fil» legger til nye økter, serier og renn, oppdaterer rettede serier og notater (nyeste vinner), og tar med slettinger. Utøvere og økter kjennes igjen på navn og dato. Automatisk synkronisering med innlogging er neste steg når flere i klubben skal bruke appen. Videre endringer gjøres i appen; skissen i `prototype/standplass/` blir stående som den er.
- **Utseende:** mørkt blågrått tema med nedtonet rød aksentfarge (i retning Geilo IL-rødt) og svake diagonale striper som standard. Aksentfargen brukes sparsomt: hovedknapper, fasevalget og aktiv fane. Andre valg markeres nøytralt. Lys og «som telefonen» kan velges under Utøvere → Visning.
- Alt lagres på enheten (localStorage) og virker uten nett.

**Til den ferdige løsningen**

- Modulen brukes internt i hver klubb eller hvert lag.
- Innlogging for trenere, deling av økter og synkronisering mellom telefoner med kø når det ikke er dekning.
- **Live-deling** (på sikt): lenke som utøveren, laget eller foreldrene kan følge under rennet. Lenken utløper når økta er over, og deling krever samtykke fra utøveren eller de foresatte. Bygger på fase 5 (deling og sanntid).
- Personvern: utøvere er ofte barn. Klubben er behandlingsansvarlig, og kommentarer skal være saklige.
- Mulig senere: import av startliste fra fil, kobling til elektroniske skiver.

