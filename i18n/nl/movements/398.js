M507.tr(398, {
  title: "Door een nok aangedreven stapwiel",
  lede: "Een schijf met een groef met drie lobben draait gelijkmatig. Een pen in de groef duwt een frame heen en weer, en een stang van het frame draait een wiel. Het wiel draait in stappen en staat twee keer per omwenteling stil.",
  alt: "Links een ronde schijf met een groef in de vorm van een klaverblad met drie bladeren. Een pen rijdt in de groef, aan het eind van een stang. De stang zit vast aan een klein schuivend frame met een spoel in het midden. Vanaf het frame loopt een lange stang naar rechts naar een korte kruk op een groot wiel.",
  parts: {
    cam: { name: "Nok", note: "Een schijf die gelijkmatig draait. In het vlak is een groef met drie lobben gesneden." },
    slide: { name: "Schuivend frame", note: "Zijn pen rijdt in de groef. Het kan alleen links en rechts schuiven, tussen de twee vaste rails." },
    rod: { name: "Drijfstang en kruk", note: "De lange drijfstang verbindt het frame met een korte kruk op het wiel." },
    wheel: { name: "Wiel", note: "Wordt gedraaid door de kruk. Kijk naar de rode spaak: hij staat stil en gaat dan verder." }
  },
  controls: { dw: { label: "Stilstanden in de groef", options: { short: "Kort", long: "Lang" } } },
  speed: { label: "Noksnelheid" },
  readouts: { w: "Wiel", n: "Omwentelingen" },
  how: [
    "De nok draait gelijkmatig. Zijn pen kan de groef niet verlaten en het frame kan alleen opzij schuiven. Als de afstand van de groef tot het midden verandert, wordt het frame dus uitgeduwd en ingetrokken. De stang geeft dit door aan de kruk op het wiel.",
    "Elke lob van de groef duwt het frame eenmaal uit en terug, en dat draait de kruk eenmaal rond. Drie lobben geven drie omwentelingen van het wiel per omwenteling van de nok. Tussen de bewegingen lopen delen van de groef in een cirkel om het midden. Daar blijft de pen even ver uit, staat het frame stil, en het wiel ook.",
    "Probeer Kort, dan Lang. Bij Lang heeft de groef langere cirkelvormige delen, dus het wiel wacht langer en beweegt dan sneller."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De rails, de achterplaat, de precieze vorm van de groef en alle maten zijn verzonnen. Brown zegt niet waar het wiel stopt. Hier stopt het met de kruk haaks op de stang, dus het staat nooit stil op een dood punt. De spoel in het frame is getekend zoals Brown hem toont, maar doet hier niets.",
  text: "Ononderbroken draaiende beweging in onderbroken draaiende beweging, waarbij de nok, C, de aandrijver is."
});
