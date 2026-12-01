M507.tr(284, {
  title: "Aanvoer van een zaagbed",
  lede: "Dit schuift het bed van een zaagmachine stukje bij beetje vooruit, zodat de stam erop naar de zaag wordt gevoerd. Een draaiende kruk laat een hefboom schommelen. Een pal aan de hefboom trekt bij elke schommel een tandwiel een tand of twee rond.",
  alt: "Een lang bed met een tandenstang onder de voorrand rust op een frame. Een groot wiel met zaagtanden en vier spaken draait ervoor, met een klein tandwiel erachter dat in de tandenstang grijpt. Een kruk rechtsonder drijft een lange stang aan omhoog naar een L-vormige hefboom die linksboven scharniert. Een gebogen pal hangt aan de rechtopstaande arm van de hefboom en haakt in de rechterkant van het wiel. Een korte houdpal links rust op de tanden.",
  parts: {
    crank: { name: "Kruk en drijfstang", note: "De kruk draait gelijkmatig. Zijn drijfstang trekt de horizontale arm van de hefboom omlaag en duwt hem weer omhoog." },
    lever: { name: "Hoekhefboom", note: "Een L-vormige hefboom die op zijn hoek scharniert, een hoekhefboom genoemd. Zijn horizontale arm gaat op en neer, dus zijn rechtopstaande arm zwaait naar links en rechts. Een schroef in de rechtopstaande arm bepaalt waar de pal hangt." },
    catch: { name: "Pal", note: "Een gebogen haak, een pal genoemd, die aan de hoekhefboom hangt. Zijn punt valt in de tanden en sleept het wiel rond, en glijdt dan terug eroverheen. Kijk hoe hij werkt." },
    wheel: { name: "Palrad en tandwiel", note: "Een wiel met zaagtanden, een palrad genoemd. Een klein tandwiel op dezelfde as, erachter, draait mee." },
    click: { name: "Houdpal", note: "Een korte stop, een houdpal genoemd, die op de tanden rust. Hij laat het wiel vooruit gaan en houdt het tegen terugglijden terwijl de pal terugkeert." },
    bed: { name: "Bed en tandheugel", note: "Het bed schuift langs het frame. De tandenstang onder zijn rand, een tandheugel genoemd, wordt door het kleine tandwiel aangedreven, dus het bed kruipt naar links." }
  },
  controls: { h: { label: "Palpen onder het scharnier", presets: { "52": "Kort", "75": "Zoals getekend", "103": "Lang" } } },
  speed: { label: "Kruksnelheid", unit: " tpm" },
  readouts: { feed: "Laatste trek", bed: "Bed aangevoerd" },
  how: [
    "De kruk draait rond en zijn stang trekt de horizontale arm van de hoekhefboom omlaag en duwt hem dan omhoog. Zo zwaait de rechtopstaande arm naar links en rechts. De pal hangt aan die arm. Als de arm naar links zwaait, wordt de pal omhoog getrokken en sleept zijn punt een tand van het wiel mee.",
    "Als de arm terugzwaait, glijdt de punt omlaag over de hellende ruggen van de tanden en valt achter een nieuwe. De houdpal links houdt het wiel tegen terugdraaien. Het kleine tandwiel op de as van het wiel rolt over de tandheugel, dus het bed schuift na elke omwenteling van de kruk een stukje op.",
    "De schroef bepaalt hoe ver onder het scharnier de pal hangt. Lager zwaait de arm verder, dus de pal sleept elke keer meer tanden mee. Probeer de korte stand en kijk hoe de pal heen en weer glijdt zonder het wiel te bewegen. Probeer dan de lange."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Het frame, de banen waarop het bed schuift, de stiften en het aantal tanden zijn verzonnen. Brown's schroef wordt gelezen als een schroef die de palpen in een sleuf in de rechtopstaande arm omhoog en omlaag zet. Wat de kruk laat draaien, is weggelaten. Als het bed het eind van zijn baan bereikt, zet het model het terug naar het begin.",
  values: { " tooth": " tand", " teeth": " tanden" },
  text: "Stelt een aanvoerinrichting voor voor het bed van een zaagmachine. Door de omwenteling van de kruk in het onderste deel van de figuur wordt een heen-en-weergaande beweging doorgegeven aan de horizontale arm van de hoekhefboom waarvan het draaipunt bij a ligt, vlak bij de linkerbovenhoek van de figuur. Op deze manier wordt beweging doorgegeven aan de pal die aan de verticale arm van de hefboom zit, en de genoemde pal geeft beweging aan het palrad, op welks as een getand rondsel zit, dat werkt in de tandheugel die aan de zijkant van de slede is bevestigd. De aanvoer wordt gevarieerd door een schroef in de hoekhefboom."
});
