# Schalke 04 Fans Norge – nettside

Nettsiden til Schalke 04 Fans Norge. Siden ligger på Vercel og henter filene fra GitHub. Hver gang du lagrer en endring på GitHub, oppdateres nettsiden av seg selv etter cirka ett minutt.

**Innhold**

| Fil | Hva det er |
|---|---|
| `js/config.js` | **E-post, kontingent, lenker, arrangementer og skjemalenke.** Den du oftest endrer |
| `index.html` | All annen tekst på siden |
| `css/style.css` | Farger og utseende |
| `js/main.js` | Arrangementer, innebygd skjema og animasjon. Du trenger ikke røre den |
| `js/kamper.js` | Viser det lille «neste kamp»-feltet. Du trenger ikke røre den |
| `js/kampdata.js` | Kampene som «neste kamp» bygger på. Oppdateres av roboten, ikke rediger selv |
| `kampdata/` | Roboten som henter kampene (se del 3) |
| `img/`, `favicon.ico` | Logo, ikoner og delebildet (`og-image.jpg`) |

---

## 1. Slik oppdaterer du siden

1. Gå til [github.com](https://github.com) og logg inn.
2. Trykk på **profilbildet** øverst til høyre og velg **Your repositories**. Åpne `schalke04-fans-norge`.
3. Klikk på filen du vil endre, for eksempel `js/config.js`. Mapper åpner du ved å klikke på dem.
4. Trykk på **blyantikonet** (Edit this file) øverst til høyre i filen.
5. Endre teksten. Trykk Ctrl+F (Cmd+F på Mac) for å søke etter teksten du vil endre.
6. Trykk den grønne knappen **Commit changes…** øverst til høyre, og trykk **Commit changes** en gang til i vinduet som åpnes.
7. Vent cirka ett minutt og åpne siden. Trykk Ctrl+F5 (Cmd+Shift+R på Mac) for å se den nye versjonen.

**Gjorde du en feil?** Åpne filen og trykk **History**. Der ligger alle tidligere versjoner. Åpne en gammel versjon, kopier teksten og lim den inn i filen igjen.

### Hva du endrer hvor

| Du vil endre | Fil | Søk etter |
|---|---|---|
| Nytt arrangement, endre eller fjerne | `js/config.js` | `EVENTS` |
| E-postadresse | `js/config.js` | `email` |
| Kontingent | `js/config.js` | `price` |
| Kontonummer for kontingent | `js/config.js` | `account` |
| Facebook og Instagram | `js/config.js` | `links` |
| Overskrift på forsiden | `index.html` | `Glück auf` |
| Teksten under overskriften | `index.html` | `Fanklubben for` |
| Teksten under «Bli medlem» | `index.html` | `Du trenger ikke være ekspert` |
| Lenken til innmeldingsskjemaet | `js/config.js` | `signupForm` |
| Farger | `css/style.css` | `:root` (øverst) |
| Neste kamp | Roboten, se del 3 | |

### Slik lager du et arrangement

Arrangementene vises i «Neste treff» på forsiden. Det nærmeste vises stort, og de tre neste står som liste ved siden av.

1. Gå til repositoryet på github.com og åpne `js/config.js`.
2. Trykk blyantikonet (Edit).
3. Finn `const EVENTS = [` (Ctrl+F hjelper). Kopier én hel linje, fra `{` til `},`, og lim den inn på en ny linje rett under.
4. Endre innholdet:

```
{ date: "2027-05-08T18:00:00+02:00", hours: 3, title: "Kampvisning", place: "Oslo", desc: "Kort beskrivelse." },
```

| Felt | Hva du skriver |
|---|---|
| `date` | Vet du klokkeslettet: år-måned-dag, bokstaven `T`, time:minutt, for eksempel `"2027-04-21T18:30:00+02:00"`. Bruk `+02:00` på slutten om sommeren (sist i mars til sist i oktober) og `+01:00` om vinteren. Vet du bare dagen: skriv `"2027-02-18"`. Da vises «Tid: TBA». Vet du ikke datoen ennå: skriv `"TBA"`. Da vises «TBA» i stedet for dato, uten nedtelling |
| `hours` | Hvor mange timer det varer (valgfritt). Brukes i «Legg i kalenderen» |
| `title` | Navnet på arrangementet |
| `place` | Sted. Skriv `""` hvis du ikke vet det ennå. Da vises «Sted: TBA» |
| `desc` | Kort beskrivelse. Skriv `""` hvis du ikke vil ha noen |

5. Trykk **Commit changes…** og deretter **Commit changes** en gang til. Etter cirka ett minutt er arrangementet på siden.

Du **fjerner** et arrangement ved å slette hele linjen. Arrangementer som er over, forsvinner av seg selv. Rekkefølgen har ingen betydning, for siden sorterer selv etter dato. Ligger det ingen kommende arrangementer, står det «Ingen treff planlagt».

### Regler for å ikke ødelegge noe

- Endre bare selve teksten. Ikke slett tegn som `< > { } ( ) " , ;`.
- I `index.html` står tekst mellom `>` og `<`, for eksempel `<p>Dette kan du endre.</p>`.
- I `config.js` står tekst mellom anførselstegn. Ikke fjern dem. Bruk «norske» tegn hvis du trenger anførselstegn inni en tekst.

### La flere hjelpe til

På GitHub: **Settings → Collaborators → Add people**. Skriv inn brukernavnet til den du vil gi tilgang.

---

## 2. Innmeldingsskjema (Google Skjema)

Innmeldingsskjemaet er et Google Skjema som er bygget inn på siden. Du endrer spørsmål og ser svar i Google Skjemaer, ikke på nettsiden.

**Se svarene:** Åpne skjemaet på [forms.google.com](https://forms.google.com) og trykk fanen **Svar** (Responses).
- **Regneark/Excel:** Trykk **Koble til regneark** (Link to Sheets). Da lagres hver innmelding som en ny rad. Last ned som Excel med **Fil → Last ned → Microsoft Excel (.xlsx)**.
- **E-postvarsel:** Trykk de tre prikkene ved siden av regnearkknappen og velg **Få e-postvarsler for nye svar**.

**Endre spørsmål:** Gjør det i Google Skjemaer. Endringen vises på nettsiden med en gang. Legger du til mange spørsmål, kan du måtte øke `signupFormHeight` i `js/config.js` (Ser du rullefelt inni skjemaet, øker du tallet. Er det mye tom plass under skjemaet, senker du det).

**Innstillinger som må stå riktig**, under **Innstillinger** (tannhjulet) i Google Skjemaer:
- **Svar → Begrens til ett svar:** Slå av. Ellers må alle logge inn med Google, og skjemaet virker ikke på siden.
- **Svar → Begrens til brukere i organisasjonen:** Slå av.
- Skjemaet må være åpent for svar (kontroller at det står «Godtar svar» under fanen **Svar**).

**Tips:**
- **Bekreftelsesmelding:** Under **Innstillinger → Presentasjon → Bekreftelsesmelding** kan du skrive hva som skjer etter innsending, for eksempel «Takk! Kontingenten er 200 kr. Betal til Vipps/kontonummer …».
- **Samtykke:** Skjemaet ber om navn, e-post, telefon og adresse. Legg gjerne til et obligatorisk avkrysningsspørsmål, for eksempel «Jeg godtar at fanklubben lagrer opplysningene mine i medlemsregisteret».

**Bytte skjema:** Trykk **Send** i Google Skjemaer, velg lenkefanen og kopier adressen. Lim den inn på linjen `signupForm` i `js/config.js`.

Det gamle regnearket med skriptet fra Google Apps Script brukes ikke lenger. Du kan slette det eller la det ligge.

---

## 3. Neste kamp

Rett under toppen av siden vises et lite felt med neste kamp, nedtelling til avspark i norsk tid. Sommer- og vintertid håndteres automatisk. Feltet skjules av seg selv hvis det ikke finnes noen kommende kamp.

Kampene ligger i `js/kampdata.js`. Filen inneholder kampprogrammet slik det var **28. desember 2026**, med kamper frem til 19. februar 2027. Uten roboten stopper «neste kamp» når filen går tom, og feltet skjules da av seg selv. Roboten henter nye data hver tredje time og publiserer siden på nytt når noe har endret seg.

Dette gjør du **én gang**:

1. **Få en gratis nøkkel.** Gå til [football-data.org/client/register](https://www.football-data.org/client/register) og registrer deg. Du får en nøkkel (token) på e-post.
2. **Legg nøkkelen inn på GitHub.** I repositoryet: **Settings → Secrets and variables → Actions → New repository secret**. Skriv `FOOTBALL_DATA_TOKEN` i **Name**, lim nøkkelen i **Secret** og trykk **Add secret**.
3. **Opprett roboten.** Trykk **Add file → Create new file**. Skriv dette i filnavnfeltet, med skråstrekene, så lager GitHub mappene selv:
   `.github/workflows/oppdater-kampdata.yml`
   Åpne `kampdata/oppdater-kampdata.yml` i denne mappen, kopier hele innholdet og lim det inn. Trykk **Commit changes**. (Mapper som starter med punktum er skjult på Mac, og derfor lager du filen slik i stedet for å laste den opp.)
4. **Kjør den første gangen.** Gå til fanen **Actions**, velg **Oppdater kampdata** i listen til venstre og trykk **Run workflow**. Spør GitHub om du vil slå på arbeidsflyter, svarer du ja.
5. **Sjekk resultatet.** Etter cirka et minutt skal kjøringen ha grønn hake, og filen `js/kampdata.js` har fått en ny versjon («Oppdater kampdata»). Du ser at den virker fordi filen nå inneholder `"source": "football-data.org"`. Siden oppdateres av Vercel et minutt senere.

**Hvis kjøringen blir rød:** Åpne den og les feilmeldingen.
- «Mangler FOOTBALL_DATA_TOKEN» betyr at nøkkelen ikke er lagt inn riktig (punkt 2).
- «403» betyr at nøkkelen er feil eller at gratisplanen ikke dekker Bundesliga.
- Står det noe om at roboten ikke får lov til å lagre: gå til **Settings → Actions → General → Workflow permissions**, velg **Read and write permissions** og kjør på nytt.
- Hvis roboten har stått stille i lang tid, kan GitHub ha slått den av. Trykk i så fall **Enable workflow** i Actions-fanen.

**Godt å vite:** Gratisplanen har forsinkede resultater, så et sluttresultat kan komme noen timer etter at kampen er ferdig. Den har ikke live-score, og 2. Bundesliga og DFB-Pokal er ikke med. Faller Schalke ut av Bundesliga, må ligakoden endres. Si fra, så hjelper jeg deg.

---

## 4. Domene og delebilde

Siden ligger på **schalke04fans.no**. Når noen deler lenken på Facebook, vises bildet `img/og-image.jpg` (logoen og «Glück auf, Norge.»).

- **Domenet** kobles til på vercel.com: åpne prosjektet, velg **Settings → Domains** og legg til `schalke04fans.no` (og gjerne `www.schalke04fans.no`). Vercel viser nøyaktig hva du skal legge inn hos den du kjøpte domenet av. Det kan ta fra noen minutter til noen timer før det virker.
- **Delebildet ser gammelt ut på Facebook?** Facebook husker gamle forhåndsvisninger. Gå til [developers.facebook.com/tools/debug](https://developers.facebook.com/tools/debug/), lim inn `https://schalke04fans.no/` og trykk **Scrape Again**.
- **Skal du bytte domene eller bilde:** Adressene står i `index.html`, øverst i filen (`og:url`, `og:image` og `canonical`), og i `sitemap.xml` og `robots.txt`. Bildet skal være 1200 × 630 piksler.

---

## 5. Dette trenger du

- **En Google-konto for fanklubben.** Skjemaet og svarene eies av kontoen som har laget dem. Bruker du en felles konto (for eksempel `schalke04fansnorge@gmail.com`), forsvinner ikke medlemslisten om en person slutter i styret.
- **En ekte e-postadresse for fanklubben.** Adressen `medlem@schalke04fans.no` nederst på siden virker bare hvis du har satt opp e-post for domenet (for eksempel videresending til en Gmail-adresse, som de fleste domeneselgere tilbyr). Har du ikke det ennå, bytter du adressen i `js/config.js`.
- **Betalingsinformasjon.** Kontonummeret står under «Bli medlem» på siden (`account` i `js/config.js`). Skriv det gjerne også i bekreftelsesmeldingen i Google Skjemaer (se del 2), så medlemmet får det rett etter innmelding.

**Personvern:** Medlemslisten inneholder personopplysninger. Del svarene bare med de i styret som trenger det. Ikke gjør regnearket tilgjengelig for «alle med lenken». Slett opplysninger hvis noen ber om det.
