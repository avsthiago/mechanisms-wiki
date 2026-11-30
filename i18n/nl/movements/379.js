M507.tr(379, {
  title: "Klemboor",
  lede: "Een C-vormig frame houdt een handboor boven een plaat. Een kruk laat de boor draaien, en een schroef eronder duwt de plaat omhoog ertegenaan. Hij boort een gat waar geen ruimte is voor een boormachine.",
  alt: "Een C-vormig metalen frame. Bovenaan draait een kruk een boor die naar beneden wijst. Eronder rust een plaat op het eind van een schroef die door de onderste arm omlaag loopt naar een vleugelhandvat. De boor snijdt een gat in de plaat.",
  parts: {
    frame: { name: "C-vormig frame", note: "Houdt de boor boven en de schroef onder. Het werkstuk zit in de ruimte ertussen." },
    drill: { name: "Kruk en boor", note: "De kruk laat de boor draaien. Kijk naar de rode band op de boor om hem te zien draaien." },
    screw: { name: "Aanvoerschroef", note: "Draait in de onderste arm en gaat bij elke omwenteling een klein stukje omhoog. Hij tilt de plaat tegen de boor." },
    plate: { name: "Plaat", note: "Het werkstuk. Een donkere vlek bovenop toont het gat dat wordt gesneden." }
  },
  controls: { feed: { label: "Hoe hard de boor bijt", options: { "0.5": "Licht", "1": "Middel", "2": "Zwaar" } } },
  speed: { label: "Snelheid van de kruk" },
  readouts: { d: "Kruk", s: "Aanvoerschroef", h: "Diepte van het gat" },
  how: [
    "Draai aan de kruk en de boor draait. De schroef onderaan draait langzaam en tilt de plaat omhoog. Als de plaat de draaiende boor raakt, begint de boor een gat te snijden.",
    "De schroef doet het duwen. Een omwenteling van de schroef verplaatst de plaat een kleine, vaste afstand, dus de boor snijdt telkens even diep. Daarom kan de boor heel hard drukken zonder te slippen. Als het gat er doorheen is, draait de schroef terug en wordt een nieuwe plaat vastgeklemd.",
    "Probeer Licht, Middel en Zwaar. Een zware beet betekent dat de schroef sneller draait per omwenteling van de kruk, dus het gat wordt eerder dieper."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Het frame, de plaat, de schroefdraad en de boor zijn eenvoudig getekend, en alle maten zijn verzonnen. In het echt draait een persoon zowel de kruk als de schroef met de hand. Hier draait de schroef vanzelf in het juiste tempo bij de kruk. De plaat blijft stil op het eind van de schroef en wordt vervangen als het gat er doorheen is.",
  values: {},
  text: "Draagbare klemboren. Bij 379 staat de aanvoerschroef tegenover de boor, en bij 380 gaat de boorspil door het midden van de aanvoerschroef."
});
