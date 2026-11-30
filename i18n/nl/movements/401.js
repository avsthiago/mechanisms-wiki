M507.tr(401, {
  title: "Brownells kruk voorbij het dode punt",
  lede: "Een trapper draait een wiel via een stang en een krukpen. Als de pen in lijn staat met de stang, kan duwen op de trapper het wiel niet draaien. Hier zit de pen op een klein schuifstuk, dus de duw beweegt de pen eerst voorbij dat punt.",
  alt: "Een groot wiel met een verhoogde rand. Op het vlak, boven het midden, wordt een plat schuifstuk met twee sleuven vastgehouden door twee schroeven. Een rode pen op het schuifstuk draagt een lange stang naar beneden naar een trapper bij de vloer. Een kleine spiraalveer om de naaf is aan het schuifstuk gehaakt.",
  parts: {
    treadle: { name: "Trapper en stang", note: "Een hefboom die bij zijn midden draait. De voet drukt het rechteruiteinde omlaag, dus het linkeruiteinde duwt de lange stang omhoog." },
    wheel: { name: "Wiel", note: "Het wiel dat gedraaid moet worden. Twee schroeven op het vlak houden het schuifstuk vast." },
    slide: { name: "Schuifstuk met sleuven", note: "Het kan een stukje schuiven langs zijn twee sleuven. De rode krukpen zit eraan vast. Kijk naar de pen." },
    spring: { name: "Veer", note: "Een spiraalveer om de naaf, aan het schuifstuk gehaakt. Hij trekt het schuifstuk terug tegen zijn aanslagen." }
  },
  speed: { label: "Wielsnelheid" },
  readouts: { sl: "Schuifstuk", w: "Wiel" },
  how: [
    "De stang verbindt de trapper met de rode pen op het wiel. Als de pen helemaal onderaan zit, wijst de stang recht naar het midden van het wiel. Een duw langs de stang kan het wiel dan geen van beide kanten op draaien. Dit heet een dood punt.",
    "Hier stopt het wiel elke omwenteling op dat punt. De voet drukt en de stang duwt de pen omhoog. Het wiel kan niet draaien, maar de pen kan nog wel opzij bewegen met het schuifstuk. De aanslagen houden het schuifstuk tegen om terug te gaan, dus het schuift naar voren langs zijn sleuven. Nu is de pen voorbij het dode punt en draait de duw het wiel. Dan trekt de veer het schuifstuk terug tegen zijn aanslagen, klaar voor de volgende keer.",
    "Zet de snelheid lager en kijk naar de uitlezingen. Het wiel geeft 0 tpm aan terwijl het schuifstuk uitschuift, en dan begint het wiel te draaien."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Het lager, de vloer en zijn beugel, en alle maten zijn verzonnen. De veer is getekend als een kleine spiraal om de naaf met een draad naar het schuifstuk. Het model stopt het wiel elke omwenteling op het onderste dode punt, alsof de trapper heel langzaam wordt bediend. Een draaiend wiel zwaait meestal uit zichzelf voorbij.",
  text: "E. P. Brownells octrooi-krukbeweging om dode punten te voorkomen. De druk op de trapper zorgt ervoor dat het schuifstuk met sleuven, A, samen met de krukpen naar voren beweegt tot die het middelpunt gepasseerd is. Dan dwingt de veer, B, het schuifstuk tegen de aanslagen, tot het weer naar voren moet bewegen."
});
