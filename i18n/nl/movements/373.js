M507.tr(373, {
  title: "Roberts' wrijvingsproef",
  lede: "Een beladen wagen staat boven op een groot draaiend wiel, vastgebonden aan een veerunster met een wijzerplaat. De wijzerplaat toont hoe hard het wiel de wagen meesleurt. Het bewijst dat de sleep afhangt van de lading, niet van de snelheid.",
  alt: "Een groot spaakwiel op een houten frame, gedraaid door een riem op een kleinere katrol ervoor. Een kleine vierwielige wagen vol stammen rust boven op het grote wiel. Een stang van de wagen loopt naar een ronde wijzerplaat met een wijzer, op een plank vast aan een staande paal.",
  parts: {
    wheel: { name: "Groot wiel", note: "Het draait onder de wagen als een bewegende weg. De bovenkant beweegt naar links." },
    drive: { name: "Riem en katrollen", note: "De kleine katrol draait de grote katrol via de riem. De grote katrol zit vast aan het grote wiel." },
    wagon: { name: "Wagen", note: "Hij blijft op zijn plaats terwijl zijn wielen op het grote wiel draaien. Hoe sneller het grote wiel, hoe sneller zij draaien." },
    load: { name: "Lading", note: "Stammen opgestapeld in de wagen. Een zware lading drukt de wielen van de wagen harder op hun assen en op het grote wiel." },
    rod: { name: "Stang", note: "Houdt de wagen tegen. Hij trekt aan een koord in de wijzerplaat." },
    dial: { name: "Veerwijzerplaat", note: "Een opgerolde veer binnenin windt zich op als de stang trekt. Kijk naar de rode wijzer om de trek af te lezen." }
  },
  controls: { load: { label: "Lading van de wagen", options: { light: "Licht", heavy: "Zwaar" } } },
  speed: { label: "Groot wiel" },
  readouts: { v: "Randsnelheid", f: "Veertrek" },
  how: [
    "De riem draait het grote wiel, en de bovenkant loopt onder de wielen van de wagen door. De wielen van de wagen draaien, maar de wagen gaat nergens heen. De stang houdt hem tegen.",
    "Wielen rollen nooit zonder wrijving. Hun assen wrijven en hun randen worden een beetje ingedrukt. Het grote wiel sleept de wagen dus naar links. De stang trekt terug aan een veer in de wijzerplaat, en de wijzer toont hoe hard.",
    "Laat het grote wiel sneller of langzamer draaien en kijk naar de wijzer. Hij blijft staan waar hij staat. Schakel nu over op een zware lading. De wijzer zwaait meteen door, want de sleep groeit met het gewicht, niet met de snelheid."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening en beschrijving. De kleine aandrijfkatrol en zijn kruk, het koord in de wijzerplaat, de maten en hoe hard het wiel de wagen sleept zijn verzonnen. Brown tekent een schroef door de paal achter de wijzerplaat; die is weggelaten. De schuine poten van het frame zijn rechtop getekend.",
  values: {},
  text: "Roberts' vondst om te bewijzen dat de wrijving van een wagen op wielen niet toeneemt met de snelheid, maar alleen met de lading. Een beladen wagen wordt gedragen op het oppervlak van een groot wiel, en is verbonden met een aanwijzer gemaakt met een spiraalveer, om de kracht te tonen die nodig is om de wagen stil te houden als het grote wiel in beweging wordt gebracht. Gevonden werd dat verschil in snelheid geen verandering in de aanwijzer gaf, maar verschil in gewicht onmiddellijk wel."
});
