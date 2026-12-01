M507.tr(169, {
  title: "Kruk, schakel en drijfstang",
  lede: "Een draaiende kruk beweegt een lange platte staaf, een drijfstang. De staaf duwt een hefboom heen en weer. Een korte schakel verbindt het verre uiteinde van de staaf met een tweede kruk. De tweede kruk wordt door niets aangedreven behalve de schakel, en toch gaat hij rond en rond.",
  alt: "Een lange platte staaf helt omhoog van een hefboom linksonder naar een korte schakel rechtsboven. Een kleine kruk op een as in het midden houdt de staaf vast met zijn pen. De schakel eindigt op de arm van een tweede kruk rechts.",
  parts: {
    crank: { name: "Aandrijfkruk", note: "De kruk op de aandrijfas. Dit is het onderdeel dat jij draait. Zijn pen gaat rond in een cirkel, aangegeven door de streepjes." },
    pitman: { name: "Drijfstang", note: "De lange platte staaf. De pen van de aandrijfkruk houdt hem bij het midden vast. Het ene uiteinde laat de hefboom schommelen en het andere uiteinde laat de schakel zwaaien." },
    link: { name: "Korte schakel", note: "Een korte staaf die het uiteinde van de drijfstang met de tweede kruk verbindt. Kijk ernaar. Zo kan de tweede kruk rondgeduwd worden zonder gleuf." },
    second: { name: "Tweede kruk", note: "Een kruk met een vaste lengte op een eigen as. Hij wordt door de schakel gedraaid en gaat zelf rond." },
    lever: { name: "Hefboom", note: "De arm links die het werk draagt. De drijfstang laat hem van links naar rechts schommelen." }
  },
  controls: { l: { label: "Lengte van de schakel", options: { 90: "Zoals getekend", 120: "Langer" } } },
  readouts: { s: "Tweede kruk", t: "Helling van de stang", x: "Uiteinde hefboom" },
  how: [
    "De pen van de aandrijfkruk gaat rond in een cirkel. Hij houdt de lange staaf bij het midden vast, dus de staaf schuift en kantelt als de pen beweegt. Het linkeruiteinde laat de hefboom schommelen. Het rechteruiteinde laat de korte schakel zwaaien, en de schakel draait de tweede kruk.",
    "De tweede kruk draait niet met een gelijkmatig tempo. Hij gaat sneller en langzamer terwijl de aandrijfkruk gelijkmatig draait. Dat komt omdat de schakel de tweede kruk duwt onder een schuine hoek die steeds verandert.",
    "Probeer de langere schakel en kijk naar de tweede kruk. Zijn snelheid verandert op een andere manier, en de staaf kantelt hetzelfde."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De achterplaat, de assen, de pennen, de dikte van elke staaf en de lengte van de hefboom zijn verzonnen. Het draaipunt van de hefboom ligt onder het beeld en zijn lengte is zo gekozen dat het model helemaal rond draait zonder vast te lopen. De langere schakel is toegevoegd om te vergelijken.",
  values: { " rpm": " tpm" },
  text: "Een wijziging van 168, waarbij een schakel wordt gebruikt om de drijfstang met de hoofdkruk te verbinden, zodat de gleuf in de genoemde kruk niet meer nodig is."
});
