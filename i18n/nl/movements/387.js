M507.tr(387, {
  title: "Zelf horizontaal blijvende kadetrap",
  lede: "Een ladder verbindt een kade met een drijvende boot. Als het tij zakt, zakt de boot en gaat de ladder steeds schuiner lopen. De treden blijven de hele tijd plat, dus je kunt er altijd veilig op staan.",
  alt: "Een kade met een reling rechts en een boot op het water links. Een ladder van twee lange balken, een boven de ander, loopt van een paal op de kade naar een paal op de boot. Platte treden hangen tussen de onderste balken, elk gehouden door een schuine staaf van de bovenste balk.",
  parts: {
    posts: { name: "Kadepalen", note: "Staande palen aan de rand van de kade. De ladderbalken draaien op pennen erin." },
    bars: { name: "Trapbomen en leuningen", note: "De onderste balken dragen de treden; de bovenste balken zijn de leuningen. De vier balken en de twee paar palen vormen een frame waarvan de zijden evenwijdig blijven." },
    steps: { name: "Treden", note: "Elke trede draait op een pen aan zijn achterrand. Kijk naar de rode streep op een trede: hij blijft vlak." },
    rods: { name: "Staven", note: "Elke staaf hangt aan de leuning en houdt de voorrand van een trede omhoog." },
    boat: { name: "Boot en zijn palen", note: "Drijft met het tij op en neer. Zijn palen blijven rechtop, en hij drijft een beetje naar binnen als de ladder kantelt." }
  },
  controls: { low: { label: "Hoe ver het tij zakt", presets: { "50": "Een beetje", "110": "Normaal", "140": "Veel" } } },
  speed: { label: "Snelheid van het tij", unit: " per min" },
  readouts: { t: "Tij gezakt", s: "Helling van de ladder" },
  how: [
    "Bij hoogwater ligt de boot gelijk met de kade en ligt de ladder plat. Als het water zakt, zakt de boot en gaat het verre eind van de ladder omlaag. De treden blijven toch plat.",
    "Elke trede draait op een pen aan zijn achterrand, in de onderste balk. Een staaf hangt aan de leuning recht boven die pen en houdt de voorrand vast. De staaf, de trede en het stukje paal tussen de balken vormen een driehoek die niet van vorm kan veranderen. De balken schuiven die driehoek alleen op zonder hem te draaien, omdat de palen op de boot rechtop blijven net als de palen op de kade.",
    "Probeer een kleine daling van het tij, dan een grote. De ladder kantelt verder, maar de rode trede blijft vlak."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening, die de ladder bij hoog en bij laag water toont. Hier beweegt het tij tussen de twee. De boot mag naar de kade toe drijven als de ladder kantelt, omdat de ladder niet kan rekken. De breedte van de ladder, de pennen, de kade en alle maten zijn verzonnen.",
  values: {},
  text: "Zelfstellende trap voor kaden waar het tij rijst en daalt. De treden zijn aan een rand scharnierend bevestigd in houten balken die de trapbomen vormen, en hun andere rand wordt gedragen door staven die hangen aan balken die de leuningen vormen. De treden blijven horizontaal, welke stand de ladder ook aanneemt."
});
