M507.tr(108, {
  title: "Cilinder met kruisende groeven",
  lede: "Een cilinder heeft twee groeven die in tegengestelde richting om hem heen winden, dus ze kruisen elkaar. Een kleine wijzer rijdt in de groef en glijdt langs een stang op en neer. De cilinder draait maar één kant op, toch gaat de wijzer omhoog en komt dan met gelijke snelheid weer omlaag.",
  alt: "Een rechtopstaande cilinder tussen een bovenplaat en een onderplaat, met donkere groeven die over het oppervlak kruisen in een patroon van ruiten. Eronder zit een tandwiel. Een stang links draagt een glijdend blok met een arm die eindigt in een rode wijzer die de cilinder raakt.",
  parts: {
    cyl: { name: "Cilinder met groeven", note: "Het aandrijvende deel. Zijn donkere groeven winden beide kanten om hem heen en komen aan de uiteinden samen, zodat ze één lange gesloten baan vormen. Het tandwiel eronder laat hem draaien." },
    shoe: { name: "Wijzer", note: "Een puntige schoen die in de groef rijdt. Kijk ernaar: hij wordt de ene kant op omhoog geduwd, dan de andere kant op omlaag. Hij is lang genoeg om niet de verkeerde afslag te nemen waar de groeven kruisen." },
    carriage: { name: "Glijdend blok", note: "Een blok dat langs de rechtopstaande stang glijdt en de wijzer draagt. Het kan alleen recht omhoog en omlaag bewegen." }
  },
  controls: { turns: { label: "Groeven", options: { "2": "Ver uit elkaar", "3": "Middel", "4": "Dicht bij elkaar" } } },
  readouts: { t: "Cilinder", s: "Wijzer" },
  how: [
    "Kijk naar de rode wijzer. Hij zit in een groef op de cilinder, en het blok waaraan hij vastzit kan alleen langs de stang op en neer glijden. Als de cilinder draait, duwt de groef de wijzer voort.",
    "Eén groef windt omhoog langs de cilinder als een schroefdraad. Als hij het uiteinde bereikt, buigt hij om en windt terug de andere kant op. Zo wordt de wijzer met dezelfde gelijkmatige snelheid naar boven gebracht en weer terug naar beneden. Waar de twee groeven kruisen, gaat de wijzer rechtdoor.",
    "De cilinder verandert nooit van richting. Probeer Ver uit elkaar, dan Dicht bij elkaar. Groeven die dicht bij elkaar liggen hebben meer omwentelingen nodig voor elke tocht, dus de wijzer beweegt langzamer."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Het frame, de stang, het glijdende blok, het tandwiel en alle afmetingen zijn verzonnen. Brown toont gesneden groeven. Hier zijn ze getekend als donkere verhoogde banden, met de wijzer erop rustend. De groeven hebben afgeronde hoeken aan de uiteinden zodat de wijzer soepel keert. De keuze van de afstand tussen de groeven is toegevoegd.",
  values: { " turns": " omwentelingen" },
  text: "Gelijkmatige draaiende beweging wordt gelijkmatige rechtlijnige beweging door een cilinder waarin omgekeerde schroefdraden of groeven zijn gesneden, die elkaar noodzakelijk tweemaal per omwenteling kruisen. Een punt in de groef zal de cilinder van het ene uiteinde naar het andere doorlopen."
});
