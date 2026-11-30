M507.tr(73, {
  title: "Palradaandrijving met veer",
  lede: "Een wiel draait de hele tijd, maar het getande wiel ervoor gaat bij elke omwenteling maar één tand verder. Een veerkrachtige vinger op het draaiende wiel wordt door een sterke vaste veer in de tanden gedrukt. Zo ontstaat één keer per omwenteling een kleine, zekere stap.",
  alt: "Een grote ronde schijf met een kleiner getand wiel ervoor op dezelfde as. Een dunne gebogen veer zit vast aan de schijf dicht bij zijn rand, met een haakvormige punt. Een sterkere gebogen veer stijgt op uit een vast blok linksonder, en zijn uiteinde rust in de tanden.",
  parts: {
    drive: { name: "Aandrijfwiel", note: "De grote schijf. Hij draait los op de as en neemt de veerkrachtige vinger mee rond." },
    wheel: { name: "Palrad", note: "Een wiel met schuine tanden, een palrad genoemd. Het zit vast op de as. Kijk hoe de rode tand stap voor stap rondgaat." },
    finger: { name: "Veervinger", note: "Een dunne gebogen veer, vast op het aandrijfwiel. Op zichzelf blijft hij uit de buurt van de tanden. Kijk naar zijn haakvormige punt." },
    spring: { name: "Sterke veer", note: "Vast op het blok. Hij drukt de vinger in de tanden als die voorbijkomt. Zijn uiteinde rust ook in de tanden, zodat het wiel niet terug kan glippen." }
  },
  controls: { dir: { label: "Draai het aandrijfwiel", options: { fwd: "Vooruit", back: "Achteruit" } } },
  readouts: { turns: "Aandrijfwiel", teeth: "Palrad" },
  how: [
    "De grote schijf draait de hele tijd en neemt de dunne veervinger mee rond. Het grootste deel van de rondgang blijft de haakvormige punt van de vinger uit de buurt van de tanden. Het palrad staat stil.",
    "Links glijdt de vinger onder de sterke veer. De sterke veer is veel stijver, dus hij drukt de punt van de vinger omlaag in een opening tussen de tanden. De punt duwt nu een tand verder, en het palrad draait met de schijf mee. Zodra de punt voorbij het uiteinde van de sterke veer is, veert de vinger terug naar buiten en stopt het palrad. Het uiteinde van de sterke veer zakt in de tanden en houdt het daar vast.",
    "Het palrad gaat dus één tand verder bij elke omwenteling van de schijf. Probeer Achteruit. De punt wordt nog steeds in de tanden gedrukt, maar glijdt nu over de hellingen, en het palrad beweegt helemaal niet."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De plaat, de voet, de afmetingen en het aantal tanden zijn verzonnen. Het uiteinde van de sterke veer is iets meer naar binnen gebogen dan op de tekening, zodat het in de tanden kan rusten. De punt van de vinger is breed, zodat de sterke veer erop kan drukken terwijl de rest van de vinger erachter langs gaat.",
  values: { " turn": " omwenteling", " turns": " omwentelingen", " tooth": " tand", " teeth": " tanden" },
  text: "Aan het aandrijfwiel, D, is een gebogen veer, B, vastgemaakt; een andere veer, C, zit vast aan een vaste steun. Als het wiel D draait, gaat de veer B onder de sterke veer C door, die hem in een tand van het palrad A drukt, dat zo gaat draaien. De pal-veer B, losgelaten bij zijn ontsnapping uit de sterke veer C, laat het wiel A in rust blijven tot D nog een omwenteling heeft gemaakt. De veer C dient als stop."
});
