M507.tr(310, {
  title: "Zwaartekrachtechappement met drie benen",
  lede: "Een gewicht probeert een wiel met drie dunne benen te laten draaien. Twee hangende frames, paletten genoemd, houden om beurten een been tegen. Het wiel tilt elk palet een stukje op, en het palet duwt de slinger dan met zijn eigen gewicht terwijl het terugvalt. Het wiel raakt de slinger nooit aan, dus elke duw is even groot.",
  alt: "Twee lange frames hangen naast elkaar aan pennen vlak onder de bovenkant. Lager spreiden ze uiteen en buigen dan weer naar elkaar toe, om aan weerszijden van een slingerstang samen te komen. Ertussen, ongeveer twee derde naar beneden, zit een klein wiel met drie dunne benen en drie pennen rond het midden. Elk frame heeft een klein donker blokje waar een been op rust, en een korte arm die tot bij de pennen reikt. Achter het wiel draait een lang plat blad, de vlieg.",
  parts: {
    wheel: { name: "Echappementswiel", note: "Drie dunne benen op een as. Een gewicht, dat je niet ziet, probeert het met de klok mee te laten draaien. De twee paletten houden om beurten een been tegen. Kijk naar het rode been." },
    pins: { name: "Tilpennen", note: "Drie pennen vlak bij het midden van het wiel. Als het wiel draait, duwt een pen een palet een stukje naar buiten en houdt het daar vast." },
    pallets: { name: "Paletten", note: "Twee frames die aan pennen bovenaan hangen. Elk heeft een donkere stop voor de benen, een arm voor de tilpennen en onderaan een pen die de slinger duwt." },
    pend: { name: "Slinger", note: "Zwaait tussen de onderste pennen van de twee paletten. Hij duwt elk palet van zijn been af en wordt teruggeduwd door het gewicht van het palet." },
    fly: { name: "Vlieg", note: "Een plat blad op de as van het wiel. Het moet door de lucht slaan als het draait, zodat het wiel niet te snel kan springen en tegen de stops bonkt." }
  },
  controls: { drive: { label: "Trek van het gewicht aan het wiel", presets: { "0.5": "Zwak", "1": "Gemiddeld", "2": "Sterk" } } },
  readouts: { beat: "Slagen", swing: "Uitslag", jump: "Staptijd" },
  how: [
    "Begin bij het palet waarvan de stop een been draagt. Het wiel kan niet draaien. Een groene pen vlak bij het midden houdt dit palet een stukje naar buiten geduwd.",
    "De slinger zwaait naar buiten en raakt de pen onderaan dat palet. Hij neemt het palet verder mee naar buiten, en de stop glijdt van het been af. Het wiel springt vooruit. Als het draait, duwt een andere groene pen het andere palet naar buiten, en het volgende been landt op de stop van dat palet. Dan zwaait de slinger terug en valt het eerste palet met hem mee. Zijn tilpen is weggedraaid, dus het valt verder dan het was meegenomen. Die extra val is de duw die de slinger in beweging houdt.",
    "De duw komt van het gewicht van het palet, niet van het wiel. Probeer Zwak, dan Sterk. Het wiel springt sneller, maar de slinger zwaait net zo ver als eerst. Een klok als deze loopt goed, ook als de trek op het wiel verandert."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De tilpennen zijn groter en staan verder van het midden dan Brown ze laat zien, zodat je ze kunt zien werken. Het wiel zit op de middenlijn, waar Brown het een beetje opzij tekent. De slinger hangt aan de voorkant, waar Brown hem erachter laat zien. De vlieg is korter dan getekend en zit vast aan het wiel. De uitsteeksels aan de uiteinden van de benen, de achterplaat, de aanslagpennen, het gewicht, de basis en alle maten zijn verzonnen. Het gewicht dat het wiel laat draaien is weggelaten. In dit model wrijft niets. Alleen de lucht remt de slinger en de vlieg af.",
  values: { " a min": " per min" },
  text: "Zwaartekrachtechappement met drie benen. Het optillen van de paletten A en B gebeurt door de drie pennen vlak bij het midden van het echappementswiel, waarbij de paletten trillen om twee middelpunten vlak bij het ophangpunt van de slinger. Het echappementswiel wordt vergrendeld door stops D en E op de paletten."
});
