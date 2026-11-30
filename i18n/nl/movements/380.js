M507.tr(380, {
  title: "Klemboor met holle aanvoerschroef",
  lede: "Een C-vormig frame houdt een handboor boven een plaat. De boorstang loopt dwars door het midden van een holle schroef. Als je de schroef draait, wordt de boor omlaag in het werkstuk geduwd.",
  alt: "Een C-vormig metalen frame. Een kruk bovenaan draait een boorstang die omlaag door een schroef in de bovenarm loopt. Een vleugelhandvat zit op de schroef. De boor wijst omlaag naar een plaat die op de onderste arm rust.",
  parts: {
    frame: { name: "C-vormig frame", note: "Houdt de schroef boven en het werkstuk onder. De plaat rust op de onderste arm." },
    drill: { name: "Kruk en boor", note: "De kruk laat de boorstang draaien, die door het midden van de schroef omlaag loopt. Kijk naar de rode band op de kraag om hem te zien draaien." },
    screw: { name: "Aanvoerschroef", note: "Een holle schroef in de bovenarm. Bij elke omwenteling gaat hij een klein stukje omlaag en duwt de boor mee omlaag." },
    plate: { name: "Plaat", note: "Het werkstuk. Een donkere vlek bovenop toont het gat dat wordt gesneden." }
  },
  controls: { feed: { label: "Hoe hard de boor bijt", options: { "0.5": "Licht", "1": "Middel", "2": "Zwaar" } } },
  speed: { label: "Snelheid van de kruk" },
  readouts: { d: "Kruk", s: "Aanvoerschroef", h: "Diepte van het gat" },
  how: [
    "Draai aan de kruk en de boorstang draait. Tegelijk draait het vleugelhandvat langzaam. Het handvat draait de schroef, en de schroef gaat omlaag door de bovenarm. De boor zakt mee tot hij in de plaat snijdt.",
    "De stang loopt door het midden van de schroef, dus de boor en de schroef liggen op een lijn. De duwkracht gaat recht langs de stang omlaag en buigt het frame niet. De schroef draait in het frame, en de stang draait binnenin de schroef, dus de twee draaien met verschillende snelheden. Als het gat er doorheen is, draait de schroef terug en wordt een nieuwe plaat geplaatst.",
    "Probeer Licht, Middel en Zwaar. Een zware beet laat de schroef sneller draaien per omwenteling van de kruk, dus het gat wordt eerder dieper."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De schroefdraad, de kraag en de boor zijn eenvoudig getekend, en alle maten zijn verzonnen. In het echt draait een persoon zowel de kruk als het handvat. Hier draait het handvat vanzelf in het juiste tempo bij de kruk. De plaat ligt stil op de onderste arm en wordt vervangen als het gat er doorheen is.",
  values: {},
  text: "Draagbare klemboren. Bij 379 staat de aanvoerschroef tegenover de boor, en bij 380 gaat de boorspil door het midden van de aanvoerschroef."
});
