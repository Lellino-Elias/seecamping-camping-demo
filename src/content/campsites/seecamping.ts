import type { CampsiteConfig } from "../types";

const IMG = "/campsites/seecamping";

const seecamping: CampsiteConfig = {
  name: "Seecamping Bregenz",
  shortName: "Seecamping",
  slug: "seecamping",
  ort: "Bregenz",
  region: "Vorarlberg",
  brandKind: "Camping am Bodensee",
  see: "Bodensee",
  regionLong: "Bodensee · Bregenz · Vorarlberg · Österreich",

  heroVariant: "center",

  claim: "Nur ein Uferweg trennt dich vom Bodensee",
  claimEmphasis: "vom Bodensee",
  emailDetail: "eure Lage direkt am Bodensee, nur durch den Uferweg getrennt",
  intro:
    "Mitten im Naturschutzgebiet am österreichischen Bodenseeufer findest du Ruhe, Schatten- und Sonnenplätze und freie Platzwahl — der größte Campingplatz am Ufer, familiär geführt.",

  logo: { src: `${IMG}/logo-49aa29cf1d.png`, alt: "Seecamping Bregenz Logo" },

  statement: {
    text: "Bei uns liegt der Bodensee nur einen Fuß- und Radweg hinter deinem Stellplatz.",
    emphasis: "nur einen Fuß- und Radweg",
  },

  pillars: [
    {
      title: "Direkt am Bodensee",
      text: "Nur ein Fuß- und Radweg trennt deinen Platz vom Ufer — mitten im Naturschutzgebiet.",
      image: { src: `${IMG}/gallery-031b091c63.webp`, alt: "Liegestühle und Zelt am Bodenseeufer beim Seecamping Bregenz" },
    },
    {
      title: "Ruhe & Erholung",
      text: "Schatten- und Sonnenplätze unter alten Bäumen — hier zählt Erholung, kein Partylärm.",
      image: { src: `${IMG}/gallery-95f91e3117.webp`, alt: "Schattige Stellplätze unter Bäumen am Seecamping Bregenz" },
    },
    {
      title: "Freie Platzwahl",
      text: "Keine Reservierung nötig — du suchst dir deinen Lieblingsplatz auf der Wiese selbst aus.",
      image: { src: `${IMG}/gallery-46ea92bfaa.webp`, alt: "Familie am Wohnmobil auf dem Seecamping Bregenz" },
    },
  ],

  usps: ["Direkt am Bodensee", "Freie Platzwahl", "Hund gratis", "WLAN gratis", "Strom & Warmwasser gratis", "Restaurant & Shop"],

  trust: {
    heading: "Darauf ist am Seecamping Verlass",
    headingEmphasis: "Verlass",
    intro: "Familie Geisselmann führt einen ruhigen Platz direkt am See, an dem Erholung großgeschrieben wird — kein Trubel, keine Partymeile, dafür freie Platzwahl und kurze Wege nach Bregenz.",
  },

  awards: [],

  saison: { von: "Mai", bis: "September" },

  hero: {
    aerial: { src: `${IMG}/activity-754f68bc90.webp`, alt: "Zwei SeeCamping-Liegestühle am Bodenseeufer beim Sonnenuntergang" },
  },

  breather: {
    image: { src: `${IMG}/gallery-5627ceea92.webp`, alt: "Sonnenuntergang über dem Bodensee bei Bregenz" },
    line: "Abende, an denen sich der Bodensee rot färbt.",
  },

  camping: {
    heading: "Dein Platz am Bodensee",
    intro: "Vom Stellplatz bis zum Frühstücksbrot: Was du für entspannte Campingtage brauchst, ist direkt am Platz.",
    features: [
      {
        title: "Anmeldung & freie Platzwahl",
        text: "An der Rezeption (08–20 Uhr) meldest du dich an und suchst dir deinen Platz dann selbst aus.",
        image: { src: `${IMG}/gallery-fb7e3acace.webp`, alt: "Anmeldung und Rezeption am Seecamping Bregenz" },
      },
      {
        title: "Zwei Sanitärgebäude",
        text: "Zwei moderne Sanitärhäuser mit Duschen, Einzelkabinen und barrierefreiem Bad stehen bereit.",
        image: { src: `${IMG}/amenity-2d61ec0bf6.webp`, alt: "Modernes Sanitärgebäude am Seecamping Bregenz" },
      },
      {
        title: "Waschen für Groß & Klein",
        text: "Kinderwaschbecken, Wickeltische, Waschmaschine und Trockner gehören selbstverständlich dazu.",
        image: { src: `${IMG}/gallery-e41ddd171f.webp`, alt: "Waschplätze am Seecamping Bregenz" },
      },
      {
        title: "Restaurant & Gastgarten",
        text: "Im gemütlichen Gastgarten gibt es kühle Drinks, Speisen und ein täglich wechselndes Mittagsmenü.",
        image: { src: `${IMG}/gallery-770fd16b4a.webp`, alt: "Gastgarten des Restaurants am Seecamping Bregenz" },
      },
      {
        title: "Shop mit frischem Brot",
        text: "Im Shop bekommst du täglich ab 08 Uhr frisches Brot, Getränke und das Nötigste für den Tag.",
        image: { src: `${IMG}/amenity-f52c76dc88.webp`, alt: "Shop und Lebensmittel am Seecamping Bregenz" },
      },
      {
        title: "Mitten im Naturschutzgebiet",
        text: "Der Platz liegt geschützt im Grünen — nur ein Uferweg trennt dich vom offenen Bodensee.",
        image: { src: `${IMG}/gallery-512ed13306.webp`, alt: "SeeCamping-Fahne im Grün des Campingplatzes Bregenz" },
      },
    ],
  },

  aktivitaeten: {
    heading: "Direkt raus an den Bodensee",
    intro: "Baden, Segeln, Radeln oder Bregenz erkunden — vom Platz aus liegt alles in wenigen Minuten.",
    items: [
      {
        title: "Segeln & Wassersport",
        text: "Der Bodensee liegt direkt vor dem Platz — ideal für Segler, Surfer und Stand-up-Paddler.",
        image: { src: `${IMG}/activity-746cc6d2c4.webp`, alt: "Segelboot auf dem Bodensee vor Bregenz" },
      },
      {
        title: "Mit dem Boot raus",
        text: "Boote dürfen mit aufs Gelände — dein eigenes nimmst du für € 10 pro Nacht einfach mit.",
        image: { src: `${IMG}/activity-2a29ea062e.webp`, alt: "Bootsausflug auf dem Bodensee bei Bregenz" },
      },
      {
        title: "Bregenz & Festspiele",
        text: "Zu den Bregenzer Festspielen sind es rund 20 Minuten zu Fuß direkt am Seeufer entlang.",
        image: { src: `${IMG}/gallery-2c68dcdbd8.webp`, alt: "Hafen und Festspielhaus in Bregenz am Bodensee" },
      },
      {
        title: "Stadt entdecken",
        text: "Das Zentrum von Bregenz erreichst du in 9 Radminuten oder in 5 Minuten mit dem Auto.",
        image: { src: `${IMG}/gallery-243b07ec21.webp`, alt: "Blick über Bregenz und den Bodensee" },
      },
      {
        title: "Tischtennis & Spielplatz",
        text: "Direkt am Platz warten Tischtennisplatten, Spielplätze und ein Fahrradverleih auf dich.",
        image: { src: `${IMG}/activity-905c79218a.webp`, alt: "Tischtennis am Seecamping Bregenz" },
      },
    ],
  },

  anreise: {
    heading: "So kommst du an den See",
    modes: [
      { title: "Mit dem Auto", text: "Von Lindau ist die Strecke nach Bregenz vignettenfrei; Hechtweg 1 ist ausgeschildert." },
      { title: "Mit der Bahn", text: "Vom Bahnhof Bregenz sind es 2,5 km — 9 Minuten mit dem Rad oder 8 Minuten mit dem Bus." },
      { title: "Mit dem Bus", text: "Linie 102, Haltestelle Hechtweg, fährt halbstündlich zum Bahnhof Bregenz (ca. € 2)." },
    ],
  },

  galerie: {
    heading: "Sommer am Bodensee",
    headingEmphasis: "Bodensee",
    intro: "Seeufer, Sonnenuntergänge und entspannte Tage am Wasser — ein paar Eindrücke vom Platz.",
    tag: "Mai bis September",
    moreCount: 18,
    images: [
      { src: `${IMG}/activity-a44ae9c561.webp`, alt: "Schilf am Bodenseeufer beim Sonnenuntergang — Seecamping Bregenz" },
      { src: `${IMG}/gallery-27e3910e7d.webp`, alt: "Liegestühle am Bodenseeufer" },
      { src: `${IMG}/gallery-f670ff0f24.webp`, alt: "Sanitärgebäude und Wiese am Seecamping Bregenz" },
      { src: `${IMG}/gallery-ad2f539580.webp`, alt: "Abendrot mit Booten auf dem Bodensee" },
    ],
  },

  booking: {
    heading: "Einfach anreisen — ganz ohne Reservierung",
    headingEmphasis: "ohne Reservierung",
    intro: "Wir nehmen keine Reservierungen — es gilt freie Platzwahl, first come, first served. Hier siehst du, womit du pro Nacht rechnen kannst.",
    pricesArePlaceholder: false,
    priceNote: "Richtwerte: 2 Erwachsene (je € 13) + Einheit pro Nacht · Auto € 13, Kurtaxe € 5 p. P., Kind 6–14 € 7 — Strom, Warmwasser, WLAN & Hund gratis.",
    highlight: { title: "Vieles gratis", text: "Warmwasser, Duschen, Strom, WLAN und dein Hund sind bei uns inklusive." },
    categories: [
      { id: "zelt", label: "Zeltplatz", perNight: 38, perExtraGuest: 13 },
      { id: "caravan", label: "Wohnwagen", perNight: 40, perExtraGuest: 13 },
      { id: "wohnmobil", label: "Wohnmobil", perNight: 52, perExtraGuest: 13 },
    ],
  },

  kontakt: {
    tel: "+43 5574 71895",
    telHref: "tel:+43557471895",
    mail: "info@seecamping.at",
    facebook: "https://www.facebook.com/SeeCampingBregenz/",
    adresse: "Hechtweg 1 · 6900 Bregenz · Österreich",
    coords: { lat: 47.5056404, lng: 9.7121072 },
  },

  languages: ["DE", "EN", "FR", "NL"],

  nav: [
    { label: "Camping", href: "#camping", children: [
      { label: "Stellplätze", href: "#camping" },
      { label: "Sanitär", href: "#camping" },
    ]},
    { label: "Aktiv", href: "#aktivitaeten" },
    { label: "Galerie", href: "#galerie" },
    { label: "Preise & Lage", href: "#booking", children: [
      { label: "Preise", href: "#booking" },
      { label: "Anreise", href: "#anreise" },
    ]},
    { label: "Kontakt", href: "#kontakt" },
  ],
};

export default seecamping;
