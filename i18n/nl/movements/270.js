M507.tr(270, {
  title: "Wrijvingsarm katrollager",
  lede: "Een touw trekt een katrol rond en de katrol moet op zijn as draaien. Metaal dat over metaal wrijft kost moeite en slijt. Hier rijdt de katrol op een ring van kleine rollen, dus de oppervlakken rollen over elkaar en wrijven niet.",
  alt: "Twee gelijke katrollen naast elkaar met over elk een touw. Links is de katrol van buiten te zien, met een ronde plaat en bouten rond het midden. Rechts is hij opengesneden: zes kleine rollen zitten in een ring om de as.",
  parts: {
    pulley: { name: "Katrol", note: "Het grote wiel waar het touw overheen loopt. Rechts is zijn naaf opengesneden, zodat je erin kunt kijken. Het touw draait hem." },
    rollers: { name: "Rollen", note: "Zes kleine cilinders tussen de as en de katrol. Elk draait om zijn eigen as en gaat ook rond de as. Kijk naar de rode streep op een rol." },
    shaft: { name: "As", note: "De dikke pen in het midden die de katrol draagt. Hij zit vast aan de achterplaat." },
    rope: { name: "Touw", note: "Loopt over de bovenkant van elke katrol en hangt aan beide kanten omlaag. De rode merktekens laten zien hoe snel het beweegt." }
  },
  controls: { shaft: { label: "As", options: { "0": "Stilgehouden", "0.5": "Draait dezelfde kant op", "-0.5": "Draait de andere kant op" } } },
  readouts: { p: "Katrol", o: "Rollen rond", s: "Rollen draaien" },
  how: [
    "Links zie je de katrol van buiten: een ronde plaat met bouten, en het uiteinde van de as in het midden. Rechts is dezelfde katrol opengesneden. Tussen de as en het wiel zitten zes kleine rollen.",
    "Het touw draait het wiel. Het gat van het wiel rolt over de rollen en de rollen rollen over de as. Niets glijdt. Een rol gaat langzamer rond de as dan het wiel draait en draait sneller om zijn eigen as dan het wiel.",
    "Probeer de drie standen voor de as. Als hij stilstaat, cirkelen de rollen eromheen. Als de as ook draait, cirkelen de rollen sneller of langzamer, maar ze glijden nooit."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Brown laat een katrol van buiten zien en dezelfde katrol opengesneden, met over elk een touw. De achterplaat en de voet, de asuiteinden, de bouten, het aantal en de grootte van de rollen en de snelheden zijn verzonnen. De rollen hebben hier geen kooi om ze uit elkaar te houden. Brown tekent de touwuiteinden omlaag hangend; hier lopen ze buiten beeld door.",
  values: { " rpm": " tpm" },
  text: "Wrijvingsarm lager voor een katrol."
});
