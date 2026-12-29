/* =====================================================================
   HER ENDRER DU INNHOLD SOM OFTEST ENDRER SEG
   Rediger teksten mellom "anførselstegnene" ("...") og lagre filen.
   Ikke fjern komma, klammer { } eller anførselstegn.
   ===================================================================== */

const CONFIG = {
  // Kontaktadressen som vises nederst på siden
  email: "medlem@schalke04fans.no",   // TODO: bytt til fanklubbens e-postadresse

  // Kontingenten som vises under «Bli medlem»
  price: "200 kr per år",

  // Kontonummeret kontingenten betales til. Skriv "" for å skjule det.
  account: "3626.07.44733",

  // Lenker i bunnen av siden. La stå tomt ("") for å skjule.
  // Eksempel: facebook: "https://www.facebook.com/dinside"
  links: {
    facebook: "https://www.facebook.com/groups/480101425825247",
    instagram: "https://www.instagram.com/fc_schalke_04_norge/"
  },

  // Innmeldingsskjemaet: lenken til Google Skjemaet (se README, del 2).
  signupForm: "https://docs.google.com/forms/d/e/1FAIpQLSeQkkxdHbZJKmQCHKwbL5ZkhddCkviCt2TmLkK-n7FK524k9Q/viewform",

  // Høyden på skjemaet i piksler. Ser du rullefelt inni skjemaet, øker du tallet.
  signupFormHeight: 1100
};

/* ---------------------------------------------------------------------
   ARRANGEMENTER (vises i «Neste treff» på forsiden)

   SLIK LAGER DU ET NYTT ARRANGEMENT
   1. Kopier én hel linje under (fra { til },).
   2. Lim den inn på en ny linje rett under en annen.
   3. Endre innholdet mellom anførselstegnene.

   date:   Vet du klokkeslettet:  "ÅÅÅÅ-MM-DDTTT:MM:00+01:00"
              Bruk +02:00 om sommeren (sist i mars til sist i oktober)
              og +01:00 om vinteren.
              Eksempel: 21. april 2027 kl. 18:30 -> "2027-04-21T18:30:00+02:00"
           Vet du bare dagen:     "ÅÅÅÅ-MM-DD", for eksempel "2027-02-18".
              Da vises «Tid: TBA».
           Vet du ikke datoen ennå: skriv "TBA". Da vises «TBA» i stedet for dato.
   place:  sted. Skriv "" hvis du ikke vet det ennå. Da vises «Sted: TBA».
   hours:  hvor mange timer det varer (valgfritt, brukes i «Legg i kalenderen»)
   title:  navnet på arrangementet
   desc:   kort beskrivelse. Skriv "" hvis du ikke vil ha noen.

   Det nærmeste arrangementet vises stort. De tre neste vises som liste ved siden av.
   Arrangementer som er over, skjules av seg selv. Rekkefølgen har ingen betydning.
   --------------------------------------------------------------------- */

const EVENTS = [
  { date: "TBA", title: "Styremøte", place: "", desc: "Møte for fanklubbens styre." }
];
