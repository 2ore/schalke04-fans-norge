/* =====================================================================
   HER ENDRER DU INNHOLD SOM OFTEST ENDRER SEG
   Rediger teksten mellom "anførselstegnene" ("...") og lagre filen.
   Ikke fjern komma, klammer { } eller anførselstegn.
   ===================================================================== */

const CONFIG = {
  // E-postadressen som medlemsforespørsler sendes til
  email: "medlem@schalke04fans.no",   // TODO: bytt til fanklubbens e-postadresse

  // Kontingenten som vises under «Bli medlem»
  price: "200 kr per år",

  // Lenker i bunnen av siden. La stå tomt ("") for å skjule.
  // Eksempel: facebook: "https://www.facebook.com/dinside"
  links: {
    facebook: "https://www.facebook.com/groups/480101425825247",
    instagram: "https://www.instagram.com/fc_schalke_04_norge/"
  },

  // Adressen til Google-skjemaet som lagrer innmeldinger i regnearket.
  // Se README.md, avsnittet «Innmeldingsskjema → regneark».
  // Mens feltet er tomt, åpner skjemaet i stedet e-postprogrammet.
  formUrl: "https://script.google.com/macros/s/AKfycbybTRhnW-rxuKou8RTZt87tlVQRwrRlP3TBBW3Ux2QWxvGZDh4qlRhYw9xrGdFitEAosg/exec"
};

/* ---------------------------------------------------------------------
   ARRANGEMENTER (vises i «Neste treff» på forsiden)

   SLIK LAGER DU ET NYTT ARRANGEMENT
   1. Kopier én hel linje under (fra { til },).
   2. Lim den inn på en ny linje rett under en annen.
   3. Endre innholdet mellom anførselstegnene.

   date:   "ÅÅÅÅ-MM-DDTTT:MM:00+01:00"  (år-måned-dag, T, time:minutt)
           Bruk +02:00 om sommeren (sist i mars til sist i oktober)
           og +01:00 om vinteren.
           Eksempel: 21. april 2027 kl. 18:30 -> "2027-04-21T18:30:00+02:00"
   hours:  hvor mange timer det varer (brukes i «Legg i kalenderen»)
   title:  navnet på arrangementet
   place:  sted
   desc:   kort beskrivelse. Skriv "" hvis du ikke vil ha noen.

   Det nærmeste arrangementet vises stort. De tre neste vises som liste ved siden av.
   Arrangementer som er over, skjules av seg selv. Rekkefølgen har ingen betydning.
   --------------------------------------------------------------------- */

const EVENTS = [
  { date: "2027-02-18T18:00:00+01:00", hours: 2, title: "Styremøte",            place: "Oslo (sted bekreftes)", desc: "Møte for fanklubbens styre." },
  { date: "2027-03-24T17:00:00+01:00", hours: 3, title: "Kommende arrangement", place: "Oslo (sted bekreftes)", desc: "Mer informasjon kommer." },
  { date: "2027-04-21T18:30:00+02:00", hours: 3, title: "Årsmøte",              place: "Oslo (sted bekreftes)", desc: "Årsmøte for medlemmene." }
];
